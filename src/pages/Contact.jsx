import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2 className="sectiontitle">Contact</h2>
      <p className="contactsub">Wanting to talk? Send a message here.</p>
      <ContactForm />
    </section>
  );
}
