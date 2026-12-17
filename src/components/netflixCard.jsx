import { Link } from "react-router-dom";
import netflixCarddata from "../api/netflixCarddata.json"
import { CardDetails } from "./cardDetails";
import style from "./netflixCard.module.css";
import { useState } from "react";
export const NetflixCard =() =>{

//! -----> searching and find the data---<

  const[search,setSearch] =useState("");
  const SearchData = netflixCarddata.filter((curCard)=> {
    
   return curCard.name.toLowerCase().includes(search.toLowerCase())
});

  return (
    <>
    <div className={style.header}>
      <Link to="/">
      <div>
      <h1 className={style.heading}>Netflix Best Series</h1>
      </div>
      </Link>
      <div>
      <input  id={style.search} 
      type="search"
      placeholder="search series"
      value={search}
      onChange={(e)=> setSearch(e.target.value)} />
      </div>
      </div>  
      <section className={style.container}>
    <ul className={style.grid}>
      {
        SearchData.map((elm)=>{
         return <CardDetails key = {elm.id} elm={elm} />
        })      
      }
  </ul>
  </section>
  </>
  );
}

