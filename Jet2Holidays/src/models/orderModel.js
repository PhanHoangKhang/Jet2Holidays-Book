import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
{
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Book", 
                required: true
            },
            title: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1
            },
            image: {
                type: String
            }
        }
    ],

    shipping: {
        fullname: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone: {
            type: Number,
            required: true
        },
        address: {
            type: String,
            required: true
        }
    },

    payment: {
        method: {
            type: String,
            enum: ["Cash On Delivery", "VNPAY QR Code"],
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending"
        },
        vnpTxnRef: String
    },

    total: {
        type: Number,
        required: true,
        min: 0
    },
},
{
    timestamps: true
});

const Order = mongoose.model('order', orderSchema)

export default Order