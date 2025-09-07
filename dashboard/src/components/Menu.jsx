import { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const[selectedMenu, setSelectedMenu] = useState(0);
  const[isProfileOpen, setIsProfileOpen] = useState(true);

  const handleSelectedMenu = (value) => {
    setSelectedMenu(value);
  }

  const handleProfileClick = () => {
    setIsProfileOpen(!isProfileOpen);
  }
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              to="/"
              className={`menu ${selectedMenu === 0 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(0);
              }}
            >
              <p>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link
              to="/orders"
              className={`menu ${selectedMenu === 1 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(1);
              }}
            >
              <p>Orders</p>
            </Link>
          </li>
          <li>
            <Link
              to="/holdings"
              className={`menu ${selectedMenu === 2 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(2);
              }}
            >
              <p>Holdings</p>
            </Link>
          </li>
          <li>
            <Link
              to="/positions"
              className={`menu ${selectedMenu === 3 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(3);
              }}
            >
              <p>Positions</p>
            </Link>
          </li>
          <li>
            <Link
              to="/funds"
              className={`menu ${selectedMenu === 4 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(4);
              }}
            >
              <p>Funds</p>
            </Link>
          </li>
          <li>
            <Link
              to="/apps"
              className={`menu ${selectedMenu === 5 ? "selected" : ""}`}
              onClick={() => {
                handleSelectedMenu(5);
              }}
            >
              <p>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
