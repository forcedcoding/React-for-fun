import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Topbar from "./assets/Topbar";
import Midbar from "./assets/Midbar";
import Bottombar from "./assets/Bottombar";
import Catalog from "./assets/Catalog";
import Home from "./assets/Home";

const App = () => {
  return (
    <BrowserRouter>
      <Topbar />


      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/catalog" element={<Catalog/>}/>
        <Route path="/projects" element={<Midbar/>}/>
        <Route path="/about" element={<Bottombar/>}/>
      </Routes>

      {/* <section id="home">
        <Home />
      </section>

      <section id="catalog">
        <Catalog />
      </section>

      <section id="projects">
        <Midbar />
      </section>

      <section id="about">
        <Bottombar />
      </section> */}
    </BrowserRouter>
  );
};

export default App;
