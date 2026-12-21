const { Router } = require("express");

const categories = Router();
const {
  postRegisterCategory,
  getCategory,
  searchCategory,
  getCategoryById,
  updateCategory,
  deleteCategory
} = require("../controllers/category.controller");

// ****************************** Validation ****************************** //

const { categoryValidationSchema, updateCategoryValidationSchema } = require("../validation/categoryValidation");
const { validateSchema, validateId } = require("../config/validate");

categories.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: Kategoriya ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /categories/register:
 *   post:
 *     summary: Yangi kategoriya qo‘shish
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               parent_id:
 *                 type: string
 *                 nullable: true
 *                 description: Asosiy kategoriya uchun null, ichki kategoriya uchun asosiy kategoriya ID si
 *                 example: null
 *               name:
 *                 type: string
 *                 example: Laptop
 *               slug:
 *                 type: string
 *                 example: laptop
 *             required:
 *             - name
 *             - slug
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
categories.post("/register", validateSchema(categoryValidationSchema), postRegisterCategory);

/**
 * @swagger
 * /categories/getCategory:
 *   get:
 *     summary: Kategoriyalar ro‘yxatini olish
 *     tags: [Categories]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
categories.get("/getCategory", getCategory);

/**
 * @swagger
 * /categories/search:
 *   get:
 *     summary: Kategoriyani qidirish
 *     tags: [Categories]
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
categories.get("/search", searchCategory);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Kategoriyani ID orqali olish
 *     tags: [Categories]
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
categories.get("/:id", getCategoryById);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Kategoriyani yangilash
 *     tags: [Categories]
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
 *               parent_id:
 *                 type: string
 *                 nullable: true
 *                 description: Asosiy kategoriya uchun null, ichki kategoriya uchun asosiy kategoriya ID si
 *                 example: null
 *               name:
 *                 type: string
 *                 example: Laptop
 *               slug:
 *                 type: string
 *                 example: laptop
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
categories.put("/:id", validateSchema(updateCategoryValidationSchema), updateCategory);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Kategoriyani o‘chirish
 *     tags: [Categories]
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
categories.delete("/:id", deleteCategory);

module.exports = { categories };
