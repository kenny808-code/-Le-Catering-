import { contactData } from "../../Data/SectionData";
import ContactForm from "../Commons/ContactForm";

function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-8 py-8 scroll-smooth">
      <h1 className="text-2xl md:text-4xl mb-2 font-serif tracking-[0.15em] py-10">
        {contactData.title}
      </h1>
      <p className="text-black font-serif text-sm">
        {contactData.description1}
      </p>
      <p className="text-black font-serif mb-6 text-sm">
        {contactData.description2}
      </p>
      <p className="text-md font-semibold font-serif text-[#5a7b8a] mb-4">
        {contactData.address}
      </p>
      <p className="text-black font-serif mb-6 text-sm">
        You can also contact us by phone{" "}
        <span className="font-sans">{contactData.phone}</span> or email{" "}
        {contactData.email}, or you can send us a message here:
      </p>
      <ContactForm />
    </section>
  );
}

export default Contact;
