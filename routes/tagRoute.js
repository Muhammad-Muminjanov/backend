const { Router } = require("express");

const tags = Router();
const {
  postRegisterTag,
  getTag,
  searchTag,
  getTagById,
  updateTag,
  deleteTag
} = require("../controllers/tag.controller");

// ****************************** Validation ****************************** //

const { tagValidationSchema, updateTagValidationSchema } = require("../validation/tagValidation");
const { validateSchema, validateId } = require("../config/validate");

tags.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Tags
 *     description: Teg ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /tags/register:
 *   post:
 *     summary: Yangi teg qo‘shish
 *     tags: [Tags]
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
 *             required:
 *             - name
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
tags.post("/register", validateSchema(tagValidationSchema), postRegisterTag);

/**
 * @swagger
 * /tags/getTag:
 *   get:
 *     summary: Teglar ro‘yxatini olish
 *     tags: [Tags]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
tags.get("/getTag", getTag);

/**
 * @swagger
 * /tags/search:
 *   get:
 *     summary: Tegni qidirish
 *     tags: [Tags]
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
tags.get("/search", searchTag);

/**
 * @swagger
 * /tags/{id}:
 *   get:
 *     summary: Tegni ID orqali olish
 *     tags: [Tags]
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
tags.get("/:id", getTagById);

/**
 * @swagger
 * /tags/{id}:
 *   put:
 *     summary: Tegni yangilash
 *     tags: [Tags]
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
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
tags.put("/:id", validateSchema(updateTagValidationSchema), updateTag);

/**
 * @swagger
 * /tags/{id}:
 *   delete:
 *     summary: Tegni o‘chirish
 *     tags: [Tags]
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
tags.delete("/:id", deleteTag);

module.exports = { tags };
