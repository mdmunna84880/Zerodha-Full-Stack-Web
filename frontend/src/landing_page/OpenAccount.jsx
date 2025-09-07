import { useNavigate } from "react-router-dom";

function OpenLayers() {
  const navigate = useNavigate();
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open a Zerodha account</h1>
        <p className="fs-5 text-muted">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <button
          className="p-2 w-auto m-auto btn btn-primary fs-4"
          onClick={() => {
            navigate("/signup");
          }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default OpenLayers;
