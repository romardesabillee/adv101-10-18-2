import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }) {

    return (
        <div className="flex">
            <Sidebar />
            <main className="p-4">
                {children}
            </main>
        </div>
    )
}