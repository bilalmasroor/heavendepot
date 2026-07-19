import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "HeavenDepot - Store Dashboard",
    description: "HeavenDepot - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
