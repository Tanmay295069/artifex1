import mongoose, { Model, Schema, Types } from "mongoose";

export interface ICourse {
  _id: Types.ObjectId;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  notesUrl: string;
  classLink: string;
  level: string;
  duration: string;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    thumbnail: { type: String, required: true, trim: true },
    videoUrl: { type: String, required: true, trim: true },
    notesUrl: { type: String, required: true, trim: true },
    classLink: { type: String, required: true, trim: true },
    level: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

const Course = (mongoose.models.Course as Model<ICourse>) || mongoose.model<ICourse>("Course", CourseSchema);

export default Course;
