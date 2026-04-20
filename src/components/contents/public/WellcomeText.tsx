import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const text = "Analog WakaTime";

function WellcomeText() {
const [typed, setTyped] = useState("");
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    const word = "Welcome";
    let i = 0;

    const interval = setInterval(() => {
      setTyped(word.slice(0, i + 1));
      i++;
      if (i === word.length) {
        clearInterval(interval);
        setTimeout(() => setShowRest(true), 700);
      }
    }, 140); // медленнее печать

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontSize: "35px", fontWeight: "bold", color: "var(--fg-color)", textAlign: "center" }}>
      <span>{typed}</span>

      {showRest && (
        <>
          {/* "to" — мягко появляется */}
          <motion.span
            initial={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            style={{ marginLeft: 8 }}
          >
            to
          </motion.span>

          {/* Analog WakaTime */}
          <span style={{ marginLeft: 8, display: "inline-flex" }}>
            {text.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{
                  opacity: 0,
                  x: Math.random() * 200 - 100,
                  y: Math.random() * 200 - 100,
                  scale: 0.8,
                  filter: "blur(10px)",
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  delay: 0.4 + i * 0.08, // медленнее сборка
                  duration: 0.9,
                  ease: "easeOut",
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </>
      )}
    </div>
  );
}
export default WellcomeText