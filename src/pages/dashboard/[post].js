import { useRouter } from "next/router"
import DashboardLayout from "@/Layouts/DashboardLayout";

export default function Post() {
    const router = useRouter();

    return (
        <DashboardLayout>
            {router.query.post}
        </DashboardLayout>
    )
}