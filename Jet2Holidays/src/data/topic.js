// Communities data
export const communities = [
    {
        id: 'general',
        name: 'General Discussion',
        description: 'Talk about books, trends, or anything related to reading and learning.',
        icon: '/assets/chat-icon.png',
        postsCount: 2423,
        lastActivity: '10m ago'
    },
    {
        id: 'reviews',
        name: 'Book Reviews & Recommendations',
        description: 'Share honest reviews and discover your next great read.',
        icon: '/assets/stack-of-books.png',
        postsCount: 1545,
        lastActivity: '45m ago'
    },
    {
        id: 'forgotten',
        name: 'Forgotten a Title or Author?',
        description: 'Remember only part of a story? Ask the community to help you find the book.',
        icon: '/assets/magnifying-glass.png',
        postsCount: 898,
        lastActivity: '2 hours ago'
    },
    {
        id: 'feedback',
        name: 'Feedback & Site Support',
        description: 'Share feedback or report issues to help us improve the bookstore experience.',
        icon: '/assets/tool.png',
        postsCount: 155,
        lastActivity: 'Yesterday'
    },
    {
        id: 'students',
        name: 'Student Lounge',
        description: 'Connect with other students, share study notes, or recommend textbooks.',
        icon: '/assets/group.png',
        postsCount: 999,
        lastActivity: '1 week ago'
    },
    {
        id: 'educators',
        name: "Educator's Corner",
        description: 'A space for teachers to discuss classroom readings, share resources, and ideas.',
        icon: '/assets/training.png',
        postsCount: 879,
        lastActivity: '2 days ago'
    },
    {
        id: 'quotes',
        name: 'Book Quotes & Inspirations',
        description: 'Post inspiring lines or favorite literary quotes that moved you.',
        icon: '/assets/book-quotes.png',
        postsCount: 696,
        lastActivity: '47m ago'
    },
    {
        id: 'writing',
        name: 'Creative Writing & Poetry',
        description: 'Showcase your short stories, essays, or poems and get peer feedback.',
        icon: '/assets/writing.png',
        postsCount: 567,
        lastActivity: '29-10-2025'
    }
];

// Threads/Posts data
export const threads = [
    {
        id: 1,
        communityId: 'general',
        title: 'Do you prefer reading ebooks or physical books?',
        author: 'Nam Nguyen',
        content: 'I switched to ebooks last semester, but I miss the smell of paper. What do you guys prefer for long study sessions?',
        createdAt: 'November 12, 2025 at 14:26 PM',
        modifiedAt: 'November 14, 2025 at 21:57 PM',
        views: 50,
        likes: 12,
        likedBy: [],
        comments: 27,
        replies: [
            {
                id: 1,
                author: 'Kevin Doan',
                content: 'I switched to ebooks last semester, but I miss the smell of paper. What do you guys prefer for long study sessions?',
                createdAt: 'November 13, 2025 at 10:15 AM',
                modifiedAt: 'November 14, 2025 at 21:57 PM',
                likes: 12,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Johnson',
                        content: 'I totally agree! There\'s something special about physical books.',
                        createdAt: 'November 13, 2025 at 11:30 AM',
                        likes: 5,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Kevin Doan',
                content: 'I switched to ebooks last semester, but I miss the smell of paper. What do you guys prefer for long study sessions?',
                createdAt: 'November 13, 2025 at 15:20 PM',
                modifiedAt: 'November 14, 2025 at 21:57 PM',
                likes: 12,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Kevin Doan',
                content: 'I switched to ebooks last semester, but I miss the smell of paper. What do you guys prefer for long study sessions?',
                createdAt: 'November 14, 2025 at 09:45 AM',
                modifiedAt: 'November 14, 2025 at 21:57 PM',
                likes: 12,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 2,
        communityId: 'general',
        title: 'Best books for productivity and time management?',
        author: 'Alice Cooper',
        content: 'Looking for recommendations on books that helped you become more productive.',
        createdAt: 'November 10, 2025 at 09:15 AM',
        modifiedAt: 'November 11, 2025 at 16:30 PM',
        views: 78,
        likes: 23,
        likedBy: [],
        comments: 15,
        replies: [
            {
                id: 1,
                author: 'Marcus Lee',
                content: 'Deep Work by Cal Newport is a game-changer. It taught me how to eliminate distractions and focus on what matters.',
                createdAt: 'November 10, 2025 at 11:30 AM',
                modifiedAt: 'November 10, 2025 at 11:30 AM',
                likes: 15,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophie Martin',
                        content: 'I second this! The concept of time blocking changed my entire workflow.',
                        createdAt: 'November 10, 2025 at 13:45 PM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'James Wilson',
                        content: 'Also recommend "Atomic Habits" if you want to build better systems.',
                        createdAt: 'November 10, 2025 at 14:20 PM',
                        likes: 6,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Rachel Kim',
                content: 'Getting Things Done by David Allen is the classic. Still relevant after all these years.',
                createdAt: 'November 10, 2025 at 15:00 PM',
                modifiedAt: 'November 10, 2025 at 15:00 PM',
                likes: 10,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Tom Harris',
                content: 'The 7 Habits of Highly Effective People helped me prioritize better. Highly recommend!',
                createdAt: 'November 11, 2025 at 09:20 AM',
                modifiedAt: 'November 11, 2025 at 09:20 AM',
                likes: 12,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lisa Chen',
                        content: 'The "put first things first" habit alone is worth the read.',
                        createdAt: 'November 11, 2025 at 10:45 AM',
                        likes: 7,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        communityId: 'general',
        title: 'What\'s your reading goal for this year?',
        author: 'Daniel Park',
        content: 'I set a goal of 52 books (1 per week) but I\'m already behind! What about you all? How do you stay on track?',
        createdAt: 'November 15, 2025 at 08:30 AM',
        modifiedAt: 'November 16, 2025 at 19:15 PM',
        views: 92,
        likes: 28,
        likedBy: [],
        comments: 18,
        replies: [
            {
                id: 1,
                author: 'Emma Thompson',
                content: 'I aim for 30 books a year. Quality over quantity for me! I track them on Goodreads.',
                createdAt: 'November 15, 2025 at 10:15 AM',
                modifiedAt: 'November 15, 2025 at 10:15 AM',
                likes: 18,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Michael Zhang',
                        content: 'Same here! I found that setting a lower goal helps me enjoy books more without pressure.',
                        createdAt: 'November 15, 2025 at 11:30 AM',
                        likes: 10,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sarah Lopez',
                        content: 'Goodreads reading challenge is so motivating! Love seeing the progress bar.',
                        createdAt: 'November 15, 2025 at 14:00 PM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 3,
                        author: 'David Brown',
                        content: 'Quality over quantity is the way to go. Some books deserve to be savored.',
                        createdAt: 'November 15, 2025 at 16:45 PM',
                        likes: 5,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Nina Patel',
                content: 'I gave up on specific numbers. Now I just read whenever I feel like it and I\'m enjoying it so much more!',
                createdAt: 'November 15, 2025 at 17:30 PM',
                modifiedAt: 'November 15, 2025 at 17:30 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Chris Taylor',
                        content: 'This is actually the best approach. Reading shouldn\'t feel like a chore.',
                        createdAt: 'November 16, 2025 at 08:20 AM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Oliver White',
                content: '100 books is my goal! Currently at 67. Audiobooks during commute help a lot.',
                createdAt: 'November 16, 2025 at 12:00 PM',
                modifiedAt: 'November 16, 2025 at 12:00 PM',
                likes: 15,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 4,
        communityId: 'general',
        title: 'Libraries vs. Buying books - what do you prefer?',
        author: 'Jessica Morgan',
        content: 'I love owning my books but my shelves are overflowing! Thinking about using the library more. What\'s your take?',
        createdAt: 'November 18, 2025 at 14:00 PM',
        modifiedAt: 'November 19, 2025 at 10:30 AM',
        views: 85,
        likes: 31,
        likedBy: [],
        comments: 22,
        replies: [
            {
                id: 1,
                author: 'Ryan Mitchell',
                content: 'I buy books I know I\'ll reread, borrow everything else from the library. Best of both worlds!',
                createdAt: 'November 18, 2025 at 15:45 PM',
                modifiedAt: 'November 18, 2025 at 15:45 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Amanda Foster',
                        content: 'Same strategy here! Plus libraries often have great new releases.',
                        createdAt: 'November 18, 2025 at 16:30 PM',
                        likes: 14,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Kevin Wright',
                        content: 'Don\'t forget about library ebook apps like Libby. Game changer!',
                        createdAt: 'November 18, 2025 at 18:00 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Maya Rodriguez',
                content: 'I\'m a book hoarder, can\'t help it. There\'s something special about owning them.',
                createdAt: 'November 18, 2025 at 20:15 PM',
                modifiedAt: 'November 18, 2025 at 20:15 PM',
                likes: 16,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lucas Green',
                        content: 'I feel you! My collection is my pride and joy.',
                        createdAt: 'November 19, 2025 at 08:45 AM',
                        likes: 9,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Hannah Scott',
                content: 'Library all the way for me. Saves money and space. Plus supporting public libraries is important!',
                createdAt: 'November 19, 2025 at 09:30 AM',
                modifiedAt: 'November 19, 2025 at 09:30 AM',
                likes: 20,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 4,
                author: 'Brandon Lee',
                content: 'Used bookstores are my compromise. Cheap books and they don\'t take up as much mental space as buying new.',
                createdAt: 'November 19, 2025 at 10:00 AM',
                modifiedAt: 'November 19, 2025 at 10:00 AM',
                likes: 11,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 5,
        communityId: 'general',
        title: 'Book recommendations for someone getting back into reading?',
        author: 'Tyler Adams',
        content: 'Haven\'t read much since high school. Want to start again but don\'t know where to begin. Any suggestions for easy, engaging reads?',
        createdAt: 'November 20, 2025 at 11:00 AM',
        modifiedAt: 'November 21, 2025 at 15:45 PM',
        views: 105,
        likes: 35,
        likedBy: [],
        comments: 24,
        replies: [
            {
                id: 1,
                author: 'Grace Williams',
                content: 'The Midnight Library by Matt Haig is perfect! Easy to read, thought-provoking, and really engaging.',
                createdAt: 'November 20, 2025 at 12:30 PM',
                modifiedAt: 'November 20, 2025 at 12:30 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophie Harris',
                        content: 'I second this! It\'s one of those books you can\'t put down.',
                        createdAt: 'November 20, 2025 at 14:00 PM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jake Martinez',
                        content: 'Just finished it last week. Beautiful message about life choices.',
                        createdAt: 'November 20, 2025 at 16:20 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Ethan Cooper',
                content: 'Try short story collections! Less commitment and you can read one story at a time.',
                createdAt: 'November 20, 2025 at 18:00 PM',
                modifiedAt: 'November 20, 2025 at 18:00 PM',
                likes: 18,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Mia Thompson',
                        content: 'Great idea! "Interpreter of Maladies" by Jhumpa Lahiri is excellent.',
                        createdAt: 'November 21, 2025 at 09:15 AM',
                        likes: 10,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Isabella Chen',
                content: 'Project Hail Mary by Andy Weir. If you like sci-fi, this is a page-turner!',
                createdAt: 'November 21, 2025 at 10:30 AM',
                modifiedAt: 'November 21, 2025 at 10:30 AM',
                likes: 22,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 6,
        communityId: 'general',
        title: 'Do you listen to music while reading?',
        author: 'Victoria Green',
        content: 'I can\'t read without instrumental music in the background. Anyone else? Or do you need complete silence?',
        createdAt: 'November 22, 2025 at 13:15 PM',
        modifiedAt: 'November 23, 2025 at 11:00 AM',
        views: 68,
        likes: 19,
        likedBy: [],
        comments: 16,
        replies: [
            {
                id: 1,
                author: 'Nathan Kim',
                content: 'Complete silence for me! Even the slightest noise breaks my concentration.',
                createdAt: 'November 22, 2025 at 14:45 PM',
                modifiedAt: 'November 22, 2025 at 14:45 PM',
                likes: 14,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Olivia Turner',
                        content: 'Same! I use noise-canceling headphones even when it\'s quiet.',
                        createdAt: 'November 22, 2025 at 16:00 PM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Alex Rivera',
                        content: 'I thought I was the only one! Total silence is essential.',
                        createdAt: 'November 22, 2025 at 17:30 PM',
                        likes: 6,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Sophia Anderson',
                content: 'Lo-fi hip hop playlists are perfect for reading. Not too distracting but fills the silence.',
                createdAt: 'November 22, 2025 at 19:00 PM',
                modifiedAt: 'November 22, 2025 at 19:00 PM',
                likes: 21,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Liam Walker',
                        content: 'Yes! The "Lofi Girl" stream on YouTube is my go-to.',
                        createdAt: 'November 23, 2025 at 08:30 AM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Benjamin Clark',
                content: 'Classical music only. Something about it enhances the reading experience.',
                createdAt: 'November 23, 2025 at 10:15 AM',
                modifiedAt: 'November 23, 2025 at 10:15 AM',
                likes: 13,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 7,
        communityId: 'reviews',
        title: 'Atomic Habits - Life Changing Book Review',
        author: 'Mike Brown',
        content: 'Just finished reading Atomic Habits by James Clear. This book completely changed how I think about building habits and breaking bad ones. The 1% improvement philosophy is so powerful. Highly recommend for anyone looking to make lasting changes!',
        createdAt: 'November 8, 2025 at 14:20 PM',
        modifiedAt: 'November 9, 2025 at 10:00 AM',
        views: 120,
        likes: 45,
        likedBy: [],
        comments: 32,
        replies: [
            {
                id: 1,
                author: 'Jennifer Adams',
                content: 'Completely agree! The concept of habit stacking helped me build a consistent morning routine.',
                createdAt: 'November 8, 2025 at 16:30 PM',
                modifiedAt: 'November 8, 2025 at 16:30 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Carlos Rivera',
                        content: 'What does your morning routine look like now? I\'m trying to build one myself.',
                        createdAt: 'November 8, 2025 at 18:00 PM',
                        likes: 12,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jennifer Adams',
                        content: 'I start with 5 minutes of meditation, then coffee + journaling, followed by 20 min workout. All stacked together!',
                        createdAt: 'November 8, 2025 at 19:15 PM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Derek Thompson',
                content: 'The identity-based habits section was eye-opening. "Every action is a vote for the type of person you want to become."',
                createdAt: 'November 8, 2025 at 20:45 PM',
                modifiedAt: 'November 8, 2025 at 20:45 PM',
                likes: 32,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Wong',
                        content: 'That quote literally changed my perspective! Now I focus on being someone who exercises rather than just exercising.',
                        createdAt: 'November 9, 2025 at 08:20 AM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Patricia Miller',
                content: 'Reading this book right now! The habit scorecard exercise at the beginning was really helpful.',
                createdAt: 'November 9, 2025 at 09:30 AM',
                modifiedAt: 'November 9, 2025 at 09:30 AM',
                likes: 20,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 8,
        communityId: 'reviews',
        title: 'Looking for fantasy series recommendations',
        author: 'Alex Morgan',
        content: 'I just finished The Lord of the Rings and need something new! Looking for epic fantasy with great world-building. What are your favorites?',
        createdAt: 'November 25, 2025 at 10:00 AM',
        modifiedAt: 'November 26, 2025 at 14:30 PM',
        views: 95,
        likes: 38,
        likedBy: [],
        comments: 26,
        replies: [
            {
                id: 1,
                author: 'Jordan Lee',
                content: 'Brandon Sanderson\'s Stormlight Archive is amazing! The magic system is incredibly detailed and the world-building is phenomenal.',
                createdAt: 'November 25, 2025 at 11:20 AM',
                modifiedAt: 'November 25, 2025 at 11:20 AM',
                likes: 30,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Taylor Smith',
                        content: 'Second this! Start with "The Way of Kings". It\'s a long journey but so worth it.',
                        createdAt: 'November 25, 2025 at 13:00 PM',
                        likes: 16,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Morgan Chen',
                        content: 'Warning: the first 100 pages are slow, but push through! It becomes incredible.',
                        createdAt: 'November 25, 2025 at 15:30 PM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Samantha Blake',
                content: 'The Wheel of Time series is epic! 14 books of amazing fantasy. Robert Jordan was a master storyteller.',
                createdAt: 'November 25, 2025 at 16:45 PM',
                modifiedAt: 'November 25, 2025 at 16:45 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Chris Anderson',
                        content: 'Be prepared for a long commitment though. Took me 2 years to finish all 14!',
                        createdAt: 'November 26, 2025 at 09:00 AM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Nina Rodriguez',
                content: 'Don\'t sleep on The Name of the Wind by Patrick Rothfuss. Beautiful prose and compelling story.',
                createdAt: 'November 26, 2025 at 10:30 AM',
                modifiedAt: 'November 26, 2025 at 10:30 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lucas Wright',
                        content: 'Just be warned that book 3 has been in the works for over a decade 😅',
                        createdAt: 'November 26, 2025 at 12:00 PM',
                        likes: 22,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Emily Foster',
                        content: 'Still worth reading the first two books! They\'re masterpieces.',
                        createdAt: 'November 26, 2025 at 13:15 PM',
                        likes: 17,
                        likedBy: []
                    }
                ]
            },
            {
                id: 4,
                author: 'David Park',
                content: 'The First Law trilogy by Joe Abercrombie if you want something darker and grittier.',
                createdAt: 'November 26, 2025 at 14:00 PM',
                modifiedAt: 'November 26, 2025 at 14:00 PM',
                likes: 19,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 9,
        communityId: 'reviews',
        title: 'Review: "The Seven Husbands of Evelyn Hugo" - Absolutely Stunning',
        author: 'Michelle Carter',
        content: 'I couldn\'t put this book down! Taylor Jenkins Reid created such a compelling character in Evelyn Hugo. The storytelling, the twists, the emotional depth - everything was perfect. 5/5 stars!',
        createdAt: 'November 28, 2025 at 13:45 PM',
        modifiedAt: 'November 29, 2025 at 16:20 PM',
        views: 112,
        likes: 52,
        likedBy: [],
        comments: 29,
        replies: [
            {
                id: 1,
                author: 'Rebecca Johnson',
                content: 'The ending had me in tears! Such a beautiful and heartbreaking story. Evelyn and Celia\'s relationship was so beautifully written.',
                createdAt: 'November 28, 2025 at 15:00 PM',
                modifiedAt: 'November 28, 2025 at 15:00 PM',
                likes: 35,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Martinez',
                        content: 'Same! I was sobbing for the last 50 pages. No book has made me cry that much.',
                        createdAt: 'November 28, 2025 at 17:30 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amanda White',
                        content: 'The representation of bisexuality was so well done. Evelyn felt like a real person.',
                        createdAt: 'November 28, 2025 at 19:00 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Kevin Thompson',
                content: 'Taylor Jenkins Reid is an auto-buy author for me now. If you liked this, try "Daisy Jones & The Six"!',
                createdAt: 'November 29, 2025 at 09:15 AM',
                modifiedAt: 'November 29, 2025 at 09:15 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lisa Chen',
                        content: 'Daisy Jones is my favorite! The interview format is so unique.',
                        createdAt: 'November 29, 2025 at 11:00 AM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Brandon Lee',
                content: 'The twist about Monique\'s connection to Evelyn caught me completely off guard. Brilliant storytelling!',
                createdAt: 'November 29, 2025 at 14:30 PM',
                modifiedAt: 'November 29, 2025 at 14:30 PM',
                likes: 31,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 10,
        communityId: 'reviews',
        title: 'Best mystery/thriller recommendations?',
        author: 'Robert Williams',
        content: 'I\'m obsessed with mystery thrillers lately! Just finished Gone Girl and The Silent Patient. Need more page-turners with great twists. What should I read next?',
        createdAt: 'December 1, 2025 at 09:30 AM',
        modifiedAt: 'December 2, 2025 at 11:45 AM',
        views: 88,
        likes: 34,
        likedBy: [],
        comments: 24,
        replies: [
            {
                id: 1,
                author: 'Emma Wilson',
                content: 'The Woman in the Window by A.J. Finn! Unreliable narrator and the twist is insane.',
                createdAt: 'December 1, 2025 at 11:00 AM',
                modifiedAt: 'December 1, 2025 at 11:00 AM',
                likes: 22,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'James Cooper',
                        content: 'I guessed the twist halfway through but still enjoyed it! Great atmosphere.',
                        createdAt: 'December 1, 2025 at 13:30 PM',
                        likes: 10,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sophie Brown',
                        content: 'The Hitchcock references throughout were a nice touch.',
                        createdAt: 'December 1, 2025 at 15:00 PM',
                        likes: 8,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Marcus Davis',
                content: 'Try "The Guest List" by Lucy Foley. Murder mystery at a wedding on an Irish island. So atmospheric!',
                createdAt: 'December 1, 2025 at 17:00 PM',
                modifiedAt: 'December 1, 2025 at 17:00 PM',
                likes: 26,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Olivia Taylor',
                        content: 'Yes! And "The Hunting Party" by the same author is also excellent.',
                        createdAt: 'December 2, 2025 at 09:00 AM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Tyler Anderson',
                content: 'Can\'t believe no one mentioned "The Girl on the Train"! Classic psychological thriller.',
                createdAt: 'December 2, 2025 at 10:15 AM',
                modifiedAt: 'December 2, 2025 at 10:15 AM',
                likes: 19,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Hannah Scott',
                        content: 'Paula Hawkins is great! "Into the Water" is good too, though not as good as Girl on the Train.',
                        createdAt: 'December 2, 2025 at 11:30 AM',
                        likes: 9,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 11,
        communityId: 'reviews',
        title: 'Non-fiction that reads like fiction?',
        author: 'Catherine Moore',
        content: 'I want to read more non-fiction but I get bored easily. Looking for books that are informative but also gripping and well-written. Any suggestions?',
        createdAt: 'December 3, 2025 at 14:00 PM',
        modifiedAt: 'December 4, 2025 at 10:30 AM',
        views: 76,
        likes: 29,
        likedBy: [],
        comments: 20,
        replies: [
            {
                id: 1,
                author: 'Steven Harris',
                content: '"Into Thin Air" by Jon Krakauer about the 1996 Everest disaster. Reads like a thriller but it\'s all true!',
                createdAt: 'December 3, 2025 at 15:30 PM',
                modifiedAt: 'December 3, 2025 at 15:30 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Green',
                        content: 'This book is incredible! I couldn\'t put it down. So tragic but so compelling.',
                        createdAt: 'December 3, 2025 at 17:00 PM',
                        likes: 14,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Daniel Kim',
                        content: 'Also recommend "Into the Wild" by the same author.',
                        createdAt: 'December 3, 2025 at 18:30 PM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Victoria Lopez',
                content: '"The Immortal Life of Henrietta Lacks" - fascinating medical history told like a novel. You won\'t be able to stop reading.',
                createdAt: 'December 3, 2025 at 19:45 PM',
                modifiedAt: 'December 3, 2025 at 19:45 PM',
                likes: 31,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Michael Zhang',
                        content: 'This book changed how I think about medical ethics. Beautifully written.',
                        createdAt: 'December 4, 2025 at 08:00 AM',
                        likes: 16,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Laura Martinez',
                        content: 'The way Rebecca Skloot interweaves Henrietta\'s story with her family\'s is masterful.',
                        createdAt: 'December 4, 2025 at 09:15 AM',
                        likes: 13,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Andrew Wilson',
                content: '"Bad Blood" by John Carreyrou about the Theranos scandal. Reads like a crime thriller!',
                createdAt: 'December 4, 2025 at 10:00 AM',
                modifiedAt: 'December 4, 2025 at 10:00 AM',
                likes: 22,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 12,
        communityId: 'forgotten',
        title: 'YA book about a girl who can see people\'s deaths?',
        author: 'Ashley Turner',
        content: 'I read this maybe 5 years ago. It was a YA fantasy book where the main character could see when and how people would die. I think she worked at a coffee shop? The cover was dark purple or blue. Please help!',
        createdAt: 'November 27, 2025 at 10:15 AM',
        modifiedAt: 'November 27, 2025 at 16:30 PM',
        views: 63,
        likes: 18,
        likedBy: [],
        comments: 14,
        replies: [
            {
                id: 1,
                author: 'Rebecca Holmes',
                content: 'Is it "The Catastrophic History of You and Me" by Jess Rothenberg?',
                createdAt: 'November 27, 2025 at 11:00 AM',
                modifiedAt: 'November 27, 2025 at 11:00 AM',
                likes: 8,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Ashley Turner',
                        content: 'Just looked it up - not this one, but it sounds interesting! Adding to my list.',
                        createdAt: 'November 27, 2025 at 12:00 PM',
                        likes: 4,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Daniel Park',
                content: 'Could it be "When You Reach Me" by Rebecca Stead? Different plot but involves seeing the future.',
                createdAt: 'November 27, 2025 at 13:30 PM',
                modifiedAt: 'November 27, 2025 at 13:30 PM',
                likes: 5,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Maria Santos',
                content: 'I think you\'re looking for "Before I Fall" by Lauren Oliver! The main character relives the day of her death.',
                createdAt: 'November 27, 2025 at 15:00 PM',
                modifiedAt: 'November 27, 2025 at 15:00 PM',
                likes: 12,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Ashley Turner',
                        content: 'YES! This is it! Thank you so much! I\'ve been searching for months.',
                        createdAt: 'November 27, 2025 at 16:15 PM',
                        likes: 10,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Maria Santos',
                        content: 'Glad I could help! It\'s such a good book. The movie adaptation is pretty good too!',
                        createdAt: 'November 27, 2025 at 16:30 PM',
                        likes: 6,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 13,
        communityId: 'forgotten',
        title: 'Children\'s book with a bear and a red scarf?',
        author: 'Jennifer Cole',
        content: 'This is driving me crazy! It was a picture book from the 90s or early 2000s. There was a bear character who wore a red scarf. I remember beautiful winter illustrations. My mom used to read it to me every Christmas.',
        createdAt: 'November 29, 2025 at 09:00 AM',
        modifiedAt: 'November 30, 2025 at 14:45 PM',
        views: 71,
        likes: 22,
        likedBy: [],
        comments: 18,
        replies: [
            {
                id: 1,
                author: 'Patricia Miller',
                content: 'Could it be "Corduroy" by Don Freeman? Though I don\'t remember a red scarf...',
                createdAt: 'November 29, 2025 at 10:30 AM',
                modifiedAt: 'November 29, 2025 at 10:30 AM',
                likes: 6,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Cole',
                        content: 'Not Corduroy, but that\'s a classic! The illustrations were more wintery.',
                        createdAt: 'November 29, 2025 at 11:15 AM',
                        likes: 3,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Thomas Wright',
                content: 'Is it "Bear Stays Up for Christmas" by Karma Wilson? Bear wears a scarf in some of the illustrations.',
                createdAt: 'November 29, 2025 at 13:00 PM',
                modifiedAt: 'November 29, 2025 at 13:00 PM',
                likes: 15,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Cole',
                        content: 'OMG YES!! That\'s the one! Thank you so much! I\'m ordering it right now for my own kids.',
                        createdAt: 'November 29, 2025 at 14:30 PM',
                        likes: 12,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sarah Kim',
                        content: 'The whole Bear series by Karma Wilson is wonderful! My kids love them.',
                        createdAt: 'November 30, 2025 at 09:00 AM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 3,
                        author: 'Thomas Wright',
                        content: 'So glad I could help! It\'s a beautiful book for the holidays.',
                        createdAt: 'November 30, 2025 at 14:45 PM',
                        likes: 5,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Monica Chen',
                content: 'I was going to suggest "Little Bear" by Else Holmelund Minarik but sounds like you found it!',
                createdAt: 'November 30, 2025 at 10:30 AM',
                modifiedAt: 'November 30, 2025 at 10:30 AM',
                likes: 7,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 14,
        communityId: 'forgotten',
        title: 'Sci-fi book about time loops and a space station',
        author: 'Marcus Rodriguez',
        content: 'Read this around 2018-2019. It was about astronauts on a space station stuck in a time loop. Every time the loop resets, things get slightly different. The cover was mostly black with blue accents. Anyone know what I\'m talking about?',
        createdAt: 'December 2, 2025 at 11:30 AM',
        modifiedAt: 'December 3, 2025 at 09:15 AM',
        views: 58,
        likes: 16,
        likedBy: [],
        comments: 12,
        replies: [
            {
                id: 1,
                author: 'Kevin Zhang',
                content: 'Sounds like "Recursion" by Blake Crouch, but that\'s not on a space station...',
                createdAt: 'December 2, 2025 at 13:00 PM',
                modifiedAt: 'December 2, 2025 at 13:00 PM',
                likes: 9,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Marcus Rodriguez',
                        content: 'Similar concept but not the one. Definitely takes place in space.',
                        createdAt: 'December 2, 2025 at 14:30 PM',
                        likes: 5,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Samantha Lee',
                content: 'Could it be "The Themis Files" series by Sylvain Neuvel? Or maybe "Salvation" by Peter F. Hamilton?',
                createdAt: 'December 2, 2025 at 16:00 PM',
                modifiedAt: 'December 2, 2025 at 16:00 PM',
                likes: 7,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Brandon Cooper',
                content: 'I think you\'re looking for "All Our Wrong Todays" by Elan Mastai! There\'s a time travel experiment that creates loops.',
                createdAt: 'December 2, 2025 at 18:30 PM',
                modifiedAt: 'December 2, 2025 at 18:30 PM',
                likes: 11,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Marcus Rodriguez',
                        content: 'Hmm, not sure. Let me look this up and see if the plot matches.',
                        createdAt: 'December 3, 2025 at 08:00 AM',
                        likes: 4,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Marcus Rodriguez',
                        content: 'Actually, I think it might have been "Axiom\'s End" by Lindsay Ellis. Just found it! Thanks everyone!',
                        createdAt: 'December 3, 2025 at 09:15 AM',
                        likes: 8,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 15,
        communityId: 'forgotten',
        title: 'Historical fiction set during WWII - French resistance?',
        author: 'Elizabeth Morgan',
        content: 'I borrowed this from the library last year and forgot to write down the title! It was about a woman in the French Resistance during WWII. The writing was beautiful and there was a romance subplot. The cover had a woman in a coat walking down a street. Help!',
        createdAt: 'December 5, 2025 at 14:00 PM',
        modifiedAt: 'December 6, 2025 at 11:30 AM',
        views: 82,
        likes: 27,
        likedBy: [],
        comments: 19,
        replies: [
            {
                id: 1,
                author: 'Rachel Anderson',
                content: 'Could it be "The Nightingale" by Kristin Hannah? That\'s about two sisters in France during WWII.',
                createdAt: 'December 5, 2025 at 15:30 PM',
                modifiedAt: 'December 5, 2025 at 15:30 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Elizabeth Morgan',
                        content: 'YES! That\'s it! The Nightingale! Thank you so much! I\'ve been wanting to re-read it.',
                        createdAt: 'December 5, 2025 at 16:45 PM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Rachel Anderson',
                        content: 'Such a beautiful book! Have some tissues ready for the ending.',
                        createdAt: 'December 5, 2025 at 17:30 PM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'David Williams',
                content: 'If you liked The Nightingale, also try "All the Light We Cannot See" by Anthony Doerr!',
                createdAt: 'December 5, 2025 at 19:00 PM',
                modifiedAt: 'December 5, 2025 at 19:00 PM',
                likes: 18,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Elizabeth Morgan',
                        content: 'Thanks for the recommendation! Adding it to my list.',
                        createdAt: 'December 6, 2025 at 09:00 AM',
                        likes: 8,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Sophie Bennett',
                content: 'Also recommend "The Alice Network" by Kate Quinn - another excellent WWII book about female spies.',
                createdAt: 'December 6, 2025 at 10:15 AM',
                modifiedAt: 'December 6, 2025 at 10:15 AM',
                likes: 14,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 4,
                author: 'Michael Brown',
                content: '"The Book Thief" by Markus Zusak is also incredible if you haven\'t read it!',
                createdAt: 'December 6, 2025 at 11:00 AM',
                modifiedAt: 'December 6, 2025 at 11:00 AM',
                likes: 12,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 16,
        communityId: 'forgotten',
        title: 'Mystery book with an unreliable narrator - psychologist main character?',
        author: 'Jonathan Hayes',
        content: 'This is bugging me so much! I read it a few years ago. The main character was a psychologist or psychiatrist, and you find out they\'re unreliable partway through. There was a big twist at the end. I think the title had one or two words.',
        createdAt: 'December 8, 2025 at 10:00 AM',
        modifiedAt: 'December 9, 2025 at 15:20 PM',
        views: 94,
        likes: 31,
        likedBy: [],
        comments: 21,
        replies: [
            {
                id: 1,
                author: 'Laura Martinez',
                content: 'Is it "The Silent Patient" by Alex Michaelides? The main character is a psychotherapist!',
                createdAt: 'December 8, 2025 at 11:30 AM',
                modifiedAt: 'December 8, 2025 at 11:30 AM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jonathan Hayes',
                        content: 'THAT\'S IT! The Silent Patient! The twist at the end was incredible. Thank you!',
                        createdAt: 'December 8, 2025 at 13:00 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amanda Scott',
                        content: 'That twist had my jaw on the floor! One of the best psychological thrillers I\'ve read.',
                        createdAt: 'December 8, 2025 at 14:30 PM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Christopher Lee',
                content: 'I was going to guess "Before I Go to Sleep" by S.J. Watson but looks like you found it!',
                createdAt: 'December 8, 2025 at 16:00 PM',
                modifiedAt: 'December 8, 2025 at 16:00 PM',
                likes: 10,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Victoria Green',
                        content: 'Before I Go to Sleep is also great though! Another unreliable narrator done well.',
                        createdAt: 'December 9, 2025 at 09:15 AM',
                        likes: 8,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Ryan Johnson',
                content: 'If you liked The Silent Patient, try "The Maidens" by the same author!',
                createdAt: 'December 9, 2025 at 14:00 PM',
                modifiedAt: 'December 9, 2025 at 14:00 PM',
                likes: 16,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 17,
        communityId: 'feedback',
        title: 'Search function not working properly on mobile',
        author: 'Richard Thompson',
        content: 'I\'ve been trying to search for books on my phone but the search bar doesn\'t seem to work correctly. When I type, it lags and sometimes clears my text. Is this a known issue? Using iPhone 13 with Safari.',
        createdAt: 'November 24, 2025 at 09:30 AM',
        modifiedAt: 'November 25, 2025 at 14:00 PM',
        views: 45,
        likes: 12,
        likedBy: [],
        comments: 10,
        replies: [
            {
                id: 1,
                author: 'Support Team',
                content: 'Thank you for reporting this issue! We\'re aware of the mobile search bug and our development team is working on a fix. It should be resolved in the next update.',
                createdAt: 'November 24, 2025 at 11:00 AM',
                modifiedAt: 'November 24, 2025 at 11:00 AM',
                likes: 15,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Richard Thompson',
                        content: 'Thanks for the quick response! Any ETA on the update?',
                        createdAt: 'November 24, 2025 at 13:30 PM',
                        likes: 6,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Support Team',
                        content: 'We\'re targeting end of this week for the mobile update. We\'ll post an announcement once it\'s live!',
                        createdAt: 'November 24, 2025 at 15:00 PM',
                        likes: 8,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Jessica Lee',
                content: 'I\'m having the same issue on Android! Glad to know it\'s being fixed.',
                createdAt: 'November 24, 2025 at 16:30 PM',
                modifiedAt: 'November 24, 2025 at 16:30 PM',
                likes: 9,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Support Team',
                content: 'Update: The mobile search fix has been deployed! Please clear your browser cache and try again. Let us know if you still experience issues.',
                createdAt: 'November 25, 2025 at 13:45 PM',
                modifiedAt: 'November 25, 2025 at 13:45 PM',
                likes: 18,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Richard Thompson',
                        content: 'Working perfectly now! Thanks for the fast fix!',
                        createdAt: 'November 25, 2025 at 14:00 PM',
                        likes: 7,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 18,
        communityId: 'feedback',
        title: 'Suggestion: Add a wishlist feature',
        author: 'Amy Rodriguez',
        content: 'It would be great if we could save books to a wishlist for future purchases! I often browse but don\'t buy right away, and it\'s hard to remember which books I wanted. Anyone else think this would be useful?',
        createdAt: 'November 30, 2025 at 10:15 AM',
        modifiedAt: 'December 1, 2025 at 16:30 PM',
        views: 78,
        likes: 42,
        likedBy: [],
        comments: 18,
        replies: [
            {
                id: 1,
                author: 'Mark Johnson',
                content: 'Yes! This would be so helpful. I always forget the titles I was interested in.',
                createdAt: 'November 30, 2025 at 12:00 PM',
                modifiedAt: 'November 30, 2025 at 12:00 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lisa Chen',
                        content: 'Same here! And maybe an option to share wishlists with friends?',
                        createdAt: 'November 30, 2025 at 14:30 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amy Rodriguez',
                        content: 'Shareable wishlists would be perfect for gift giving!',
                        createdAt: 'November 30, 2025 at 15:00 PM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Support Team',
                content: 'Great suggestion! We\'ve been getting a lot of requests for this feature. I\'m happy to share that a wishlist feature is currently in development and should be available early next year!',
                createdAt: 'December 1, 2025 at 09:00 AM',
                modifiedAt: 'December 1, 2025 at 09:00 AM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Amy Rodriguez',
                        content: 'That\'s awesome news! Can\'t wait for it to launch!',
                        createdAt: 'December 1, 2025 at 10:30 AM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Kevin Martinez',
                        content: 'Will there be email notifications when wishlist items go on sale?',
                        createdAt: 'December 1, 2025 at 12:00 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 3,
                        author: 'Support Team',
                        content: 'That\'s part of the plan! You\'ll be able to opt in for price drop notifications on wishlist items.',
                        createdAt: 'December 1, 2025 at 16:30 PM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 19,
        communityId: 'feedback',
        title: 'Issue with checkout process - payment not processing',
        author: 'Daniel Kim',
        content: 'I\'ve tried to complete my order three times today but keep getting an error at the payment screen. The page says "Payment processing failed" but doesn\'t give more details. Order number: #JH2025-4892',
        createdAt: 'December 4, 2025 at 11:45 AM',
        modifiedAt: 'December 4, 2025 at 17:00 PM',
        views: 32,
        likes: 8,
        likedBy: [],
        comments: 9,
        replies: [
            {
                id: 1,
                author: 'Support Team',
                content: 'I\'m sorry you\'re experiencing this issue! I\'ve looked into your order and it appears there may have been a temporary issue with our payment gateway. Could you try again now? If it still doesn\'t work, please DM me your account email.',
                createdAt: 'December 4, 2025 at 13:00 PM',
                modifiedAt: 'December 4, 2025 at 13:00 PM',
                likes: 10,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Daniel Kim',
                        content: 'Just tried again and it worked! Thank you for looking into it.',
                        createdAt: 'December 4, 2025 at 14:30 PM',
                        likes: 5,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Support Team',
                        content: 'Great to hear! Your order has been confirmed. You should receive a confirmation email shortly.',
                        createdAt: 'December 4, 2025 at 15:00 PM',
                        likes: 6,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Michelle Carter',
                content: 'I had the same problem yesterday but it resolved itself after a few hours.',
                createdAt: 'December 4, 2025 at 15:30 PM',
                modifiedAt: 'December 4, 2025 at 15:30 PM',
                likes: 7,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 3,
                author: 'Support Team',
                content: 'We apologize for the inconvenience. We\'ve implemented additional monitoring to catch these payment gateway issues faster.',
                createdAt: 'December 4, 2025 at 16:45 PM',
                modifiedAt: 'December 4, 2025 at 16:45 PM',
                likes: 9,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 20,
        communityId: 'feedback',
        title: 'Love the new forum feature!',
        author: 'Sarah Phillips',
        content: 'Just wanted to say how much I appreciate the new discussion forum! It\'s great to connect with other book lovers. The design is clean and easy to navigate. Well done, team!',
        createdAt: 'December 7, 2025 at 14:00 PM',
        modifiedAt: 'December 8, 2025 at 10:30 AM',
        views: 56,
        likes: 35,
        likedBy: [],
        comments: 15,
        replies: [
            {
                id: 1,
                author: 'Support Team',
                content: 'Thank you so much for the positive feedback! We\'re thrilled you\'re enjoying the forum. We have more community features planned for the future!',
                createdAt: 'December 7, 2025 at 15:30 PM',
                modifiedAt: 'December 7, 2025 at 15:30 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Phillips',
                        content: 'Can\'t wait to see what\'s next! Keep up the great work!',
                        createdAt: 'December 7, 2025 at 16:00 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Brian Wilson',
                content: 'Agreed! This forum has become my favorite part of the site. I\'ve discovered so many new books here.',
                createdAt: 'December 7, 2025 at 18:00 PM',
                modifiedAt: 'December 7, 2025 at 18:00 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Angela Davis',
                        content: 'Same! The book recommendation threads are gold.',
                        createdAt: 'December 8, 2025 at 09:00 AM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Thomas Green',
                        content: 'The community here is so friendly and helpful!',
                        createdAt: 'December 8, 2025 at 10:30 AM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Nicole Anderson',
                content: 'One small suggestion: could we get notification badges for new replies to our posts?',
                createdAt: 'December 8, 2025 at 09:45 AM',
                modifiedAt: 'December 8, 2025 at 09:45 AM',
                likes: 18,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 21,
        communityId: 'feedback',
        title: 'Book filter options could be improved',
        author: 'Christopher White',
        content: 'The current filter system is okay but it would be helpful to have more options like: filter by publication year, filter by page count, and the ability to exclude certain genres. Would make finding specific books much easier!',
        createdAt: 'December 10, 2025 at 11:00 AM',
        modifiedAt: 'December 11, 2025 at 14:45 PM',
        views: 61,
        likes: 28,
        likedBy: [],
        comments: 14,
        replies: [
            {
                id: 1,
                author: 'Patricia Brown',
                content: 'Yes! Filtering by page count would be super helpful. Sometimes I want a quick read under 300 pages.',
                createdAt: 'December 10, 2025 at 13:00 PM',
                modifiedAt: 'December 10, 2025 at 13:00 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Michael Torres',
                        content: 'And the opposite too - sometimes I want a long epic to dive into!',
                        createdAt: 'December 10, 2025 at 15:00 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Support Team',
                content: 'Thank you for the detailed feedback! We\'re working on enhancing our filter system. Publication year and page count filters are definitely on our roadmap. The exclude genres feature is interesting - I\'ll share this with the product team!',
                createdAt: 'December 10, 2025 at 16:30 PM',
                modifiedAt: 'December 10, 2025 at 16:30 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Christopher White',
                        content: 'Awesome! Thanks for considering these suggestions.',
                        createdAt: 'December 11, 2025 at 09:00 AM',
                        likes: 10,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jennifer Clark',
                        content: 'Would also love a "read status" filter to mark books as read/currently reading/want to read!',
                        createdAt: 'December 11, 2025 at 11:30 AM',
                        likes: 16,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Ryan Mitchell',
                content: 'Advanced search with multiple filter combinations would be a game changer!',
                createdAt: 'December 11, 2025 at 13:00 PM',
                modifiedAt: 'December 11, 2025 at 13:00 PM',
                likes: 14,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 22,
        communityId: 'students',
        title: 'Study group for psychology textbooks?',
        author: 'Emma Wilson',
        content: 'Anyone interested in forming a study group for psychology courses? I\'m taking PSY 101 and PSY 202 this semester. Would love to meet up weekly to go over material and prepare for exams!',
        createdAt: 'November 5, 2025 at 11:00 AM',
        modifiedAt: 'November 7, 2025 at 18:45 PM',
        views: 65,
        likes: 18,
        likedBy: [],
        comments: 22,
        replies: [
            {
                id: 1,
                author: 'Jason Park',
                content: 'I\'m in PSY 101! Would definitely be interested. What time works for you?',
                createdAt: 'November 5, 2025 at 13:30 PM',
                modifiedAt: 'November 5, 2025 at 13:30 PM',
                likes: 12,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emma Wilson',
                        content: 'How about Tuesday and Thursday evenings? Library study room?',
                        createdAt: 'November 5, 2025 at 15:00 PM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jason Park',
                        content: 'Perfect! I\'m free both days. Should we create a group chat?',
                        createdAt: 'November 5, 2025 at 16:30 PM',
                        likes: 6,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Maria Santos',
                content: 'Count me in! I\'m struggling with PSY 202, especially the neuroscience section.',
                createdAt: 'November 6, 2025 at 09:00 AM',
                modifiedAt: 'November 6, 2025 at 09:00 AM',
                likes: 10,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Kevin Chen',
                        content: 'I can help with neuroscience! That was my favorite part.',
                        createdAt: 'November 6, 2025 at 11:00 AM',
                        likes: 9,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Linda Brown',
                content: 'I\'m also interested! Are you using the Kalat textbook? I have study guides I can share.',
                createdAt: 'November 7, 2025 at 14:00 PM',
                modifiedAt: 'November 7, 2025 at 14:00 PM',
                likes: 14,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 4,
                author: 'Emma Wilson',
                content: 'Great response everyone! I created a Discord server. DM me for the invite link!',
                createdAt: 'November 7, 2025 at 18:30 PM',
                modifiedAt: 'November 7, 2025 at 18:30 PM',
                likes: 15,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 23,
        communityId: 'students',
        title: 'Best textbooks for Computer Science majors?',
        author: 'Alex Turner',
        content: 'Starting CS next semester and want to get ahead. What are the must-have textbooks or resources you\'d recommend? Looking for books on algorithms, data structures, and programming fundamentals.',
        createdAt: 'November 18, 2025 at 10:00 AM',
        modifiedAt: 'November 19, 2025 at 15:30 PM',
        views: 89,
        likes: 34,
        likedBy: [],
        comments: 19,
        replies: [
            {
                id: 1,
                author: 'David Kim',
                content: '"Introduction to Algorithms" (CLRS) is the gold standard. Dense but comprehensive. Also "Clean Code" by Robert Martin for best practices.',
                createdAt: 'November 18, 2025 at 11:30 AM',
                modifiedAt: 'November 18, 2025 at 11:30 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Lee',
                        content: 'CLRS is great but super heavy. Maybe start with "Grokking Algorithms" for a gentler intro?',
                        createdAt: 'November 18, 2025 at 13:00 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Alex Turner',
                        content: 'Thanks! I\'ll check out Grokking Algorithms first then move to CLRS.',
                        createdAt: 'November 18, 2025 at 14:30 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Sophie Martinez',
                content: 'Don\'t forget "Structure and Interpretation of Computer Programs" (SICP)! It\'s free online and teaches fundamental concepts really well.',
                createdAt: 'November 18, 2025 at 16:00 PM',
                modifiedAt: 'November 18, 2025 at 16:00 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Michael Zhang',
                        content: 'SICP is excellent but uses Scheme. Make sure you\'re comfortable with functional programming.',
                        createdAt: 'November 19, 2025 at 09:00 AM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sophie Martinez',
                        content: 'Good point! But learning a different paradigm early on is super valuable.',
                        createdAt: 'November 19, 2025 at 10:30 AM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Brandon Cooper',
                content: 'For data structures, "Data Structures and Algorithms in Java" by Goodrich is what we used in class. Very clear explanations.',
                createdAt: 'November 19, 2025 at 13:00 PM',
                modifiedAt: 'November 19, 2025 at 13:00 PM',
                likes: 19,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Alex Turner',
                        content: 'I\'m planning to focus on Python and Java, so this sounds perfect!',
                        createdAt: 'November 19, 2025 at 15:30 PM',
                        likes: 10,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 24,
        communityId: 'students',
        title: 'How do you take effective study notes?',
        author: 'Jennifer Adams',
        content: 'I feel like I\'m writing down everything the professor says but when exam time comes, my notes are a mess. What note-taking strategies actually work for you?',
        createdAt: 'November 22, 2025 at 09:30 AM',
        modifiedAt: 'November 23, 2025 at 14:20 PM',
        views: 102,
        likes: 41,
        likedBy: [],
        comments: 25,
        replies: [
            {
                id: 1,
                author: 'Thomas Wright',
                content: 'Cornell Method changed my life! Divide your page into sections: notes, cues, and summary. Forces you to organize while taking notes.',
                createdAt: 'November 22, 2025 at 11:00 AM',
                modifiedAt: 'November 22, 2025 at 11:00 AM',
                likes: 32,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Adams',
                        content: 'I\'ve heard of this! Do you do it by hand or digitally?',
                        createdAt: 'November 22, 2025 at 13:00 PM',
                        likes: 14,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Thomas Wright',
                        content: 'By hand for lectures, then I type up summaries later. Writing helps memory retention.',
                        createdAt: 'November 22, 2025 at 14:30 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Amanda Foster',
                content: 'I use mind maps for complex topics! Visual connections help me understand relationships between concepts better than linear notes.',
                createdAt: 'November 22, 2025 at 15:30 PM',
                modifiedAt: 'November 22, 2025 at 15:30 PM',
                likes: 26,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Carlos Rivera',
                        content: 'What tool do you use for mind mapping? Looking for something digital.',
                        createdAt: 'November 23, 2025 at 09:00 AM',
                        likes: 12,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amanda Foster',
                        content: 'I use MindMeister but Notion also has good templates. Both have free student plans!',
                        createdAt: 'November 23, 2025 at 10:30 AM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Lisa Chen',
                content: 'Record lectures (with permission!) and listen back at 1.5x speed while reviewing your notes. Helps fill in gaps.',
                createdAt: 'November 23, 2025 at 12:00 PM',
                modifiedAt: 'November 23, 2025 at 12:00 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 25,
        communityId: 'students',
        title: 'Cheapest places to buy/rent textbooks?',
        author: 'Marcus Johnson',
        content: 'My textbook list for next semester is over $600! Where do you all find affordable textbooks? Need to save money wherever I can.',
        createdAt: 'November 26, 2025 at 13:00 PM',
        modifiedAt: 'November 27, 2025 at 16:45 PM',
        views: 118,
        likes: 52,
        likedBy: [],
        comments: 28,
        replies: [
            {
                id: 1,
                author: 'Sarah Johnson',
                content: 'Check if your library has course reserves! I got through entire semesters by scanning chapters instead of buying books.',
                createdAt: 'November 26, 2025 at 14:30 PM',
                modifiedAt: 'November 26, 2025 at 14:30 PM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Marcus Johnson',
                        content: 'Didn\'t even think of this! Just checked and they have 3 of my books. Thanks!',
                        createdAt: 'November 26, 2025 at 16:00 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Kevin Wright',
                        content: 'Pro tip: library scanner apps make this even easier. Can scan directly to PDF.',
                        createdAt: 'November 26, 2025 at 17:30 PM',
                        likes: 24,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Victoria Lopez',
                content: 'I rent from Chegg and Amazon. Usually 50-70% cheaper than buying new. Just make sure to return on time!',
                createdAt: 'November 26, 2025 at 18:00 PM',
                modifiedAt: 'November 26, 2025 at 18:00 PM',
                likes: 30,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Daniel Park',
                        content: 'Also check BigWords.com - it compares prices across different rental sites.',
                        createdAt: 'November 27, 2025 at 09:00 AM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Jake Martinez',
                content: 'Look for international editions on AbeBooks. Same content, way cheaper. Just different cover.',
                createdAt: 'November 27, 2025 at 10:30 AM',
                modifiedAt: 'November 27, 2025 at 10:30 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Green',
                        content: 'Be careful with these - sometimes page numbers don\'t match which can be confusing for homework.',
                        createdAt: 'November 27, 2025 at 12:00 PM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jake Martinez',
                        content: 'Good point! I always double-check with classmates about chapter content.',
                        createdAt: 'November 27, 2025 at 14:00 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 4,
                author: 'Michelle Carter',
                content: 'Campus Facebook groups often have students selling used textbooks super cheap. Got mine for $20-30 each!',
                createdAt: 'November 27, 2025 at 15:30 PM',
                modifiedAt: 'November 27, 2025 at 15:30 PM',
                likes: 34,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 26,
        communityId: 'students',
        title: 'Best study spots on campus?',
        author: 'Olivia Turner',
        content: 'The main library is always packed. Where do you all go to study when you need a quiet place? Looking for hidden gems!',
        createdAt: 'December 1, 2025 at 11:00 AM',
        modifiedAt: 'December 2, 2025 at 13:30 PM',
        views: 74,
        likes: 29,
        likedBy: [],
        comments: 20,
        replies: [
            {
                id: 1,
                author: 'Nathan Scott',
                content: 'Third floor of the engineering building has empty study lounges after 5pm. Super quiet and great views!',
                createdAt: 'December 1, 2025 at 12:30 PM',
                modifiedAt: 'December 1, 2025 at 12:30 PM',
                likes: 24,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Olivia Turner',
                        content: 'Thanks! Can non-engineering students access it?',
                        createdAt: 'December 1, 2025 at 14:00 PM',
                        likes: 10,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Nathan Scott',
                        content: 'Yep! It\'s open to all students. Just need your student ID to get in.',
                        createdAt: 'December 1, 2025 at 15:30 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Hannah White',
                content: 'Student union has private study rooms you can book. They\'re great for group projects!',
                createdAt: 'December 1, 2025 at 16:00 PM',
                modifiedAt: 'December 1, 2025 at 16:00 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Chris Anderson',
                        content: 'How far in advance can you book them? Always seem to be taken when I check.',
                        createdAt: 'December 2, 2025 at 09:00 AM',
                        likes: 8,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Hannah White',
                        content: 'You can book 48 hours in advance. Book Sunday night for Tuesday/Wednesday!',
                        createdAt: 'December 2, 2025 at 10:30 AM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Benjamin Clark',
                content: 'If weather\'s nice, the outdoor tables by the science building are surprisingly peaceful. Bring headphones though.',
                createdAt: 'December 2, 2025 at 11:45 AM',
                modifiedAt: 'December 2, 2025 at 11:45 AM',
                likes: 16,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 27,
        communityId: 'educators',
        title: 'Best books for teaching 8th grade English?',
        author: 'Catherine Moore',
        content: 'I\'m planning my curriculum for next semester and want to include more engaging contemporary literature. What books have worked well with your middle school students? Looking for diverse voices and relatable themes.',
        createdAt: 'November 21, 2025 at 10:00 AM',
        modifiedAt: 'November 22, 2025 at 14:30 PM',
        views: 67,
        likes: 28,
        likedBy: [],
        comments: 16,
        replies: [
            {
                id: 1,
                author: 'Robert Williams',
                content: '"The Hate U Give" by Angie Thomas was incredibly impactful with my students. Generated amazing discussions about social justice and identity.',
                createdAt: 'November 21, 2025 at 11:30 AM',
                modifiedAt: 'November 21, 2025 at 11:30 AM',
                likes: 24,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Catherine Moore',
                        content: 'I\'ve been considering this one! Did you have parent permission forms for the mature content?',
                        createdAt: 'November 21, 2025 at 13:00 PM',
                        likes: 12,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Robert Williams',
                        content: 'Yes, I sent home a letter explaining themes and offered alternative options. Only had 2 opt-outs.',
                        createdAt: 'November 21, 2025 at 14:30 PM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Maria Garcia',
                content: '"Ghost" by Jason Reynolds is perfect for reluctant readers. Short chapters, accessible language, but deals with real issues.',
                createdAt: 'November 21, 2025 at 16:00 PM',
                modifiedAt: 'November 21, 2025 at 16:00 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Davis',
                        content: 'The whole Track series by Reynolds is gold! My students loved "Patina" too.',
                        createdAt: 'November 22, 2025 at 09:00 AM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Steven Harris',
                content: '"Long Way Down" by Jason Reynolds works great. The verse format makes it accessible and it\'s a powerful story about gun violence.',
                createdAt: 'November 22, 2025 at 10:30 AM',
                modifiedAt: 'November 22, 2025 at 10:30 AM',
                likes: 18,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Catherine Moore',
                        content: 'Thanks everyone! I\'m definitely adding some Reynolds to my list. His writing resonates with this age group.',
                        createdAt: 'November 22, 2025 at 14:30 PM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 28,
        communityId: 'educators',
        title: 'Strategies for teaching close reading skills?',
        author: 'Patricia Miller',
        content: 'My high school students struggle with text analysis and evidence-based writing. What strategies have you found effective for teaching close reading? Looking for practical classroom activities.',
        createdAt: 'November 25, 2025 at 09:00 AM',
        modifiedAt: 'November 26, 2025 at 16:00 PM',
        views: 81,
        likes: 35,
        likedBy: [],
        comments: 19,
        replies: [
            {
                id: 1,
                author: 'Michael Thompson',
                content: 'I use the "Color Code" method - students highlight different literary devices in different colors. Makes patterns visible and helps them see author\'s craft.',
                createdAt: 'November 25, 2025 at 10:30 AM',
                modifiedAt: 'November 25, 2025 at 10:30 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Patricia Miller',
                        content: 'Love this! Do you provide a key or let them develop their own system?',
                        createdAt: 'November 25, 2025 at 12:00 PM',
                        likes: 14,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Michael Thompson',
                        content: 'I give them a basic key (imagery=yellow, symbolism=green, etc.) but they can add their own categories.',
                        createdAt: 'November 25, 2025 at 13:30 PM',
                        likes: 16,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Linda Chen',
                content: 'Think-alouds are incredibly powerful. Model your thinking process while reading - show them how you notice details, make connections, ask questions.',
                createdAt: 'November 25, 2025 at 15:00 PM',
                modifiedAt: 'November 25, 2025 at 15:00 PM',
                likes: 30,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Anderson',
                        content: 'I combine this with annotation! Students see me annotate while thinking aloud, then practice themselves.',
                        createdAt: 'November 26, 2025 at 09:00 AM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Linda Chen',
                        content: 'Yes! And peer annotation sharing helps them see different interpretations.',
                        createdAt: 'November 26, 2025 at 10:30 AM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'David Park',
                content: 'Start with shorter texts - poems or short stories. Build the skill before tackling novels. I use "Notice & Note" signposts.',
                createdAt: 'November 26, 2025 at 13:00 PM',
                modifiedAt: 'November 26, 2025 at 13:00 PM',
                likes: 25,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 4,
                author: 'Amanda Wilson',
                content: 'Collaborative annotations on digital texts work well! I use Kami or Perusall. Students can see each other\'s thinking.',
                createdAt: 'November 26, 2025 at 15:30 PM',
                modifiedAt: 'November 26, 2025 at 15:30 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 29,
        communityId: 'educators',
        title: 'Engaging reluctant readers - what actually works?',
        author: 'James Cooper',
        content: 'I have several students who claim they hate reading. Looking for strategies that have genuinely worked to change attitudes. What\'s been successful in your classroom?',
        createdAt: 'November 28, 2025 at 11:00 AM',
        modifiedAt: 'November 29, 2025 at 13:45 PM',
        views: 95,
        likes: 42,
        likedBy: [],
        comments: 22,
        replies: [
            {
                id: 1,
                author: 'Victoria Lopez',
                content: 'Choice is huge! I let students pick from a curated list rather than whole-class novels. Engagement went way up.',
                createdAt: 'November 28, 2025 at 12:30 PM',
                modifiedAt: 'November 28, 2025 at 12:30 PM',
                likes: 35,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'James Cooper',
                        content: 'How do you manage discussions when everyone\'s reading different books?',
                        createdAt: 'November 28, 2025 at 14:00 PM',
                        likes: 16,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Victoria Lopez',
                        content: 'Book talks! Students present their books to the class. Also small group discussions by theme rather than specific book.',
                        createdAt: 'November 28, 2025 at 15:30 PM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Kevin Zhang',
                content: 'Graphic novels and manga opened doors for my reluctant readers. "They Called Us Enemy" by George Takei was a game-changer.',
                createdAt: 'November 28, 2025 at 17:00 PM',
                modifiedAt: 'November 28, 2025 at 17:00 PM',
                likes: 32,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Johnson',
                        content: 'Yes! And "March" trilogy for teaching history. Visual literacy is still literacy!',
                        createdAt: 'November 29, 2025 at 09:00 AM',
                        likes: 20,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Michelle Carter',
                content: 'Audiobooks with physical copies. Let them follow along while listening. Removes the decoding barrier so they can focus on comprehension.',
                createdAt: 'November 29, 2025 at 10:30 AM',
                modifiedAt: 'November 29, 2025 at 10:30 AM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Thomas Wright',
                        content: 'This especially helps students with learning disabilities. Game changer for accessibility.',
                        createdAt: 'November 29, 2025 at 12:00 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'James Cooper',
                        content: 'Great suggestions everyone! I\'m going to implement several of these strategies.',
                        createdAt: 'November 29, 2025 at 13:45 PM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 30,
        communityId: 'educators',
        title: 'Book club format in the classroom?',
        author: 'Elizabeth Morgan',
        content: 'Thinking about implementing literature circles/book clubs next semester. For those who\'ve done this - how do you structure it? What roles do students take? How often do groups meet?',
        createdAt: 'December 3, 2025 at 10:00 AM',
        modifiedAt: 'December 4, 2025 at 15:30 PM',
        views: 72,
        likes: 31,
        likedBy: [],
        comments: 17,
        replies: [
            {
                id: 1,
                author: 'Brandon Lee',
                content: 'I use 5 rotating roles: Discussion Director, Literary Luminary, Connector, Illustrator, and Vocabulary Enricher. Students switch roles each meeting.',
                createdAt: 'December 3, 2025 at 11:30 AM',
                modifiedAt: 'December 3, 2025 at 11:30 AM',
                likes: 26,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Elizabeth Morgan',
                        content: 'How long does each role take to complete? Do you give them prep time?',
                        createdAt: 'December 3, 2025 at 13:00 PM',
                        likes: 12,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Brandon Lee',
                        content: 'They prep at home while reading. Each role takes about 10-15 minutes during the meeting.',
                        createdAt: 'December 3, 2025 at 14:30 PM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Nicole Anderson',
                content: 'I do book clubs every Friday. Groups meet for 30-40 minutes. I rotate between groups to check in and facilitate.',
                createdAt: 'December 3, 2025 at 16:00 PM',
                modifiedAt: 'December 3, 2025 at 16:00 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophia Martinez',
                        content: 'Do you assess their discussions? If so, how?',
                        createdAt: 'December 4, 2025 at 09:00 AM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Nicole Anderson',
                        content: 'I use a discussion rubric focusing on preparation, participation, and textual evidence. Students also do self-reflections.',
                        createdAt: 'December 4, 2025 at 10:30 AM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Christopher White',
                content: 'Pro tip: model book club discussions first! Do a fishbowl activity so they see what quality discussion looks like.',
                createdAt: 'December 4, 2025 at 13:00 PM',
                modifiedAt: 'December 4, 2025 at 13:00 PM',
                likes: 24,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 31,
        communityId: 'educators',
        title: 'Resources for teaching diverse literature?',
        author: 'Marcus Rodriguez',
        content: 'Working to diversify my classroom library and curriculum. Looking for recommendations for books by and about BIPOC, LGBTQ+, and disabled authors/characters. Also any good resource lists?',
        createdAt: 'December 6, 2025 at 09:30 AM',
        modifiedAt: 'December 7, 2025 at 14:00 PM',
        views: 88,
        likes: 40,
        likedBy: [],
        comments: 21,
        replies: [
            {
                id: 1,
                author: 'Angela Davis',
                content: 'We Need Diverse Books organization has excellent curated lists by age and identity. Also check out #DisabilityLit on Twitter for disability rep.',
                createdAt: 'December 6, 2025 at 11:00 AM',
                modifiedAt: 'December 6, 2025 at 11:00 AM',
                likes: 32,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Marcus Rodriguez',
                        content: 'Thanks! Just found their website. This is exactly what I needed.',
                        createdAt: 'December 6, 2025 at 13:00 PM',
                        likes: 16,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Rachel Green',
                        content: 'Also the American Library Association\'s Rainbow Book List for LGBTQ+ titles!',
                        createdAt: 'December 6, 2025 at 14:30 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Daniel Kim',
                content: 'Some favorites: "The Poet X" by Elizabeth Acevedo, "Felix Ever After" by Kacen Callender, "A Very Large Expanse of Sea" by Tahereh Mafi.',
                createdAt: 'December 6, 2025 at 16:00 PM',
                modifiedAt: 'December 6, 2025 at 16:00 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Laura Martinez',
                        content: 'Add "Stamped: Racism, Antiracism, and You" by Jason Reynolds and Ibram X. Kendi. Essential reading.',
                        createdAt: 'December 7, 2025 at 09:00 AM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Hannah Scott',
                content: 'Don\'t forget to include books about immigration experiences. "Inside Out and Back Again" and "The Arrival" are powerful.',
                createdAt: 'December 7, 2025 at 11:00 AM',
                modifiedAt: 'December 7, 2025 at 11:00 AM',
                likes: 24,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Marcus Rodriguez',
                        content: 'Excellent suggestions all around! Building my purchase list now. Thank you everyone!',
                        createdAt: 'December 7, 2025 at 14:00 PM',
                        likes: 20,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 32,
        communityId: 'quotes',
        title: 'What\'s your favorite opening line from a book?',
        author: 'Sophie Bennett',
        content: '"It was a bright cold day in April, and the clocks were striking thirteen." - 1984 by George Orwell. This line immediately sets the dystopian tone and has stayed with me for years. What opening lines have captivated you?',
        createdAt: 'November 20, 2025 at 09:00 AM',
        modifiedAt: 'November 21, 2025 at 13:30 PM',
        views: 108,
        likes: 48,
        likedBy: [],
        comments: 26,
        replies: [
            {
                id: 1,
                author: 'William Turner',
                content: '"Call me Ishmael." - Moby Dick. So simple yet so powerful. It\'s an invitation into the story.',
                createdAt: 'November 20, 2025 at 10:30 AM',
                modifiedAt: 'November 20, 2025 at 10:30 AM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emma Clarke',
                        content: 'The brevity is what makes it iconic! Three words that launched one of literature\'s greatest adventures.',
                        createdAt: 'November 20, 2025 at 12:00 PM',
                        likes: 22,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Lucas Martinez',
                        content: 'I love how it\'s both formal and informal at the same time. Perfect narrator voice.',
                        createdAt: 'November 20, 2025 at 13:30 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Rachel Green',
                content: '"It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife." - Pride and Prejudice. The irony is just *chef\'s kiss*',
                createdAt: 'November 20, 2025 at 15:00 PM',
                modifiedAt: 'November 20, 2025 at 15:00 PM',
                likes: 42,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Oliver Scott',
                        content: 'Austen\'s wit in one sentence! Sets up the entire social commentary of the novel.',
                        createdAt: 'November 21, 2025 at 09:00 AM',
                        likes: 24,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'James Wilson',
                content: '"The man in black fled across the desert, and the gunslinger followed." - The Gunslinger. Instant mystery and movement.',
                createdAt: 'November 21, 2025 at 10:30 AM',
                modifiedAt: 'November 21, 2025 at 10:30 AM',
                likes: 35,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophie Bennett',
                        content: 'Stephen King knows how to hook readers! You immediately want to know who these people are.',
                        createdAt: 'November 21, 2025 at 13:30 PM',
                        likes: 20,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 33,
        communityId: 'quotes',
        title: 'Quote that changed your perspective on life',
        author: 'Daniel Park',
        content: '"So we beat on, boats against the current, borne back ceaselessly into the past." - The Great Gatsby. This line about the impossibility of recapturing the past really hit me during a difficult time. Share quotes that shifted your worldview!',
        createdAt: 'November 23, 2025 at 11:00 AM',
        modifiedAt: 'November 24, 2025 at 15:45 PM',
        views: 126,
        likes: 58,
        likedBy: [],
        comments: 31,
        replies: [
            {
                id: 1,
                author: 'Victoria Chen',
                content: '"We accept the love we think we deserve." - The Perks of Being a Wallflower. This made me realize I was settling in relationships.',
                createdAt: 'November 23, 2025 at 13:00 PM',
                modifiedAt: 'November 23, 2025 at 13:00 PM',
                likes: 52,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Amanda Foster',
                        content: 'This quote is so powerful. It helped me understand my own self-worth issues.',
                        createdAt: 'November 23, 2025 at 15:00 PM',
                        likes: 28,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Kevin Wright',
                        content: 'Chbosky has a gift for capturing complex emotional truths in simple sentences.',
                        createdAt: 'November 23, 2025 at 16:30 PM',
                        likes: 24,
                        likedBy: []
                    },
                    {
                        id: 3,
                        author: 'Victoria Chen',
                        content: 'It\'s been years and this quote still guides me when making decisions about relationships.',
                        createdAt: 'November 24, 2025 at 09:00 AM',
                        likes: 20,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Marcus Johnson',
                content: '"It does not do to dwell on dreams and forget to live." - Harry Potter. Reminded me to be present instead of always planning for the future.',
                createdAt: 'November 23, 2025 at 18:00 PM',
                modifiedAt: 'November 23, 2025 at 18:00 PM',
                likes: 45,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Lopez',
                        content: 'Dumbledore\'s wisdom is underrated! This is such important advice for anxious overthinkers.',
                        createdAt: 'November 24, 2025 at 10:30 AM',
                        likes: 26,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Nina Rodriguez',
                content: '"Everything was beautiful and nothing hurt." - Slaughterhouse-Five. Dark yet somehow comforting about accepting life as it is.',
                createdAt: 'November 24, 2025 at 13:00 PM',
                modifiedAt: 'November 24, 2025 at 13:00 PM',
                likes: 40,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 34,
        communityId: 'quotes',
        title: 'Poetry lines that you carry with you',
        author: 'Isabella Morgan',
        content: '"I am not afraid of storms, for I am learning how to sail my ship." - Little Women by Louisa May Alcott. This has been my mantra through tough times. What poetry or poetic prose lives in your heart?',
        createdAt: 'November 27, 2025 at 10:30 AM',
        modifiedAt: 'November 28, 2025 at 14:00 PM',
        views: 92,
        likes: 41,
        likedBy: [],
        comments: 23,
        replies: [
            {
                id: 1,
                author: 'Christopher Lee',
                content: '"Do I dare disturb the universe?" - The Love Song of J. Alfred Prufrock by T.S. Eliot. About finding courage to make waves.',
                createdAt: 'November 27, 2025 at 12:00 PM',
                modifiedAt: 'November 27, 2025 at 12:00 PM',
                likes: 34,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Anderson',
                        content: 'This whole poem is incredible but that line is so powerful. It\'s about overcoming self-doubt.',
                        createdAt: 'November 27, 2025 at 14:30 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Isabella Morgan',
                        content: 'Eliot captures existential anxiety so perfectly. This line asks the question we all face.',
                        createdAt: 'November 27, 2025 at 16:00 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Maya Rodriguez',
                content: '"Still I rise." - Maya Angelou. Just these three words contain so much strength and resilience.',
                createdAt: 'November 27, 2025 at 18:00 PM',
                modifiedAt: 'November 27, 2025 at 18:00 PM',
                likes: 48,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Brandon Cooper',
                        content: 'The entire poem is fire, but the repetition of "I rise" is just devastating in the best way.',
                        createdAt: 'November 28, 2025 at 09:00 AM',
                        likes: 25,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Lisa Chen',
                        content: 'I have this tattooed. Maya Angelou\'s words saved me during depression.',
                        createdAt: 'November 28, 2025 at 11:00 AM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Thomas Wright',
                content: '"Two roads diverged in a wood, and I— I took the one less traveled by, And that has made all the difference." - Robert Frost',
                createdAt: 'November 28, 2025 at 13:00 PM',
                modifiedAt: 'November 28, 2025 at 13:00 PM',
                likes: 36,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 35,
        communityId: 'quotes',
        title: 'Best quotes about reading and books',
        author: 'Jennifer Adams',
        content: '"A reader lives a thousand lives before he dies. The man who never reads lives only one." - George R.R. Martin. As a lifelong reader, this resonates deeply. Share your favorite quotes about the power of reading!',
        createdAt: 'December 1, 2025 at 09:00 AM',
        modifiedAt: 'December 2, 2025 at 11:30 AM',
        views: 114,
        likes: 55,
        likedBy: [],
        comments: 28,
        replies: [
            {
                id: 1,
                author: 'Michael Zhang',
                content: '"Books are a uniquely portable magic." - Stephen King. Simple but perfectly captures what books mean to us.',
                createdAt: 'December 1, 2025 at 10:30 AM',
                modifiedAt: 'December 1, 2025 at 10:30 AM',
                likes: 46,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophia Martinez',
                        content: 'I love this one! You can carry entire worlds in your backpack.',
                        createdAt: 'December 1, 2025 at 12:00 PM',
                        likes: 24,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Jennifer Adams',
                        content: 'King understands that books are portals. Wherever you are, you can escape into another reality.',
                        createdAt: 'December 1, 2025 at 13:30 PM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Emily Foster',
                content: '"There is no friend as loyal as a book." - Ernest Hemingway. Books have been there for me when people weren\'t.',
                createdAt: 'December 1, 2025 at 15:00 PM',
                modifiedAt: 'December 1, 2025 at 15:00 PM',
                likes: 50,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'David Brown',
                        content: 'This! Books never judge, never leave, and are always there when you need them.',
                        createdAt: 'December 1, 2025 at 17:00 PM',
                        likes: 28,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Hannah Scott',
                content: '"You can never get a cup of tea large enough or a book long enough to suit me." - C.S. Lewis. Mood.',
                createdAt: 'December 2, 2025 at 09:00 AM',
                modifiedAt: 'December 2, 2025 at 09:00 AM',
                likes: 42,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Lucas Green',
                        content: 'Lewis gets it! That feeling when you don\'t want a good book to end.',
                        createdAt: 'December 2, 2025 at 10:30 AM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amanda White',
                        content: 'Replace tea with coffee and this is literally my life motto 😊',
                        createdAt: 'December 2, 2025 at 11:30 AM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 4,
                author: 'Ryan Mitchell',
                content: '"The only thing you absolutely have to know is the location of the library." - Albert Einstein. Wise words!',
                createdAt: 'December 2, 2025 at 11:00 AM',
                modifiedAt: 'December 2, 2025 at 11:00 AM',
                likes: 38,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 36,
        communityId: 'quotes',
        title: 'Beautiful prose that stopped you in your tracks',
        author: 'Olivia Turner',
        content: '"He was going to live forever, or die in the attempt." - Catch-22 by Joseph Heller. The absurdist humor mixed with profound truth about the human condition. What passages have made you pause and reread?',
        createdAt: 'December 5, 2025 at 11:00 AM',
        modifiedAt: 'December 6, 2025 at 14:30 PM',
        views: 85,
        likes: 39,
        likedBy: [],
        comments: 20,
        replies: [
            {
                id: 1,
                author: 'Nathan Kim',
                content: '"Not all those who wander are lost." - Lord of the Rings. So much depth in five words about finding your own path.',
                createdAt: 'December 5, 2025 at 13:00 PM',
                modifiedAt: 'December 5, 2025 at 13:00 PM',
                likes: 42,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Victoria Green',
                        content: 'This became my travel motto! Gave me permission to explore without a rigid plan.',
                        createdAt: 'December 5, 2025 at 15:00 PM',
                        likes: 22,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Alex Rivera',
                        content: 'Tolkien packed so much wisdom into his world. This line is perfect for anyone questioning their journey.',
                        createdAt: 'December 5, 2025 at 16:30 PM',
                        likes: 20,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Benjamin Clark',
                content: '"It was the best of times, it was the worst of times..." - A Tale of Two Cities. The duality of existence in one breath.',
                createdAt: 'December 5, 2025 at 18:00 PM',
                modifiedAt: 'December 5, 2025 at 18:00 PM',
                likes: 35,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophia Anderson',
                        content: 'Dickens understood that life is full of contradictions. This opening is timeless.',
                        createdAt: 'December 6, 2025 at 09:00 AM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Grace Williams',
                content: '"I am no bird; and no net ensnares me." - Jane Eyre. Jane\'s declaration of independence is iconic.',
                createdAt: 'December 6, 2025 at 11:00 AM',
                modifiedAt: 'December 6, 2025 at 11:00 AM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Olivia Turner',
                        content: 'Charlotte Brontë created such a strong, independent character. This line shows Jane\'s fierce spirit.',
                        createdAt: 'December 6, 2025 at 14:30 PM',
                        likes: 24,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 37,
        communityId: 'writing',
        title: 'Sharing my first poem - "Autumn\'s Whisper"',
        author: 'Emily Foster',
        content: 'I\'ve been working on this poem for weeks and finally feel ready to share. It\'s about finding peace in change:\n\n"Leaves fall like memories,\nGolden, crimson, free—\nEach one a story told,\nIn whispers only I can see."\n\nAny feedback appreciated!',
        createdAt: 'November 19, 2025 at 14:00 PM',
        modifiedAt: 'November 20, 2025 at 16:30 PM',
        views: 78,
        likes: 34,
        likedBy: [],
        comments: 18,
        replies: [
            {
                id: 1,
                author: 'Marcus Johnson',
                content: 'Beautiful imagery! I love the metaphor of leaves as memories. The visual of "golden, crimson, free" really paints the autumn scene.',
                createdAt: 'November 19, 2025 at 15:30 PM',
                modifiedAt: 'November 19, 2025 at 15:30 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emily Foster',
                        content: 'Thank you! I was trying to capture that bittersweet feeling of letting go.',
                        createdAt: 'November 19, 2025 at 17:00 PM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Rachel Green',
                        content: 'The color imagery is striking! Maybe consider adding a sensory detail about the sound of leaves rustling?',
                        createdAt: 'November 19, 2025 at 18:30 PM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'David Kim',
                content: 'This gave me chills! The last line "whispers only I can see" is so intimate. It makes the reader feel like they\'re sharing a secret moment.',
                createdAt: 'November 20, 2025 at 09:00 AM',
                modifiedAt: 'November 20, 2025 at 09:00 AM',
                likes: 24,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emily Foster',
                        content: 'That\'s exactly the feeling I wanted to create! So glad it came through.',
                        createdAt: 'November 20, 2025 at 10:30 AM',
                        likes: 10,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Sophie Martinez',
                content: 'Love this! One small suggestion: consider experimenting with the rhythm in the third line. "Each one a story told" feels slightly rushed compared to the flowing pace of the other lines.',
                createdAt: 'November 20, 2025 at 13:00 PM',
                modifiedAt: 'November 20, 2025 at 13:00 PM',
                likes: 20,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emily Foster',
                        content: 'Good catch! I\'ll play with the meter there. Maybe "Each one a tale now told"?',
                        createdAt: 'November 20, 2025 at 15:00 PM',
                        likes: 14,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sophie Martinez',
                        content: 'Yes! That flows much better. The added syllable helps the rhythm.',
                        createdAt: 'November 20, 2025 at 16:30 PM',
                        likes: 11,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 38,
        communityId: 'writing',
        title: 'Feedback needed: Opening paragraph of my short story',
        author: 'Christopher Lee',
        content: 'Working on a sci-fi short story. Here\'s the opening:\n\n"The last star died on a Tuesday. Dr. Elena Martinez watched it flicker out on her monitor, a cosmic whimper that marked the end of everything. She should have felt something—terror, despair, the weight of witnessing the universe\'s final breath. Instead, she reached for her cold coffee and took a sip."\n\nToo dramatic? Not dramatic enough? Thoughts?',
        createdAt: 'November 24, 2025 at 11:00 AM',
        modifiedAt: 'November 25, 2025 at 14:45 PM',
        views: 95,
        likes: 42,
        likedBy: [],
        comments: 22,
        replies: [
            {
                id: 1,
                author: 'Victoria Lopez',
                content: 'This is brilliant! The contrast between the cosmic scale of the event and the mundane detail of cold coffee is perfect. It tells us so much about the character immediately.',
                createdAt: 'November 24, 2025 at 12:30 PM',
                modifiedAt: 'November 24, 2025 at 12:30 PM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Christopher Lee',
                        content: 'Thank you! I wanted to show how numbness sometimes comes with overwhelming events.',
                        createdAt: 'November 24, 2025 at 14:00 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Amanda White',
                        content: 'The cold coffee detail is so human. It grounds this massive cosmic event in reality.',
                        createdAt: 'November 24, 2025 at 15:30 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Nathan Scott',
                content: 'Love it! One thought: "cosmic whimper" might be too on-the-nose as a T.S. Eliot reference. Unless that\'s intentional?',
                createdAt: 'November 24, 2025 at 17:00 PM',
                modifiedAt: 'November 24, 2025 at 17:00 PM',
                likes: 26,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Christopher Lee',
                        content: 'It was intentional but you\'re right, it might be too obvious. Maybe "silent gasp" instead?',
                        createdAt: 'November 25, 2025 at 09:00 AM',
                        likes: 15,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Nathan Scott',
                        content: 'That works! Less literary reference, more original imagery.',
                        createdAt: 'November 25, 2025 at 10:30 AM',
                        likes: 12,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Lisa Chen',
                content: 'The pacing is excellent. First sentence hooks with impossible stakes, then you zoom in to the intimate, relatable detail. Please share more when you\'re ready!',
                createdAt: 'November 25, 2025 at 12:00 PM',
                modifiedAt: 'November 25, 2025 at 12:00 PM',
                likes: 30,
                likedBy: [],
                nestedReplies: []
            },
            {
                id: 4,
                author: 'Brandon Cooper',
                content: 'This is publication-ready! Have you considered submitting to sci-fi magazines? This would fit well in Clarkesworld or Lightspeed.',
                createdAt: 'November 25, 2025 at 14:00 PM',
                modifiedAt: 'November 25, 2025 at 14:00 PM',
                likes: 22,
                likedBy: [],
                nestedReplies: []
            }
        ]
    },
    {
        id: 39,
        communityId: 'writing',
        title: 'Writing prompts to beat creative block?',
        author: 'Sarah Johnson',
        content: 'I\'ve been staring at a blank page for three days. Need some fresh writing prompts to get unstuck! Anyone have prompts that worked for them? Looking for something unexpected and challenging.',
        createdAt: 'November 29, 2025 at 10:00 AM',
        modifiedAt: 'November 30, 2025 at 13:30 PM',
        views: 112,
        likes: 48,
        likedBy: [],
        comments: 26,
        replies: [
            {
                id: 1,
                author: 'Thomas Wright',
                content: 'Try this: "Write about the last person to leave Earth." Forces you to think about endings, loneliness, and what we leave behind.',
                createdAt: 'November 29, 2025 at 11:30 AM',
                modifiedAt: 'November 29, 2025 at 11:30 AM',
                likes: 40,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Johnson',
                        content: 'Oh this is good! Immediately got ideas flowing. Thank you!',
                        createdAt: 'November 29, 2025 at 13:00 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Kevin Wright',
                        content: 'This prompt gave me chills. The emotional weight is immediate.',
                        createdAt: 'November 29, 2025 at 14:30 PM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Maya Rodriguez',
                content: 'I like constraint prompts: "Tell a complete story in exactly 100 words." The limitation forces creativity and every word matters.',
                createdAt: 'November 29, 2025 at 16:00 PM',
                modifiedAt: 'November 29, 2025 at 16:00 PM',
                likes: 35,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Daniel Park',
                        content: 'Drabbles! These are great for practicing concise writing. Every sentence has to earn its place.',
                        createdAt: 'November 30, 2025 at 09:00 AM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Maya Rodriguez',
                        content: 'Exactly! And you can always expand the good ones into full stories later.',
                        createdAt: 'November 30, 2025 at 10:30 AM',
                        likes: 16,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Hannah Scott',
                content: 'Random word generator + emotion = gold. Pick a random object and an emotion, then connect them. "Umbrella + nostalgia" or "Compass + regret"',
                createdAt: 'November 30, 2025 at 11:30 AM',
                modifiedAt: 'November 30, 2025 at 11:30 AM',
                likes: 38,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sarah Johnson',
                        content: 'This is brilliant! Forces you to make unexpected connections. Trying "Mirror + anxiety" right now.',
                        createdAt: 'November 30, 2025 at 13:30 PM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 40,
        communityId: 'writing',
        title: 'How do you handle writer\'s block?',
        author: 'Jennifer Adams',
        content: 'I\'m 30,000 words into my novel and completely stuck. The story feels lifeless and I\'ve lost the spark. How do you push through when writing feels like pulling teeth? Do you force it or step away?',
        createdAt: 'December 3, 2025 at 09:00 AM',
        modifiedAt: 'December 4, 2025 at 15:00 PM',
        views: 128,
        likes: 56,
        likedBy: [],
        comments: 30,
        replies: [
            {
                id: 1,
                author: 'Michael Zhang',
                content: 'Step away for a bit, but stay engaged with the story. Read books in your genre, watch movies with similar themes. Let your subconscious work on it.',
                createdAt: 'December 3, 2025 at 10:30 AM',
                modifiedAt: 'December 3, 2025 at 10:30 AM',
                likes: 48,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Adams',
                        content: 'This is helpful. I\'ve been so focused on forcing words that I forgot to refill the creative well.',
                        createdAt: 'December 3, 2025 at 12:00 PM',
                        likes: 24,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Sophie Martinez',
                        content: 'Julia Cameron calls it "filling the well" in The Artist\'s Way. Input is just as important as output.',
                        createdAt: 'December 3, 2025 at 13:30 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 3,
                        author: 'Michael Zhang',
                        content: 'Exactly! Sometimes the block is your brain saying "I need more inspiration."',
                        createdAt: 'December 3, 2025 at 15:00 PM',
                        likes: 18,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Brandon Cooper',
                content: 'Try writing a "deleted scene" that won\'t make it into the book. Low stakes, no pressure, but keeps you in the story world.',
                createdAt: 'December 3, 2025 at 16:30 PM',
                modifiedAt: 'December 3, 2025 at 16:30 PM',
                likes: 42,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Emma Clarke',
                        content: 'This is genius! I do character interviews when I\'m stuck. What would they say about events in the story?',
                        createdAt: 'December 4, 2025 at 09:00 AM',
                        likes: 25,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Brandon Cooper',
                        content: 'Yes! Sometimes those exercises unlock things about the characters you didn\'t know.',
                        createdAt: 'December 4, 2025 at 10:30 AM',
                        likes: 22,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Victoria Chen',
                content: 'Controversial take: skip ahead to a scene you\'re excited about. You don\'t have to write linearly. Come back to the boring parts later when you have momentum.',
                createdAt: 'December 4, 2025 at 12:00 PM',
                modifiedAt: 'December 4, 2025 at 12:00 PM',
                likes: 50,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Jennifer Adams',
                        content: 'I needed to hear this! I\'ve been forcing myself to go in order. Maybe that\'s the problem.',
                        createdAt: 'December 4, 2025 at 15:00 PM',
                        likes: 28,
                        likedBy: []
                    }
                ]
            }
        ]
    },
    {
        id: 41,
        communityId: 'writing',
        title: 'What\'s your favorite writing technique or style?',
        author: 'Olivia Turner',
        content: 'I\'ve been experimenting with stream of consciousness lately and it\'s opened up my writing in unexpected ways. What techniques or styles do you love working with? Looking to try new approaches!',
        createdAt: 'December 7, 2025 at 11:00 AM',
        modifiedAt: 'December 8, 2025 at 14:30 PM',
        views: 86,
        likes: 38,
        likedBy: [],
        comments: 19,
        replies: [
            {
                id: 1,
                author: 'Nathan Kim',
                content: 'I love unreliable narrators! The challenge of revealing truth through an untrustworthy perspective is so satisfying when done well.',
                createdAt: 'December 7, 2025 at 12:30 PM',
                modifiedAt: 'December 7, 2025 at 12:30 PM',
                likes: 32,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Rachel Anderson',
                        content: 'The trick is planting clues without being obvious. Readers should feel smart when they figure it out.',
                        createdAt: 'December 7, 2025 at 14:00 PM',
                        likes: 18,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Nathan Kim',
                        content: 'Exactly! It\'s a tightrope walk between too obvious and too obscure.',
                        createdAt: 'December 7, 2025 at 15:30 PM',
                        likes: 15,
                        likedBy: []
                    }
                ]
            },
            {
                id: 2,
                author: 'Grace Williams',
                content: 'Epistolary format (letters, emails, texts) is underrated. It creates intimacy and lets you play with voice and perspective.',
                createdAt: 'December 7, 2025 at 17:00 PM',
                modifiedAt: 'December 7, 2025 at 17:00 PM',
                likes: 28,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'David Park',
                        content: 'I love this in contemporary fiction! Text message chains feel so authentic to modern communication.',
                        createdAt: 'December 8, 2025 at 09:00 AM',
                        likes: 16,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Olivia Turner',
                        content: 'Yes! And what\'s NOT said between messages can be just as powerful as what is.',
                        createdAt: 'December 8, 2025 at 10:30 AM',
                        likes: 14,
                        likedBy: []
                    }
                ]
            },
            {
                id: 3,
                author: 'Benjamin Clark',
                content: 'Second person POV when used well is incredible. It pulls the reader directly into the experience. "You walk into the room..." It\'s risky but powerful.',
                createdAt: 'December 8, 2025 at 12:00 PM',
                modifiedAt: 'December 8, 2025 at 12:00 PM',
                likes: 30,
                likedBy: [],
                nestedReplies: [
                    {
                        id: 1,
                        author: 'Sophia Anderson',
                        content: 'Italo Calvino\'s "If on a winter\'s night a traveler" is the masterclass in second person.',
                        createdAt: 'December 8, 2025 at 13:30 PM',
                        likes: 20,
                        likedBy: []
                    },
                    {
                        id: 2,
                        author: 'Benjamin Clark',
                        content: 'Absolutely! And "Bright Lights, Big City" by Jay McInerney. Second person can be hypnotic.',
                        createdAt: 'December 8, 2025 at 14:30 PM',
                        likes: 17,
                        likedBy: []
                    }
                ]
            }
        ]
    }
];
