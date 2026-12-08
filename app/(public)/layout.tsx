import type { ReactNode } from "react";
import Footer from "@/components/common/footer/footer";
import Navbar from "@/components/common/navbar/navbar";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}