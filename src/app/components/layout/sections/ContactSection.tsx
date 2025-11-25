import React from "react";
import ContactForm from "../ContactForm";

const ContactSection = () => {
  return (
    <section id="contact" className="relative my-24 z-50">
      <div className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-2xl p-4 md:p-8 text-white">
        <header className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            Let{"'"}s build something great.
          </h2>
          <p className="opacity-75 text-sm md:text-base mt-2">
            Ready to start your next project? I{"'"}m currently open to new
            opportunities.
          </p>
        </header>
        <ContactForm />
      </div>
    </section>
  );
};

export default ContactSection;
