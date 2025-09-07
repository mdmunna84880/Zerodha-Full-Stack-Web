import "./Pricing.css";
import { Link } from "react-router-dom";
function Pricing() {
  return (
    <div className="container my-5">
      <div className="row mx-5 my-5">
        <div className="col-5">
          <h1>Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <Link to="#" className="text-decoration-none">
            See pricing<i className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>
        <div className="col-7">
          <div className="row">
            <div className="col-3 position-relative">
              <img
                src="/media/images/pricing0.svg"
                alt="Image of price zero"
                className="img-fluid price-img"
              />
              <div
                className="position-absolute"
                style={{ top: "58%", left: "55%" }}
              >
                <p className="price-text text-muted">Free account</p>
                <p className="price-text text-muted">opening</p>
              </div>
            </div>
            <div className="col-5 ml-5 position-relative">
              <img
                src="/media/images/pricing0.svg"
                alt="Image of price zero"
                className="img-fluid price-img"
              />
              <div
                className="position-absolute"
                style={{ top: "55%", left: "38%" }}
              >
                <p className="price-text text-muted">Free equity delivery</p>
                <p className="price-text text-muted">and direct mutual funds</p>
              </div>
            </div>
            <div className="col-4 position-relative">
              <img
                src="/media/images/intradayTrades.svg"
                alt="Image of price twenty"
                className="img-fluid price-img"
              />
              <div
                className="position-absolute"
                style={{ top: "50%", left: "55%" }}
              >
                <p className="price-text text-muted">Intraday and</p>
                <p className="price-text text-muted">F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row mx-5">
        <div className="col-5">
          <img src="/media/images/education.svg" alt="" />
        </div>
        <div className="col-1"></div>
        <div className=" col-6">
          <h1 className="fs-2 mb-3">Free and open market education</h1>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <p>
            <Link to="#" className="text-decoration-none">
              Varsity <i className="fa-solid fa-arrow-right-long"></i>{" "}
            </Link>
          </p>

          <p className="text-muted">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <p>
            <Link to="#" className="text-decoration-none">
              TradingQ&A <i className="fa-solid fa-arrow-right-long"></i>{" "}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
