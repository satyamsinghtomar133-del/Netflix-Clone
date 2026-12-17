import style from "./netflixCard.module.css";
export const CardDetails = ({ elm }) => {
  const { name, id, img_url, rating, description, genre, cast, watch_url } =
    elm;

  const ratingClass = rating >= 8.5 ? style["super-hit"] : style.average;
  return (
    <li className={style.cardlist}>
      <div className={style.cardimg}>
        <img src={img_url} alt="img" />
      </div>
      <div className={style["card-info"]}>
        <h1> Series: {name} </h1>
        <h2>
          Rating:
          <span className={`${style.rating} ${ratingClass}`}> {rating}</span>
        </h2>
        <p>Summary :{description}</p>
        <p>cast :{cast.join(",")}</p>
        <p>genre :{genre.join(",")}</p>
        <a href={watch_url}>
          <button className={style.watchbtn}><p>Watch Now</p></button>
        </a>
      </div>
    </li>
  );
};
