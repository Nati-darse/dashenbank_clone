import Navbar from "@/components/common/navbar/navbar";
import Hero from "./_components/hero";
// import Fayda from "./_components/fayda";

export default function Landing (){
  return (
    <>
      <div>
        <Navbar />
        <Hero/>
      </div>
      <main>
        {/* <Fayda /> */}
      </main>
    </> 
  )
}

