const { Router } = require("express");

const coupons = Router();
const {
  postRegisterCoupon,
  getCoupon,
  searchCoupon,
  getCouponById,
  updateCoupon,
  deleteCoupon
} = require("../controllers/coupon.controller");

// ****************************** Validation ****************************** //

const { couponValidationSchema, updateCouponValidationSchema } = require("../validation/couponValidation");
const { validateSchema, validateId } = require("../config/validate");

coupons.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Coupons
 *     description: Kupon ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /coupons/register:
 *   post:
 *     summary: Yangi kupon qo‘shish
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: SAVE10
 *               discount_percent:
 *                 type: number
 *                 example: 1
 *               valid_from:
 *                 type: string
 *                 example: '2027-01-01'
 *               valid_to:
 *                 type: string
 *                 example: '2027-12-31'
 *               usage_limit:
 *                 type: number
 *                 example: 1
 *               is_active:
 *                 type: boolean
 *                 example: true
 *             required:
 *             - code
 *             - discount_percent
 *             - valid_from
 *             - valid_to
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
coupons.post("/register", validateSchema(couponValidationSchema), postRegisterCoupon);

/**
 * @swagger
 * /coupons/getCoupon:
 *   get:
 *     summary: Kuponlar ro‘yxatini olish
 *     tags: [Coupons]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
coupons.get("/getCoupon", getCoupon);

/**
 * @swagger
 * /coupons/search:
 *   get:
 *     summary: Kuponni qidirish
 *     tags: [Coupons]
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
coupons.get("/search", searchCoupon);

/**
 * @swagger
 * /coupons/{id}:
 *   get:
 *     summary: Kuponni ID orqali olish
 *     tags: [Coupons]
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
coupons.get("/:id", getCouponById);

/**
 * @swagger
 * /coupons/{id}:
 *   put:
 *     summary: Kuponni yangilash
 *     tags: [Coupons]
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
 *               code:
 *                 type: string
 *                 example: SAVE10
 *               discount_percent:
 *                 type: number
 *                 example: 1
 *               valid_from:
 *                 type: string
 *                 example: '2027-01-01'
 *               valid_to:
 *                 type: string
 *                 example: '2027-12-31'
 *               usage_limit:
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
coupons.put("/:id", validateSchema(updateCouponValidationSchema), updateCoupon);

/**
 * @swagger
 * /coupons/{id}:
 *   delete:
 *     summary: Kuponni o‘chirish
 *     tags: [Coupons]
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
coupons.delete("/:id", deleteCoupon);

module.exports = { coupons };
