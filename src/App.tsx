import { useState } from "react";
import "./App.css";
import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import Contacts from "./pages/Contacts.tsx";
import Authorization from "./pages/Authorization.tsx";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import Game from "./pages/Game.tsx";
import Registration from "./pages/Registration.tsx";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet,
} from "react-router-dom";

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="authorization" element={<Authorization />} />
          <Route path="game" element={<Game />} />
          <Route path="registration" element = {<Registration/>}/>
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}

export default App;
