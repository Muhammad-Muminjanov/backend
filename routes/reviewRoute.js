const { Router } = require("express");

const reviews = Router();
const {
  postRegisterReview,
  getReview,
  searchReview,
  getReviewById,
  updateReview,
  deleteReview
} = require("../controllers/review.controller");

// ****************************** Validation ****************************** //

const { reviewValidationSchema, updateReviewValidationSchema } = require("../validation/reviewValidation");
const { validateSchema, validateId } = require("../config/validate");

reviews.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Reviews
 *     description: Sharh ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /reviews/register:
 *   post:
 *     summary: Yangi sharh qo‘shish
 *     tags: [Reviews]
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
 *               rating:
 *                 type: number
 *                 example: 1
 *               comment:
 *                 type: string
 *                 example: Namuna
 *             required:
 *             - user_id
 *             - product_id
 *             - rating
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
reviews.post("/register", validateSchema(reviewValidationSchema), postRegisterReview);

/**
 * @swagger
 * /reviews/getReview:
 *   get:
 *     summary: Sharhlar ro‘yxatini olish
 *     tags: [Reviews]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
reviews.get("/getReview", getReview);

/**
 * @swagger
 * /reviews/search:
 *   get:
 *     summary: Sharhni qidirish
 *     tags: [Reviews]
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
reviews.get("/search", searchReview);

/**
 * @swagger
 * /reviews/{id}:
 *   get:
 *     summary: Sharhni ID orqali olish
 *     tags: [Reviews]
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
reviews.get("/:id", getReviewById);

/**
 * @swagger
 * /reviews/{id}:
 *   put:
 *     summary: Sharhni yangilash
 *     tags: [Reviews]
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
 *               rating:
 *                 type: number
 *                 example: 1
 *               comment:
 *                 type: string
 *                 example: Namuna
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
reviews.put("/:id", validateSchema(updateReviewValidationSchema), updateReview);

/**
 * @swagger
 * /reviews/{id}:
 *   delete:
 *     summary: Sharhni o‘chirish
 *     tags: [Reviews]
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
reviews.delete("/:id", deleteReview);

module.exports = { reviews };
