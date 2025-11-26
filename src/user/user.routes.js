import { Router } from "express";

import { createUserController, deleteUserController, getUserController, updateUserController,  } from "./user.controller.js";

import { validate } from "../middleware/validate.middleware.js";
import { createUserValidator, updateUserValidator } from "./user.validator.js";


const router = Router();

router.post("/", createUserValidator, validate, createUserController);
router.get("/", getUserController);
router.patch("/", updateUserValidator, validate, updateUserController);
router.delete("/", deleteUserController);

export default router;
