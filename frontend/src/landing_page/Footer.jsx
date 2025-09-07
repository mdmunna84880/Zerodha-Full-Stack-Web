import { Link } from "react-router-dom";
import "./Footer.css";
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row mx-5">
          <div className="col">
            <img
              src="/media/images/logo.svg"
              alt="Logo"
              style={{ width: "60%" }}
            />
            <p>
              &copy; 2010 - 2025, Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>
            <div className="org-profile">
              <Link to="#" className="text-muted">
                <img
                  src="/media/images/xTwitter.svg"
                  alt="Twitter Logo"
                  style={{ width: "75%" }}
                />
              </Link>
              <Link to="#" className="fs-5 text-muted">
                <i className="fa-brands fa-square-facebook"></i>
              </Link>
              <Link to="#" className="fs-5 text-muted">
                <i className="fa-brands fa-instagram"></i>
              </Link>
              <Link to="#" className="fs-5 text-muted">
                <i className="fa-brands fa-linkedin-in"></i>
              </Link>
            </div>
            <hr />
            <div className="org-profile telegram-margin">
              <Link to="#" className="text-muted">
                <img
                  src="/media/images/youtube.svg"
                  alt="Youtube Logo"
                  style={{width: "1.75rem"}}
                />
              </Link>
              <Link to="#" className="text-muted">
                <img
                  src="/media/images/whatsappLogo.svg"
                  style={{width: "1.3rem"}}
                  alt="Whatsapp Logo"
                />
              </Link>
              <Link to="#"className="fs-5 text-muted">
                <i className="fa-brands fa-telegram"></i>
              </Link>
            </div>
          </div>
          <div className="col">
            <h3 className="lh-lg">Company</h3>
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">About</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Products </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Pricing </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Referral programme </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Careers </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Zerodha.tech </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Open source </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Press & media </Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Zerodha Cares (CSR)</Link>
            <br />
          </div>
          <div className="col">
            <h3 className="lh-lg">Support</h3>
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Contact us</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Support portal</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Z-Connect blog</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">List of charges</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Downloads & resources</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Videos</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Market overview</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">How to file a complaint?</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Status of your complaints</Link>
            <br />
          </div>
          <div className="col">
            <h3 className="lh-lg">Account</h3>
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Open an account</Link>
            <br />
            <Link to="#" className="text-muted text-decoration-none fw-medium lh-lg">Fund transfer</Link>
          </div>
        </div>
        <p className="mx-5 mt-5 text-muted footer-info">
          Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration
          no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
          Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading
          through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI
          Registration no.: INZ000038238 Registered Address: Zerodha Broking
          Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public
          School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For
          any complaints pertaining to securities broking please write to
          complaints@zerodha.com, for DP related to dp@zerodha.com. Please
          ensure you carefully read the Risk Disclosure Document as prescribed
          by SEBI | ICF
        </p>
        <p className="mx-5 text-muted footer-info">
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances
        </p>
        <p className="mx-5 text-muted footer-info">
          Smart Online Dispute Resolution | Grievances Redressal Mechanism
        </p>
        <p className="mx-5 text-muted footer-info">
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p className="mx-5 text-muted footer-info">
          Attention investors: 1&#41; Stock brokers can accept securities as
          margins from clients only by way of pledge in the depository system
          w.e.f September 01, 2020. 2&#41; Update your e-mail and phone number
          with your stock broker / depository participant and receive OTP
          directly from depository on your e-mail and/or mobile number to create
          pledge. 3&#41; Check your securities / MF / bonds in the consolidated
          account statement issued by NSDL/CDSL every month.
        </p>
        <p className="mx-5 text-muted footer-info">
          &quot;Prevent unauthorised transactions in your account. Update your
          mobile numbers/email IDs with your stock brokers. Receive information
          of your transactions directly from Exchange on your mobile/email at
          the end of the day. Issued in the interest of investors. KYC is one
          time exercise while dealing in securities markets - once KYC is done
          through a SEBI registered intermediary (broker, DP, Mutual Fund etc.),
          you need not undergo the same process again when you approach another
          intermediary.&quot; Dear Investor, if you are subscribing to an IPO,
          there is no need to issue a cheque. Please write the Bank account
          number and sign the IPO application form to authorize your bank to
          make payment in case of allotment. In case of non allotment the funds
          will remain in your bank account. As a business we don&apos;t give
          stock tips, and have not authorized anyone to trade on behalf of
          others. If you find anyone claiming to be part of Zerodha and offering
          such services, please create a ticket here.
        </p>
        <div className="footer-nav">
          <Link to="#" className="text-decoration-none text-muted fw-medium">NSE</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">BSE</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">MCX</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">Terms & conditions</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">Policies & procedures</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">Privacy policy</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">Disclosure</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">For investor&apos;s attention</Link>
          <Link to="#" className="text-decoration-none text-muted fw-medium">Investor charter</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
