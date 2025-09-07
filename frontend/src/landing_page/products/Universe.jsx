import "./Universe.css";
function Universe() {
  return (
    <div className="text-center my-5 py-5">
      <h1>The Zerodha Universe</h1>
      <p>
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div
        className="row mx-5 px-5 my-5 align-items-center "
        style={{ fontSize: "12px", fontWeight: "500" }}
      >
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe"
          >
            <div>
              <img
                src="media\images\zerodhaFundhouse.png"
                alt=""
                style={{
                  width: "198.19px",
                  height: "55px",
                }}
              />
            </div>
            <p className="opacity-75 mt-4">
              Our asset management venture <br /> that is creating simple and
              transparent index <br /> funds to help you save for your goals.
            </p>
          </a>
        </div>
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe"
          >
            <img
              src="media\images\sensibullLogo.svg"
              alt=""
              style={{
                width: "288.89px",
                height: "40px",
                marginBottom: "12px",
              }}
            />

            <p className="opacity-75 mt-4">
              Options trading platform that lets you <br /> create strategies,
              analyze positions, and examine <br /> data points like open
              interest, FII/DII, and more.
            </p>
          </a>
        </div>
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe"
          >
            <img
              src="media\images\tijori.svg"
              alt=""
              style={{
                width: "145.49px",
                height: "55px",
              }}
            />
            <p className="opacity-75 mt-4">
              Investment research platform <br /> that offers detailed insights
              on stocks, <br /> sectors, supply chains, and more.
            </p>
          </a>
        </div>
      </div>
      <div
        className="row mx-5 px-5 my-5 align-items-center "
        style={{ fontSize: "12px", fontWeight: "500" }}
      >
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe"
          >
            <div>
              <img
                src="media\images\streakLogo.png"
                alt=""
                style={{
                  width: "166.48px",
                  height: "55px",
                }}
              />
            </div>
            <p className="opacity-75 mt-4">
              Systematic trading platform <br /> that allows you to create and
              backtest <br /> strategies without coding.
            </p>
          </a>
        </div>
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe"
          >
            <img
              src="media\images\smallcaseLogo.png"
              alt=""
              style={{
                width: "210.48px",
                height: "55px",
              }}
            />

            <p className="opacity-75 mt-4">
              Thematic investing platform <br /> that helps you invest in
              diversified <br /> baskets of stocks on ETFs.
            </p>
          </a>
        </div>
        <div className="col">
          <a
            href=""
            className="text-decoration-none text-muted zerodha-universe d-flex justify-content-center"
          >
            <div className="w-100">
              <img
                src="media\images\dittoLogo.png"
                alt=""
                style={{
                  width: "143.43px",
                  height: "55px",
                  objectFit: "contain",
                }}
              />
            </div>
            <p className="opacity-75 mt-4">
              Personalized advice on life <br /> and health insurance. No spam
              <br /> and no mis-selling.
            </p>
          </a>
        </div>
      </div>
      <button className="w-auto m-auto btn btn-primary fs-4">
        Sign up for free
      </button>
    </div>
  );
}

export default Universe;
