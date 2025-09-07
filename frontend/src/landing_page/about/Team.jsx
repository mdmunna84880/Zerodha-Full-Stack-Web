import Profile from "./Profile";
function Team() {
  return (
    <div className="container">
      <div className="mb-5 text-center">
        <h1 className="fs-2 text-muted">People</h1>
      </div>
      <div className="row mx-5 px-5">
        <div className="col-5 text-center">
          <img
            src="/media/images/nithinKamath.jpg"
            alt="Nitin Kamath"
            className="w-75 rounded-circle"
          />
          <h3 className="fs-4 text-muted">Nithin Kamath</h3>
          <h4 className="fs-6 text-muted">Founder, CEO</h4>
        </div>
        <div className="col-7">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a
              href="https://nithinkamath.me/"
              className="text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              Homepage
            </a>{" "}
            /{" "}
            <a
              href="https://tradingqna.com/u/nithin/summary"
              className="text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              TradingQnA
            </a>{" "}
            /{" "}
            <a
              href="https://x.com/Nithin0dha"
              className="text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </p>
        </div>
      </div>
      <div className="row mx-5 px-5 my-5 py-5">
        <div className="col text-center">
          <Profile
            name="Nikhil Kamath"
            designation="Co-founder & CFO"
            img="/media/images/nikhilKamath.jpg"
            bio="Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess."
          />
        </div>
        <div className="col text-center">
          <Profile
            name="Dr. Kailash Nadh"
            designation="CTO"
            img="/media/images/kailashNadh.jpg"
            bio="Kailash has a PhD in Artificial Intelligence & Computational Linguistics, and is the brain behind all our technology and products. He has been a developer from his adolescence and continues to write code every day."
          />
        </div>
        <div className="col text-center">
          <Profile
            name="Venu Madhav"
            designation="COO"
            img="/media/images/venuMadhav.jpg"
            bio="Venu is the backbone of Zerodha taking care of operations and ensuring that we are compliant to rules and regulations. He has over a dozen certifications in financial markets and is also proficient in technical analysis. Workouts, cycling, and adventuring is what he does outside of Zerodha."
          />
        </div>
      </div>
      <div className="row mx-5 px-5">
        <div className="col text-center">
          <Profile
            name="Hanan Delvi"
            designation="CCO"
            img="/media/images/hananDelvi.jpg"
            bio="We take pride in the way we support our clients, and Hanan is responsible for this with his never ending flow of energy. He is the man behind many of our support initiatives that have helped us stay ahead of the game. A free thinker, Hanan can be seen posing as one in his free time."
          />
        </div>
        <div className="col text-center">
          <Profile
            name="Seema Patil"
            designation="Director"
            img="/media/images/seemaPatil.jpg"
            bio="Seema who has lead the quality team since the beginning of Zerodha, is now a director. She is an extremely disciplined fitness enthusiast."
          />
        </div>
        <div className="col text-center">
          <Profile
            name="Karthik Rangappa"
            designation="Chief of Education"
            img="/media/images/karthikRangappa.jpg"
            bio='Karthik "Guru" Rangappa single handledly wrote Varsity, Zerodha&apos;s massive educational program. He heads investor education initiatives at Zerodha and loves stock markets, classic rock, single malts, and photography.'
          />
        </div>
      </div>
      <div className="row mx-5 px-5 my-5 py-5">
        <div className="col text-center">
          <Profile
            name="Austin Prakesh"
            designation="Director Strategy"
            img="/media/images/nikhilKamath.jpg"
            bio="Austin is a successful self-made entrepreneur from Singapore. His area of specialty revolves around helping organisations including grow by optimizing revenue streams and creating growth strategies. He is a boxing enthusiast and loves collecting exquisite watches."
          />
        </div>
        <div className="col"></div>
        <div className="col"></div>
      </div>
    </div>
  );
}

export default Team;