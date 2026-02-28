"use client";

import { useEffect, useState } from "react";

export default function HackerHomePage() {
  const [mounted, setMounted] = useState(false);
  const [chaosText, setChaosText] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);

  const teasingMessages = [
    "Hey, what are you looking for here? 👀",
    "Hmmm, seems you need something...",
    "(But I'm not providing any info. Top secret 🛑)",
    "Are you lost in the matrix?",
    "Accessing restricted mainframe... just kidding.",
    "ERROR 403: You aren't supposed to be here."
  ];

  useEffect(() => {
    setMounted(true);

    // Creates the "headache" rapid-changing background text
    const garbageLogs = [
      "Bypassing security protocols...",
      "Compiling Next.js edge functions...",
      "Initializing GuriUp environment...",
      "Rerouting UI/UX matrix...",
      "Booting Hantikaab core systems...",
      "Injecting Python scripts...",
      "Decrypting Flutter widgets...",
      "0x89F3A1 0x000000 0xFFFFFF",
      "CONNECTION SEVERED.",
      "Re-establishing secure line..."
    ];

    const chaosInterval = setInterval(() => {
      // Generate a random string of fake hacker garbage
      let newText = "";
      for (let i = 0; i < 15; i++) {
        newText += garbageLogs[Math.floor(Math.random() * garbageLogs.length)] + "\n";
      }
      setChaosText(newText);
    }, 150); // Changes insanely fast (150ms)

    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % teasingMessages.length);
    }, 2500); // Changes the main message every 2.5 seconds

    return () => {
      clearInterval(chaosInterval);
      clearInterval(messageInterval);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div style={styles.container}>
      {/* Animations and CRT effect styles */}
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        @keyframes scanline {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .crt-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          background-size: 100% 2px, 3px 100%;
          z-index: 50;
          pointer-events: none;
        }
        .scanline {
          width: 100%;
          height: 10px;
          background: rgba(0, 255, 65, 0.1);
          position: absolute;
          z-index: 51;
          animation: scanline 4s linear infinite;
          pointer-events: none;
        }
      `}</style>

      <div className="crt-overlay"></div>
      <div className="scanline"></div>

      {/* Chaotic background text */}
      <div style={styles.chaosBackground}>
        {chaosText}
      </div>

      {/* Main Content Box */}
      <div style={styles.mainBox}>
        <div style={styles.header}>
          <span style={styles.redDot}></span>
          <span style={styles.yellowDot}></span>
          <span style={styles.greenDot}></span>
          <span style={styles.headerText}>bash - root@localhost</span>
        </div>
        
        <div style={styles.terminalBody}>
          <h1 style={styles.mainMessage}>
            {teasingMessages[messageIndex]}
            <span style={styles.cursor}>_</span>
          </h1>
          
          <div style={styles.divider}></div>
          
          <p style={styles.footerText}>
            System developed by: <br/>
            <span style={styles.highlightedName}>Mubarik Osman Abdi</span> <br/>
            <span style={styles.subtitle}>[ The Unhired Developer ]</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// --- STYLES OBJECT ---
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    backgroundColor: '#0a0a0a',
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: '"Courier New", Courier, monospace',
    overflow: 'hidden',
    position: 'relative',
    color: '#00ff41', // Classic hacker neon green
  },
  chaosBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.15, // Keeps it from entirely blinding the user
    fontSize: '12px',
    lineHeight: '1.2',
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
    pointerEvents: 'none',
    zIndex: 1,
  },
  mainBox: {
    backgroundColor: 'rgba(10, 10, 10, 0.85)',
    border: '1px solid #00ff41',
    boxShadow: '0 0 20px rgba(0, 255, 65, 0.2)',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '600px',
    zIndex: 100,
    backdropFilter: 'blur(5px)',
    overflow: 'hidden',
    animation: 'glitch 3s infinite',
  },
  header: {
    backgroundColor: '#1a1a1a',
    borderBottom: '1px solid #00ff41',
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  redDot: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' },
  yellowDot: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' },
  greenDot: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' },
  headerText: {
    color: '#888',
    fontSize: '12px',
    marginLeft: '10px',
  },
  terminalBody: {
    padding: '40px',
    textAlign: 'center',
  },
  mainMessage: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    minHeight: '60px',
    marginBottom: '20px',
    textShadow: '0 0 5px #00ff41',
  },
  cursor: {
    animation: 'blink 1s step-end infinite',
  },
  divider: {
    height: '1px',
    backgroundColor: 'rgba(0, 255, 65, 0.3)',
    margin: '30px 0',
  },
  footerText: {
    fontSize: '1rem',
    color: '#888',
    lineHeight: '1.5',
  },
  highlightedName: {
    color: '#00ff41',
    fontSize: '1.25rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    textShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
    display: 'inline-block',
    marginTop: '10px',
  },
  subtitle: {
    fontSize: '0.85rem',
    color: '#555',
    display: 'inline-block',
    marginTop: '5px',
  }
};