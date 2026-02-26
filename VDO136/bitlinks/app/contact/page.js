import React from "react";

const Contact = () => {
  return (
    <div className="bg-purple-100 min-h-screen py-16 flex items-center justify-center">
      <div className="container mx-auto max-w-5xl bg-white rounded-xl shadow-lg p-8 md:p-12 grid md:grid-cols-2 gap-8">
        {/* Contact Form Section */}
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold text-purple-800">Get in Touch</h2>
          <p className="text-gray-600">
            Have a question or want to work together? Fill out the form below
            and we'll get back to you as soon as possible.
          </p>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            ></textarea>
            <button
              type="submit"
              className="bg-purple-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-purple-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information Section */}
        <div className="flex flex-col gap-6 bg-purple-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-purple-800">Our Details</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.893 5.488a2 2 0 002.214 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-gray-700">contact@bitlinks.com</span>
            </div>
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684L10.5 11l-2.052 1.488a2.5 2.5 0 00-2.214.004L3.893 14.5A2.5 2.5 0 013 12.872V12a2 2 0 012-2z"
                />
              </svg>
              <span className="text-gray-700">+91 (123) 456-7890</span>
            </div>
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-gray-700">
                123 URL Shortener Rd, Tech City, Pune
              </span>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            {/* Social Media Icons (replace with your actual links) */}
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                ...
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                ...
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                ...
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
