import { useState } from "react";
import EquityTab from "./PricingTab/EquityTab";
import CurrencyTab from "./PricingTab/CurrencyTab";
import CommodityTab from "./PricingTab/CommodityTab";
import "./PricingTab.css"
function PricingTab() {
    const [activeTab, setActiveTab] = useState("equity");
    const tabPositions = {
      equity: "0px",
      currency: "135px", // Adjust based on spacing
      commodity: "295px",
    };
    return (
      <div style={{ margin: "0 11rem 0 11rem" }}>
        <div className="tab">
          <button
            className={`border-0 bg-transparent fs-4 tab-but ${
              activeTab === "equity" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("equity");
            }}
          >
            Equity
          </button>
          <button
            className={`border-0 bg-transparent fs-4 tab-but ${
              activeTab === "currency" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("currency");
            }}
          >
            Currency
          </button>
          <button
            className={`border-0 bg-transparent fs-4 tab-but ${
              activeTab === "commodity" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("commodity");
            }}
          >
            Commodity
          </button>
          <div
            className="tab-underline"
            style={{ left: tabPositions[activeTab] }}
          ></div>
        </div>
        <hr />
        <div className="tab-content">
          {activeTab === "equity" && <EquityTab />}
          {activeTab === "currency" && <CurrencyTab />}
          {activeTab === "commodity" && <CommodityTab />}
        </div>
      </div>
    );
}

export default PricingTab;