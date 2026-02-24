const Product = require("../models/Product");

async function createProduct(req, res) {
    try {
        console.log("Collection Name:", Product.collection.name);
        const product = new Product(req.body)
        await product.save();
        res.status(201).json({ success: true, message: "Product are save succesfully" })
    } catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Somethings went wrong . ' });

    }
}

async function getAllProducts(req, res) {
    try {
        // let pageNo = Number(req.query.pageNo) || 1;
        // let limit = Number(req.query.limit) || 5;
        // let skip = (pageNo - 1) * limit;
        // const product = await Product.find({}).skip(skip).limit(limit);
        // let totalProducts = await Product.countDocuments({}); 
        const totalCount = await Product.countDocuments();
console.log("TOTAL PRODUCTS:", totalCount);
                let skip = (req.query.pageNo - 1) * req.query.limit;
                let limit = req.query.limit;
                let products = await Product.find({}).skip(skip).limit(limit);
                let totalProducts = await Product.countDocuments({});
        res.status(200).json({ success: true, data: products , totalCount: totalProducts })

    } catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Somethings went wrong . ' });

    }
}

async function getSingleProduct(req, res) {
    try {
        const productId = req.params.id
        const product = await Product.findOne({ _id: productId })
        res.status(200).send({ success: true, data: product });

    } catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Somethings went wrong . ' });

    }
}

async function updateProduct(req, res) {
    try {
        const productId = req.params.id
        const product = await Product.findByIdAndUpdate( productId, req.body, { new: true })
        res.status(200).send({ success: true, data: product, message: 'product has been updated successfully' });

    } catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Somethings went wrong..' })

    }
}

async function deleteProduct(req, res) {
    try {
        const productId = req.params.id;
        await Product.deleteOne({ _id: productId })
        res.status(200).send({ success: true, message: 'product is  Deleted successfully' })

    } catch (error) {
        console.log(error);
        res.status(500).send({ success: false, message: 'Somethings went wrong..' })

    }
}

module.exports = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct

}