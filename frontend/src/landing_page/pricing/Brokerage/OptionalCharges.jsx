import "./Charges.css";
function OptionalCharges() {
  return (
    <div className="charges" style={{marginBottom: "5rem"}}>
      <h4 className="mb-3">Charges for optional value added services</h4>
      <table className="charges-table">
        <thead className="charges-th-container">
          <tr className="charges-row">
            <th className="charges-th">Service</th>
            <th className="charges-th">Billing Frquency</th>
            <th className="charges-th">Charges</th>
          </tr>
        </thead>
        <tbody className="charges-body">
          <tr className="charges-row">
            <td className="charges-data">Tickertape</td>
            <td className="charges-data">Monthly / Annual</td>
            <td className="charges-data">Free: 0 | Pro: 249/2399</td>
          </tr>
          <tr className="charges-row">
            <td className="charges-data">Smallcase</td>
            <td className="charges-data">Per transaction</td>
            <td className="charges-data">Buy & Invest More: 100 | SIP: 10</td>
          </tr>
          <tr className="charges-row">
            <td className="charges-data">Kite Connect</td>
            <td className="charges-data">Monthly</td>
            <td className="charges-data">Connect: 2000 | Historical: 2000</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default OptionalCharges;
