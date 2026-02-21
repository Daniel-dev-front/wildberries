import React, { useState } from "react";
import Header from "./components/header/Header";
import Cards from "./components/cards/Cards";
import { Route, Routes } from "react-router-dom";
import Count from "./pages/basket/Count";
import Footer from "./components/footer/Footer.jsx";
import Login from "./pages/login/Login.jsx";
import AddCont from "./pages/adress/AddCont.jsx";
const App = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [basket, setBasket] = useState(0);
  const newUser = (newNum) => {
    let data = JSON.parse(localStorage.getItem("user")) || [];
    data.push(newNum);
    localStorage.setItem("user", JSON.stringify(data));
  };

  return (
    <div>
      <Header openLogin={() => setIsLoginOpen(true)} basket={basket} />
      <Routes>
        <Route path="/besplatnaya-dostavka" element={<AddCont />} />
        <Route
          path="/"
          element={<Cards setBasket={setBasket} basket={basket} />}
        />{" "}
        <Route
          path="/basket"
          element={
            <Count
              openLogin={() => setIsLoginOpen(true)}
              basket={basket}
              setBasket={setBasket}
            />
          }
        />
      </Routes>
      {isLoginOpen && (
        <Login close={() => setIsLoginOpen(false)} newUser={newUser} />
      )}

      <Footer />
    </div>
  );
};

export default App;
