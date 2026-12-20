import ContactForm from "../components/ContactForm";

function Contacts() {
  return (
    <main className="inner-page">
      <div className="container">
        <span className="inner-page__eyebrow">
          GARUDA SOLUTION
        </span>
        <h1>Контакты</h1>
        <p>Свяжитесь с нашей командой.</p>
      </div>

      <ContactForm />
    </main>
  );
}

export default Contacts;