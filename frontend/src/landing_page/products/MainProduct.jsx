import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
function MainProduct() {
  return (
    <div className="mx-5 px-5">
      <hr />
      <LeftSection
        imgUrl="media\images\kite.png"
        title="Kite"
        description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        demo="Try demo"
        learn="Learn more"
        playLink="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
        storeLink="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
      />
      <RightSection 
        imgUrl="media\images\console.png"
        title="Console"
        description="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learn="Learn more"
      />
      <LeftSection 
        imgUrl="media\images\coin.png"
        title="Coin"
        description="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        demo="Coin"
        playLink="https://play.google.com/store/apps/details?id=com.zerodha.coin"
        storeLink="https://apps.apple.com/in/app/coin-by-zerodha/id1392892554"
      />
      <RightSection 
        imgUrl="media\images\kiteconnect.png"
        title="Kite Connect API"
        description="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learn="Kite Connect"
      />
      <LeftSection 
        imgUrl="media\images\varsity.png"
        title="Varsity mobile"
        description="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        playLink="https://play.google.com/store/apps/details?id=com.zerodha.varsity"
        storeLink="https://apps.apple.com/in/app/varsity-by-zerodha/id1474610753"
     />
      <h3 className=" fs-5 text-muted text-center">
        Want to know more about our technology stack? Check out the{" "}
        <a href="#" className="text-decoration-none">Zerodha.tech</a> blog.
      </h3>
    </div>    
  );
}

export default MainProduct;
