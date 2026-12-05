import React, { useEffect, useState } from "react";

const Typewriter = ({ words, speed }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const currentWord = words[currentWordIndex];
  useEffect(() => {
    let charIndex = 0;
    let pauseTimeout;
    const typingInterval = setInterval(() => {
      if (charIndex <= currentWord.length) {
        setCurrentText(currentWord.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        pauseTimeout = setTimeout(() => {
          setCurrentWordIndex((prevIndex) =>
            prevIndex === words.length - 1 ? 0 : prevIndex + 1
          );
        }, 1000);
      }
    }, speed);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(pauseTimeout);
    };
  }, [currentWord, speed, words]);
  return (
    <span className="mt-3 inline-block min-w-[12ch] align-bottom text-3xl font-bold tracking-wider text-teal-400 sm:text-4xl">
      {currentText}
    </span>
  );
};

export default Typewriter;
