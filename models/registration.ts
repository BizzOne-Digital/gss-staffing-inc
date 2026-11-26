import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const registrationSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    phone: { type: String, required: true, trim: true, minlength: 7, maxlength: 30 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    applicantType: { type: String, required: true, enum: ["job-seeker", "employer"] },
    workType: { type: String, required: true, trim: true, minlength: 2, maxlength: 200 },
    message: { type: String, trim: true, maxlength: 2000, default: "" },
  },
  { timestamps: true, strict: "throw", versionKey: false },
);

// Supports reviewing the newest submissions in Atlas.
registrationSchema.index({ createdAt: -1 });

export type RegistrationDoc = InferSchemaType<typeof registrationSchema>;

export const Registration: Model<RegistrationDoc> =
  (mongoose.models.Registration as Model<RegistrationDoc>) ||
  mongoose.model<RegistrationDoc>("Registration", registrationSchema);
