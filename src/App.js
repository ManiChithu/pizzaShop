import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Carouselsw from "./Bootstrap/Carouselsw";
import Navbarw from "./Bootstrap/Navbarw";
import Menu from "./Bootstrap/Menu";
import Order from "./Bootstrap/order";
import Commands from "./Bootstrap/Commands";
import Pickoftheweek from "./Bootstrap/Pickoftheweek";
import { BrowserRouter, Route, Routes,  } from "react-router-dom";
function App() {
  return (
    <div>
    <BrowserRouter>
       <Navbarw/>
      <Routes>
        <Route element={<Carouselsw/>}path="/"></Route>
        <Route element={<Menu/>}path="/Menu"></Route>
        <Route element={<Order/>}path="/order"></Route>
        <Route element={<Commands/>}path="/Commands"></Route>
        <Route element={<Pickoftheweek/>}path="/Pickoftheweek"></Route>
      </Routes>
      </BrowserRouter>
    
    </div>
  );
}
export default App;
