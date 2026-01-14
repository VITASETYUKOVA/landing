import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Footer from "./components/Footer";

function App() {
  return (
    <>
        <div className="top-bar" />
      <Header />
       <div className="section-divider section-divider--plain"></div>
      <Hero />
       <div className="section-divider section-divider--fade"></div>
      <Services />
       <div className="section-divider section-divider--fade"></div>
      <Footer />
       
    </>
  );
}

export default App;