import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-20 w-full bg-[#0a192f] px-4 py-24"
    >
      <form
        method="POST"
        action="https://getform.io/f/f527abde-ca6c-4bb3-ae1c-829e33d7cd7c"
        className="mx-auto flex w-full max-w-[600px] flex-col"
      >
        <div className="pb-2">
          <h2 className="inline-block border-b-4 border-teal-400 text-4xl font-bold text-gray-300">
            Contact
          </h2>
          <p className="py-4 text-gray-300">
            Send a message using the form, or email me at{" "}
            <a
              href="mailto:sasapotezica@proton.me"
              className="text-teal-300 underline underline-offset-4"
            >
              sasapotezica@proton.me
            </a>
          </p>
        </div>
        <label htmlFor="contact-name" className="mb-2 text-gray-200">
          Name
        </label>
        <input
          id="contact-name"
          className="rounded-sm bg-[#ccd6f6] p-3 text-gray-900"
          type="text"
          name="name"
        />
        <label htmlFor="contact-email" className="mb-2 mt-4 text-gray-200">
          Email
        </label>
        <input
          id="contact-email"
          className="rounded-sm bg-[#ccd6f6] p-3 text-gray-900"
          type="email"
          name="email"
        />
        <label htmlFor="contact-message" className="mb-2 mt-4 text-gray-200">
          Message
        </label>
        <textarea
          id="contact-message"
          className="min-h-40 resize-y rounded-sm bg-[#ccd6f6] p-3 text-gray-900"
          name="message"
        />
        <button
          type="submit"
          className="mx-auto mt-8 flex items-center border-2 border-gray-300 px-5 py-3 text-white transition-colors hover:border-teal-700 hover:bg-teal-700"
        >
          Let's Collaborate
        </button>
      </form>
    </section>
  );
};

export default Contact;
