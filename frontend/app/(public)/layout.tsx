import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StorefrontProvider } from "@/components/StorefrontProvider";
import { PageTransitionWrapper } from "@/components/PageTransitionWrapper";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StorefrontProvider>
      <AnnouncementBar />
      <Header />
      <main className="flex-1 overflow-x-clip">
        <PageTransitionWrapper>{children}</PageTransitionWrapper>
      </main>
      <Footer />
    </StorefrontProvider>
  );
}
