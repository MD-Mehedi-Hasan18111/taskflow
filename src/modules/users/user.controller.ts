import type { Request, Response } from "express";
import * as userService from "./user.service";

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body);
	if (!result.ok) {
		return res.status(400).json({
			success: false,
			message: result.message,
		});
	}

	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: result.data,
	});
};

export const getUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers();
	res.status(200).json({
		success: true,
		message: "Users retrieved successfully",
		data: users,
	});
};

export const getUserById = async (req: Request, res: Response) => {
	const { id } = req.params;
	const user = await userService.getUserById(Number(id));

	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		});
	}

	res.status(200).json({
		success: true,
		message: "User retrieved successfully",
		data: user,
	});
};

export const updateUser = async (req: Request, res: Response) => {
	const result = await userService.updateUser(Number(req.params.id), req.body);
	if (!result.ok) {
		return res.status(400).json({
			success: false,
			message: result.message,
		});
	}

	res.status(200).json({
		success: true,
		message: "User updated successfully",
		data: result.data,
	});
};

export const deleteUser = async (req: Request, res: Response) => {
	const { id } = req.params;
	const result = await userService.deleteUser(Number(id));
	if (!result.ok) {
		return res.status(400).json({
			success: false,
			message: result.message,
		});
	}

	res.status(200).json({
		success: true,
		message: "User deleted successfully",
		data: result.data,
	});
};
