import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "HeavenDepot - Admin",
    description: "HeavenDepot - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
