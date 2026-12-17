import { Fragment } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./components/netflixCard.module.css"
import {HomePage} from "./HomePage.jsx";
import {NetflixCard} from "./components/netflixCard.jsx"
import {LoginForm} from "./components/login.jsx"
export const App  = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path ="/" element ={<HomePage/>}/>
    <Route path ="/login" element ={<LoginForm/>}/>
    <Route path ="/card" element ={<NetflixCard/>}/>
   </Routes>
   </BrowserRouter>
  )
};
