import React from "react";
import { education } from "../utils/data";

const Education = () => {
  return (
    <div className="education">
      <div className="flex">
        <h3>Education</h3>
        <div className="dot"></div>
      </div>
      <div>
        {education.map((e, index: number) => {
          return (
            <div key={index} className="m10 faifs">
              <div className="w296">
                <h6>{e.schoolName}</h6>
                <p> {e.schoolAddress}</p>
              </div>
              <span>
                <p>{e.degree}</p>
                <p>{e.date}</p>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Education;
