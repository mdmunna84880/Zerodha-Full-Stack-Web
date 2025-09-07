import Free from "./AccountOpeningCharges/Free";
import "./Charges.css";
function AccountOpeningCharges() {
  return (
    <div className="charges">
      <h4 className="mb-3">Charges for account opening</h4>
      <table className="charges-table">
        <thead className="charges-th-container">
          <tr className="charges-row">
            <th className="charges-th">Type of account </th>
            <th className="charges-th">Charges</th>
          </tr>
        </thead>
        <tbody className="charges-body">
          <tr className="charges-row">
            <td className="charges-data">Online account</td>
            <td className="charges-data">
              <Free />
            </td>
          </tr>
          <tr className="charges-row">
            <td className="charges-data">Offline account</td>
            <td className="charges-data">
              {" "}
              <Free />{" "}
            </td>
          </tr>
          <tr className="charges-row">
            <td className="charges-data">NRI account (offline only)</td>
            <td className="charges-data">&#8377;500</td>
          </tr>
          <tr className="charges-row">
            <td className="charges-data">
              Partnership, LLP, HUF, or Corporate accounts (offline only)
            </td>
            <td className="charges-data">&#8377;500</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default AccountOpeningCharges;
