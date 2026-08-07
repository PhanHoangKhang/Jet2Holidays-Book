import express from 'express'
import { itemReview, addReview, updateReview, deleteReview } from '../controllers/ratingController.js'
import { requireAuth } from '../middleware/auth.js'
import path from 'path'
import { fileURLToPath } from 'url'
import { upload } from '../middleware/upload.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Multer configuration for review image uploads
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, path.join(__dirname, '../uploads'))
//     },
//     filename: function (req, file, cb) {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//         cb(null, uniqueSuffix + path.extname(file.originalname))
//     }
// })

// const upload = multer({ 
//     storage: storage,
//     fileFilter: function (req, file, cb) {
//         // Accept images only
//         if (!file.mimetype.startsWith('image/')) {
//             return cb(new Error('Only image files are allowed!'), false)
//         }
//         cb(null, true)
//     }
// })

const ratingRouter = express.Router()

ratingRouter.get('/item/:id', itemReview)
ratingRouter.post('/item/:id', requireAuth, upload.single('image'), addReview)
ratingRouter.post('/item/:id/review/:reviewId', requireAuth, upload.single('image'), updateReview)
ratingRouter.delete('/item/:id/review/:reviewId', requireAuth, deleteReview)

export default ratingRouter
