
import { Router } from "express";
import WalletController from "../controllers/wallet.controller.js";
import WalletService from "../../application/use-cases/wallet.service.js";
import WalletMySQLRepository from "../../infrastructure/database/mysql/wallet.mysql.repository.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const walletRepository = new WalletMySQLRepository();
const walletService = new WalletService(walletRepository);
const walletController = new WalletController(walletService);

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Wallets
 *   description: Gestión de billeteras del usuario
 */

/**
 * @swagger
 * /wallets:
 *   get:
 *     summary: Obtener las billeteras del usuario autenticado
 *     tags: [Wallets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de billeteras
 */
router.get("/", authMiddleware, walletController.getWallets);

/**
 * @swagger
 * /wallets:
 *   post:
 *     summary: Crear una billetera
 *     tags: [Wallets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, type]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Efectivo
 *               type:
 *                 type: string
 *                 example: CASH
 *               description:
 *                 type: string
 *                 example: Dinero disponible en efectivo
 *     responses:
 *       201:
 *         description: Billetera creada
 */
router.post("/", authMiddleware, walletController.createWallet);

/**
 * @swagger
 * /wallets/{id}:
 *   delete:
 *     summary: Eliminar una billetera
 *     tags: [Wallets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Billetera eliminada
 */
router.delete("/:id", authMiddleware, walletController.deleteWallet);

export default router;
