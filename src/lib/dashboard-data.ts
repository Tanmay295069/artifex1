import dbConnect from "@/lib/mongodb";
import { getSessionFromCookies } from "@/lib/session";
import Course from "@/models/Course";
import Enrollment from "@/models/Enrollment";
import User from "@/models/User";

export async function getStudentDashboardData() {
  const session = await getSessionFromCookies();
  if (!session || session.role !== "student") {
    return null;
  }

  await dbConnect();

  const user = await User.findById(session.sub).lean();
  if (!user) {
    return null;
  }

  const enrollments = await Enrollment.find({ userId: user._id }).lean();
  const courseIds = enrollments.map((item) => item.courseId);
  const courses = await Course.find({ _id: { $in: courseIds } }).lean();
  const allCourses = await Course.find().lean();

  const entries = courses.map((course) => {

    const enrollment = enrollments.find((item) => item.courseId.toString() === course._id.toString());
    return {
      ...course,
      progress: enrollment?.progress || 0,
    };
    console.log("282882");
  });

  return {
    student: {
      id: user._id.toString(),
      name: user.name,
      phone: user.phone,
    },
    courses: entries,
    catalog: allCourses,
  };
}

