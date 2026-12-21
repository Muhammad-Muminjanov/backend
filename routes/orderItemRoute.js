const { Router } = require("express");

const order_items = Router();
const {
  postRegisterOrderItem,
  getOrderItem,
  searchOrderItem,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem
} = require("../controllers/orderItem.controller");

// ****************************** Validation ****************************** //

const { orderItemValidationSchema, updateOrderItemValidationSchema } = require("../validation/orderItemValidation");
const { validateSchema, validateId } = require("../config/validate");

order_items.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Order Items
 *     description: Buyurtmadagi mahsulot ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /order_items/register:
 *   post:
 *     summary: Yangi buyurtmadagi mahsulot qo‘shish
 *     tags: [Order Items]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: Buyurtma yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               quantity:
 *                 type: number
 *                 example: 1
 *               unit_price:
 *                 type: number
 *                 example: 100
 *             required:
 *             - order_id
 *             - product_id
 *             - quantity
 *             - unit_price
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
order_items.post("/register", validateSchema(orderItemValidationSchema), postRegisterOrderItem);

/**
 * @swagger
 * /order_items/getOrderItem:
 *   get:
 *     summary: Buyurtmadagi mahsulotlar ro‘yxatini olish
 *     tags: [Order Items]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
order_items.get("/getOrderItem", getOrderItem);

/**
 * @swagger
 * /order_items/search:
 *   get:
 *     summary: Buyurtmadagi mahsulotni qidirish
 *     tags: [Order Items]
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
order_items.get("/search", searchOrderItem);

/**
 * @swagger
 * /order_items/{id}:
 *   get:
 *     summary: Buyurtmadagi mahsulotni ID orqali olish
 *     tags: [Order Items]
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
order_items.get("/:id", getOrderItemById);

/**
 * @swagger
 * /order_items/{id}:
 *   put:
 *     summary: Buyurtmadagi mahsulotni yangilash
 *     tags: [Order Items]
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
 *               order_id:
 *                 type: string
 *                 description: Buyurtma yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               quantity:
 *                 type: number
 *                 example: 1
 *               unit_price:
 *                 type: number
 *                 example: 100
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
order_items.put("/:id", validateSchema(updateOrderItemValidationSchema), updateOrderItem);

/**
 * @swagger
 * /order_items/{id}:
 *   delete:
 *     summary: Buyurtmadagi mahsulotni o‘chirish
 *     tags: [Order Items]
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
order_items.delete("/:id", deleteOrderItem);

module.exports = { order_items };
