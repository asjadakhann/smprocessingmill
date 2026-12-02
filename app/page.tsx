import { FloatingActions } from "./components/floating-actions";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import { OperationsBanner } from "./components/operations-banner";
import {
  About,
  CallToAction,
  Capabilities,
  CeoMessage,
  Commitment,
  Contact,
  Footer,
  Hero,
  Highlights,
  Leadership,
  Process,
  Products,
  WhyUs,
} from "./components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <OperationsBanner />
        <Capabilities />
        <About />
        <Process />
        <Products />
        <Commitment />
        <Leadership />
        <CeoMessage />
        <WhyUs />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <Motion />
    </>
  );
}
