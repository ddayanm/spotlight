import scss from "./footer.module.scss";
import { IoLogoFacebook } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { IoLogoTiktok } from "react-icons/io5";
import { FaCcVisa } from "react-icons/fa6";
import { FaCcMastercard } from "react-icons/fa6";
import { BsPaypal } from "react-icons/bs";
import { FaCcAmex } from "react-icons/fa6";
import { FaCcDinersClub } from "react-icons/fa";
import { FaCcDiscover } from "react-icons/fa";
const Footer = () => {
  return (
    <div className={scss.container}>
      <div className={scss.all}>
        <div className="container">
          <div className={scss.card}>
            <div className={scss.img}>
              <img src="/logo-small.avif" alt="" />
              <h1>
                A brand that strives to inspire and push creative culture
                forward.
              </h1>
              <p>
                We approach our work with the mentality that every product made
                is a learning experience to <br /> improve our craft. We are
                practitioners and purveyors of creative culture and are inspired{" "}
                <br />
                by its various forms from art, design, fashion, music, film,
                food, and more.
              </p>
              <div className={scss.icons}>
                <IoLogoFacebook />
                <FaInstagram />
                <FaYoutube />
                <IoLogoTiktok />
                <FaSquareXTwitter />
              </div>
            </div>
          </div>
       
          {/* <hr className={scss.hr} /> */}
          <div className={scss.footer}>
            <div className={scss.footerCon}>
              <h3>Country/region</h3>
              <div className={scss.select}>
                <select className="">
                  <option value="canada">Canada (CAD $)</option>
                  <option value="united">Unites States (CAD $)</option>
                </select>
              </div>
            </div>
            <div className={scss.i}>
              <FaCcVisa style={{ color: "blue"}}/>
              <FaCcMastercard  style={{ color: "red"}}/>
              <FaCcAmex  style={{ color: "blue"}}/>
              <BsPaypal  style={{ color: "blue"}}/>
              <FaCcDinersClub  style={{ color: "skyblue"}}/>
              <FaCcDiscover  style={{ color: "orange"}}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
