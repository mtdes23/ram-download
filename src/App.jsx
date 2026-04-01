import { useState, useEffect, useRef } from 'react'
import './index.css'

function App() {
  const [appState, setAppState] = useState('LANDING') // LANDING, DOWNLOADING, RICKROLL
  const [selectedPlan, setSelectedPlan] = useState(null)
  
  // Terminal logs state
  const [logs, setLogs] = useState([])
  const [progress, setProgress] = useState(0)

  // Plan data
  const plans = [
    {
      id: 'basic',
      title: '8GB Quantum RAM',
      price: 'Free',
      features: ['2 GHz Quantum Frequency', 'Basic AI Optimization', 'Shared Infrastructure'],
      icon: '⚡',
      popular: false
    },
    {
      id: 'pro',
      title: '32GB Cloud RAM',
      price: '$0.00',
      features: ['5 GHz Hyper-Threading', 'Advanced Machine Learning', 'Dedicated AI Bus', 'DDoS Protection'],
      icon: '🚀',
      popular: true
    },
    {
      id: 'enterprise',
      title: '1TB Blockchain RAM',
      price: 'Free',
      features: ['Unlimited Ghz Burst', 'Blockchain Accelerated', 'Sentient Self-Repair', '24/7 Priority Support'],
      icon: '🧠',
      popular: false
    }
  ]

  const fakeLogMessages = [
    { type: 'info', text: 'Initializing quantum handshake...' },
    { type: 'info', text: 'Bypassing local hardware limits...' },
    { type: 'warn', text: 'Motherboard resistance detected. Overriding.' },
    { type: 'info', text: 'Establishing secure CloudRAM tunnel.' },
    { type: 'info', text: 'Downloading Core Threads (1/128)' },
    { type: 'info', text: 'Optimizing CPU liquid cooling remotely...' },
    { type: 'info', text: 'Decrypting AI neural weights...' },
    { type: 'warn', text: 'High thermal output predicted. Ignore.' },
    { type: 'info', text: 'Injecting performance directly into BIOS...' },
    { type: 'info', text: 'Finalizing hardware simulation...' }
  ]

  const handleDownload = (plan) => {
    setSelectedPlan(plan)
    setAppState('DOWNLOADING')
    setLogs([{ type: 'info', text: `Preparing to download ${plan.title}...` }])
    setProgress(0)
  }

  // Effect to handle fake download progress
  useEffect(() => {
    if (appState !== 'DOWNLOADING') return

    let currentProgress = 0;
    let logIndex = 0;
    
    const intervalId = setInterval(() => {
      // Randomly increase progress between 1 and 8
      const increment = Math.floor(Math.random() * 8) + 1;
      currentProgress += increment;
      
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);

      // Add random logs mapping to progress
      if (currentProgress > (logIndex + 1) * 10 && logIndex < fakeLogMessages.length) {
        setLogs(prev => [...prev.slice(-3), fakeLogMessages[logIndex]]);
        logIndex++;
      }

      if (currentProgress >= 100) {
        clearInterval(intervalId);
        setTimeout(() => {
          setAppState('RICKROLL');
        }, 1000); // 1 second delay at 100% before rickroll
      }
    }, 400); // UI updates every 400ms

    return () => clearInterval(intervalId);
  }, [appState]);

  return (
    <>
      {appState === 'RICKROLL' && (
        <div className="rickroll-container animate-fade-in">
          <iframe 
            className="rickroll-video" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&controls=0&showinfo=0&rel=0&modestbranding=1" 
            title="Rickroll"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      )}

      {appState !== 'RICKROLL' && (
        <div className="app-container">
          <header className="header">
            <div className="logo">
              <span className="cloud-icon">☁️</span>
              <span>Cloud<span className="text-gradient">RAM</span></span>
            </div>
            <nav>
              <a href="https://github.com/vibe" target="_blank" rel="noreferrer" className="btn-secondary" style={{padding: '0.4rem 1rem', borderRadius: '4px'}}>GitHub</a>
            </nav>
          </header>

          <main className="main-content">
            {appState === 'LANDING' ? (
              <div className="animate-slide-up">
                <section className="hero">
                  <h1 className="hero-title">Download <span className="text-gradient">More RAM</span> Instantly.</h1>
                  <p className="hero-subtitle">
                    Upgrade your computer's memory in seconds using our patented Quantum Cloud technology. 
                    No hardware installation required. Completely free forever.
                  </p>
                </section>

                <section className="plans-grid">
                  {plans.map((plan) => (
                    <div key={plan.id} className={`glass-panel plan-card ${plan.popular ? 'popular' : ''}`}>
                      <div className="plan-icon">{plan.icon}</div>
                      <h3 className="plan-title">{plan.title}</h3>
                      <div className="plan-price">
                        {plan.price}
                        {plan.price !== 'Free' && <span>/mo</span>}
                      </div>
                      <ul className="plan-features">
                        {plan.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                      <button 
                        className={plan.popular ? 'btn-accent' : 'btn-secondary'}
                        onClick={() => handleDownload(plan)}
                      >
                        Download Now
                      </button>
                    </div>
                  ))}
                </section>
              </div>
            ) : (
              // DOWNLOADING STATE
              <div className="modal-overlay">
                <div className="glass-panel download-modal animate-slide-up">
                  <h2 style={{ marginBottom: '1rem' }}>Downloading <span className="text-gradient">{selectedPlan?.title}</span></h2>
                  <p>Please do not close this window or turn off your computer.</p>
                  
                  <div className="terminal-box">
                    <div className="terminal-header">
                      <div className="terminal-dot dot-red"></div>
                      <div className="terminal-dot dot-yellow"></div>
                      <div className="terminal-dot dot-green"></div>
                    </div>
                    <div>
                      {logs.map((log, index) => (
                        <div key={index} className={`log-line ${log.type}`}>
                          <span>&gt;</span>
                          <span>{log.text}</span>
                        </div>
                      ))}
                      {progress < 100 && (
                        <div className="log-line">
                          <span className="blink-cursor">_</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                  </div>
                  <div className="percentage">{progress}%</div>
                </div>
              </div>
            )}
          </main>
        </div>
      )}
    </>
  )
}

export default App
