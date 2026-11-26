import UserModel from "../models/User.js";

export const register = async (req, res) => {
  try {
    let userInDb = await UserModel.findOne({ email: req.body.email });
    if (userInDb) return res.status(409).send({ message: "User in use!!" });
    const userData = await UserModel.create({
      ...req.body,
      profilePic: req?.file?.filename,
    });
    if (userData)
      res.status(200).send({ message: "User Created Successfully!!" });
    else res.status(404).send({ message: "Unable to create User!!" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};
export const login = async (req, res) => {
  try {
    let userInDb = await UserModel.findOne({
      email: req.body.email,
      password: req.body.password,
    });
    if (userInDb)
      res.status(200).send({ id: userInDb._id, role: userInDb.role });
    else res.status(404).send({ message: "Wrong UserName or password!!" });
  } catch (error) {
    console.log("Fail to submit data!");
  }
};
