import "./TabTable.css";
function EquityTab() {
  return (
    <table className="tab-table">
      <thead className="t-heading-container">
        <tr className="tab-row">
          <th className="th-heading"></th>
          <th className="th-heading">Equity delivery</th>
          <th className="th-heading">Equity intraday</th>
          <th className="th-heading">F&O - Futures</th>
          <th className="th-heading">F&O - Options</th>
        </tr>
      </thead>
      <tbody className="tab-body">
        <tr className="tab-row">
          <td className="tab-data">Brokerage</td>
          <td className="tab-data">Zero Brokerage</td>
          <td className="tab-data">
            0.03% or Rs. 20/executed <br /> order whichever is lower
          </td>
          <td className="tab-data">
            0.03% or Rs. 20/executed <br /> order whichever is lower
          </td>
          <td className="tab-data">Flat Rs. 20 per executed order</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">STT/CTT</td>
          <td className="tab-data">0.1% on buy & sell</td>
          <td className="tab-data">0.025% on the sell side</td>
          <td className="tab-data">0.02% on the sell side</td>
          <td className="tab-data">
            <ul className="tab-ul">
              <li>
                0.125% of the intrinsic value on <br /> options that are bought
                and <br />
                exercised
              </li>
              <li>0.1% on sell side (on premium)</li>
            </ul>
          </td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Transaction charges</td>
          <td className="tab-data">
            NSE: 0.00297% <br /> NSE: 0.00297%
          </td>
          <td className="tab-data">
            NSE: 0.00297% <br />
            BSE: 0.00375%
          </td>
          <td className="tab-data">
            NSE: 0.00173% <br /> BSE: 0
          </td>
          <td className="tab-data">
            NSE: 0.03503% (on premium)
            <br />
            BSE: 0.0325% (on premium)
          </td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">GST</td>
          <td className="tab-data">
            18% on (brokerage + SEBI <br /> charges + transaction charges)
          </td>
          <td className="tab-data">
            18% on (brokerage + SEBI <br />
            charges + transaction charges)
          </td>
          <td className="tab-data">
            18% on (brokerage + SEBI <br />
            charges + transaction charges)
          </td>
          <td className="tab-data">
            18% on (brokerage + SEBI charges <br /> + transaction charges)
          </td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">SEBI charges</td>
          <td className="tab-data">₹10 / crore</td>
          <td className="tab-data">₹10 / crore</td>
          <td className="tab-data">₹10 / crore</td>
          <td className="tab-data">₹10 / crore</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Stamp charges</td>
          <td>
            0.015% or ₹1500 / crore on <br />
            buy side
          </td>
          <td className="tab-data">
            0.003% or ₹300 / crore on <br />
            buy side
          </td>
          <td className="tab-data">
            0.002% or ₹200 / crore on <br />
            buy side
          </td>
          <td className="tab-data">0.003% or ₹300 / crore on buy side</td>
        </tr>
      </tbody>
    </table>
  );
}

export default EquityTab;
