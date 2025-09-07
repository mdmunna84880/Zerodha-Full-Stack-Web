import { Link } from "react-router-dom";
function Hero() {
    return ( 
        <div className="mx-5 my-5 py-5 text-center">
            <h1 className="mt-5 pt-3 text-muted" style={{fontSize: "54px"}}>Zerodha Products</h1>
            <h3 className="lh-lg fs-4 text-muted fw-normal">Sleek, modern, and intuitive trading platforms</h3>
            <p className="lh-lg">Check out our <Link to="#" className="text-decoration-none">investment offerings <i className="fa-solid fa-arrow-right-long"></i></Link> </p>
        </div>
     );
}

export default Hero;