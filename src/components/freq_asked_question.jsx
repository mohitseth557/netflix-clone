import React, { useState } from "react";

const Freq_asked_question = () => {
  const [openIndex, setOpenIndex] = useState(null);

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
  return (
    <div className="px-10 py-10">
      <h1 className="text-4xl mb-5">Frequently Asked Questions</h1>

      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-gray-700 p-6 mb-2 cursor-pointer"
          onClick={() =>
            setOpenIndex(openIndex === index ? null : index)
          }
        >
          <div className="flex justify-between items-center">
            <h2>{faq.question}</h2>

            <span className="text-3xl">
              {openIndex === index ? "×" : "+"}
            </span>
          </div>

          {openIndex === index && (
            <p className="mt-4">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Freq_asked_question;