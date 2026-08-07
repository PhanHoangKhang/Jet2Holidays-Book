import express from 'express'
import { 
    getAccount, 
    getProduct, 
    addProduct, 
    deleteProduct, 
    toggleUserStatus, 
    deleteUser, 
    displayorder, 
    updateOrderStatus, 
    viewUserAccount,
    getForumManagement,
    archiveThread,
    unarchiveThread,
    archiveReply,
    unarchiveReply,
    archiveNestedReply,
    unarchiveNestedReply
} from '../controllers/adminController.js'
import { upload } from '../middleware/upload.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// // Multer configuration for book image uploads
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

const adminRouter = express.Router()

adminRouter.get('/', getProduct)

adminRouter.get('/account-manage', getAccount)

adminRouter.get('/account', (req, res) => {
    if (!req.session.user) {
        return res.redirect("/auth/login");
    }

    res.render('admin/adminAccount', {user: req.session.user})
})

adminRouter.get('/view-user-account/:id', viewUserAccount)

adminRouter.get('/orders', displayorder)

adminRouter.post('/orders/status/:id', updateOrderStatus)

// Add book route
adminRouter.post('/add-book', upload.single('image'), addProduct)

// Delete book route
adminRouter.delete('/delete-book/:id', deleteProduct)

// Toggle user account status (activate/deactivate)
adminRouter.put('/toggle-user-status', toggleUserStatus)

// Delete user account
adminRouter.delete('/delete-user/:email', deleteUser)

// Forum Management routes
adminRouter.get('/forum-manage', getForumManagement)

// Archive/Unarchive routes
adminRouter.put('/forum/archive/thread/:id', archiveThread)
adminRouter.put('/forum/unarchive/thread/:id', unarchiveThread)
adminRouter.put('/forum/archive/reply/:id', archiveReply)
adminRouter.put('/forum/unarchive/reply/:id', unarchiveReply)
adminRouter.put('/forum/archive/nested-reply/:id', archiveNestedReply)
adminRouter.put('/forum/unarchive/nested-reply/:id', unarchiveNestedReply)

export default adminRouter