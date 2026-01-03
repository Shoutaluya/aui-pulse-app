import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import AppHeader from '@/components/layout/app-header';
import { Toaster } from '@/components/ui/toaster';
import { EnergyProvider } from '@/hooks/use-energy-provider';

export const metadata: Metadata = {
  title: 'AUI Pulse',
  description: 'Your Academic Command Center',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <EnergyProvider>
            <SidebarProvider>
            <div className="flex min-h-screen">
                <AppSidebar />
                <div className="flex flex-1 flex-col">
                <AppHeader />
                <SidebarInset>
                    <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
                </SidebarInset>
                </div>
            </div>
            <Toaster />
            </SidebarProvider>
        </EnergyProvider>
      </body>
    </html>
  );
}
