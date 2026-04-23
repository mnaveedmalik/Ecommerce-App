const mongoose = require('mongoose');

// Product (Schema)
const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    category: {
        type: String
    },
    image: {
        type: String  // network image link 
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Is nakshe ko "Product" ke naam se model bana kar export kar rahe hain
module.exports = mongoose.model('Product', productSchema);