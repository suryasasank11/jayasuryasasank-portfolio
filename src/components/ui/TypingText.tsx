"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function TypingText({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setText(words[0]);
      return;
    }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = setTimeout(step, 2100);
          return;
        }
        timer = setTimeout(step, 55 + Math.random() * 45);
      } else {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, 30);
      }
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [words, reduce]);

  return (
    <>
      <span className="text-indi">{text}</span>
      <span className="caret ml-[3px] inline-block h-[1.15em] w-[9px] bg-teal align-text-bottom" />
    </>
  );
}
