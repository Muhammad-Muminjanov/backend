const { Router } = require("express");

const brands = Router();
const {
  postRegisterBrand,
  getBrand,
  searchBrand,
  getBrandById,
  updateBrand,
  deleteBrand
} = require("../controllers/brand.controller");

// ****************************** Validation ****************************** //

const { brandValidationSchema, updateBrandValidationSchema } = require("../validation/brandValidation");
const { validateSchema, validateId } = require("../config/validate");

brands.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Brands
 *     description: Brend ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /brands/register:
 *   post:
 *     summary: Yangi brend qo‘shish
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Laptop
 *               country:
 *                 type: string
 *                 example: Namuna
 *               website:
 *                 type: string
 *                 example: https://example.com
 *             required:
 *             - name
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
brands.post("/register", validateSchema(brandValidationSchema), postRegisterBrand);

/**
 * @swagger
 * /brands/getBrand:
 *   get:
 *     summary: Brendlar ro‘yxatini olish
 *     tags: [Brands]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
brands.get("/getBrand", getBrand);

/**
 * @swagger
 * /brands/search:
 *   get:
 *     summary: Brendni qidirish
 *     tags: [Brands]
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
brands.get("/search", searchBrand);

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     summary: Brendni ID orqali olish
 *     tags: [Brands]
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
brands.get("/:id", getBrandById);

/**
 * @swagger
 * /brands/{id}:
 *   put:
 *     summary: Brendni yangilash
 *     tags: [Brands]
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
 *               name:
 *                 type: string
 *                 example: Laptop
 *               country:
 *                 type: string
 *                 example: Namuna
 *               website:
 *                 type: string
 *                 example: https://example.com
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
brands.put("/:id", validateSchema(updateBrandValidationSchema), updateBrand);

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     summary: Brendni o‘chirish
 *     tags: [Brands]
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
brands.delete("/:id", deleteBrand);

module.exports = { brands };
