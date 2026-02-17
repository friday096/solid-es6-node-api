import express from "express";
import * as authController from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createUserSchema, loginSchema } from "../validations/user.validation.js";
import {authMiddleware} from '../middlewares/authMiddleware.js'
const router = express.Router();

router.post("/create", validate(createUserSchema), authController.createUser);
router.post("/login", validate(loginSchema), authController.loginUser);


export default router;
