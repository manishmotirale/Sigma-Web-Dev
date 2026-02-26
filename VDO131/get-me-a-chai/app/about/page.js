import React from "react";

const About = () => {
  return (
    <div className="container mx-auto px-6 md:px-12 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About Get Me a Chai</h1>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto">
          <span className="font-semibold">Get Me a Chai</span> is a crowdfunding
          platform designed for creators to bring their ideas to life with the
          support of their fans. Think of it as your digital tea break – where
          every chai fuels your next big project.
        </p>
      </div>

      {/* How It Works */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-8 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex items-start">
            <img
              className="w-20 h-20 rounded-full mr-5"
              src="/group.gif"
              alt="Fans Want to Collaborate"
            />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Fans Want to Collaborate
              </h3>
              <p className="text-gray-400">
                Your fans are excited to support and collaborate with you on
                your creative journey.
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <img
              className="w-20 h-20 rounded-full mr-5"
              src="/coin.gif"
              alt="Support Through Chai"
            />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Support Through Chai
              </h3>
              <p className="text-gray-400">
                Fans contribute by “buying you a chai,” giving you direct
                funding to keep creating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* For Creators */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Benefits for Creators</h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Direct financial support from your fanbase</li>
            <li>Engage with fans on a personal level</li>
            <li>A platform tailored for creative projects</li>
            <li>Opportunities for collaborations and growth</li>
          </ul>
        </div>

        {/* For Fans */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Benefits for Fans</h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Contribute to the success of your favorite creators</li>
            <li>Unlock exclusive rewards and perks</li>
            <li>Be part of the creative process</li>
            <li>Connect directly with creators you admire</li>
          </ul>
        </div>
      </section>

      {/* Community & Resources */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Community Engagement</h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Connect with a supportive, like-minded community</li>
            <li>Receive valuable feedback and encouragement</li>
            <li>Join events and discussions around shared interests</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Access to Resources</h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Access tutorials, templates, and tools</li>
            <li>Get mentorship from experienced creators</li>
            <li>Stay updated on trends and best practices</li>
          </ul>
        </div>
      </section>

      {/* Recognition & Support */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Recognition and Exposure
          </h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Showcase your work to a global audience</li>
            <li>Get featured in campaigns and promotions</li>
            <li>Build credibility and grow your portfolio</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Supportive Community</h2>
          <ul className="list-disc pl-6 text-gray-400 space-y-2">
            <li>Join a diverse and inclusive creative community</li>
            <li>Find inspiration and encouragement</li>
            <li>Collaborate and share resources for mutual growth</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;

export const metadata = {
  title: "About Us - Get Me a Chai",
  description: "Learn more about Get Me a Chai, a crowdfunding platform that connects creators with their fans. Discover how our platform works, the benefits for both creators and fans, and our mission to empower creativity through community support.",
};