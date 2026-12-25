"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import ContactForm from "@/components/forms/ContactForm";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";
import "./ContactMain.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const intro: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function ContactMain() {
  return (
    <section className="cpage" aria-labelledby="contact-title">
      <motion.div
        className="cpage__branch"
        aria-hidden="true"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <Image src="/images/about/cherry-branch.webp" alt="" width={480} height={315} sizes="(max-width: 899px) 118px, 32vw" />
      </motion.div>

      <div className="container-x cpage__grid">
        <motion.div className="cpage__copy" variants={intro} initial="hidden" animate="show">
          <motion.div
            className="cpage__hill"
            aria-hidden="true"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <Image src="/images/namsan-spring.webp" alt="" width={1100} height={680} preload sizes="(max-width: 899px) 560px, 1300px" />
          </motion.div>
          <motion.h1 variants={rise} id="contact-title" className="cpage__title">
            Talk to Our Team <span className="cpage__accent">About Studying in Korea.</span>
          </motion.h1>
          <motion.p variants={rise} className="cpage__sub">
            Ask us about Korean classes, university applications or student visas. Tell us what you need and we will
            guide you to the next step.
          </motion.p>
          <motion.div variants={rise} className="cpage__quick">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="cpage__wa">
              <WhatsAppIcon size={20} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="cpage__card"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
        >
          <h2 className="cpage__card-title">Send us a message</h2>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
