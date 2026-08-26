import { About } from "@/components/sections/About";
import { Academic } from "@/components/sections/Academic";
import { Appointment } from "@/components/sections/Appointment";
import { Awards } from "@/components/sections/Awards";
import { Conditions } from "@/components/sections/Conditions";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Education } from "@/components/sections/Education";
import { EmergencyNotice } from "@/components/sections/EmergencyNotice";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Locations } from "@/components/sections/Locations";
import { PatientInfo } from "@/components/sections/PatientInfo";
import { PatientJourney } from "@/components/sections/PatientJourney";
import { Procedures } from "@/components/sections/Procedures";
import { Testimonials } from "@/components/sections/Testimonials";
import { demo } from "@/content/site";

export default function Home() {
  return (
    <main id="main">
      <p className="bg-gold-soft px-5 py-2 text-center text-[0.7rem] tracking-[0.12em] text-navy">
        {demo.banner}
      </p>
      <Hero />
      <Credentials />
      <About />
      <Expertise />
      <Conditions />
      <Procedures />
      <Experience />
      <Education />
      <Awards />
      <Academic />
      <PatientJourney />
      <PatientInfo />
      <Testimonials />
      <Faq />
      <Appointment />
      <Locations />
      <Contact />
      <EmergencyNotice />
    </main>
  );
}
