import DepartmentModel from "../models/department.js";

export const createDepartment = async (req, res) => {
  try {
    const deptData = await DepartmentModel.create({
      name: req.body.name,
      university: req.body.universityId,
      image: req?.file?.filename,
    });
    if (deptData) {
      res
        .status(200)
        .send({ message: "Department Created successfully!!", data: deptData });
    } else {
      res.status(400).send({ message: "Department Creation failed!!" });
    }
  } catch (error) {
    console.log("Department Creation Error:", error);
    res.status(500).send({ message: "Internal Server Error!!" });
  }
};
export const updateDepartment = async (req, res) => {
  try {
    const deptData = await DepartmentModel.findByIdAndUpdate(
      { _id: req.body.id },
      {
        name: req.body.name,
        university: req.body.universityId,
        image: req?.file?.filename,
      },
    );
    if (deptData) {
      res
        .status(200)
        .send({ message: "Department Updated Successfully!!", data: deptData });
    } else {
      res.status(400).send({ message: "Department not found!!" });
    }
  } catch (error) {
    res.status(500).send({ message: "Internal Server Error!!" });
  }
};
export const deleteDepartment = async (req, res) => {
  try {
    const deptData = await DepartmentModel.findByIdAndDelete({
      _id: req.body.id,
    });
    if (deptData) {
      res
        .status(200)
        .send({ message: "Department Deleted Successfully!!", data: deptData });
    } else {
      res.status(400).send({ message: "Department not found!!" });
    }
  } catch (error) {
    res.status(500).send({ message: "Internal Server Error!!" });
  }
};
export const getDepartmentByUniversity = async (req, res) => {
  try {
    var depData = await DepartmentModel.find({
      university: req.query.universityId,
    }).populate("university");
    res.status(200).send({ depData });
  } catch (error) {
    console.log(" fail to submit data");
  }
};
