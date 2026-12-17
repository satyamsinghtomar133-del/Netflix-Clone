import "./HomePage.css";
import { Link } from "react-router-dom";
import InfoData from "./api/netflixinfo.json";
import { FooterOption } from "./components/footerOption";
import { AskQues } from "./components/question";
import { MoviesBox } from "./components/moviesBox";
import { IoLanguageSharp } from "react-icons/io5";
import { IoTv, IoTelescope, IoChatboxSharp } from "react-icons/io5";
import { MdDownloadForOffline } from "react-icons/md";
export const HomePage = () => {
  const icons = {
    IoTv,
    MdDownloadForOffline,
    IoTelescope,
    IoChatboxSharp,
  };
  return (
    <>
      <div className="body-container">
        <header className="navbar">
          <div className="netflix-logo">
            <img />
          </div>
          <div className="net-option">
            <div className="lang-box">
              <IoLanguageSharp />
              <select className="lang">
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
            <Link to="/login">
              <button className="sign">Signup</button>
            </Link>
          </div>
        </header>
        <div className="mid-container">
          <div className="heading-data">
            <div className="data-box">
              <h1 className="main-heading">
                Unlimited movies, shows, and more
              </h1>
              <h2>Starts at ₹149. Cancel at any time.</h2>
            </div>
            <p className="fst-para">
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>
            <div className="tech-div">
              <input
                className="inp-email"
                type="email"
                placeholder="Email address"
              />
              <button className="btn">Get Started</button>
            </div>
          </div>
        </div>
      </div>
      <section className="sec">
        {/* Movies Container */}
        <section>
          <MoviesBox />
        </section>
        {/*! information section */}
        <section className="info-sec">
          <h2>More reasons to join</h2>
          <div className="info-card">
            <ul className="card-grid">
              {InfoData.map((elm) => {
                const Icon = icons[elm.icon];
                return (
                  <div className="list">
                    <li key={elm.id}>
                      <h2>{elm.heading}</h2>
                      <p>{elm.para}</p>
                      <span className="iconsStyle">
                        {Icon && <Icon className="icon" />}
                      </span>
                    </li>
                  </div>
                );
              })}
            </ul>
          </div>
        </section>
        <div className="Qns-container">
          <h2>Frequently Asked Questions</h2>
          <AskQues />
        </div>
        <div className="foot">
          <p className="fst-para">
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          <div className="tech-div">
            <input
              className="inp-email"
              type="email"
              placeholder="Email address"
            />
            <button className="btn">Get Started</button>
          </div>
        </div>
        {/* !Footer Start here */}
        <section className="footer">
          <span>
            <p>
              Questions? Call <a href="@#">000-800-919-1743</a>
            </p>
          </span>
          <div className="moreOption">
            <FooterOption />
          </div>
        </section>
      </section>
    </>
  );
};
