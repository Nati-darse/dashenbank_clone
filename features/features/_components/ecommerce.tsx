import Image from "next/image";
import { ecommercePhone } from "@/public/images";

export default function Ecommerce() {
  return (
    <section
      id="ecommerce"
      className="relative overflow-hidden bg-black bg-repeat py-8 bg-blend-overlay md:min-h-screen"
    >
      <div
        aria-hidden
        className="absolute -right-[10%] top-1/2 size-75 -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div
        aria-hidden
        className="absolute -left-[10%] top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div className="relative flex flex-col items-center justify-center gap-4 p-12 px-4 text-center md:px-0">
          <h2 className="text-2xl font-bold text-white md:text-4xl">E-Commerce</h2>
          <p className="max-w-xl text-sm text-white/75">
            Help users manage their money effortlessly with instant transfers, clear budgeting, and easy
            payments—all in one place.
          </p>
          <Image
            src={ecommercePhone}
            alt="Dashen Super App e-commerce screen with product categories and floating products"
            sizes="(min-width: 768px) 800px, 100vw"
            className="mx-auto h-auto w-full max-w-[800px]"
          />
      </div>
    </section>
  );
}