import "./Hero.css";
function Hero() {
  return (
    <div className="support-hero">
      <div className="support-portal">
        <a href="#" className="support-anchor">
          <h4>Support Portal</h4>
        </a>
        <a href="#" className="support-anchor">
          <p className="custome-anchor">Track tickets</p>
        </a>
      </div>
      <div className="row support-search">
        <div className="col-6">
          <h4>Search for an answer or browse help topics to create a ticket</h4>
          <form action="" className="mt-4 position-relative">
            <i
              className="fa-solid fa-magnifying-glass position-absolute"
              style={{ color: "gray", right: "20px", top: "18px" }}
            ></i>
            <input
              type="text"
              className="mb-3 support-search-input"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected ..."
            />
          </form>
          <a href="#" className="custome-anchor">
            Track account opening
          </a>
          <a href="#" className="custome-anchor px-3">
            Track segment activation
          </a>
          <a href="#" className="custome-anchor">
            Intraday margins
          </a>
          <br />
          <div className="mt-3"></div>
          <a href="#" className="custome-anchor">
            Kite user manual
          </a>
        </div>
        <div className="col-1"></div>
        <div className="col-5">
          <h4>Featured</h4>
          <ol>
            <li>
              <a href="#" className="text-white fs-6">
                Change in expiry day of NSE derivative contracts <br />
                from April 04, 2025 [Withheld]
              </a>
            </li>
            <li className="mt-3">
              <a href="#" className="text-white fs-6">
                Rights Entitlements listing in April 2025
              </a>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Hero;