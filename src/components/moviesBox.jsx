import { useRef } from "react"
import movies from "../api/movies.json"
import "./moviesBox.css"
import { useNavigate } from "react-router-dom";
export const MoviesBox = ()=>{
    const navigate = useNavigate();

    const sliderRef = useRef(null)
    const handlenext = ()=> {
        sliderRef.current.scrollBy({
            left:600,
            behavior :"smooth",
        });
    };
    return(
        <>
         <div className="trend">
            <h2>Trending Now</h2>
            <div className="movies-Container">
                <ul ref={sliderRef}>
                    {
                      movies.map((data)=>{
                        return (
                            <div className="list-movie">

                            <li onClick={() => navigate("/card")}
                             className = "trendingcard" key = {data.id}>
                                <span className="box-movie">
                                <img src={data.img}
                                height="300px"
                                alt= "img"                   
                                />
                                </span>
                                {/* <span className="movieNum">{data.id}</span> */}
                            </li>
                            </div>
                        )
                      })
                    }
                </ul>
            <button className="nxt-btn" onClick={handlenext}>{">"}</button>
            </div>
         </div>

        </>
    )
}