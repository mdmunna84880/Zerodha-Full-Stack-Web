import PropTypes from "prop-types";

function RightSection({ imgUrl, title, description, learn}) {
    return (
        <div className="row d-flex align-items-center my-5">
            <div className="col-4">
                <h2>{title}</h2>
                <p>{description}</p>
                <div>
                    <a href="#" className="text-decoration-none">{learn} <i className={learn ? "fa-solid fa-arrow-right-long" : ""}></i></a>
                </div>
                
            </div>
            <div className="col-1"></div>
            <div className="col-6">
                    <img src={imgUrl} alt={title} />
             </div>
             <div className="col-1"></div>
        </div>
    );
}

RightSection.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    learn: PropTypes.string.isRequired,
    imgUrl: PropTypes.string.isRequired
};

export default RightSection;
