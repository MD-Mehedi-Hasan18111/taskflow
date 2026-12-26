import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

export const getAllUsers = () => {
	return userRepository.findAll();
};

export const getUserById = (id: number) => {
	return userRepository.findById(id);
};

export const createUser = async (data: NewUser) => {
	const existingUser = await userRepository.findByEmail(data.email);
	if (existingUser) {
		return { ok: false as const, message: "Email already in use" };
	}
	const user = await userRepository.create(data);
	return { ok: true as const, data: user };
};

export const updateUser = async (id: number, data: Partial<NewUser>) => {
	const existUser = await userRepository.findById(id);
	if (!existUser) {
		return { ok: false as const, message: "User not found" };
	}

	if (data.email !== undefined) {
		const existingUser = await userRepository.findByEmail(data.email);
		if (existingUser && existingUser.id !== id) {
			return { ok: false as const, message: "Email already in use" };
		}
	}

	const user = await userRepository.update(id, data);
	if (!user) {
		return { ok: false as const, message: "User not found" };
	}
	return { ok: true as const, data: user };
};

export const deleteUser = async (id: number) => {
	const existUser = await userRepository.findById(id);
	if (!existUser) {
		return { ok: false as const, message: "User not found" };
	}
	const user = await userRepository.remove(id);
	return { ok: true as const, data: user };
};
