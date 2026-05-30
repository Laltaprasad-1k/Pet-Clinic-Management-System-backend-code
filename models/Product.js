
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productTitle: {
      type: String,
      required: true,
      trim: true,
    },

    brandName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["foods", "snacks&treats"],
      required: true,
    },

    weightGroupTag: {
      type: String,
      trim: true,
    },

    salePrice: {
      type: Number,
      required: true,
    },

    originalListPrice: {
      type: Number,
      default: 0,
    },

    briefCatalogDescription: {
      type: String,
    },

    activeChemicalComposition: {
      type: String,
    },

    recommendedDosageInstructions: {
      type: String,
    },

    productImage: {
      type: String, // image URL or filename
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


export default mongoose.model("Product",productSchema);