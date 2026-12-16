import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Playground } from "@/components/interactive/Playground";
import { Path } from "@/components/sections/Path";
import { SideQuestTeaser } from "@/components/sections/SideQuestTeaser";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <SelectedWork />
        <Playground />
        <Path />
        <SideQuestTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
