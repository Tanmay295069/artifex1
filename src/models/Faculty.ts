import mongoose, { Model, Schema, Types } from "mongoose";

export interface IFaculty {
  _id: Types.ObjectId;
  name: string;
  subject: string;
  experience: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

const FacultySchema = new Schema<IFaculty>(
  {
    name: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

const Faculty = (mongoose.models.Faculty as Model<IFaculty>) || mongoose.model<IFaculty>("Faculty", FacultySchema);

export default Faculty;
