import './App.css';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaExternalLinkAlt, FaChevronDown, FaPlay, FaPause, FaBackward, FaForward } from 'react-icons/fa';

import pioloIcon from './Assets/piolo.png';
import pioloIconWhite from './Assets/piolo_white.png';
import profilePic from './Assets/6B0C5008-51E3-48A1-BA54-9009B1713076_1_105_c.jpeg';
import groceryPic from './Assets/GroceryListAI.png';
import socialCuePic from './Assets/Assistive_Social_Cue_Companion.png';
import cafeFinderPic from './Assets/CafeFinder.png';
import mirrorTalePic from './Assets/MirrorTale.png';
import fateDeckPic from './Assets/FateDeck.png';
import fatedeckVideo from './Assets/fatedeck.mp4';
import assistiveVideo from './Assets/assistivecompanion.mp4';
import dronePic from './Assets/Drone1.png';
import evIcon from './Assets/EV-ICON.png';
import evVideo from './Assets/EV.mp4';
import pcb1Video from './Assets/PCB1.mp4';
import doorOnTheLakeVideo from './Assets/door-on-the-lake.mp4';

const buttonsContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const buttonItem = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const nameWaveContainer = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 1.55,
      staggerChildren: 0.08,
    },
  },
};

const nameLetter = {
  hidden: { y: 0, scale: 1 },
  visible: {
    y: [0, -14, 0],
    scale: [1, 1.1, 1],
    transition: {
      duration: 0.55,
      times: [0, 0.35, 1],
      ease: 'easeOut',
    },
  },
};

const projectCardMotion = {
  initial: { opacity: 0, y: 56 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0 },
  viewport: { once: true, amount: 0.2 },
};

const sectionIntroMotion = (delay = 0) => ({
  initial: { opacity: 0, y: 36, scale: 0.82, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
  viewport: { once: true, amount: 0.6 },
});

const FILM_SKIP_SECONDS = 10;

function FilmPlayer({ src, title }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
    } else {
      v.pause();
    }
  };

  const skip = (seconds) => {
    const v = videoRef.current;
    if (!v) return;
    const end = Number.isFinite(v.duration) ? v.duration : v.currentTime + seconds;
    v.currentTime = Math.min(Math.max(v.currentTime + seconds, 0), end);
  };

  return (
    <div className="project-image-wrap film-video-wrap">
      <video
        ref={videoRef}
        className="film-video"
        autoPlay
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
      >
        <source src={src} type="video/mp4" />
      </video>

      <div className="film-controls">
        <button className="film-control-btn" onClick={() => skip(-FILM_SKIP_SECONDS)} aria-label={`Rewind ${FILM_SKIP_SECONDS} seconds of ${title}`}>
          <FaBackward size={14} />
        </button>
        <button className="film-control-btn film-control-main" onClick={togglePlay} aria-label={playing ? `Pause ${title}` : `Play ${title}`}>
          {playing ? <FaPause size={16} /> : <FaPlay size={16} />}
        </button>
        <button className="film-control-btn" onClick={() => skip(FILM_SKIP_SECONDS)} aria-label={`Fast forward ${FILM_SKIP_SECONDS} seconds of ${title}`}>
          <FaForward size={14} />
        </button>
      </div>
    </div>
  );
}

function App() {
  const shouldReduceMotion = useReducedMotion();

  const openLink = useCallback((url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const scrollToCentered = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, []);

  const scrollToTop = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  const name = 'piolo';


  const [videoPlaying, setVideoPlaying] = useState(true);
  const [introGone, setIntroGone] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    document.body.style.overflow = introComplete ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [introComplete]);

  const [showDevLog, setShowDevLog] = useState(false);
  const [revealedCards, setRevealedCards] = useState(new Set());
  const revealCard = useCallback((key) => {
    setRevealedCards(prev => new Set([...prev, key]));
  }, []);

  const [expandedCards, setExpandedCards] = useState(new Set());
  const toggleExpanded = useCallback((key) => {
    setExpandedCards(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }, []);

  const droneTags = [
    'Python', 'OpenCV', 'YOLO', 'Raspberry Pi',
    'Pixhawk', 'ArduPilot', 'MAVLink', 'Linux',
  ];

  const pcbDesigns = useMemo(
    () => [
      {
        title: 'LED_Arduino',
        tech: ['KiCad', 'Eagle', 'Arduino', 'C/C++', 'Embedded C'],
        description:
          'A custom PCB designed to drive LEDs using an Arduino microcontroller — laying out the schematic, routing traces, and exporting fabrication-ready Gerber files.',
        highlights: [
          'Custom schematic and trace routing for LED control circuits',
          'Designed 3D model preview to verify component clearances',
          'Export-ready layout for PCB fabrication',
        ],
        images: [
          { src: pcb1Video, label: 'PCB Overview', type: 'video' },
          { src: `${process.env.PUBLIC_URL}/PCB_layout.png`, label: 'PCB Layout', type: 'image' },
        ],
        githubUrl: 'https://github.com/spiderpilo/LED_Arduino_PCB',
      },
    ],
    []
  );

  const aiFilms = useMemo(
    () => [
      {
        title: 'Door on the Lake',
        video: doorOnTheLakeVideo,
        tech: ['Claude', 'Seedance 2.5'],
      },
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: 'EV',
        image: evIcon,
        video: evVideo,
        alt: 'EV',
        tech: ['Python', 'Linux', 'Qwen 2.5-3B', 'QLoRA / PEFT', 'OpenCV'],
        description:
          'A fully local AI voice assistant for Linux — wake-word detection, speech-to-text, LLM inference, and neural text-to-speech with zero cloud dependencies for private, low-latency interactions.',
        highlights: [
          'Fine-tuned Qwen 2.5-3B via QLoRA (4-bit NF4, LoRA rank 16) with PEFT, TRL, and bitsandbytes on an 8GB RTX 5060',
          'Biometric authentication pipeline combining facial recognition and speaker verification to identify users before processing commands',
          'Voice-controlled terminal with natural language command execution, safety filtering, automatic GUI app launching, and a shortcut system that bypasses LLM inference for frequent commands',
        ],
        githubUrl: 'https://github.com/spiderpilo/EV',
      },
      {
        title: 'Assistive Social Cue Companion',
        image: socialCuePic,
        video: assistiveVideo,
        alt: 'Assistive Social Cue Companion',
        tech: ['React', 'TensorFlow.js', 'JavaScript'],
        description:
          'An assistive AI tool designed to support neurodivergent users in social situations by providing real-time context around facial expressions and tone.',
        highlights: [
          'Real-time emotion detection using webcam input',
          'Sarcasm likelihood feedback powered by AI',
          'Designed with a user-centered, non-diagnostic approach',
        ],
        githubUrl: 'https://github.com/spiderpilo/Assistive-Social-Cue-Companion',
      },
      {
        title: 'FateDeck',
        image: fateDeckPic,
        video: fatedeckVideo,
        alt: 'FateDeck',
        tech: ['React', 'Node.js', 'OpenAI API', 'JavaScript'],
        description:
          'A playful AI-powered tarot experience that turns user questions into dynamic 3-card readings, combining storytelling, personality, and interactive design.',
        highlights: [
          'Generates 3-card spreads with contextual AI interpretations',
          'Interactive UI with card animations and user-driven questions',
          'Built at a hackathon for entertainment, creativity, and fun UX',
        ],
        liveUrl: 'https://fate-deck.vercel.app',
        githubUrl: 'https://github.com/spiderpilo/fateDeck',
      },
      {
        title: 'MirrorTale',
        image: mirrorTalePic,
        alt: 'MirrorTale',
        tech: ['React', 'Node.js', 'Express', 'OpenAI API', 'JavaScript'],
        description:
          'An AI-powered reflection companion that transforms your thoughts into a personalized illustrated storybook through guided, Socratic-style conversations.',
        highlights: [
          'Guides users through reflection without giving direct advice',
          'Transforms reflections into structured multi-page narratives with AI-generated visuals',
          'Interactive storybook UI with animations and PDF export',
        ],
        liveUrl: 'https://www.mirrorttale.org/',
        githubUrl: 'https://github.com/spiderpilo/MirrorTale',
      },
      {
        title: 'AI-Powered Grocery List Assistant',
        image: groceryPic,
        alt: 'AI-Powered Grocery List Assistant',
        tech: ['React', 'Electron', 'Node.js', 'OpenAI API', 'JavaScript'],
        description:
          'A personalized grocery list app that learns from past lists to suggest items you actually buy together — avoiding generic recommendations.',
        highlights: [
          'Generates suggestions from current + historical lists',
          'Designed for fast, low-friction everyday use',
          'Focused on practical, user-specific behavior',
        ],
        githubUrl: 'https://github.com/spiderpilo/Grocerylist-AI',
      },
      {
        title: 'Café Finder',
        image: cafeFinderPic,
        alt: 'Café Finder',
        tech: ['React', 'Vite', 'Node.js', 'Google Maps API', 'JavaScript'],
        description:
          'A fast, clean, location-based café discovery tool that helps you find great coffee nearby — without drowning you in big chains.',
        highlights: [
          'Search cafés by ZIP code or current location',
          'Ranks results by a quality score and down-weights large chains',
          'Deployed and ready to use',
        ],
        liveUrl: 'https://cafe-finder-brown.vercel.app',
        githubUrl: 'https://github.com/spiderpilo/Cafe-Finder',
      },
    ],
    []
  );

  return (
    <>
      <AnimatePresence onExitComplete={() => setIntroComplete(true)}>
        {!videoPlaying && !introGone && (
          <motion.div
            className="intro-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            <div className="intro-bubble-float">
              <motion.button
                className="intro-bubble"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 13, delay: 0.35 } }}
                exit={{ scale: 18, opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
                whileHover={{ scale: 1.12, y: -8 }}
                whileTap={{ scale: 0.91 }}
                onClick={() => setIntroGone(true)}
                aria-label="Enter"
              >
                <div className="intro-icon-wrap">
                  <img src={pioloIcon} alt="piolo" className="intro-icon" />
                  <img src={pioloIconWhite} alt="" className="intro-icon-white" />
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {videoPlaying && (
          <motion.div
            className="dragon-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <video
              className="dragon-video"
              autoPlay
              muted
              playsInline
              onEnded={() => setVideoPlaying(false)}
            >
              <source src={`${process.env.PUBLIC_URL}/dragon.mp4`} type="video/mp4" />
            </video>
          </motion.div>
        )}
      </AnimatePresence>

      {introComplete && <div className="page-wrapper">

      <motion.div
        className="centered hero"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <h1>
          hi, i&apos;m{' '}
          <motion.span
            className="bold-name"
            variants={shouldReduceMotion ? undefined : nameWaveContainer}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate={shouldReduceMotion ? undefined : 'visible'}
            aria-label={name}
          >
            {name.split('').map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                className="name-letter"
                variants={shouldReduceMotion ? undefined : nameLetter}
              >
                {ch}
              </motion.span>
            ))}
          </motion.span>
        </h1>

        <p className="hero-sub">I build stuff...</p>

        <motion.div
          className="button-row"
          variants={shouldReduceMotion ? undefined : buttonsContainer}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'visible'}
        >
          <motion.button className="my-button" variants={buttonItem} whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -4 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }} onClick={() => scrollToCentered('about')}>
            About
          </motion.button>

          <motion.button className="my-button" variants={buttonItem} whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -4 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }} onClick={() => scrollToTop('robotics')}>
            Projects
          </motion.button>

          <motion.button
            className="my-button"
            variants={buttonItem}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            onClick={() => openLink('https://github.com/spiderpilo')}
          >
            <FaGithub size={18} />
            GitHub
          </motion.button>

          <motion.button
            className="my-button"
            variants={buttonItem}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            onClick={() => openLink('https://www.linkedin.com/in/piolo-patag-5a0b7735b/')}
          >
            <FaLinkedin size={18} />
            LinkedIn
          </motion.button>

          <motion.button className="my-button" variants={buttonItem} whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -4 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }} onClick={() => scrollToCentered('contact')}>
            Contact
          </motion.button>
        </motion.div>
      </motion.div>

      <section id="about" className="section about-section">
        <motion.div
          className={`about-card${revealedCards.has('about') ? ' card-revealed' : ''}`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.3 }}
          onMouseEnter={() => revealCard('about')}
        >
          <div className="card-mask">
            <img src={pioloIcon} alt="" className="card-mask-icon" />
          </div>
          <div className="about-card-inner">
          <motion.img
            src={profilePic}
            alt="Piolo"
            className="profile-photo"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          />

          <h2>About Me</h2>

          <p>Hi, I&apos;m <b>Piolo</b>.</p>

          <p>
            I&apos;m a Computer Science student and builder focused on AI, robotics, and embedded systems.
          </p>

          <p>
            I enjoy creating projects that combine software, hardware, and real-world interaction — from
            AI-powered applications and computer vision systems to autonomous drones, PCB prototypes, and
            experimental robotics projects.
          </p>

          <p>
            My goal is to work at the intersection of machine learning and physical systems while
            continuously learning through hands-on building and iteration.
          </p>

          <p>
            When I&apos;m not coding, I&apos;m usually prototyping ideas, refining projects, testing
            hardware, or documenting the process online.
          </p>
          </div>
        </motion.div>
      </section>

      <section id="robotics" className="section robotics-section">
        <div className="section-intro">
          <motion.span className="section-intro-accent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, amount: 0.8 }} />
          <motion.h2 {...sectionIntroMotion(0.1)}>Robotics</motion.h2>
          <motion.p className="section-intro-sub" {...sectionIntroMotion(0.22)}>
            Autonomous UAVs, embedded systems, and physical AI.
          </motion.p>
        </div>

        <motion.article
          className={`drone-card${revealedCards.has('drone') ? ' card-revealed' : ''}`}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.12 }}
          onMouseEnter={() => revealCard('drone')}
        >
          <div className="card-mask">
            <img src={pioloIcon} alt="" className="card-mask-icon" />
          </div>
          <h3 className="drone-title">AI Vision Drone / Autonomous UAV Platform</h3>

          {/* Banner */}
          <div className="drone-banner">
            <img src={dronePic} alt="AI Vision Drone" className="drone-banner-img" loading="lazy" />
            <div className="drone-banner-overlay" />
            <div className="drone-grid-overlay" />
            <div className="drone-reticle" />
            <span className="drone-status-badge">
              <span className="status-dot" />
              In Active Development
            </span>
          </div>

          {/* Content */}
          <div className="drone-content">
            <div className="drone-description">
              <p>
                An ongoing autonomous UAV project combining AI, robotics, and embedded systems into a
                custom-built aerial platform — a Raspberry Pi companion computer, Pixhawk flight
                controller, computer vision pipelines, and real-time telemetry working together for
                subject tracking, autonomous assistance, and environmental awareness.
              </p>
              <p>
                Spans both hardware and software: drone assembly, power distribution, sensor integration,
                and embedded programming, plus AI-assisted navigation. Currently integrating OpenCV/YOLO
                person detection on the Raspberry Pi, communicating with the flight controller over
                MAVLink — a long-term platform for exploring edge AI and autonomous systems.
              </p>
            </div>

            <button
              className={`project-more-btn${expandedCards.has('drone') ? ' is-expanded' : ''}`}
              onClick={() => toggleExpanded('drone')}
              aria-expanded={expandedCards.has('drone')}
            >
              {expandedCards.has('drone') ? 'Less' : 'More'}
              <FaChevronDown size={11} className="project-more-icon" />
            </button>

            <AnimatePresence initial={false}>
              {expandedCards.has('drone') && (
                <motion.div
                  className="project-expand"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="drone-section-label">Technologies</p>
                  <div className="drone-chip-grid">
                    {droneTags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="drone-chip"
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.06, y: -2 }}
                        transition={{ duration: 0.15 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="drone-actions">
              <button className="my-button project-button" onClick={() => openLink('https://github.com/spiderpilo/Drone_AI_UAV')}>
                <FaGithub size={18} /> GitHub
              </button>
              <button
                className="my-button project-button"
                onClick={() => setShowDevLog((v) => !v)}
              >
                {showDevLog ? 'Hide Dev Log' : 'Development Log'}
              </button>
            </div>

            <AnimatePresence>
              {showDevLog && (
                <motion.div
                  className="drone-log"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                >
                  <div className="drone-log-inner">
                    <div className="drone-log-entry">
                      <span className="log-tag">Active</span>
                      <p>
                        Integrating person detection using OpenCV and YOLO on a Raspberry Pi.
                        Establishing MAVLink communication layer between the companion computer and
                        Pixhawk flight controller for telemetry feedback and command relay.
                      </p>
                    </div>
                    <div className="drone-log-entry">
                      <span className="log-tag">Upcoming</span>
                      <p>
                        Full technical writeups, testing logs, and build documentation will be
                        published here as development progresses. Videos and annotated build
                        photos coming soon.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.article>
      </section>

      <section id="software" className="section software-section">
        <div className="section-intro">
          <motion.span className="section-intro-accent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, amount: 0.8 }} />
          <motion.h2 {...sectionIntroMotion(0.1)}>Software</motion.h2>
          <motion.p className="section-intro-sub" {...sectionIntroMotion(0.22)}>
            Web apps, AI tools, and interactive experiences.
          </motion.p>
        </div>

        <div className="projects-list">
          {projects.map((p, index) => {
            const motionProps = {
              ...projectCardMotion,
              transition: { ...projectCardMotion.transition, delay: index * 0.13 },
            };

            return (
              <motion.article key={p.title} className={`project-card${revealedCards.has(p.title) ? ' card-revealed' : ''}`} {...motionProps} onMouseEnter={() => revealCard(p.title)}>
                <div className="card-mask">
                  <img src={pioloIcon} alt="" className="card-mask-icon" />
                </div>
                <h3 className="project-title">{p.title}</h3>

                <div className="project-image-wrap">
                  {p.video ? (
                    <video className="project-image" autoPlay muted loop playsInline>
                      <source src={p.video} type="video/mp4" />
                    </video>
                  ) : (
                    <img src={p.image} alt={p.alt} className="project-image" loading="lazy" />
                  )}
                </div>

                <div className="project-content">
                  <p className="project-description">{p.description}</p>

                  <button
                    className={`project-more-btn${expandedCards.has(p.title) ? ' is-expanded' : ''}`}
                    onClick={() => toggleExpanded(p.title)}
                    aria-expanded={expandedCards.has(p.title)}
                  >
                    {expandedCards.has(p.title) ? 'Less' : 'More'}
                    <FaChevronDown size={11} className="project-more-icon" />
                  </button>

                  <AnimatePresence initial={false}>
                    {expandedCards.has(p.title) && (
                      <motion.div
                        className="project-expand"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="tech-row">
                          {p.tech.map((t) => (
                            <span key={t} className="tech-chip">
                              {t}
                            </span>
                          ))}
                        </div>

                        <ul className="project-highlights">
                          {p.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="project-actions">
                    {p.liveUrl && (
                      <button className="my-button project-button icon-btn" onClick={() => openLink(p.liveUrl)}>
                        <FaExternalLinkAlt size={16} />
                      </button>
                    )}

                    <button className="my-button project-button icon-btn" onClick={() => openLink(p.githubUrl)}>
                      <FaGithub size={18} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="pcb-designs" className="section pcb-section">
        <div className="section-intro">
          <motion.span className="section-intro-accent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, amount: 0.8 }} />
          <motion.h2 {...sectionIntroMotion(0.1)}>PCB Designs</motion.h2>
          <motion.p className="section-intro-sub" {...sectionIntroMotion(0.22)}>
            Custom circuits, hardware prototyping, and embedded electronics.
          </motion.p>
        </div>

        <div className="pcb-list">
          {pcbDesigns.map((p) => (
            <motion.article key={p.title} className={`project-card pcb-card${revealedCards.has(p.title) ? ' card-revealed' : ''}`} {...projectCardMotion} onMouseEnter={() => revealCard(p.title)}>
              <div className="card-mask">
                <img src={pioloIcon} alt="" className="card-mask-icon" />
              </div>
              <h3 className="project-title">{p.title}</h3>

              <div className="pcb-image-gallery">
                {p.images.map((img) => (
                  <div key={img.label} className="pcb-image-item">
                    <div className="project-image-wrap">
                      {img.type === 'video' ? (
                        <video className="project-image" autoPlay muted loop playsInline>
                          <source src={img.src} type="video/mp4" />
                        </video>
                      ) : (
                        <img src={img.src} alt={img.label} className="project-image" loading="lazy" />
                      )}
                    </div>
                    <span className="pcb-image-label">{img.label}</span>
                  </div>
                ))}
              </div>

              <div className="project-content">
                <p className="project-description">{p.description}</p>

                <button
                  className={`project-more-btn${expandedCards.has(p.title) ? ' is-expanded' : ''}`}
                  onClick={() => toggleExpanded(p.title)}
                  aria-expanded={expandedCards.has(p.title)}
                >
                  {expandedCards.has(p.title) ? 'Less' : 'More'}
                  <FaChevronDown size={11} className="project-more-icon" />
                </button>

                <AnimatePresence initial={false}>
                  {expandedCards.has(p.title) && (
                    <motion.div
                      className="project-expand"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="tech-row">
                        {p.tech.map((t) => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="project-highlights">
                        {p.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="project-actions">
                  <button className="my-button project-button icon-btn" onClick={() => openLink(p.githubUrl)}>
                    <FaGithub size={18} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="ai-short-films" className="section films-section">
        <div className="section-intro">
          <motion.span className="section-intro-accent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, amount: 0.8 }} />
          <motion.h2 {...sectionIntroMotion(0.1)}>AI Short Films</motion.h2>
          <motion.p className="section-intro-sub" {...sectionIntroMotion(0.22)}>
            Short stories told with AI-generated video.
          </motion.p>
        </div>

        <div className="films-list">
          {aiFilms.map((f) => (
            <motion.article key={f.title} className={`project-card film-card${revealedCards.has(f.title) ? ' card-revealed' : ''}`} {...projectCardMotion} onMouseEnter={() => revealCard(f.title)}>
              <div className="card-mask">
                <img src={pioloIcon} alt="" className="card-mask-icon" />
              </div>
              <h3 className="project-title">{f.title}</h3>

              <FilmPlayer src={f.video} title={f.title} />

              <div className="project-content">
                <button
                  className={`project-more-btn${expandedCards.has(f.title) ? ' is-expanded' : ''}`}
                  onClick={() => toggleExpanded(f.title)}
                  aria-expanded={expandedCards.has(f.title)}
                >
                  {expandedCards.has(f.title) ? 'Less' : 'More'}
                  <FaChevronDown size={11} className="project-more-icon" />
                </button>

                <AnimatePresence initial={false}>
                  {expandedCards.has(f.title) && (
                    <motion.div
                      className="project-expand"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="tech-row">
                        {f.tech.map((t) => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <h2>Contact Me</h2>
        <p>
          Reach me at{' '}
          <a className="email-link" href="mailto:piolo.patag@gmail.com">
            piolo.patag@gmail.com
          </a>
        </p>
      </section>
    </div>}
    </>
  );
}

export default App;