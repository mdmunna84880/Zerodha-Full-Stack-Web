import "./TabTable.css";
function CurrencyTab() {
  return (
    <table className="tab-table">
      <thead className="t-heading-container">
        <tr className="tab-row">
          <th className="th-heading"></th>
          <th className="th-heading">Currency futures</th>
          <th className="th-heading">Currency options</th>
        </tr>
      </thead>
      <tbody className="tab-body">
        <tr className="tab-row">
          <td className="tab-data">Brokerage</td>
          <td className="tab-data">0.03% or ₹ 20/executed order whichever is lower</td>
          <td className="tab-data">₹ 20/executed order</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">STT/CTT</td>
          <td className="tab-data">No STT</td>
          <td className="tab-data">No STT</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Transaction charges</td>
          <td className="tab-data">
            NSE: 0.00035% <br />
            BSE: 0.00045%
          </td>
          <td className="tab-data">
            NSE: 0.0311% <br /> BSE: 0.001%
          </td>
        </tr>
        <tr className="tab-row"> 
          <td className="tab-data">GST</td>
          <td className="tab-data">18% on (brokerage + SEBI charges + transaction charges)</td>
          <td className="tab-data">18% on (brokerage + SEBI charges + transaction charges)</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">SEBI charges </td>
          <td className="tab-data">₹10 / crore</td>
          <td className="tab-data">₹10 / crore</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Stamp charges</td>
          <td className="tab-data">0.0001% or ₹10 / crore on buy side</td>
          <td className="tab-data">0.0001% or ₹10 / crore on buy side</td>
        </tr>
      </tbody>
    </table>
  );
}

export default CurrencyTab;
