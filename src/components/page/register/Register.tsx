import scss from "./register.module.scss";
import { LuUserRound } from "react-icons/lu";
import { CiImageOn } from "react-icons/ci";
import { VscEye } from "react-icons/vsc";
import { useState } from "react";
import { VscEyeClosed } from "react-icons/vsc";
import { FcGoogle } from "react-icons/fc";
import { NavLink } from "react-router-dom";
const Register = () => {
  const [isEye, setIsEye] = useState(false);
  const toggleEye = () => setIsEye(!isEye);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.register}>
          <div className={scss.block}>
            <label htmlFor="name">
              <LuUserRound />
              <input type="text" placeholder="name..." />
            </label>
            <label htmlFor="avatar">
              <CiImageOn />
              <input type="text" placeholder="avatar..." />
            </label>
            <label htmlFor="password">
              <span className={scss.icon} onClick={toggleEye}>
                {isEye ? <VscEyeClosed /> : <VscEye />}
              </span>
              <input
                type={isEye ? "text" : "password"}
                placeholder="password..."
              />
            </label>
            <div className={scss.btn}>
              <button>Sign in</button>
              <NavLink to="/logIn">
                <button>Log in</button>
              </NavLink>

              <button>
                <FcGoogle />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
