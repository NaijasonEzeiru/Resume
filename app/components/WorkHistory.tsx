import { workHistory as data } from "../utils/data";

const WorkHistory = () => {
  return (
    <div className="workHistory" style={{ marginTop: "12px" }}>
      <div className="flex">
        <h3>Work History</h3>
        <div className="dot"></div>
      </div>
      <div>
        {data.map((item, index) => {
          return (
            <div key={index} className="m10 sb">
              <div className=" w150">
                <h5>{item.role},</h5>
                <p>{item.address}</p>
                <p className="date">({item.date})</p>
              </div>
              <ul className="w300">
                {item.duties.map((i, index) => {
                  return <li key={index}>{i}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkHistory;
