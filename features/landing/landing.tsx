import Navbar from "@/components/common/navbar/navbar";
import Hero from "./_components/hero";
import Fayda from "./_components/fayda";
import Features from "./_components/features";
import Counter from "./_components/counter";
import Goal from "./_components/goal";
import Showcase from "./_components/showcase";
import Footer from "@/components/common/footer/footer";

export default function Landing (){
  return (
    <>
      <div>
        <Navbar />
        <Hero/>
      </div>
      <main>
        <Fayda />
        <Features />
        <Counter />
        <Goal />
        <Showcase />
        <Footer />
      </main>
    </> 
  )
}

