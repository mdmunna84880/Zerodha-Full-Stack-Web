import "./TabTable.css";
function CommodityTab() {
  return (
    <table className="tab-table">
      <thead className="t-heading-container">
        <tr className="tab-row">
          <th className="th-heading"></th>
          <th className="th-heading">Commodity futures</th>
          <th className="th-heading">Commodity options</th>
        </tr>
      </thead>
      <tbody className="tab-body">
        <tr className="tab-row">
          <td className="tab-data">Brokerage</td>
          <td className="tab-data">0.03% or Rs. 20/executed order whichever is lower</td>
          <td className="tab-data">₹ 20/executed order</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">STT/CTT</td>
          <td className="tab-data">0.01% on sell side (Non-Agri)</td>
          <td className="tab-data">0.05% on sell side</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Transaction charges</td>
          <td className="tab-data">
            MCX: 0.0021% <br /> NSE: 0.0001%
          </td>
          <td className="tab-data">
            MCX: 0.0418% <br /> NSE: 0.001%
          </td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">GST</td>
          <td className="tab-data">18% on (brokerage + SEBI charges + transaction charges)</td>
          <td className="tab-data">18% on (brokerage + SEBI charges + transaction charges)</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">SEBI charges</td>
          <td className="tab-data">
            Agri: <br /> ₹1 / crore <br /> Non-agri: <br /> ₹10 / crore
          </td>
          <td className="tab-data">₹10 / crore</td>
        </tr>
        <tr className="tab-row">
          <td className="tab-data">Stamp charges</td>
          <td className="tab-data">0.002% or ₹200 / crore on buy side</td>
          <td className="tab-data">0.003% or ₹300 / crore on buy side</td>
        </tr>
      </tbody>
    </table>
  );
}

export default CommodityTab;
