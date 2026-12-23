import { json } from 'express'
import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js';


// Placing Order using COD Method
const placeOrder = async (req, res) => {
  try {

    console.log("BODY:", req.body);
    console.log("USER ID:", req.userId);

    const { items, amount, address } = req.body;
    const userId = req.userId;

    //  authentication check
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated"
      });
    }

    //  cart check
    if (!items || items.length === 0) {
      return res.json({ success: false, message: "Cart is empty" });
    }

    //  address check
    if (!address) {
      return res.json({ success: false, message: "Address required" });
    }

    //  create order
    const newOrder = new orderModel({
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now()
    });

    await newOrder.save();

    //  clear cart
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    return res.json({
      success: true,
      message: "Order Placed Successfully"
    });

  } catch (error) {
    console.log("ERROR:", error);
    return res.json({
      success: false,
      message: error.message
    });
  }
};




// Placing Order using Gpay Method
const placeOrderGpay = async (req, res) => {

}


// Placing Order using phonepae Method
const placeOrderphonepae = async (req, res) => {

}


// All Orders data for Admin Panel
const allOrders = async (req, res) => {

}


// User Order Data for Frontend
const userOrders = async (req, res) => {

}


// User Order status from Admin panel
const updateStatus = async (req, res) => {

}


export {placeOrder, placeOrderGpay, placeOrderphonepae, allOrders, userOrders, updateStatus}
