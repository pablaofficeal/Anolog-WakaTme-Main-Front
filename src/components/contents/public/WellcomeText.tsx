import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const fullText = "Analog Code Monitor";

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
    }, 140);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      marginLeft: 8,
      display: "inline-flex",
      whiteSpace: "pre",
      flexWrap: "wrap",           // разрешаем перенос
      justifyContent: "center",    // центрируем
      color: "var(--login-text-input-color)",
      fontSize: 24,
      fontWeight: 600,
      fontFamily: "Inter, sans-serif",
    }}>
      <span>{typed}</span>

      {showRest && (
        <>
          <motion.span
            initial={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ marginLeft: 8 }}
          >
            to
          </motion.span>

          <span style={{ marginLeft: 8, display: "inline-flex", whiteSpace: "pre" }}>
            {fullText.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{
                  opacity: 0,
                  x: Math.random() * 80 - 40,     // уменьшил разброс
                  y: Math.random() * 60 - 30,
                  scale: 0.6,
                  filter: "blur(6px)",
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  delay: 0.35 + i * 0.035,       // чуть быстрее и ровнее
                  duration: 0.6,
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

export default WellcomeText;