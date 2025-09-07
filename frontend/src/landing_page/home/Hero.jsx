function Hero() {
  return (
    <div className="container p-5 mb-5 mt-5">
        <div className="row text-center">
            <img src="/media/images/homeHero.png" alt="Home Hero" className="d-block w-75 mx-auto"/>
            <h1 className="mt-5">Invest in everything</h1>
            <p className="fs-5">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
            <button className="w-auto m-auto btn btn-primary fs-4">Sign up for free</button>
        </div>
    </div>
  );
}

export default Hero;
