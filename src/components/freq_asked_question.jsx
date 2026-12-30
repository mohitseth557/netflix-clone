
import React, { useState } from "react";

const Freq_asked_question = () => {
  const [openIndexes, setOpenIndexes] = useState([]);

  const faqs = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web or on devices connected to the internet, including smart TVs, smartphones, tablets, streaming media players, and game consoles.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="w-[94%] max-w-[1600px] mx-auto py-10 sm:py-12  md:py-16">

      {/* Heading */}
      <h2 className="text-[clamp(1.4rem,1.8vw,2rem)] font-bold mb-6 text-white">
        Frequently Asked Questions
      </h2>

      {/* FAQ List */}
      <div className="flex flex-col gap-[18px]">

        {faqs.map((faq, index) => {
          const isOpen = openIndexes.includes(index);

          return (
            <div
              key={index}
              className="w-full bg-[#2d2d2d] text-white transition-colors duration-200 hover:bg-[#383838]"
            >

              {/* Question */}
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
                className="w-full min-h-[75px] sm:min-h-[85px] md:min-h-[95px] flex justify-between items-center text-left px-5 sm:px-7 md:px-8 py-5"
              >

                <span className="text-[clamp(1.1rem,1.7vw,1.75rem)] font-normal text-white">
                  {faq.question}
                </span>

                {/* Plus / Cross Icon */}
                <span className="text-[clamp(2rem,3vw,3rem)] font-extralight leading-none shrink-0 ml-4">
                  {isOpen ? "×" : "+"}
                </span>

              </button>

              {/* Answer */}
              {isOpen && (
                <div className="border-t border-black px-5 sm:px-7 md:px-8 py-6 sm:py-7">

                  <p className="text-[clamp(1rem,1.5vw,1.6rem)] leading-[1.35] font-normal text-white">
                    {faq.answer}
                  </p>

                </div>
              )}

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default Freq_asked_question;
