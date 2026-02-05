import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Apply for Account",
    description: "Start your institutional application for PrivateBondMarchants.",
};

export default function ApplyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
