import type { Metadata, Viewport } from "next";
import ClientShell from "./client-shell";
import "./globals.css";

export const metadata: Metadata = {
    applicationName: "Metro Seat",
    title: {
        default: "Metro Seat",
        template: "%s | Metro Seat",
    },
    description: "출퇴근길 지하철 빈자리 제보와 내 역 알림을 관리하는 PWA",
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "Metro Seat",
    },
    formatDetection: {
        telephone: false,
    },
};

export const viewport: Viewport = {
    themeColor: "#2563eb",
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko">
            <body>
                <ClientShell>
                    {children}
                </ClientShell>
            </body>
        </html>
    )
}
