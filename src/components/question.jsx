import { useState } from "react";
import QuesData from "../api/questionlist.json";
import "../HomePage.css"
export const AskQues = () => {

  const [show, setShow] = useState(false);
  return (
    <>
      <ul className="QuestionData">
        {QuesData.map((data) => {
          return (
            <li key={data.id}>
                <div>
              <button
                className="qns-btn"
                onClick={()=>{
                  setShow(
                    show === data.id ? null :data.id
                  );
                }}>
                <h1>{data.heading}</h1>
              </button>
              </div>
              { show === data.id && (
              <span className="answer">
                <p className="answerData">{data.paragraph}</p>
              </span>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
};
