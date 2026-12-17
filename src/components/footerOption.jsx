import { IoLanguageSharp } from "react-icons/io5"
import option from "../api/footerOption.json"
export const FooterOption = ()=>{
    return(
        <>
        <ul>
            {option.map((item)=>{
                return(
                    <li key={item.id}>
                        <a href={item.link} target="_blank">{item.heading}</a>
                    </li>
                )

            })

            }
        </ul>
        <div className="lang-box">
                               <IoLanguageSharp /> 
                           <select className="lang">
                               <option value="English">English</option>
                               <option value="Hindi">Hindi</option>
                           </select>
                           </div>
        <p className="down">Netflix India</p>
        <span><p className="down">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p></span>
        
        </>
    )
}