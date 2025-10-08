import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page">
      <h1>About This Application</h1>
      <p>
        This app shows how to use React Router for navigation between multiple pages.
      </p>
      <Link to="/">
        <button>Go Back Home</button>
      </Link>
    </div>
  );
};

export default About;
