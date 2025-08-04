import React from "react";

const About = () => {
  return (
    <div
      className="flex flex-col items-center justify-center container mx-auto my-14 md:px-20 lg:px-32 w-full overflow-hidden mt-20"
      id="About"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-5">
        About{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </h1>
      <p className="text-gray-500 max-w-80 text-center mb-8">
        Passionate About Properties, Dedicated to Your Vision
      </p>

      <section className="bg-white py-16 px-14 md:px-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <div className="overflow-hidden w-full h-[450px]">
              <img
                src="src/assets/about.jpg" 
                alt="Modern Building"
                className="w-full h-full object-cover rounded-tl-[50%] "
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 ">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10  text-left mb-10">
              <div>
                <p className="text-3xl font-bold text-gray-900">10+</p>
                <p className="text-[15px] text-gray-600">Years of Excellence</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">12+</p>
                <p className="text-[15px] text-gray-600">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">20+</p>
                <p className="text-[15px] text-gray-600">
                  Mn. Sq. Ft. Delivered
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">25+</p>
                <p className="text-[15px] text-gray-600">Ongoing Projects</p>
              </div>
            </div>

            <p className="text-gray-600 text-[15px] leading-relaxed mb-10 text-center">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>

            <div className="flex justify-center md:justify-start">
              <button className="bg-blue-600 text-white font-medium px-6 py-2 rounded hover:bg-blue-700 cursor-pointer transition">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
