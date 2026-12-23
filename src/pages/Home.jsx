import Hero from "../components/Hero";
import Quiz from "../components/Quiz";
import Services from "../components/Services";
import Partners from "../components/Partners";
import Advantages from "../components/Advantages";
import ContactForm from "../components/ContactForm";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <Quiz />
      <Services />
      <Partners />
      <Advantages />
      <ContactForm />
    </main>
  );
}

export default Home;