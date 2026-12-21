const { Router } = require("express");

const orders = Router();
const {
  postRegisterOrder,
  getOrder,
  searchOrder,
  getOrderById,
  updateOrder,
  deleteOrder
} = require("../controllers/order.controller");

// ****************************** Validation ****************************** //

const { orderValidationSchema, updateOrderValidationSchema } = require("../validation/orderValidation");
const { validateSchema, validateId } = require("../config/validate");

orders.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Orders
 *     description: Buyurtma ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /orders/register:
 *   post:
 *     summary: Yangi buyurtma qo‘shish
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: Foydalanuvchi yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               address_id:
 *                 type: string
 *                 description: Manzil yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               coupon_id:
 *                 type: string
 *                 description: Kupon yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               status:
 *                 type: string
 *                 example: pending
 *               total_amount:
 *                 type: number
 *                 example: 100
 *               delivered_at:
 *                 type: string
 *                 example: '2027-01-01'
 *             required:
 *             - user_id
 *             - address_id
 *             - status
 *             - total_amount
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.post("/register", validateSchema(orderValidationSchema), postRegisterOrder);

/**
 * @swagger
 * /orders/getOrder:
 *   get:
 *     summary: Buyurtmalar ro‘yxatini olish
 *     tags: [Orders]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.get("/getOrder", getOrder);

/**
 * @swagger
 * /orders/search:
 *   get:
 *     summary: Buyurtmani qidirish
 *     tags: [Orders]
 *     parameters:
 *     - name: query
 *       in: query
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.get("/search", searchOrder);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Buyurtmani ID orqali olish
 *     tags: [Orders]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.get("/:id", getOrderById);

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Buyurtmani yangilash
 *     tags: [Orders]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: Foydalanuvchi yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               address_id:
 *                 type: string
 *                 description: Manzil yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               coupon_id:
 *                 type: string
 *                 description: Kupon yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               status:
 *                 type: string
 *                 example: pending
 *               total_amount:
 *                 type: number
 *                 example: 100
 *               delivered_at:
 *                 type: string
 *                 example: '2027-01-01'
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.put("/:id", validateSchema(updateOrderValidationSchema), updateOrder);

/**
 * @swagger
 * /orders/{id}:
 *   delete:
 *     summary: Buyurtmani o‘chirish
 *     tags: [Orders]
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
orders.delete("/:id", deleteOrder);

module.exports = { orders };
