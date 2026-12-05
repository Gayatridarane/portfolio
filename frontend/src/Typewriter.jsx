import { useEffect, useState } from "react";

export default function Typewriter({ words }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const finishedTyping = !deleting && text === word;
    const finishedDeleting = deleting && text === "";

    let delay = deleting ? 50 : 100;
    if (finishedTyping) delay = 1500;
    if (finishedDeleting) delay = 400;

    const timer = setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
      } else if (finishedDeleting) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return <span className="typing">{text}</span>;
}
