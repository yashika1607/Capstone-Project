import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: Array,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  offerPrice: {
    type: Number,
    required: true,
  },
  image: {
    type: Array,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  inStock: {
    type: Boolean,
    required: true,
    default: true,
  },
  // Fertilizer-specific attributes
  quantity: {
    type: String,
    default: "", // e.g., "5kg", "10kg", "25kg", "50kg"
  },
  npkRatio: {
    type: String,
    default: "", // e.g., "10-10-10", "19-19-19", "15-15-15"
  },
  applicationMethod: {
    type: String,
    default: "", // e.g., "Foliar Spray", "Soil Application", "Drip Irrigation", "Broadcasting"
  },
  coverageArea: {
    type: String,
    default: "", // e.g., "1 acre", "500 sq ft", "1000 sq meters"
  },
  shelfLife: {
    type: String,
    default: "", // e.g., "2 years", "18 months", "3 years"
  },
});

const Product = mongoose.model("Product", productSchema);
export default Product;