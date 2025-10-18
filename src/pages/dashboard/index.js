import DashboardLayout from "@/Layouts/DashboardLayout";
import Link from "next/link";

export default function Dashboard() {

    return (
        <DashboardLayout>
            <Link href="/dashboard/settings">
                Go to back to dashboard
            </Link>
            <div className="text-7xl">
                Dashboard
            </div>
        </DashboardLayout>
    );
}