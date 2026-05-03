import Product from "../models/Product.js";


export const getAllProduct = async (req, res, next) => {
    try {
        const items = await Product.find().sort({
            createdAt: -1
        });

        res.json(items)
    } catch (e) {
        next (e);
    }
}

export const getProduct = async (req, res, next) => {
    try {
        const item = await Product.findById(req.params.id);
        if(!item) return res.status(404).json({
            message: "Product not found."
        });

        res.json(item);
    } catch (e) {
        next (e);
    }
}


export const addProduct = async (req, res, next) => {
    try {
        const {name, price, image, description, stock} = req.body;
        const item = await Product.create({
            name, price, image, description, stock
        });
        
        res.status(201).json(item);
    } catch (e) {
        next (e);
    }
}

export const updateProduct = async (req, res, next) => {
    try {
        const {name, price, image, description, stock} = req.body;
        const item = await Product.findByIdAndUpdate(req.params.id,
            {name, price, image, description, stock},
            {new: true, runValidators: true});
        
        if(!item) return res.status(404).json({
            message: "Product not found.",
        });
        res.status(200).json(item);
    } catch (e) {
        next (e);
    }
}

export const deleteProduct = async (req, res, next) => {
    try {
        const r = await Product.findByIdAndDelete(req.params.id);           
        if(!item) return res.status(404).json({
            message: "Product not found.",
        });
        res.status(20).json({
            message: "Product deleted."
        });
    } catch (e) {
        next (e);
    }
}

