"use client";

import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef } from "react";
import AppointmentForm from "@/components/bespoke/AppointmentForm";
import BespokeFAQ from "@/components/bespoke/BespokeFAQ";
import PageTransition from "@/components/ui/PageTransition";

const steps = [
  {
    num: "01",
    title: "Konsultasi",
    desc: "Ceritakan impian dan visi Anda. Tim kami mendengarkan setiap detail untuk memahami jiwa dari karya yang akan diciptakan.",
  },
  {
    num: "02",
    title: "Desain",
    desc: "Desainer kami merancang sketsa eksklusif dan rendering 3D perhiasan Anda, hingga setiap detail sempurna seperti yang Anda bayangkan.",
  },
  {
    num: "03",
    title: "Pengerjaan",
    desc: "Pengrajin tangan berpengalaman mengeksekusi setiap detail dengan presisi dan dedikasi selama 4 hingga 8 minggu pengerjaan.",
  },
  {
    num: "04",
    title: "Seremoni",
    desc: "Perhiasan Anda tiba dalam kotak kayu premium eksklusif, lengkap dengan sertifikat keaslian dan garansi seumur hidup.",
  },
];

function StepCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col relative w-full pt-8"
    >
      <div className="font-display text-[48px] text-gold/20 mb-4 leading-none">
        {step.num}
      </div>
      <h3 className="font-display text-[24px] text-ivory mb-4">{step.title}</h3>
      <p className="font-sans text-[13px] text-antique leading-relaxed pr-4">
        {step.desc}
      </p>
    </motion.div>
  );
}

export default function BespokeClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <PageTransition>
      <main className="w-full bg-obsidian">
        {/* SECTION 1 - Hero */}
        <section
          ref={heroRef}
          className="relative min-h-[70vh] bg-[#0D0D0D] flex items-center justify-center text-center mt-24 overflow-hidden"
        >
          {/* Animated background radial glow */}
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,165,62,0.06)_0%,_transparent_70%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(13,13,13,0.9)_100%)] z-10" />
          </motion.div>

          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 px-6 flex flex-col items-center"
          >
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[11px] text-gold uppercase mb-6"
            >
              BESPOKE SERVICE
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[50px] md:text-[80px] text-ivory font-light leading-[1.1]"
            >
              Your Vision.
              <br />
              Our Craft.
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="h-px bg-gold mx-auto my-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display italic text-[18px] md:text-[22px] text-antique max-w-xl"
            >
              &ldquo;Perhiasan yang hanya ada satu di dunia — milik Anda.&rdquo;
            </motion.p>
          </motion.div>
        </section>

        {/* SECTION 2 - Process Steps */}
        <section className="py-24 px-8 border-y border-gold/15 bg-[#111]">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-display text-4xl text-ivory mb-4">
                The Process
              </h2>
              <div className="w-10 h-px bg-gold mx-auto" />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 lg:gap-8">
              {steps.map((step, idx) => (
                <StepCard key={step.num} step={step} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3 - Appointment Form */}
        <section className="py-32 px-6 bg-obsidian">
          <div className="max-w-[1000px] mx-auto">
            <div className="text-center mb-16">
              <span className="font-sans text-[10px] tracking-[0.4em] text-gold text-center uppercase mb-4 block">
                BEGIN YOUR JOURNEY
              </span>
              <h2 className="font-display text-[40px] md:text-[52px] text-ivory font-light">
                Book a Consultation
              </h2>
              <div className="w-10 h-px bg-gold mx-auto mt-6" />
            </div>

            <AppointmentForm />
          </div>
        </section>

        {/* SECTION 4 - FAQ */}
        <section className="py-24 px-6 bg-[#111]">
          <div className="max-w-[1000px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-[40px] md:text-[52px] text-ivory font-light text-center">
                Frequently Asked Questions
              </h2>
            </div>
            <BespokeFAQ />
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
