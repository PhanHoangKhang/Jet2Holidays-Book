import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { threads } from '../data/topic.js';
import Thread from '../models/threadModel.js';
import Reply from '../models/replyModel.js';
import NestedReply from '../models/nestedReplyModel.js';
import User from '../models/userModel.js';

dotenv.config();

// Helper to parse date strings from topic.js format
function parseForumDate(dateStr) {
  try {
    const cleaned = dateStr.replace(' at ', ' ').replace(/(AM|PM)/g, '');
    const date = new Date(cleaned);
    return isNaN(date.getTime()) ? new Date() : date;
  } catch (error) {
    return new Date();
  }
}

async function seedForum() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URL);
    console.log('✅ MongoDB connected\n');

    // Clear existing forum data
    console.log('🗑️  Clearing existing forum data...');
    await Thread.deleteMany();
    await Reply.deleteMany();
    await NestedReply.deleteMany();
    console.log('✅ Cleared existing forum data\n');

    // Get all users to create author name -> ObjectId mapping
    console.log('👥 Loading users from database...');
    const users = await User.find({});
    const userMap = {};
    users.forEach(user => {
      userMap[user.name] = user._id;
    });
    console.log(`✅ Found ${users.length} users in database\n`);

    // Track statistics
    let threadsCreated = 0;
    let repliesCreated = 0;
    let nestedRepliesCreated = 0;
    let skippedAuthors = new Set();

    console.log('📝 Starting forum data migration...\n');

    // Seed threads
    for (const threadData of threads) {
      if (!userMap[threadData.author]) {
        skippedAuthors.add(threadData.author);
        console.warn(`⚠️  Skipping thread - Author "${threadData.author}" not found in users`);
        continue;
      }

      try {
        const newThread = await Thread.create({
          communityId: threadData.communityId,
          title: threadData.title,
          author: userMap[threadData.author],
          content: threadData.content,
          image: threadData.image || null,
          views: threadData.views || 0,
          likes: threadData.likes || 0,
          likedBy: [],
          comments: threadData.comments || 0,
          isDeleted: threadData.isDeleted || false,
          deletedAt: threadData.deletedAt ? parseForumDate(threadData.deletedAt) : null,
          createdAt: parseForumDate(threadData.createdAt),
          updatedAt: parseForumDate(threadData.modifiedAt || threadData.createdAt)
        });

        threadsCreated++;
        console.log(`✅ Thread ${threadsCreated}: "${threadData.title.substring(0, 50)}..."`);

        // Seed replies for this thread
        if (threadData.replies && threadData.replies.length > 0) {
          for (const replyData of threadData.replies) {
            if (!userMap[replyData.author]) {
              skippedAuthors.add(replyData.author);
              console.warn(`   ⚠️  Skipping reply - Author "${replyData.author}" not found`);
              continue;
            }

            try {
              const newReply = await Reply.create({
                threadId: newThread._id,
                author: userMap[replyData.author],
                content: replyData.content,
                image: replyData.image || null,
                likes: replyData.likes || 0,
                likedBy: [],
                isDeleted: replyData.isDeleted || false,
                deletedAt: replyData.deletedAt ? parseForumDate(replyData.deletedAt) : null,
                createdAt: parseForumDate(replyData.createdAt),
                updatedAt: parseForumDate(replyData.modifiedAt || replyData.createdAt)
              });

              repliesCreated++;
              console.log(`   ↳ Reply by ${replyData.author}`);

              // Seed nested replies for this reply
              if (replyData.nestedReplies && replyData.nestedReplies.length > 0) {
                for (const nestedData of replyData.nestedReplies) {
                  if (!userMap[nestedData.author]) {
                    skippedAuthors.add(nestedData.author);
                    console.warn(`      ⚠️  Skipping nested reply - Author "${nestedData.author}" not found`);
                    continue;
                  }

                  try {
                    await NestedReply.create({
                      replyId: newReply._id,
                      author: userMap[nestedData.author],
                      content: nestedData.content,
                      image: nestedData.image || null,
                      likes: nestedData.likes || 0,
                      likedBy: [],
                      isDeleted: nestedData.isDeleted || false,
                      deletedAt: nestedData.deletedAt ? parseForumDate(nestedData.deletedAt) : null,
                      createdAt: parseForumDate(nestedData.createdAt),
                      updatedAt: parseForumDate(nestedData.modifiedAt || nestedData.createdAt)
                    });

                    nestedRepliesCreated++;
                    console.log(`      ↳ Nested reply by ${nestedData.author}`);
                  } catch (error) {
                    console.error(`      ❌ Error creating nested reply: ${error.message}`);
                  }
                }
              }
            } catch (error) {
              console.error(`   ❌ Error creating reply: ${error.message}`);
            }
          }
        }
      } catch (error) {
        console.error(`❌ Error creating thread: ${error.message}`);
      }
    }

    // Final statistics
    console.log('\n' + '='.repeat(60));
    console.log('🎉 FORUM DATA MIGRATION COMPLETED!');
    console.log('='.repeat(60));
    console.log(`📊 Statistics:`);
    console.log(`   ✅ Threads created:        ${threadsCreated}`);
    console.log(`   ✅ Replies created:        ${repliesCreated}`);
    console.log(`   ✅ Nested replies created: ${nestedRepliesCreated}`);
    console.log(`   📝 Total posts:            ${threadsCreated + repliesCreated + nestedRepliesCreated}`);
    
    if (skippedAuthors.size > 0) {
      console.log(`\n   ⚠️  Skipped ${skippedAuthors.size} authors not found in database:`);
      skippedAuthors.forEach(author => console.log(`      - ${author}`));
    }

    // Verify counts in database
    const dbThreads = await Thread.countDocuments();
    const dbReplies = await Reply.countDocuments();
    const dbNested = await NestedReply.countDocuments();
    
    console.log(`\n📂 Verified in database:`);
    console.log(`   Threads:        ${dbThreads}`);
    console.log(`   Replies:        ${dbReplies}`);
    console.log(`   Nested replies: ${dbNested}`);
    console.log('='.repeat(60) + '\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ MIGRATION FAILED:', error);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
}

seedForum();
