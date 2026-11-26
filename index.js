import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from "multer";
import path from "path";
import {
  createUniversity,
  deleteUniversity,
  getUniversities,
  updateUniversity,
} from "./Controllers/University.js";
import {
  createDepartment,
  deleteDepartment,
  getDepartmentByUniversity,
  updateDepartment,
} from "./Controllers/Department.js";
import {
  createProduct,
  deleteProduct,
  getProductByDepartment,
  getProductDetails,
  updateProduct,
} from "./Controllers/Product.js";
import { login, register } from "./Controllers/User.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

//university
const storageUniv = multer.diskStorage({
  destination: "uploadsUniv/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadUniv = multer({ storage: storageUniv });

// University Routes
app.post("/university", uploadUniv.single("image"), createUniversity);

app.put("/university", uploadUniv.single("image"), updateUniversity);

app.delete("/university", deleteUniversity);

app.get("/university", getUniversities);

//department module

const storageDep = multer.diskStorage({
  destination: "uploadsDep/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadDep = multer({
  storage: storageDep,
});

//http Department

app.post("/department", uploadDep.single("image"), createDepartment);
app.put("/department", uploadDep.single("image"), updateDepartment);
app.delete("/department", deleteDepartment);
app.get("/department", getDepartmentByUniversity);

//product Module
const storagePrd = multer.diskStorage({
  destination: "uploadPrd/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadPrd = multer({
  storage: storagePrd,
});

//http product

app.post("/product", uploadPrd.array("images"), createProduct);
app.put("/product", uploadPrd.array("images"), updateProduct);
app.delete("/product", deleteProduct);
app.get("/product", getProductByDepartment);
app.get("/productDetail", getProductDetails);

//User

app.post("/register", register);
app.post("/login", login);

//image
app.use(express.static("uploadsUniv/"));
app.use(express.static("uploadsDep/"));
app.use(express.static("uploadPrd/"));

console.log("Current directory:", process.cwd());
console.log("Image folder:", path.resolve("uploadsUniv"));

mongoose
  .connect(process.env.DB_HOST)
  .then((response) => {
    console.log("Database connected successfully");
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database connection failed", error);
  });
