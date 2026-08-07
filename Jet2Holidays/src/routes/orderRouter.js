import express from 'express'
import { getOrder, placeOrder } from '../controllers/shoppingController.js'
import dotenv from 'dotenv';
import Order from '../models/orderModel.js';

dotenv.config();

const orderRouter = express.Router()

orderRouter.get('/', getOrder)
orderRouter.post('/', placeOrder)
orderRouter.get("/payment/:orderId", async (req, res) => {
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    return res.status(404).send("Order not found");
  }

  const qrUrl = `https://img.vietqr.io/image/${process.env.VIETQR_BANK}-${process.env.VIETQR_ACCOUNT}-compact2.png
    ?amount=${order.total}
    &addInfo=ORDER_${order._id}
    &accountName=${encodeURIComponent(process.env.VIETQR_NAME)}`;

  res.render("payment", {
    order,
    qrUrl
  });
});

export default orderRouter