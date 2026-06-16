import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';

type MissionStatus = 'active' | 'coming-soon';

type RewardState = {
  coins: number;
  stars: number;
  xp: number;
};

type FootbridgeStep = {
  id: string;
  title: string;
  question: string;
  hint: string;
  answer: string[];
  unit?: string;
  buildLabel: string;
  reward: RewardState;
  check: (value: string) => boolean;
};

const missions = [
  {
    id: 'footbridge-stream',
    title: 'Footbridge Over a Stream',
    zone: 'River Engineering Zone',
    status: 'active' as MissionStatus,
    icon: '🌉',
    description: 'Measure a stream, calculate bridge length, place planks, add support posts, and test safety.',
  },
  {
    id: 'school-playground-layout',
    title: 'School Playground Layout',
    zone: 'Campus Design Zone',
    status: 'coming-soon' as MissionStatus,
    icon: '🏫',
    description: 'Plan play spaces, paths, and sports zones using area, perimeter, and scale.',
  },
  {
    id: 'ferry-river-crossing',
    title: 'Ferry River Crossing',
    zone: 'Transport Bay',
    status: 'coming-soon' as MissionStatus,
    icon: '⛴️',
    description: 'Use speed, time, load and distance to design a safe river crossing.',
  },
  {
    id: 'simple-cleaning-robot',
    title: 'Simple Cleaning Robot',
    zone: 'Robotics Lab',
    status: 'coming-soon' as MissionStatus,
    icon: '🤖',
    description: 'Program movement paths and calculate distance covered by a cleaning robot.',
  },
  {
    id: 'tomato-sales-market',
    title: 'Tomato Sales at Market',
    zone: 'Market Maths Zone',
    status: 'coming-soon' as MissionStatus,
    icon: '🍅',
    description: 'Use multiplication, profit, change and simple statistics in a busy Ghana market.',
  },
  {
    id: 'weather-balloon-launch',
    title: 'Weather Balloon Launch',
    zone: 'Sky Science Station',
    status: 'coming-soon' as MissionStatus,
    icon: '🎈',
    description: 'Read height, time, temperature and graph data as a balloon rises into the sky.',
  },
];

const footbridgeSteps: FootbridgeStep[] = [
  {
    id: 'measure-stream',
    title: 'Measure the stream gap',
    question: 'The stream is 4 metres wide. What is the minimum bridge length needed to cross it?',
    hint: 'A bridge must be at least as long as the width of the stream.',
    answer: ['4', '4m', '4 metres', '4 meters'],
    unit: 'metres',
    buildLabel: 'Survey pegs appear on both riverbanks.',
    reward: { coins: 20, stars: 1, xp: 40 },
    check: (value) => normalise(value) === '4' || normalise(value) === '4m' || normalise(value).includes('4metre') || normalise(value).includes('4meter'),
  },
  {
    id: 'add-safety-extension',
    title: 'Add safe landing space',
    question: 'Engineers add 1 metre on each side of the stream. What is the total bridge length?',
    hint: 'Add the 4 m stream width, 1 m on the left bank, and 1 m on the right bank.',
    answer: ['6', '6m', '6 metres', '6 meters'],
    unit: 'metres',
    buildLabel: 'Concrete landing blocks lock into place.',
    reward: { coins: 25, stars: 1, xp: 50 },
    check: (value) => normalise(value) === '6' || normalise(value) === '6m' || normalise(value).includes('6metre') || normalise(value).includes('6meter'),
  },
  {
    id: 'place-planks',
    title: 'Count the planks',
    question: 'Each plank is 1 metre long. How many planks are needed along a 6 metre bridge?',
    hint: 'Divide the total bridge length by the length of one plank.',
    answer: ['6', '6 planks'],
    buildLabel: 'Wooden planks slide across the stream one by one.',
    reward: { coins: 30, stars: 1, xp: 60 },
    check: (value) => normalise(value) === '6' || normalise(value).includes('6plank'),
  },
  {
    id: 'walking-width',
    title: 'Make the walking path wide enough',
    question: 'Each walking board is 0.5 metres wide. The bridge needs to be 1 metre wide. How many boards fit across?',
    hint: 'Two half-metre boards make one metre.',
    answer: ['2', '2 boards'],
    buildLabel: 'The walking deck becomes wider and safer.',
    reward: { coins: 35, stars: 1, xp: 70 },
    check: (value) => normalise(value) === '2' || normalise(value).includes('2board'),
  },
  {
    id: 'support-posts',
    title: 'Add support positions',
    question: 'Support posts are placed at 0 m, 2 m, 4 m and 6 m. How many support positions are there?',
    hint: 'Count the positions listed: 0, 2, 4 and 6.',
    answer: ['4', '4 positions', '4 support positions'],
    buildLabel: 'Four support posts rise beside the bridge.',
    reward: { coins: 40, stars: 1, xp: 80 },
    check: (value) => normalise(value) === '4' || normalise(value).includes('4position') || normalise(value).includes('4support'),
  },
  {
    id: 'safety-test',
    title: 'Final safety test',
    question: 'Each support position carries 50 kg. Four support positions carry 200 kg. Four pupils weigh 160 kg in total. Is the bridge safe? Answer yes or no.',
    hint: 'The bridge can hold 200 kg, and the pupils weigh 160 kg. Compare the two numbers.',
    answer: ['yes', 'safe'],
    buildLabel: 'The bridge opens with flags, lights and a success badge.',
    reward: { coins: 50, stars: 2, xp: 120 },
    check: (value) => ['yes', 'y', 'safe', 'itissafe'].includes(normalise(value)),
  },
];

function normalise(value: string) {
  return value.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9.]/g, '');
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/town" element={<TownPage />} />
      <Route path="/mission/:missionId" element={<MissionRoute />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function LandingPage() {
  return (
    <main className="app-shell landing-shell">
      <AnimatedSky />
      <section className="hero-grid">
        <div className="hero-copy">
          <div className="brand-pill">🇬🇭 Mezzo Maths Reality Builder</div>
          <h1>Ghana STEM Learning Town</h1>
          <p>
            A gamified mathematics world where learners solve practical problems and use every answer to build real-life objects in a colourful Ghana-inspired STEM town.
          </p>
          <div className="hero-actions">
            <Link to="/town" className="primary-btn">Enter Learning Town</Link>
            <a href="#mission-brief" className="secondary-btn">View mission brief</a>
          </div>
          <div className="hero-stats">
            <span>🪙 Coins</span>
            <span>⭐ Stars</span>
            <span>⚡ XP</span>
          </div>
        </div>
        <div className="hero-card town-card-preview">
          <LearningTownMap progress={1} selectedMission="footbridge-stream" compact />
        </div>
      </section>
      <section id="mission-brief" className="brief-panel">
        <h2>First polished mission</h2>
        <p>
          The first fully working zone is the Footbridge Over a Stream mission. Students measure, calculate, build, test and unlock rewards while the bridge forms visually on the town map.
        </p>
      </section>
    </main>
  );
}

function TownPage() {
  const [rewards] = useState<RewardState>({ coins: 120, stars: 3, xp: 260 });

  return (
    <main className="app-shell town-shell">
      <TopHud rewards={rewards} subtitle="Student Builder Mode" />
      <section className="town-layout">
        <div className="town-main-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">World map</p>
              <h1>Choose a STEM zone</h1>
            </div>
            <Link className="secondary-btn small" to="/">Home</Link>
          </div>
          <LearningTownMap progress={1} selectedMission="footbridge-stream" />
        </div>
        <aside className="mission-board">
          <p className="eyebrow">Mission board</p>
          <h2>Available projects</h2>
          <div className="mission-list">
            {missions.map((mission) => (
              <MissionCard key={mission.id} mission={mission} />
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

function MissionCard({ mission }: { mission: (typeof missions)[number] }) {
  const isActive = mission.status === 'active';
  const content = (
    <article className={`mission-card ${isActive ? 'active' : 'locked'}`}>
      <div className="mission-icon">{mission.icon}</div>
      <div>
        <p className="zone-label">{mission.zone}</p>
        <h3>{mission.title}</h3>
        <p>{mission.description}</p>
        <span className="mission-status">{isActive ? 'Start mission' : 'Coming soon'}</span>
      </div>
    </article>
  );

  return isActive ? <Link to={`/mission/${mission.id}`}>{content}</Link> : content;
}

function MissionRoute() {
  const { missionId } = useParams();
  const mission = missions.find((item) => item.id === missionId);

  if (!mission) {
    return <NotFoundPage />;
  }

  if (mission.id !== 'footbridge-stream') {
    return <ComingSoonMission mission={mission} />;
  }

  return <FootbridgeMission />;
}

function FootbridgeMission() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [rewards, setRewards] = useState<RewardState>({ coins: 120, stars: 3, xp: 260 });
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [spark, setSpark] = useState(false);

  const current = footbridgeSteps[stepIndex];
  const progress = completedSteps.length;
  const isComplete = progress === footbridgeSteps.length;

  const totalRewards = useMemo(() => {
    return completedSteps.reduce(
      (sum, stepId) => {
        const step = footbridgeSteps.find((item) => item.id === stepId);
        if (!step) return sum;
        return {
          coins: sum.coins + step.reward.coins,
          stars: sum.stars + step.reward.stars,
          xp: sum.xp + step.reward.xp,
        };
      },
      { coins: 0, stars: 0, xp: 0 },
    );
  }, [completedSteps]);

  function submitAnswer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current || isComplete) return;

    if (current.check(answer)) {
      setFeedback('correct');
      setSpark(true);
      setRewards((prev) => ({
        coins: prev.coins + current.reward.coins,
        stars: prev.stars + current.reward.stars,
        xp: prev.xp + current.reward.xp,
      }));
      setCompletedSteps((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
      window.setTimeout(() => setSpark(false), 900);
      window.setTimeout(() => {
        setAnswer('');
        setFeedback('idle');
        setShowHint(false);
        if (stepIndex < footbridgeSteps.length - 1) {
          setStepIndex((value) => value + 1);
        }
      }, 950);
    } else {
      setFeedback('wrong');
    }
  }

  return (
    <main className="app-shell mission-shell">
      <TopHud rewards={rewards} subtitle="River Engineering Zone" />
      <section className="mission-layout">
        <div className="mission-world-panel">
          <div className="section-heading compact-heading">
            <div>
              <p className="eyebrow">Active mission</p>
              <h1>Build a Footbridge Over a Stream</h1>
            </div>
            <button className="secondary-btn small" onClick={() => navigate('/town')}>Back to town</button>
          </div>
          <LearningTownMap progress={progress} selectedMission="footbridge-stream" showConstruction spark={spark} />
          <BuildTimeline completedSteps={completedSteps} />
        </div>

        <aside className="task-console">
          {!isComplete ? (
            <>
              <div className="task-header">
                <span>Step {stepIndex + 1} of {footbridgeSteps.length}</span>
                <strong>{Math.round((progress / footbridgeSteps.length) * 100)}% built</strong>
              </div>
              <div className="progress-track">
                <div style={{ width: `${(progress / footbridgeSteps.length) * 100}%` }} />
              </div>
              <h2>{current.title}</h2>
              <p className="task-question">{current.question}</p>
              <form onSubmit={submitAnswer} className="answer-form">
                <label htmlFor="answer">Your answer</label>
                <div className="answer-row">
                  <input
                    id="answer"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    placeholder={current.unit ? `Answer in ${current.unit}` : 'Type answer'}
                    autoComplete="off"
                  />
                  <button className="primary-btn" type="submit">Build</button>
                </div>
              </form>
              <button className="hint-btn" onClick={() => setShowHint((value) => !value)}>{showHint ? 'Hide hint' : 'Need a hint?'}</button>
              {showHint && <p className="hint-box">💡 {current.hint}</p>}
              {feedback === 'correct' && (
                <div className="feedback correct">
                  <strong>Correct!</strong>
                  <span>{current.buildLabel}</span>
                  <span>+{current.reward.coins} coins · +{current.reward.stars} star · +{current.reward.xp} XP</span>
                </div>
              )}
              {feedback === 'wrong' && (
                <div className="feedback wrong">
                  <strong>Try again.</strong>
                  <span>Read the question carefully and use the hint if needed.</span>
                </div>
              )}
            </>
          ) : (
            <CompletionPanel totalRewards={totalRewards} onTown={() => navigate('/town')} />
          )}
        </aside>
      </section>
    </main>
  );
}

function CompletionPanel({ totalRewards, onTown }: { totalRewards: RewardState; onTown: () => void }) {
  return (
    <div className="completion-panel">
      <div className="badge-burst">🏅</div>
      <p className="eyebrow">Mission completed</p>
      <h2>Footbridge opened!</h2>
      <p>
        Your calculations helped the community cross the stream safely. You measured distance, added landing space, counted planks, planned width, placed supports and tested the load.
      </p>
      <div className="reward-grid">
        <span>🪙 +{totalRewards.coins} coins</span>
        <span>⭐ +{totalRewards.stars} stars</span>
        <span>⚡ +{totalRewards.xp} XP</span>
      </div>
      <button className="primary-btn full" onClick={onTown}>Return to Learning Town</button>
    </div>
  );
}

function BuildTimeline({ completedSteps }: { completedSteps: string[] }) {
  return (
    <div className="build-timeline">
      {footbridgeSteps.map((step, index) => (
        <div key={step.id} className={`timeline-item ${completedSteps.includes(step.id) ? 'done' : ''}`}>
          <span>{completedSteps.includes(step.id) ? '✓' : index + 1}</span>
          <p>{step.title}</p>
        </div>
      ))}
    </div>
  );
}

function ComingSoonMission({ mission }: { mission: (typeof missions)[number] }) {
  return (
    <main className="app-shell mission-shell">
      <TopHud rewards={{ coins: 120, stars: 3, xp: 260 }} subtitle={mission.zone} />
      <section className="coming-soon-panel">
        <span className="huge-icon">{mission.icon}</span>
        <p className="eyebrow">Coming soon</p>
        <h1>{mission.title}</h1>
        <p>{mission.description}</p>
        <Link className="primary-btn" to="/town">Back to Learning Town</Link>
      </section>
    </main>
  );
}

function TopHud({ rewards, subtitle }: { rewards: RewardState; subtitle: string }) {
  return (
    <header className="top-hud">
      <Link to="/town" className="hud-brand">
        <span className="brand-mark">M</span>
        <div>
          <strong>Mezzo Maths</strong>
          <small>{subtitle}</small>
        </div>
      </Link>
      <div className="hud-rewards" aria-label="Student rewards">
        <span>🪙 {rewards.coins}</span>
        <span>⭐ {rewards.stars}</span>
        <span>⚡ {rewards.xp} XP</span>
      </div>
    </header>
  );
}

function LearningTownMap({
  progress,
  selectedMission,
  compact = false,
  showConstruction = false,
  spark = false,
}: {
  progress: number;
  selectedMission: string;
  compact?: boolean;
  showConstruction?: boolean;
  spark?: boolean;
}) {
  const stage = Math.min(progress, footbridgeSteps.length);
  return (
    <div className={`learning-map ${compact ? 'compact' : ''} ${spark ? 'spark' : ''}`}>
      <AnimatedSky inside />
      <div className="map-ground">
        <div className="map-road road-one" />
        <div className="map-road road-two" />
        <div className="river">
          <div className="water-shine one" />
          <div className="water-shine two" />
          <div className="water-shine three" />
        </div>
        <BridgeBuild stage={stage} />
        <TownZone className="zone-school" icon="🏫" label="School Campus" locked selected={false} />
        <TownZone className="zone-market" icon="🍅" label="Market Maths" locked selected={false} />
        <TownZone className="zone-robot" icon="🤖" label="Robotics Lab" locked selected={false} />
        <TownZone className="zone-weather" icon="🎈" label="Sky Station" locked selected={false} />
        <TownZone className="zone-ferry" icon="⛴️" label="Transport Bay" locked selected={false} />
        <TownZone className="zone-bridge" icon="🌉" label="Footbridge" locked={false} selected={selectedMission === 'footbridge-stream'} />
        <TreeCluster className="trees-a" />
        <TreeCluster className="trees-b" />
        <TreeCluster className="trees-c" />
        <div className="ghana-flag-pin">🇬🇭</div>
        <div className="town-label">Ghana STEM Learning Town</div>
        {showConstruction && <div className="construction-pop">{stage < 6 ? `Bridge stage ${stage}/6` : 'Bridge complete!'}</div>}
      </div>
    </div>
  );
}

function BridgeBuild({ stage }: { stage: number }) {
  const planks = Array.from({ length: Math.max(0, Math.min(stage >= 3 ? 6 : 0, 6)) });
  const supports = Array.from({ length: stage >= 5 ? 4 : 0 });
  return (
    <div className={`bridge-build stage-${stage}`}>
      {stage >= 1 && <div className="survey-line">4 m stream</div>}
      {stage >= 2 && (
        <>
          <div className="abutment left" />
          <div className="abutment right" />
        </>
      )}
      {stage >= 3 && <div className="bridge-deck">{planks.map((_, index) => <span key={index} style={{ animationDelay: `${index * 0.08}s` }} />)}</div>}
      {stage >= 4 && <div className="bridge-width"><span /> <span /></div>}
      {stage >= 5 && <div className="supports">{supports.map((_, index) => <span key={index} />)}</div>}
      {stage >= 6 && <div className="bridge-open">OPEN</div>}
    </div>
  );
}

function TownZone({ icon, label, locked, selected, className }: { icon: string; label: string; locked: boolean; selected: boolean; className: string }) {
  return (
    <div className={`town-zone ${className} ${selected ? 'selected' : ''} ${locked ? 'locked' : ''}`}>
      <div className="zone-building">
        <span>{icon}</span>
      </div>
      <small>{label}</small>
      {locked && <em>Soon</em>}
    </div>
  );
}

function TreeCluster({ className }: { className: string }) {
  return (
    <div className={`tree-cluster ${className}`}>
      <span />
      <span />
      <span />
    </div>
  );
}

function AnimatedSky({ inside = false }: { inside?: boolean }) {
  return (
    <div className={inside ? 'map-sky' : 'animated-sky'} aria-hidden="true">
      <span className="cloud cloud-a" />
      <span className="cloud cloud-b" />
      <span className="cloud cloud-c" />
      {!inside && <span className="sun-orb" />}
    </div>
  );
}

function NotFoundPage() {
  return (
    <main className="app-shell not-found">
      <h1>Page not found</h1>
      <p>The route you opened is not available in this version.</p>
      <Link className="primary-btn" to="/town">Go to Learning Town</Link>
    </main>
  );
}

export default App;
