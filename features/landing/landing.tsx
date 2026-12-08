import Hero from "./_components/hero";
import Fayda from "./_components/fayda";
import Features from "./_components/features";
import Counter from "./_components/counter";
import Goal from "./_components/goal";
import Showcase from "./_components/showcase";
import Blogs from "./_components/blogs";

export default function Landing (){
  return (
    <>
      <main>
        <Hero/>
        <Fayda />
        <Features />
        <Counter />
        <Goal />
        <Showcase />
        <Blogs />
      </main>
    </> 
  )
}

