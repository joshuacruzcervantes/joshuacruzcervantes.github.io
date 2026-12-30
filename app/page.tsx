/**
 * HOME PAGE
 * ---------
 * This is the single-page portfolio. It simply stacks the section components in
 * order. Each section manages its own layout and pulls its text from
 * lib/content.ts, so this file rarely needs to change — to reorder sections,
 * just move the lines around.
 *
 * Section order matches the spec:
 *   Hero → CompTIA certs → NET25 feature → Latest research → About → Teaching →
 *   Projects → SecondBrain → Automation → Contact
 *   (Credentials now live inside About.)
 */
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Featured from "@/components/Featured";
import About from "@/components/About";
import CertModels from "@/components/CertModels";
import Teaching from "@/components/Teaching";
import Projects from "@/components/Projects";
import LatestResearch from "@/components/LatestResearch";
import SecondBrain from "@/components/SecondBrain";
import Automation from "@/components/Automation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Fixed top navigation (overlays the page) */}
      <Navbar />

      <main>
        {/* 1. Hero — loads clean & professional first */}
        <Hero />

        {/* CompTIA certs: 3D models, Security+ shown as in progress */}
        <CertModels />

        {/* 2. NET25 Kada Umaga feature: big, always-dark spotlight */}
        <Featured />

        {/* Latest research: 3 citable data posts + Open Data */}
        <LatestResearch />

        {/* 3. About */}
        <About />

        {/* 4. Teaching — sells the academe pivot */}
        <Teaching />

        {/* 6. Projects / Labs */}
        <Projects />

        {/* Claude x Obsidian: live graph of the real vault */}
        <SecondBrain />

        {/* n8n: the real comment-inbox workflow */}
        <Automation />

        {/* 8. Contact (also shows the Elevate Pay partner line) */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
