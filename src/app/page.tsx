import { Banner } from "@/components/banner";
import { Cta } from "@/components/cta";
import Featured from "@/components/featured";
import { Testimonials } from "@/components/testimonials";
import { WhyChoose } from "@/components/why-choose";

export const instance = false;

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Banner />
      <Featured></Featured>
      <WhyChoose />
      <Testimonials />
      <Cta />
    </main>
  );
}
