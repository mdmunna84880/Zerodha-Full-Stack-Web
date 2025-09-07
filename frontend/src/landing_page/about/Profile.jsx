import PropTypes from "prop-types";
import { useState } from "react";

function Profile({ name, designation, img, bio }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div>
        <img src={img} alt={name} className="w-75 rounded-circle" />
        <h3 className="fs-4 text-muted">{name}</h3>
        <h4 className="fs-6 text-muted">{designation}</h4>
      </div>
      <div className="container">
        <button
          className="btn bg-transparent border-0 align-items-center text-muted fw-medium"
          onClick={() => setIsOpen(!isOpen)}
        >
          Bio
          <i
            className={` mx-2 fa-solid ${
              isOpen ? "fa-angle-up" : "fa-angle-down"
            }`}
            style={{ fontSize: "12px" }}
          ></i>
        </button>
        {isOpen && (
          <div className="mt-3 text-start mx-5">
            <p>{bio}</p>
          </div>
        )}
      </div>
    </>
  );
}

Profile.propTypes = {
  name: PropTypes.string.isRequired,
  designation: PropTypes.string.isRequired,
  img: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
};

export default Profile;
