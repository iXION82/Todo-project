import mongoose from "mongoose";

const notesSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Note = mongoose.model("Note", notesSchema);
