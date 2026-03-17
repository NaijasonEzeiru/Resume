import { skills as data } from "../utils/data";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

const Skills = () => {
  return (
    <div className="skills">
      <h3>SKILLS</h3>
      {data.map((item, index) => {
        return (
          <ul key={index} className="mb10">
            <h6>{item.class}:</h6>
            {item.list.map((e, index) => {
              return (
                <span className="sb" key={index}>
                  <li key={index}>{e[0]}</li>
                  <span className="firstColor">
                    {[...new Array(5)].map((arr, index) => {
                      return index < e[1] ? (
                        <AiFillStar key={index} />
                      ) : (
                        <AiOutlineStar key={index} />
                      );
                    })}
                  </span>
                </span>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
};

export default Skills;
