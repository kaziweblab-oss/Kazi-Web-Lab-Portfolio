import mongoose from "mongoose";

const TechnologiesSchema = mongoose.Schema(
  {
    technologies: {
      type: [
        new mongoose.Schema(
          {
            name: {
              type: String,
              trim: true,
              require: [true, "Technology name is required."],
            },
            icon: {
              type: String,
              trim: true,
              trim: true,
              required: [true, "Technology Icon is required."],
            },
          },
          { _id: false },
        ),
      ],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const Technologies = mongoose.model("Technologies", TechnologiesSchema);
