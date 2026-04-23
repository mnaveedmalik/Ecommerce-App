const Product = require('../Model/Model.Product');

// 1. Naya Product Save Karna
exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: "Error: Product nahi ban saka!" });
    }
};

// 2. Saare Products Dekhna (With Search, Filter, Pagination)
exports.getProducts = async (req, res) => {
    try {
        const { search, category, page = 1, limit = 10 } = req.query;
        let filter = {};

        if (search) filter.title = { $regex: search, $options: 'i' };
        if (category) filter.category = category;

        const allProducts = await Product.find(filter)
            .limit(limit * 1)
            .skip((page - 1) * limit);

        res.status(200).json(allProducts);
    } catch (error) {
        res.status(500).json({ message: "Error: Data nahi mil raha!" });
    }
};

// 3. Ek Product ID Se Dekhna
exports.getSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.status(200).json(product);
    } catch (error) {
        res.status(404).json({ message: "Product nahi mila!" });
    }
};

// 4. Product Update Karna
exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: "Update fail ho gaya!" });
    }
};

// 5. Product Delete Karna
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product delete ho gaya!" });
    } catch (error) {
        res.status(500).json({ message: "Delete nahi ho saka!" });
    }
};