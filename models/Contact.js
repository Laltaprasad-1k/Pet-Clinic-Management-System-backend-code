
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: [
        "order_issue",
        "product_query",
        "grooming_appointment",
        "wholesaler_inquiry",
        "other",
      ],
      required: true,
    },

    message: {
      type: String,
      required: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Contact",
  contactSchema
);