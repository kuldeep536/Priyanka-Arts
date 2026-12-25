
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL

export default function Contact({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    enquiry: "",
    message: "",
  });

  const [status, setStatus] = useState("");

    const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  // console.log("1. Submit function started");
  // console.log("2. Form Data:", form);
  // console.log("3. API URL:", API_URL);

  try {
    // console.log("4. Sending API request...");

    const response = await axios.post(
      `${API_URL}/api/contact`,
      form
    );

    // console.log("5. API Response:", response);
    // console.log("6. Response Data:", response.data);

    setStatus("Enquiry submitted successfully!");
    setForm({ 
                 name: "",
                email: "",
                enquiry: "",
                message: ""

    })

  } catch (error) {
    console.log("7. API ERROR:", error);
    console.log("8. Error Response:", error.response?.data);
    console.log("9. Error Message:", error.message);

    setStatus("Something went wrong!");
  }

  console.log("10. Submit function completed");
};



//   const handleSubmit = async (e) => {

//     e.preventDefault();
// console.log("API URL:", API_URL);

//     try {
// console.log("Form Data:", form);
//         const response = await axios.post(
//             `${API_URL}/api/contact`,
//             form
//         );
//       console.log(response.data)
//         if (response.data.success) {

//             setStatus("Thank you! Your enquiry has been received.");

//             setForm({
//                 name: "",
//                 email: "",
//                 enquiry: "",
//                 message: ""
//             });

//         }

//     } catch (error) {

//  console.log("Status:", error.response?.status);
//   console.log("Backend Error:", error.response?.data);
//   console.log("Full Error:", error);

//   setStatus("Something went wrong. Please try again.");
//     }
// };

  const inputStyle =
    "w-full bg-[#F9F7F1] border border-[#DED7CA] rounded-lg px-4 py-3 text-sm text-[#29251F] outline-none focus:border-[#A66B43] transition placeholder:text-[#A39A8D]";

  return (
    <>
     <Link to="/" className="text-1xl text-[#29251F] tracking-widest uppercase">
          ← Back to Home
        </Link>
    <section
      id="contact"
      className="bg-[#F5F1E8] px-6 md:px-16 lg:px-24 py-24 md:py-32"
    >
      

      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left content */}
          <div className="flex flex-col justify-center">

            <p className="text-xs tracking-[0.4em] text-[#927B62] mb-7">
              LET'S CONNECT
            </p>

            <h2 className="text-4xl md:text-6xl font-medium
              leading-tight text-[#29251F]">
              Have an idea
              <br />
              in mind?
              <br />
              <span className="italic text-[#A65A32]">
                Let's bring it to life.
              </span>
            </h2>

            <p className="mt-8 text-[#716A60] text-base
              md:text-lg leading-8 max-w-lg">
              Every creative journey begins with a conversation.
              Share your thoughts, explore possibilities, or tell
              me about something you'd love to create.
            </p>

            <div className="mt-12 space-y-7">

              <div className="flex gap-5 items-start">
                <span className="text-2xl text-[#A65A32]">✳</span>
                <div>
                  <h3 className="text-[#29251F] font-medium">
                    Custom Artwork
                  </h3>
                  <p className="text-sm text-[#82796D] mt-1">
                    Personalised creations and commissioned pieces.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <span className="text-2xl text-[#A65A32]">✳</span>
                <div>
                  <h3 className="text-[#29251F] font-medium">
                    Creative Collaborations
                  </h3>
                  <p className="text-sm text-[#82796D] mt-1">
                    Partnerships, creative projects and new ideas.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <span className="text-2xl text-[#A65A32]">✳</span>
                <div>
                  <h3 className="text-[#29251F] font-medium">
                    General Enquiries
                  </h3>
                  <p className="text-sm text-[#82796D] mt-1">
                    Questions, feedback or simply saying hello.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right contact form */}
          <div className="bg-[#FBF9F4] p-7 md:p-10
            rounded-2xl border border-[#E7E0D4]">

            <p className="text-xs tracking-[0.3em]
              text-[#A65A32] mb-4">
              START A CONVERSATION
            </p>

            <h3 className="text-2xl md:text-3xl
              text-[#29251F] font-medium">
              Tell me what you have in mind.
            </h3>

            <p className="text-sm text-[#82796D] mt-3 mb-8">
              I'd love to hear about your ideas and help
              you explore the possibilities.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-sm mb-2 text-[#38332D]">
                  Your Name
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#38332D]">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#38332D]">
                  Enquiry Type
                </label>
                <select
                  required
                  name="enquiry"
                  value={form.enquiry}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Choose an enquiry type</option>
                  <option value="Custom Artwork">
                    Custom Artwork
                  </option>
                  <option value="Art Commission">
                    Art Commission
                  </option>
                  <option value="Collaboration">
                    Collaboration
                  </option>
                  <option value="General Enquiry">
                    General Enquiry
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#38332D]">
                  Your Message
                </label>
                <textarea
                  required
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your idea..."
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#29251F] text-white
                  py-4 rounded-full text-sm tracking-wide
                  hover:bg-[#A65A32] transition-all duration-300"
              >
                Send an Enquiry →
              </button>

              {status && (
                <p role="status" className="text-sm text-[#8B603F]">
                  {status}
                </p>
              )}

            </form>

            <p className="text-xs text-center text-[#A39A8D] mt-6">
              Thank you for taking the time to connect.
            </p>

          </div>
        </div>
      </div>
    </section>
    </>
  );
}
