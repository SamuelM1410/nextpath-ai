import React, { useState } from 'react';
import { Sparkles, Check, ChevronRight } from 'lucide-react';

interface HeroProps {
  onAnalyze: (input: string) => void;
}

const steps = [
  {
    title: "1. What sounds like the most exciting way to spend your Sunday?",
    subtitle: "Let's explore your natural state of curiosity.",
    options: [
      "Solving a complex logic puzzle or coding challenge",
      "Sketching out designs or editing a video",
      "Researching a new business idea or reading about markets",
      "Organizing an event or talking to people online",
      "Building something physical with your hands"
    ],
    key: "q1"
  },
  {
    title: "2. If you had to solve a major world problem, which would you pick?",
    subtitle: "Your deep motivations shape your path.",
    options: [
      "Fixing climate change through technology",
      "Redesigning the education system to be more engaging",
      "Creating economic opportunity in developing countries",
      "Building tools that make people healthier and happier",
      "Building out interplanetary colonization"
    ],
    key: "q2"
  },
  {
    title: "3. When learning something new, what's your first instinct?",
    subtitle: "Understanding your learning velocity.",
    options: [
      "Jump straight in and try doing it immediately (Hands-on)",
      "Watch an expert explain it first on YouTube",
      "Read the official documentation or a comprehensive guide",
      "Find a mentor or community to learn alongside"
    ],
    key: "q3"
  },
  {
    title: "4. What's your relationship with taking risks?",
    subtitle: "This helps us define your optimal career velocity.",
    options: [
      "I want to jump off the cliff and build the parachute on the way",
      "I take calculated risks, but only after analyzing the data",
      "I prefer a stable, proven path with clear milestones",
      "I avoid risk and prioritize security above all else"
    ],
    key: "q4"
  },
  {
    title: "5. Which role do you naturally fall into on a team?",
    subtitle: "Group dynamics indicate your ideal execution style.",
    options: [
      "The Visionary: I come up with the big ideas",
      "The Builder: I sit down and do the technical work",
      "The Manager: I organize and coordinate everyone else",
      "The Finisher: I polish the final details and ensure quality",
      "The Marketer: I sell the final product to the world"
    ],
    key: "q5"
  },
  {
    title: "6. Which of these environments allows you to thrive?",
    subtitle: "Your working conditions matter.",
    options: [
      "A fast-paced, chaotic startup where rules change daily",
      "A quiet, highly focused solo environment",
      "A highly structured corporate setting with clear expectations",
      "A creative agency surrounded by highly artistic individuals"
    ],
    key: "q6"
  },
  {
    title: "7. When faced with a failure, how do you typically react?",
    subtitle: "Resilience is the key to massive growth.",
    options: [
      "I analyze the data, figure out why it broke, and try again",
      "I get frustrated momentarily, but shift to a new angle",
      "I ask for help from experts or friends",
      "I tend to abandon the project and start something entirely new"
    ],
    key: "q7"
  },
  {
    title: "8. What is your primary ultimate career goal?",
    subtitle: "We will map your roadmap to this final destination.",
    options: [
      "Total financial freedom and independence",
      "Maximum creative control over my daily work",
      "Impacting as many human lives as possible",
      "Becoming a respected expert in a highly technical niche",
      "Building a massive, globally recognized business"
    ],
    key: "q8"
  }
];

const Hero: React.FC<HeroProps> = ({ onAnalyze }) => {
  const [step, setStep] = useState(0); // 0 = Landing, 1-8 = Quiz
  
  // Store quiz selections
  const [selections, setSelections] = useState<Record<string, string[]>>({});

  const handleStart = () => {
    setStep(1);
  };

  const currentStepData = step > 0 && step <= steps.length ? steps[step - 1] : null;

  // For multi-select vs single select: In this deep quiz, let's keep it single select for speed, except maybe just one click auto-advances.
  // We will do single select -> auto advance for a smoother Duolingo-like feel
  const handleSelectOption = (key: string, option: string) => {
    setSelections(prev => ({ ...prev, [key]: [option] }));
    
    // Auto advance after 300ms
    setTimeout(() => {
      if (step < steps.length) {
        setStep(step + 1);
      } else {
        const summary = JSON.stringify({ ...selections, [key]: [option] });
        onAnalyze(summary);
      }
    }, 300);
  };

  // Landing Page View
  if (step === 0) {
    return (
      <div className="container fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '10vh', paddingBottom: '10vh' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px', maxWidth: '700px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(59, 240, 228, 0.1)', borderRadius: '24px', color: '#3bf0e4', fontWeight: 600, fontSize: '13px', marginBottom: '32px' }}>
            <Sparkles size={16} /> Advanced Assessment Active
          </div>
          <h1 style={{ fontSize: '64px', lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.03em' }}>
            Discover your <br />
            <span className="text-gradient-accent">ultimate path.</span>
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '48px', lineHeight: 1.6 }}>
            Take our psychological onboarding assessment. Pathfinder AI will analyze your personality, learning speed, and ambitions to generate a customized, multi-phase roadmap for your life and career.
          </p>
          <button 
            onClick={handleStart} 
            className="btn btn-primary btn-hover-scale"
            style={{ padding: '18px 40px', fontSize: '18px', borderRadius: '32px', boxShadow: '0 8px 30px rgba(123, 97, 255, 0.4)' }}
          >
            Start the Assessment <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  // Quiz View
  return (
    <div className="container fade-slide-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', padding: '40px' }}>
        
        {/* Progress Tracker inside Quiz */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px', fontWeight: 600 }}>
            <span>Question {step} of {steps.length}</span>
            <span>{Math.round((step / steps.length) * 100)}% Complete</span>
          </div>
          <div className="progress-bar-container" style={{ height: '6px', borderRadius: '4px', background: 'rgba(255, 255, 255, 0.05)' }}>
            <div className="progress-bar-fill slide-fill" style={{ width: `${(step / steps.length) * 100}%`, borderRadius: '4px' }} />
          </div>
        </div>

        {currentStepData && (
          <div className="fade-in-rapid" key={step}>
            <h2 style={{ fontSize: '28px', margin: '0 0 12px 0', lineHeight: 1.3 }}>{currentStepData.title}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '16px' }}>{currentStepData.subtitle}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '48px' }}>
              {currentStepData.options.map((opt, i) => {
                const isSelected = selections[currentStepData.key]?.includes(opt);
                return (
                  <div 
                    key={i}
                    className={`quiz-option-large ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectOption(currentStepData.key, opt)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div className="quiz-letter-box">
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span style={{ fontSize: '16px' }}>{opt}</span>
                    </div>
                    {isSelected && <Check size={20} className="fade-in" color="#fff" />}
                  </div>
                );
              })}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button 
                className="btn"
                onClick={() => setStep(step - 1)}
                style={{ visibility: step > 1 ? 'visible' : 'hidden', background: 'transparent', color: 'var(--text-muted)' }}
              >
                ← Previous
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
