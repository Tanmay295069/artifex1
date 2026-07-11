import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { getSessionFromCookies } from "@/lib/session";

export default async function AdminPage() {
  const session = await getSessionFromCookies();

  if (!session || session.role !== "admin") {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
