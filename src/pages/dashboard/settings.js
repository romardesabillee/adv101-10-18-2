import Link from "next/link";
import DashboardLayout from "@/Layouts/DashboardLayout";

export default function Settings() {

    return (
        <DashboardLayout>
            <Link href="/dashboard">
                Go to back to dashboard
            </Link>
            <div className="text-7xl">
                Settings
            </div>
        </DashboardLayout>
    )
}