import { Router } from "express";
import * as userController from "./user.controller";

export const userRoutes = Router();

userRoutes.get("/", userController.getUsers);
userRoutes.get("/:id", userController.getUserById);
userRoutes.post("/", userController.createUser);
userRoutes.patch("/:id", userController.updateUser);
userRoutes.delete("/:id", userController.deleteUser);
