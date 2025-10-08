import scss from "./login.module.scss";
import { LuUserRound } from "react-icons/lu";

import { VscEye } from "react-icons/vsc";
import { useState } from "react";
import { VscEyeClosed } from "react-icons/vsc";
import { FcGoogle } from "react-icons/fc";
const LogIn = () => {
  const [isEye, setIsEye] = useState(false);
  const toggleEye = () => setIsEye(!isEye);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.logIn}>
          <div className={scss.register}>
            <div className={scss.block}>
              <label htmlFor="name">
                <LuUserRound />
                <input type="text" placeholder="name..." />
              </label>
              <label htmlFor="password">
                <span className={scss.icon} onClick={toggleEye}>
                  {isEye ? <VscEyeClosed /> : <VscEye />}
                </span>
                <input
                  type={isEye ? "text" : "password"}
                  placeholder="password..."
                />
              </label>{" "}
              <div className={scss.btn}>
                <span>Add</span>
                <span>
                  <FcGoogle />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
