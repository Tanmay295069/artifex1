import { redirect } from "next/navigation";
import StudentDashboard from "@/components/StudentDashboard";
import { getStudentDashboardData } from "@/lib/dashboard-data";

export default async function DashboardPage() {
  const data = await getStudentDashboardData();

  if (!data) {
    redirect("/login");
  }

  return (
    <StudentDashboard
      studentName={data.student.name}
      courses={data.courses.map((c) => ({ ...c, _id: c._id.toString() }))}
      catalog={data.catalog.map((c) => ({ ...c, _id: c._id.toString(), progress: 0 }))}
    />
  );
}

