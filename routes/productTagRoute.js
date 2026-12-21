const { Router } = require("express");

const product_tags = Router();
const {
  postRegisterProductTag,
  getProductTag,
  searchProductTag,
  getProductTagById,
  updateProductTag,
  deleteProductTag
} = require("../controllers/productTag.controller");

// ****************************** Validation ****************************** //

const { productTagValidationSchema, updateProductTagValidationSchema } = require("../validation/productTagValidation");
const { validateSchema, validateId } = require("../config/validate");

product_tags.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Product Tags
 *     description: Mahsulot tegi ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /product_tags/register:
 *   post:
 *     summary: Yangi mahsulot tegi qo‘shish
 *     tags: [Product Tags]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               tag_id:
 *                 type: string
 *                 description: Teg yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *             required:
 *             - product_id
 *             - tag_id
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
product_tags.post("/register", validateSchema(productTagValidationSchema), postRegisterProductTag);

/**
 * @swagger
 * /product_tags/getProductTag:
 *   get:
 *     summary: Mahsulot tegilar ro‘yxatini olish
 *     tags: [Product Tags]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
product_tags.get("/getProductTag", getProductTag);

/**
 * @swagger
 * /product_tags/search:
 *   get:
 *     summary: Mahsulot tegini qidirish
 *     tags: [Product Tags]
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
product_tags.get("/search", searchProductTag);

/**
 * @swagger
 * /product_tags/{id}:
 *   get:
 *     summary: Mahsulot tegini ID orqali olish
 *     tags: [Product Tags]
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
product_tags.get("/:id", getProductTagById);

/**
 * @swagger
 * /product_tags/{id}:
 *   put:
 *     summary: Mahsulot tegini yangilash
 *     tags: [Product Tags]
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
 *               product_id:
 *                 type: string
 *                 description: Mahsulot yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               tag_id:
 *                 type: string
 *                 description: Teg yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
product_tags.put("/:id", validateSchema(updateProductTagValidationSchema), updateProductTag);

/**
 * @swagger
 * /product_tags/{id}:
 *   delete:
 *     summary: Mahsulot tegini o‘chirish
 *     tags: [Product Tags]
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
product_tags.delete("/:id", deleteProductTag);

module.exports = { product_tags };
