import userModel from "../model/user.model.js";

export const registerService = async (req, res) => {
  try {
    let reqBody = req.body;
    let data = await userModel.create(reqBody);
    return { status: true, data };
  } catch (error) {
    return { status: false, error: error.toString() };
  }
};
