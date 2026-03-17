import { IoLocationOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import { FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact">
      <h3>CONTACT:</h3>
      <span className="flex">
        <span className="firstColor">
          <IoLocationOutline />
        </span>
        <p>Ejigbo, Lagos, Nigeria</p>
      </span>
      <span className="flex">
        <span className="firstColor">
          <FiPhoneCall />
        </span>
        <p>+2348053662673</p>
      </span>
      <span className="flex">
        <span className="firstColor">
          <AiOutlineMail />{" "}
        </span>
        <p>ezeiruchibuike@gmail.com</p>
      </span>
      <span className="flex">
        <span className="firstColor">
          <FaGithub />{" "}
        </span>
        <p>github.com/naijasonezeiru</p>
      </span>
    </div>
  );
};

export default Contact;
