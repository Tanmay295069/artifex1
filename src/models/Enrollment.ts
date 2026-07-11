import mongoose, { Model, Schema, Types } from "mongoose";

export interface IEnrollment {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    progress: { type: Number, default: 0, min: 0, max: 100 },
  },
  { timestamps: true },
);

EnrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

const Enrollment =
  (mongoose.models.Enrollment as Model<IEnrollment>) || mongoose.model<IEnrollment>("Enrollment", EnrollmentSchema);

export default Enrollment;
