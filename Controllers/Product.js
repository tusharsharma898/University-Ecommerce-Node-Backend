import ProductModel from "../models/Product.js";

export const createProduct = async (req, res) => {
  try {
    let images = req?.files?.map((item) => {
      return item.filename;
    });
    const productData = await ProductModel.create({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      quantity: req.body.quantity,
      images: images,
      department: req.body.department,
    });

    if (productData) {
      res
        .status(200)
        .send({ message: "Product Created successfully!!", data: productData });
    } else {
      res.status(400).send({ message: "Product Creation failed!!" });
    }
  } catch (error) {
    console.log("Product Creation Error:", error);
    res.status(500).send({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    let images = req?.files?.map((item) => {
      return item.filename;
    });
    const productData = await ProductModel.updateOne(
      { _id: req.body.id },
      {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        quantity: req.body.quantity,
        images: images,
        department: req.body.department,
      },
    );

    if (productData) {
      res
        .status(200)
        .send({ message: "Product Updated successfully!!", data: productData });
    } else {
      res.status(400).send({ message: "Product Update failed!!" });
    }
  } catch (error) {
    console.log("Product Update Error:", error);
    res.status(500).send({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productData = await ProductModel.deleteOne({ _id: req.body.id });
    if (productData.deletedCount > 0) {
      res
        .status(200)
        .send({ message: "Product Deleted Successfully!!", data: productData });
    } else {
      res.status(400).send({ message: "Product not found!!" });
    }
  } catch (error) {
    console.log("Product Deletion Error:", error);
    res.status(500).send({ message: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const productData = await ProductModel.find();
    res
      .status(200)
      .send({ message: "Products fetched successfully!!", data: productData });
  } catch (error) {
    console.log("Product Fetch Error:", error);
    res.status(500).send({ message: error.message });
  }
};
export const getProductDetails = async (req, res) => {
  try {
    const productDetail = await ProductModel.findOne({
      _id: req.body.id,
    }).populate({
      path: "department",
      populate: [{ path: "university" }],
    });
    res.status(200).send({ productDetail });
  } catch (error) {
    console.log("fail to Get details");
  }
};
export const getProductByDepartment = async (req, res) => {
  try {
    const prdData = await ProductModel.find({
      department: req.query.departmentId,
    }).populate({
      path: "department",
      populate: [{ path: "university" }],
    });
    res.status(200).send({ prdData });
  } catch (error) {
    console.log("Fail to fetch!!");
  }
};
export const updateProductQty = async (req, res) => {
  try {
    const productInDb = await ProductModel.findOne({ _id: req.body.id });
    let active = true;
    if (productInDb.quantity - req.body.quantity <= 0) active = false;
    const prdData = await ProductModel.findByIdAndUpdate(
      { _id: req.body.id },
      {
        active: active,
        quantity: productInDb.quantity - req.body.quantity,
      },
    );
    if (prdData)
      res.status(200).send({ message: "product quantity updated!!" });
    else res.status(404).send({ message: "unable to update qty!!" });
  } catch (error) {
    console.log("fail to submit data!!");
  }
};
