import express from 'express'
import { itemDisplay, getItem } from '../controllers/shoppingController.js';

const shoppingRouter = express.Router()

shoppingRouter.get('/', itemDisplay)
shoppingRouter.get("/item/:id", getItem);

export default shoppingRouter