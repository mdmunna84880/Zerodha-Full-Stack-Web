import { Link } from "react-router-dom";
function Stats() {
    return ( 
        <div className="container">
            <div className="row mx-5">
                <div className="col-5 ml-2">
                    <h1 className="fs-2 mb-5">Trust with confidence</h1>
                    <div>
                        <h2 className="fs-4 mb-3">Customer-first always</h2>
                        <p className="text-muted mb-5">That&apos;s why 1.5+ crore customers trust Zerodha with ₹4.5+ lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India.</p>
                    </div>
                    <div>
                    <h2 className="fs-4  mb-3">No spam or gimmicks</h2>
                    <p className="text-muted mb-5">No gimmicks, spam, &quot;gamification&quot;, or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    </div>
                    <div >
                    <h2 className="fs-4  mb-3">The Zerodha universe</h2>
                    <p className="text-muted mb-5">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div>
                    <h2 className="fs-4  mb-3">Do better with money</h2>
                    <p className="text-muted fs-6 mb-5">With initiatives like Nudge and Kill Switch, we don&apos;t just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                </div>
                <div className="col-1"></div>
                <div className="col-6 mr-2">
                    <img src="/media/images/ecosystem.png" alt="Ecosystem image" className="w-100"/>
                    <div className="mx-3 d-flex justify-content-around">
                        <Link to="#" className="text-decoration-none">Explore our products <i className="fa-solid fa-arrow-right-long"></i></Link>
                        <Link to="#" className="text-decoration-none">Try Kite demo<i className="fa-solid fa-arrow-right-long"></i></Link>
                    </div>
                    
                </div>
                <img src="/media/images/pressLogos.png" alt="Press logos image" className="w-75 mx-auto"/>
            </div>
        </div>
     );
}

export default Stats;