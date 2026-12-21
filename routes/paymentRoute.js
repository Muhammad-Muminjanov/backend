const { Router } = require("express");

const payments = Router();
const {
  postRegisterPayment,
  getPayment,
  searchPayment,
  getPaymentById,
  updatePayment,
  deletePayment
} = require("../controllers/payment.controller");

// ****************************** Validation ****************************** //

const { paymentValidationSchema, updatePaymentValidationSchema } = require("../validation/paymentValidation");
const { validateSchema, validateId } = require("../config/validate");

payments.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Payments
 *     description: To‘lov ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /payments/register:
 *   post:
 *     summary: Yangi to‘lov qo‘shish
 *     tags: [Payments]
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
 *               amount:
 *                 type: number
 *                 example: 100
 *               method:
 *                 type: string
 *                 example: cash
 *               status:
 *                 type: string
 *                 example: pending
 *               transaction_code:
 *                 type: string
 *                 example: Namuna
 *               paid_at:
 *                 type: string
 *                 example: '2027-01-01'
 *             required:
 *             - order_id
 *             - amount
 *             - method
 *             - status
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
payments.post("/register", validateSchema(paymentValidationSchema), postRegisterPayment);

/**
 * @swagger
 * /payments/getPayment:
 *   get:
 *     summary: To‘lovlar ro‘yxatini olish
 *     tags: [Payments]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
payments.get("/getPayment", getPayment);

/**
 * @swagger
 * /payments/search:
 *   get:
 *     summary: To‘lovni qidirish
 *     tags: [Payments]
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
payments.get("/search", searchPayment);

/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: To‘lovni ID orqali olish
 *     tags: [Payments]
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
payments.get("/:id", getPaymentById);

/**
 * @swagger
 * /payments/{id}:
 *   put:
 *     summary: To‘lovni yangilash
 *     tags: [Payments]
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
 *               amount:
 *                 type: number
 *                 example: 100
 *               method:
 *                 type: string
 *                 example: cash
 *               status:
 *                 type: string
 *                 example: pending
 *               transaction_code:
 *                 type: string
 *                 example: Namuna
 *               paid_at:
 *                 type: string
 *                 example: '2027-01-01'
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
payments.put("/:id", validateSchema(updatePaymentValidationSchema), updatePayment);

/**
 * @swagger
 * /payments/{id}:
 *   delete:
 *     summary: To‘lovni o‘chirish
 *     tags: [Payments]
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
payments.delete("/:id", deletePayment);

module.exports = { payments };
