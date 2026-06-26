const Cart = require("../models/Cart");
const {
    addOrUpdateItem,
    checkoutSummary,
    removeItem,
    getCart,
} = require("../controllers/cart.controller");

exports.addOrUpdateItem = async (
    req,
    res,
    next
) => {
    try {
        const {
            userId,
            productId,
            name,
            category,
            price,
            quantity,
        } = req.body;

        let cart = await Cart.findOne({
            userId,
        });

        if (!cart) {
            cart = await Cart.create({
                userId,
                items: [],
            });
        }

        const existingItem = cart.items.find(
            (item) =>
                item.productId === productId
        );

        if (existingItem) {
            existingItem.quantity = quantity;
            existingItem.price = price;
        } else {
            cart.items.push({
                productId,
                name,
                category,
                price,
                quantity,
            });
        }

        await cart.save();

        return res.status(200).json({
            success: true,
            cart,
        });
    } catch (error) {
        next(error);
    }
};

const {
    calculateDiscount,
} = require("../services/promotion.service");

exports.checkoutSummary = async (
    req,
    res,
    next
) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({
            userId,
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        let subtotal = 0;

        const categories = new Set();

        cart.items.forEach((item) => {
            subtotal +=
                item.price * item.quantity;

            categories.add(item.category);
        });

        const discount =
            calculateDiscount(
                subtotal,
                categories.size
            );

        const finalAmount =
            subtotal - discount;

        res.json({
            subtotal,
            discount,
            finalAmount,
            totalItems: cart.items.length,
            categoryCount:
                categories.size,
        });
    } catch (error) {
        next(error);
    }
};


exports.removeItem = async (
    req,
    res,
    next
) => {
    try {
        const { userId, productId } =
            req.params;

        const cart = await Cart.findOne({
            userId,
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        cart.items =
            cart.items.filter(
                (item) =>
                    item.productId !== productId
            );

        await cart.save();

        res.json({
            success: true,
            cart,
        });
    } catch (error) {
        next(error);
    }
};


exports.getCart = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found",
            });
        }

        res.status(200).json({
            success: true,
            cart,
        });
    } catch (error) {
        next(error);
    }
};