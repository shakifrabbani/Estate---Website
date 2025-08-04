import React from "react";

const Contact = () => {
  return (
    <div
      className="container p-6  mx-auto py-20 text-center lg:px-32 w-full overflow-hidden mt-10"
      id="Contact"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          With Us
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-20 max-w-80 mx-auto">
        Ready to Make a Move? Let's Build Your Future Together
      </p>

      <form className="max-w-2xl mx-auto text-gray-600 ">
        <div className="flex flex-wrap ">
          <div className="w-full md:w-1/2 text-left my-2">
            Your Name
            <input className="w-full border border-gray-300 rounded py-3 px-4 mt-2" type="text" name="Name" placeholder="Enter Your Name" required />
          </div>
          <div className="w-full md:w-1/2 text-left my-2 md:pl-4">
            Your Email
            <input className="w-full border border-gray-300 rounded py-3 px-4 mt-2" type=" email" name="Email" placeholder="Enter Your Email" required  />
          </div>
        </div>

        <div className="text-left my-6">
          Message
          <textarea className="w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none" name="Message" placeholder="Enter Your Messsage" required></textarea>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white py-2 px-12 mb-10 rounded">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
