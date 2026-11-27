import React from "react";
import "./index.css";
import { FaCaretDown } from "react-icons/fa";
import { SlEqualizer } from "react-icons/sl";
import { CiSearch } from "react-icons/ci";

const fields = [
  "Abuja, Port Harcort, Ibadan e.t.c...",
  "Property Format",
  "No of Rooms",
];

const Form = () => {
  return (
    <form id="form-container" onSubmit={(e) => e.preventDefault()}>
      <div id="form-upper-div">
        <div id="form-btn-div">
          <button type="button" className="form-btn">
            For sales?
          </button>
          <button type="button" className="form-btn">
            Rentals?
          </button>
        </div>
        <hr />
      </div>

      <div id="form-body">
        {fields.map((placeholder) => (
          <div className="form-div" key={placeholder}>
            <input type="text" className="myInput" placeholder={placeholder} />
            <button
              type="button"
              className="lower-form-btn"
              aria-label="Open options"
            >
              <FaCaretDown
                style={{ width: "30px", height: "25px", color: "#AAAAAA" }}
              />
            </button>
          </div>
        ))}

        <div className="form-filter-row">
          <button type="button" id="form-filter-btn">
            <SlEqualizer /> Filter Search
          </button>
        </div>

        <div className="form-search-row">
          <button type="submit" id="form-search-btn">
            <CiSearch
              style={{ width: "30px", height: "28px", marginRight: "3px" }}
            />{" "}
            Search
          </button>
        </div>
      </div>
    </form>
  );
};

export default Form;
