import PropTypes from "prop-types";
function ChargeSummary({ img, title, description }) {
  return (
    <div>
      <img src={img} alt={title} className="img-fluid w-75"/>
      <h3 className="pt-3 lh-lg">{title}</h3>
      <p className="text-muted"style={{lineHeight:"1.75rem"}}>{description}</p>
    </div>
  );
}

ChargeSummary.propTypes = {
  img: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default ChargeSummary;
