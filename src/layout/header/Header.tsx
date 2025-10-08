import scss from "./header.module.scss";
import { IoIosSearch } from "react-icons/io";
import { PiBagThin } from "react-icons/pi";
import { FaUserTie } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { FaUsersViewfinder } from "react-icons/fa6";
const Header = () => {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.headerContainer}>
          <div className={scss.header}>
            <NavLink to="/">
              {" "}
              <img src="/logo40.webp" alt="" />
            </NavLink>
          </div>
          <div className={scss.icons}>
            <IoIosSearch style={{ cursor: "pointer" }} />
            <NavLink to="/basket">
              <PiBagThin style={{ cursor: "pointer" }} />
            </NavLink>
            <NavLink to="/admin">
              <FaUserTie style={{ cursor: "pointer" }} />
            </NavLink>
            <NavLink to="/register">
              <FaUsersViewfinder />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
