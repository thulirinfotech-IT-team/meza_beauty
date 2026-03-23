import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TextTypeProps {
    text: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
    showCursor?: boolean;
    cursorCharacter?: string;
    loop?: boolean;
    className?: string;
}

const TextType = ({
    text,
    typingSpeed = 80,
    deletingSpeed = 40,
    pauseDuration = 2000,
    showCursor = true,
    cursorCharacter = "|",
    loop = true,
    className = "",
}: TextTypeProps) => {
    const [displayText, setDisplayText] = useState("");
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const timeout = setTimeout(() => {
            const currentFullText = text[textIndex];

            if (!isDeleting) {
                if (displayText.length < currentFullText.length) {
                    setDisplayText(currentFullText.slice(0, displayText.length + 1));
                } else {
                    setIsPaused(true);
                    setTimeout(() => {
                        setIsPaused(false);
                        setIsDeleting(true);
                    }, pauseDuration);
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1));
                } else {
                    setIsDeleting(false);
                    if (textIndex < text.length - 1) {
                        setTextIndex(textIndex + 1);
                    } else if (loop) {
                        setTextIndex(0);
                    }
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, isPaused, textIndex, text, typingSpeed, deletingSpeed, pauseDuration, loop]);

    return (
        <motion.span
            className={`inline-block ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="relative">
                <span className="gold-gradient-text">{displayText}</span>
                {showCursor && (
                    <motion.span
                        className="absolute -right-4 text-primary"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                    >
                        {cursorCharacter}
                    </motion.span>
                )}
            </span>
        </motion.span>
    );
};

export default TextType;
