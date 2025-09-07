import { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {
  const [allPositions, setAllpositions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/allPositions")
    .then((response) => {
      setAllpositions(response.data);
    })
    .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <h3 className="title">Positions (2)</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>
          <tbody>
            {allPositions.map((position, index)=>{
              return (
                <tr key={index}>
                  <td>{position.product}</td>
                  <td>{position.name}</td>
                  <td>{position.qty}</td>
                  <td>{position.avg}</td>
                  <td>{position.price}</td>
                  <td>
                    {((position.price - position.avg) * position.qty).toFixed(2)}
                  </td>
                  <td>{position.net}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
