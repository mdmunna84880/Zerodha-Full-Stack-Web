import PropTypes from "prop-types";
function LeftSection({imgUrl, title, description, demo, learn, playLink, storeLink}) {
    return ( 
            <div className="row my-5 py-5 d-flex align-items-center">
                <div className="col-6">
                    <img src={imgUrl} alt={title} />
                </div>
                <div className="col-2"></div>
                <div className="col-4">
                    <h1>{title}</h1>
                    <p className="lh-lg">{description}</p>
                    <div className="d-flex justify-content-between">
                        <div>
                            <a href="#" className="text-decoration-none">{demo} <i className={demo ? "fa-solid fa-arrow-right-long" : ""}></i></a>
                        </div>
                        <div>
                            <a href="#" className="text-decoration-none">{learn} <i className={learn ? "fa-solid fa-arrow-right-long" : ""}></i></a>
                        </div>
                    </div>
                    <div className="d-flex justify-content-between mt-2">
                        <div>
                            <a href={playLink} target="_blank" rel="noopener noreferrer"><img src="media\images\googlePlayBadge.svg" alt={title} style={{width: "9rem", height: "2.75rem"}}/></a>
                        </div>
                        <div>
                            <a href={storeLink} target="_blank" rel="noopener noreferrer"><img src="media\images\appstoreBadge.svg" alt={title} style={{width: "9rem", height: "2.75rem"}}/></a>
                        </div>
                        
                    </div>
                </div>
            </div>
     );
}

LeftSection.propTypes = {
    imgUrl: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    demo: PropTypes.string.isRequired,
    learn: PropTypes.string.isRequired,
    playLink: PropTypes.string.isRequired,
    storeLink: PropTypes.string.isRequired,
}

export default LeftSection;