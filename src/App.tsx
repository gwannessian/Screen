import {Routes, Route } from 'react-router-dom'
import Header from "./components/header"
import Main from "./components/main"
import Section from "./components/section"
import FormInputs from "./components/form-inputs"
import Footer from "./components/footer"



function App() {
  return (
    <div className="container mx-auto px-4 ">
      <Header />
      
      <Routes>
        <Route path="/" element={<></>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/services" element={<h1>Services Page</h1>} />
        <Route path="/projects" element={<h1>Projects Page</h1>} />
        <Route path="/our" element={<h1>Our Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>

      <Main />
      <Section />
      <FormInputs />

      <Routes>
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/work" element={<h1>Work Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
