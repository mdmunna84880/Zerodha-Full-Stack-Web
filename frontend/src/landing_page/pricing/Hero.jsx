import ChargeSummary from "./Hero/ChargeSummary";

function Hero() {
  return (
    <div className="container my-5 py-5">
      <div className="text-center mt-5">
        <h1>Charges</h1>
        <h4 className="text-muted opacity-75" style={{ fontWeight: "400" }}>
          List of all charges and taxes
        </h4>
      </div>
      <div className="row text-center mx-5 px-5 mt-5">
        <div className="col">
          <ChargeSummary
            img="media\images\pricingEquity.svg"
            title="Free equity delivery"
            description={
              <>
                All equity delivery investments (NSE, BSE),
                <br />
                are absolutely free — ₹ 0 brokerage.
              </>
            }
          />
        </div>
        <div className="col">
          <ChargeSummary
            img="media\images\intradayTrades.svg"
            title="Intraday and F&O trades"
            description={
              <>
                Flat ₹ 20 or 0.03% (whichever is lower) per
                <br /> executed order on intraday trades across
                <br /> equity, currency, and commodity trades. Flat
                <br /> ₹20 on all option trades.
              </>
            }
          />
        </div>
        <div className="col">
          <ChargeSummary
            img="media\images\pricing0.svg"
            title="Free direct MF"
            description={
              <>
                All direct mutual fund investments are
                <br /> absolutely free — ₹ 0 commissions & DP
                <br /> charges.
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
