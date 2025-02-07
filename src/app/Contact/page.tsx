import { MdCall } from "react-icons/md";
import { FaClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
export default function Contact() {
  return (
    <div className="contactContainer">
      <div className="contactWrapper">
        {/* Left Section */}
        <div className="leftSection">
          <h2 className="heading">Get In Touch With Us</h2>
          <p className="description">
            For more information about our services, please feel free
            to drop us an email. Our staff will always be there to help you out.
            Do not hesitate!
          </p>
          <div className="infoContainer">
            <div className="infoItem">
              <span className="icon"><FaLocationDot /></span>
              <div>
                <h4 className="infoTitle">Address</h4>
                <p>236 5th SE Avenue, New York NY10000, United States</p>
              </div>
            </div>
            <div className="infoItem">
              <span className="icon"><MdCall/></span>
              <div>
                <h4 className="infoTitle">Phone</h4>
                <p>Mobile: +1(84) 546-6789</p>
                <p>Hotline: +1(84) 546-6789</p>
              </div>
            </div>
            <div className="infoItem">
              <span className="icon"><FaClock/></span>
              <div>
                <h4 className="infoTitle">Working Time</h4>
                <p>Monday-Friday: 9:00 - 22:00</p>
                <p>Saturday-Sunday: 9:00 - 21:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="rightSection">
          <form className="form">
            <div>
              <label htmlFor="name" className="label">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="input"
                placeholder="Abc"
              />
            </div>

            <div>
              <label htmlFor="email" className="label">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="input"
                placeholder="abc@def.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="label">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="input"
                placeholder="This is optional"
              />
            </div>

            <div>
              <label htmlFor="message" className="label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="textarea"
                placeholder="Hi! I’d like to ask about"
              ></textarea>
            </div>

            <div>
              <button type="submit" className="submitButton">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
