import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'
import About from './pages/About'
import Bibliographie from './components/Bibliographie' // ← Ajout de l'import manquant

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/bibliographie" element={<Bibliographie />} />
        <Route path="/contact" element={<Contact />} /> {/* Redirige vers Home qui contient #contact */}
      </Routes>
      <ContactForm />
      <Footer />
    </>
  );
}

export default App