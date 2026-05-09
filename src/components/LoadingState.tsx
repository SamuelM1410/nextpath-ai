import React, { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';

const loadingSteps = [
  "Analyzing your interests...",
  "Matching relevant skills...",
  "Discovering opportunities...",
  "Generating side hustles...",
];

const LoadingState: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // 2.5s total duration simulate / 4 steps = ~600ms per step
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <div 
          style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%',
            background: 'var(--panel-bg)',
            border: '2px solid rgba(123, 97, 255, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(123, 97, 255, 0.4)',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}
        >
          <Cpu size={36} color="#3bf0e4" />
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }} className="text-gradient">
            Processing Profile
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', minHeight: '24px' }}>
            {loadingSteps[stepIndex]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;
