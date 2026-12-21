const { Router } = require("express");

const inventory = Router();
const {
  postRegisterInventory,
  getInventory,
  searchInventory,
  getInventoryById,
  updateInventory,
  deleteInventory
} = require("../controllers/inventory.controller");

// ****************************** Validation ****************************** //

const { inventoryValidationSchema, updateInventoryValidationSchema } = require("../validation/inventoryValidation");
const { validateSchema, validateId } = require("../config/validate");

inventory.param("id", validateId);

/**
 * @swagger
 * tags:
 *   - name: Inventory
 *     description: Ombor qoldig‘i ma’lumotlarini boshqarish
 */

/**
 * @swagger
 * /inventory/register:
 *   post:
 *     summary: Yangi ombor qoldig‘i qo‘shish
 *     tags: [Inventory]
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
 *               warehouse_id:
 *                 type: string
 *                 description: Ombor yaratganda qaytgan data._id qiymatini kiriting
 *                 example: "65a000000000000000000001"
 *               quantity:
 *                 type: number
 *                 example: 1
 *             required:
 *             - product_id
 *             - warehouse_id
 *             - quantity
 *     responses:
 *       '201':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
inventory.post("/register", validateSchema(inventoryValidationSchema), postRegisterInventory);

/**
 * @swagger
 * /inventory/getInventory:
 *   get:
 *     summary: Ombor qoldiqlarini olish
 *     tags: [Inventory]
 *     responses:
 *       '200':
 *         description: Muvaffaqiyatli
 *       '400':
 *         description: Xato so‘rov
 */
inventory.get("/getInventory", getInventory);

/**
 * @swagger
 * /inventory/search:
 *   get:
 *     summary: Ombor qoldig‘ini qidirish
 *     tags: [Inventory]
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
inventory.get("/search", searchInventory);

/**
 * @swagger
 * /inventory/{id}:
 *   get:
 *     summary: Ombor qoldig‘ini ID orqali olish
 *     tags: [Inventory]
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
inventory.get("/:id", getInventoryById);

/**
 * @swagger
 * /inventory/{id}:
 *   put:
 *     summary: Ombor qoldig‘ini yangilash
 *     tags: [Inventory]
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
 *               warehouse_id:
 *                 type: string
 *                 description: Ombor yaratganda qaytgan data._id qiymatini kiriting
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
inventory.put("/:id", validateSchema(updateInventoryValidationSchema), updateInventory);

/**
 * @swagger
 * /inventory/{id}:
 *   delete:
 *     summary: Ombor qoldig‘ini o‘chirish
 *     tags: [Inventory]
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
inventory.delete("/:id", deleteInventory);

module.exports = { inventory };
