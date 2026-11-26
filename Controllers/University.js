import UniversityModel from "../models/university.js";
import { unlink } from "fs/promises";
import path from "path";

export const createUniversity = async (req, res) => {
  try {
    const univData = await UniversityModel.create({
      name: req.body.name,
      image: req?.file?.filename,
    });
    if (univData) {
      res
        .status(200)
        .send({ message: "university Created successfully!!", data: univData });
    } else {
      res.status(400).send({ message: "University Creation failed!!" });
    }
  } catch (error) {
    console.log("University Creation Error:", error);

    res.status(500).send({
      message: error.message,
    });
  }
};
import { unlink } from "fs/promises";
import path from "path";

export const updateUniversity = async (req, res) => {
  try {
    const oldData = await UniversityModel.findById(req.body.id);

    if (!oldData) {
      return res.status(400).send({
        message: "University not found!!",
      });
    }

    // Delete previous image only if a new image is uploaded
    if (req.file && oldData.image) {
      const imagePath = path.join(
        process.cwd(),
        "uploadsUniv",
        path.basename(oldData.image),
      );

      try {
        await unlink(imagePath);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }

    const univData = await UniversityModel.findByIdAndUpdate(
      { _id: req.body.id },
      {
        name: req.body.name,
        ...(req.file && { image: req.file.filename }),
      },
      { new: true },
    );

    res.status(200).send({
      message: "University Updated Successfully!!",
      data: univData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "Internal server error!!",
    });
  }
};
export const deleteUniversity = async (req, res) => {
  try {
    const univData = await UniversityModel.findById(req.body.id);

    if (!univData) {
      return res.status(400).send({
        message: "University not found!!",
      });
    }

    if (univData.image) {
      const imagePath = path.join(
        process.cwd(),
        "uploadsUniv",
        path.basename(univData.image),
      );

      try {
        await unlink(imagePath);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }

    await UniversityModel.findByIdAndDelete(req.body.id);

    res.status(200).send({
      message: "University Deleted Successfully!!",
      data: univData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "Internal server error!!",
    });
  }
};
export const getUniversities = async (req, res) => {
  try {
    const univData = await UniversityModel.find();
    res
      .status(200)
      .send({ message: "Universities fetched successfully!!", data: univData });
  } catch (error) {
    res.status(400).send({ message: "No universities found!!" });
  }
};
