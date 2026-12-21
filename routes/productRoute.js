const { Router } = require("express");

const products = Router();
const {
  postRegisterProduct,
  getProduct,
  searchProduct,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/product.controller");

// ****************************** Validation ****************************** //

const { productValidationSchema, updateProductValidationSchema } = require("../validation/productValidation");
const { validateSchema, validateId } = require("../config/validate");

products.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: Mahsulot ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /products/register:
 *   post:
 *     summary: Yangi mahsulot qo‘shish
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_id:
 *                 type: string
 *                 description: Kategoriya yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               brand_id:
 *                 type: string
 *                 description: Brend yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               name:
 *                 type: string
 *                 example: Laptop
 *               description:
 *                 type: string
 *                 example: Namuna
 *               price:
 *                 type: number
 *                 example: 100
 *               discount_percent:
 *                 type: number
 *                 example: 1
 *               is_active:
 *                 type: boolean
 *                 example: true
 *             required:
 *             - category_id
 *             - name
 *             - price
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
products.post("/register", validateSchema(productValidationSchema), postRegisterProduct);

/**
 * @swagger
 * /products/getProduct:
 *   get:
 *     summary: Mahsulotlar ro‘yxatini olish
 *     tags: [Products]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
products.get("/getProduct", getProduct);

/**
 * @swagger
 * /products/search:
 *   get:
 *     summary: Mahsulotni qidirish
 *     tags: [Products]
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
products.get("/search", searchProduct);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Mahsulotni ID orqali olish
 *     tags: [Products]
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
products.get("/:id", getProductById);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Mahsulotni yangilash
 *     tags: [Products]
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
 *               category_id:
 *                 type: string
 *                 description: Kategoriya yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               brand_id:
 *                 type: string
 *                 description: Brend yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               name:
 *                 type: string
 *                 example: Laptop
 *               description:
 *                 type: string
 *                 example: Namuna
 *               price:
 *                 type: number
 *                 example: 100
 *               discount_percent:
 *                 type: number
 *                 example: 1
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
products.put("/:id", validateSchema(updateProductValidationSchema), updateProduct);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Mahsulotni o‘chirish
 *     tags: [Products]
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
products.delete("/:id", deleteProduct);

module.exports = { products };
