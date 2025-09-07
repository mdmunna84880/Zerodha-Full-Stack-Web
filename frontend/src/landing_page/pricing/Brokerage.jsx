import AccountOpeningCharges from "./Brokerage/AccountOpeningCharges";
import ChargesExplanation from "./Brokerage/ChargesExplanation";
import OptionalCharges from "./Brokerage/OptionalCharges";

function Brokerage() {
  return (
    <>
      <ChargesExplanation />
      <AccountOpeningCharges />
      <OptionalCharges />
    </>
  );
}

export default Brokerage;
