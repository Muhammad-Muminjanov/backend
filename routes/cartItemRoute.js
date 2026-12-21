const { Router } = require("express");

const cart_items = Router();
const {
  postRegisterCartItem,
  getCartItem,
  searchCartItem,
  getCartItemById,
  updateCartItem,
  deleteCartItem
} = require("../controllers/cartItem.controller");

// ****************************** Validation ****************************** //

const { cartItemValidationSchema, updateCartItemValidationSchema } = require("../validation/cartItemValidation");
const { validateSchema, validateId } = require("../config/validate");

cart_items.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Cart Items
 *     description: Savatdagi mahsulot ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /cart_items/register:
 *   post:
 *     summary: Yangi savatdagi mahsulot qo‘shish
 *     tags: [Cart Items]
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
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               quantity:
 *                 type: number
 *                 example: 1
 *             required:
 *             - user_id
 *             - product_id
 *             - quantity
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
cart_items.post("/register", validateSchema(cartItemValidationSchema), postRegisterCartItem);

/**
 * @swagger
 * /cart_items/getCartItem:
 *   get:
 *     summary: Savatdagi mahsulotlar ro‘yxatini olish
 *     tags: [Cart Items]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
cart_items.get("/getCartItem", getCartItem);

/**
 * @swagger
 * /cart_items/search:
 *   get:
 *     summary: Savatdagi mahsulotni qidirish
 *     tags: [Cart Items]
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
cart_items.get("/search", searchCartItem);

/**
 * @swagger
 * /cart_items/{id}:
 *   get:
 *     summary: Savatdagi mahsulotni ID orqali olish
 *     tags: [Cart Items]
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
cart_items.get("/:id", getCartItemById);

/**
 * @swagger
 * /cart_items/{id}:
 *   put:
 *     summary: Savatdagi mahsulotni yangilash
 *     tags: [Cart Items]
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
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               quantity:
 *                 type: number
 *                 example: 1
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
cart_items.put("/:id", validateSchema(updateCartItemValidationSchema), updateCartItem);

/**
 * @swagger
 * /cart_items/{id}:
 *   delete:
 *     summary: Savatdagi mahsulotni o‘chirish
 *     tags: [Cart Items]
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
cart_items.delete("/:id", deleteCartItem);

module.exports = { cart_items };
