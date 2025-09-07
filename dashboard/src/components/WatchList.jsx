import { useState } from "react";
import {watchlist} from "../data/data"
import { Tooltip, Grow } from "@mui/material";
import {BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz} from "@mui/icons-material";

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> 9 / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index)=>{
          return <WatchListItem stock = {stock} key={index}/>;
        })}
      </ul>
    </div>
  );
};

export default WatchList;


const WatchListItem = ({stock})=>{
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter = ()=>{
    setShowWatchListActions(true);
  }

  const handleMouseLeave = () => {
    setShowWatchListActions(false);
  };

return (
  <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
    <div className="item">
      {/* To change the color of stock name on the basis of down and up */}
      <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
      <div className="itemInfo">
        <span className="percent">{stock.percent}</span>
        {stock.isDown ? (
          <KeyboardArrowDown className="down" />
        ) : (
          <KeyboardArrowUp className="up" />
        )}
        <span className="price">{stock.price}</span>
      </div>
    </div>
    {showWatchListActions && <WatchListActions uuid={stock.index}/>}
  </li>
);
}

const WatchListActions = ({uuid})=>{
  function GrowTransition(props) {
    return <Grow {...props} timeout={300} />;
  }

  return (
    <span className="actions">
      <span style={{display: "flex", alignItems: "center"}}>
        <Tooltip
          title="Buy"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon"/>
          </button>
        </Tooltip>
        <Tooltip
          title="More"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <MoreHoriz className="icon"/>
          </button>
        </Tooltip>
      </span>
    </span>
  );
}