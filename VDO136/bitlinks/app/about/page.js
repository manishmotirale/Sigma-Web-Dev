import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <div className="bg-purple-100 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-purple-800 mb-4">
            About Our Project
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bitlinks is more than just a URL shortener; it's a commitment to simplicity, speed, and privacy. We believe the internet should be accessible without compromise.
          </p>
        </div>

        {/* Our Story Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-purple-800 mb-4">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                In a world where every click is tracked, we felt a need for a straightforward solution. Bitlinks was born from a simple idea: to provide a URL shortening service that respects user privacy. Our mission is to offer a fast, reliable, and completely anonymous service, free from the complexities of sign-ups and data collection. We started this project to give back control to the user.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From a small idea to a fully functional service, we have always prioritized transparency and user trust. We're constantly working to improve our service while staying true to our core belief: that privacy is a right, not a feature.
              </p>
            </div>
            <div className="relative h-64 md:h-96 w-full order-1 md:order-2">
              <Image
                src="/aboutus.jpg"
                alt="A person working on a computer" // Added 'alt' prop
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Mission and Values Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 text-center mb-16">
          <h2 className="text-3xl font-bold text-purple-800 mb-6">Our Mission</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex flex-col items-center">
              <span className="text-4xl text-purple-500 mb-2">🚀</span>
              <h3 className="text-xl font-semibold mb-2">Simplicity</h3>
              <p className="text-gray-600">
                We believe in keeping things simple. Our service is designed to be intuitive and hassle-free.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl text-purple-500 mb-2">🛡️</span>
              <h3 className="text-xl font-semibold mb-2">Privacy</h3>
              <p className="text-gray-600">
                Your data is your own. We do not track, collect, or store any personal information.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl text-purple-500 mb-2">⚡</span>
              <h3 className="text-xl font-semibold mb-2">Speed</h3>
              <p className="text-gray-600">
                Generate short URLs instantly with a service that is both quick and reliable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;