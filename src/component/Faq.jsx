import React from "react";
import faq from "../assets/faq.svg";

const Faq = () => {
  return (
    <div className="w-full bg-linear-to-b from-green-50 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left side image */}
        <div className="flex-1 flex justify-center">
          <img
            src={faq}
            alt="FAQ Illustration"
            className="w-72 md:w-96 drop-shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right side FAQ content */}
        <div className="flex-1">
          <div className="text-center md:text-left mb-8">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
              Frequently Asked <span className="text-green-400">Questions</span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-md mx-auto md:mx-0">
              Find answers to the most common questions about volunteering,
              applying, and managing your posts.
            </p>
          </div>

          {/* Accordion */}
          <div className="join join-vertical bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden">

            {/* Q1 */}
            <div className="collapse collapse-arrow join-item border-b border-gray-200 hover:bg-blue-50 transition-all duration-200">
              <input type="radio" name="faq" defaultChecked />
              <div className="collapse-title font-semibold text-gray-800">
                How do I apply to become a volunteer?
              </div>
              <div className="collapse-content text-gray-600 text-sm leading-relaxed">
                Log in to your account, open any volunteer post, and click
                the “Be a Volunteer” button. Fill in your details and submit
                your application.
              </div>
            </div>

            {/* Q2 */}
            <div className="collapse collapse-arrow join-item border-b border-gray-200 hover:bg-blue-50 transition-all duration-200">
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-gray-800">
                Can I cancel my volunteer application?
              </div>
              <div className="collapse-content text-gray-600 text-sm leading-relaxed">
                Yes. Go to “My Volunteer Applications,” find your submitted
                request, and click “Cancel.” The organizer will be notified.
              </div>
            </div>

            {/* Q3 */}
            <div className="collapse collapse-arrow join-item border-b border-gray-200 hover:bg-blue-50 transition-all duration-200">
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-gray-800">
                How do I create a volunteer need post?
              </div>
              <div className="collapse-content text-gray-600 text-sm leading-relaxed">
                After logging in, go to “Add Volunteer Post,” enter the event
                details, deadline, number of volunteers needed, and publish your
                post.
              </div>
            </div>

            {/* Q4 */}
            <div className="collapse collapse-arrow join-item hover:bg-blue-50 transition-all duration-200">
              <input type="radio" name="faq" />
              <div className="collapse-title font-semibold text-gray-800">
                Why was my volunteer application rejected?
              </div>
              <div className="collapse-content text-gray-600 text-sm leading-relaxed">
                Applications may be rejected if volunteer slots are full, 
                deadlines are crossed, or the organizer selects someone else 
                based on availability or specific requirements.
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
