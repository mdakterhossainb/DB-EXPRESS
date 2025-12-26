import userModel from "../model/user.model.js";
import { registerService } from "../services/userService.js";

export const registerController = async (req, res) => {
  let result = await registerService(req, res);
  return res.json(result);
};

export const updateUser = async (req, res) => {
  console.log("updateUser all user");
};
export const deleteUser = async (req, res) => {
  console.log("deleteUser all user");
};
