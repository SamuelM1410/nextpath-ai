import React, { useState } from 'react';
import {
  type AnalysisResult, type SkillModule, type ProjectBlueprint,
  type LearningResource, type Opportunity,
  getAIMentorResponse, pathPresets,
} from '../utils/mockAi';
import {
  Sparkles, Download, CheckCircle2, ArrowRight, Clock, Target, Layers,
  Briefcase, Zap, ChevronDown, ChevronRight, ExternalLink,
  BookOpen, PlayCircle, FileText, Users, Wrench, LayoutTemplate, Package,
  MessageCircle, Send, Compass, User, Map as MapIcon, CalendarDays, Trophy,
  RefreshCw
} from 'lucide-react';

/* ── resource icon helper ── */
const resIcon = (t: string) => {
  const s = 14;
  switch (t) {
    case 'course':    return <BookOpen size={s} />;
    case 'video':     return <PlayCircle size={s} />;
    case 'article':   return <FileText size={s} />;
    case 'community': return <Users size={s} />;
    case 'tool':      return <Wrench size={s} />;
    case 'template':  return <LayoutTemplate size={s} />;
    default:          return <FileText size={s} />;
  }
};

const oppIcon = (t: string) => {
  switch (t) {
    case 'freelance':     return '💼';
    case 'startup':       return '🚀';
    case 'community':     return '👥';
    case 'monetization':  return '💰';
    case 'launch':        return '🎯';
    default:              return '✨';
  }
};

/* ══════════════════════════════════════════════════════════ */
type Tab = 'roadmap' | 'skills' | 'missions' | 'opportunities' | 'mentor' | 'profile';

interface Props { data: AnalysisResult; onReset: () => void; }

const ResultsDashboard: React.FC<Props> = ({ data, onReset }) => {
  /* ── flatten ── */
  const allTaskIds = data.phases.flatMap(p => [...p.skills.flatMap(s => s.tasks.map(t => t.id)), ...p.projects.flatMap(pr => pr.steps.map(s => s.id))]);
  const totalTasks = allTaskIds.length;
  const allSkillModules = data.phases.flatMap(p => p.skills);
  const allProjects = data.phases.flatMap(p => p.projects);
  const allDeliverables = data.phases.flatMap(p => p.deliverables);

  /* ── state ── */
  const [tab, setTab] = useState<Tab>('roadmap');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set(['phase1']));
  const [expandedSkills, setExpandedSkills] = useState<Set<string>>(new Set());
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());
  const [mentorInput, setMentorInput] = useState('');
  const [mentorChat, setMentorChat] = useState<{role: string; text: string}[]>([
    { role: 'ai', text: "Hi! I'm your AI Career Mentor. Ask me anything about your roadmap, skills, tools, or career strategy." }
  ]);
  const [showRefine, setShowRefine] = useState(false);

  const ts = (id: string, setter: React.Dispatch<React.SetStateAction<Set<string>>>) => {
    setter(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };
  const toggleTask = (id: string) => ts(id, setCompletedTasks);

  const phasePct = (pid: string) => {
    const ph = data.phases.find(p => p.id === pid);
    if (!ph) return 0;
    const ids = [...ph.skills.flatMap(s => s.tasks.map(t => t.id)), ...ph.projects.flatMap(pr => pr.steps.map(s => s.id))];
    return ids.length ? Math.round(ids.filter(i => completedTasks.has(i)).length / ids.length * 100) : 0;
  };

  const skillPct = (sm: SkillModule) => {
    const done = sm.tasks.filter(t => completedTasks.has(t.id)).length;
    return sm.tasks.length ? Math.round(done / sm.tasks.length * 100) : 0;
  };

  const nextAction = data.phases.flatMap(p => [...p.skills.flatMap(s => s.tasks), ...p.projects.flatMap(pr => pr.steps)]).find(t => !completedTasks.has(t.id));
  const completedPct = totalTasks ? Math.round(completedTasks.size / totalTasks * 100) : 0;

  /* mentor submit */
  const sendMentor = () => {
    if (!mentorInput.trim()) return;
    const q = mentorInput.trim();
    setMentorChat(prev => [...prev, { role: 'user', text: q }]);
    setMentorInput('');
    setTimeout(() => {
      setMentorChat(prev => [...prev, { role: 'ai', text: getAIMentorResponse(q) }]);
    }, 600);
  };

  /* ── render helpers ── */
  const renderRes = (r: LearningResource) => (
    <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="resource-pill">
      {resIcon(r.type)} <span className="resource-pill-label">{r.title}</span>
      <span className="resource-pill-meta">{r.provider}{r.duration ? ` · ${r.duration}` : ''}</span>
      <ExternalLink size={12} style={{ opacity: 0.4 }} />
    </a>
  );

  const renderTask = (task: { id: string; description: string; resources?: LearningResource[] }) => {
    const done = completedTasks.has(task.id);
    return (
      <div key={task.id} className="deep-task-row">
        <div className="deep-task-top" onClick={() => toggleTask(task.id)}>
          <div className={`premium-checkbox ${done ? 'done' : ''}`}>{done && <CheckCircle2 size={12} color="#fff" />}</div>
          <span className={`premium-task-desc ${done ? 'done' : ''}`}>{task.description}</span>
        </div>
        {task.resources && task.resources.length > 0 && <div className="resource-row">{task.resources.map(renderRes)}</div>}
      </div>
    );
  };

  const renderSkill = (skill: SkillModule) => {
    const open = expandedSkills.has(skill.id);
    const done = skill.tasks.filter(t => completedTasks.has(t.id)).length;
    const pct = skillPct(skill);
    return (
      <div key={skill.id} className="deep-skill-card">
        <div className="deep-skill-header" onClick={() => ts(skill.id, setExpandedSkills)}>
          <div style={{ flex: 1 }}>
            <div className="deep-skill-title">{skill.name} <span className="deep-skill-cat">{skill.category}</span></div>
            <div className="deep-skill-desc">{skill.description}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <span style={{ fontSize: 13, color: '#71717a' }}>{done}/{skill.tasks.length}</span>
            <div className="progress-mini"><div className="progress-mini-fill" style={{ width: `${pct}%` }} /></div>
            {open ? <ChevronDown size={18} color="#71717a" /> : <ChevronRight size={18} color="#71717a" />}
          </div>
        </div>
        {open && <div className="deep-skill-body">{skill.tasks.map(renderTask)}</div>}
      </div>
    );
  };

  const renderProject = (proj: ProjectBlueprint) => {
    const open = expandedProjects.has(proj.id);
    const done = proj.steps.filter(s => completedTasks.has(s.id)).length;
    const pct = Math.round(done / Math.max(proj.steps.length, 1) * 100);
    return (
      <div key={proj.id} className="deep-project-card">
        <div className="deep-project-header" onClick={() => ts(proj.id, setExpandedProjects)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Package size={18} color="#8b5cf6" />
            <div><div className="deep-project-title">{proj.title}</div><div className="deep-project-desc">{proj.description}</div></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <span style={{ fontSize: 13, color: '#71717a' }}>{done}/{proj.steps.length}</span>
            {open ? <ChevronDown size={18} color="#71717a" /> : <ChevronRight size={18} color="#71717a" />}
          </div>
        </div>
        {open && (
          <div className="deep-project-body">
            <div className="deep-project-deliverable"><Target size={14} color="#3bf0e4" /> Deliverable: {proj.deliverable}</div>
            {proj.steps.map(s => {
              const d = completedTasks.has(s.id);
              return (<div key={s.id} className="premium-checkbox-row" onClick={() => toggleTask(s.id)}>
                <div className={`premium-checkbox ${d ? 'done' : ''}`}>{d && <CheckCircle2 size={12} color="#fff" />}</div>
                <span className={`premium-task-desc ${d ? 'done' : ''}`}>{s.description}</span>
              </div>);
            })}
            <div className="progress-bar-container" style={{ marginTop: 16, height: 4, background: 'rgba(255,255,255,0.06)' }}>
              <div className="progress-bar-fill" style={{ width: `${pct}%`, background: '#8b5cf6' }} />
            </div>
          </div>
        )}
      </div>
    );
  };

  /* ═══════ TAB: ROADMAP ═══════ */
  const renderRoadmap = () => (
    <div className="premium-grid">
      <div className="roadmap-column">
        <div className="quiet-heading">The Journey</div>
        <h2 className="section-heading">Your learning path</h2>
        <div className="roadmap-container">
          {data.phases.map((phase, idx) => {
            const open = expandedPhases.has(phase.id);
            const pct = phasePct(phase.id);
            return (
              <div key={phase.id} className="roadmap-phase-node" style={{ animationDelay: `${idx * 0.12}s` }}>
                <div className={`roadmap-dot ${idx === 0 ? 'active' : ''}`} />
                <div className="premium-phase-card">
                  <div className="phase-header" onClick={() => ts(phase.id, setExpandedPhases)} style={{ cursor: 'pointer' }}>
                    <div style={{ flex: 1 }}>
                      <div className="phase-title">Phase {idx + 1}: {phase.title}</div>
                      <div className="phase-goal">{phase.description}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
                      <div className="phase-duration">{phase.duration}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 13, color: '#71717a', fontWeight: 500 }}>{pct}%</span>
                        {open ? <ChevronDown size={20} color="#71717a" /> : <ChevronRight size={20} color="#71717a" />}
                      </div>
                    </div>
                  </div>
                  <div className="progress-bar-container" style={{ height: 3, background: 'rgba(255,255,255,0.05)', margin: '20px 0 0' }}>
                    <div className="progress-bar-fill" style={{ width: `${pct}%`, background: '#7c3aed', transition: 'width 0.4s ease' }} />
                  </div>
                  {open && (
                    <div style={{ marginTop: 32 }}>
                      {phase.skills.length > 0 && <div style={{ marginBottom: 36 }}><div className="quiet-heading">Skill Modules</div>{phase.skills.map(renderSkill)}</div>}
                      {phase.projects.length > 0 && <div style={{ marginBottom: 36 }}><div className="quiet-heading">Projects & Building</div>{phase.projects.map(renderProject)}</div>}
                      {phase.deliverables.length > 0 && (
                        <div><div className="quiet-heading">Phase Deliverables</div>
                          <div className="deliverables-grid">{phase.deliverables.map(d => (<div key={d.id} className="deliverable-chip"><CheckCircle2 size={14} color="#3bf0e4" /> {d.label}</div>))}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="widgets-column" style={{ position: 'sticky', top: 40, alignSelf: 'start' }}>
        <div className="premium-widget">
          <div className="widget-title"><Target size={16} /> Progress</div>
          <div className="widget-value">{completedTasks.size} <span className="widget-sub">/ {totalTasks}</span></div>
          <div className="widget-text" style={{ marginTop: 8 }}>Milestones completed</div>
          <div className="progress-bar-container" style={{ marginTop: 16, background: 'rgba(255,255,255,0.06)' }}>
            <div className="progress-bar-fill" style={{ width: `${completedPct}%`, background: '#3bf0e4' }} />
          </div>
        </div>
        <div className="premium-widget ai-insight">
          <div className="widget-title" style={{ color: '#c4b5fd' }}><Sparkles size={16} /> AI Insight</div>
          <div className="widget-text">Your hands-on learning style pairs perfectly with Phase 1. Focus on completing projects early — avoid tutorial hell. Ship something real in the first 4 weeks.</div>
        </div>
        <div className="premium-widget">
          <div className="widget-title"><Zap size={16} /> Next Best Action</div>
          {nextAction
            ? <><div className="widget-text" style={{ fontWeight: 500, color: '#fff' }}>{nextAction.description}</div><div className="widget-text" style={{ fontSize: 13, marginTop: 4 }}>Complete this to advance your journey.</div></>
            : <div className="widget-text" style={{ color: '#3bf0e4' }}>All milestones completed 🎉</div>}
        </div>
        <div className="premium-widget">
          <div className="widget-title"><BookOpen size={16} /> Weekly Focus</div>
          <div className="widget-text" style={{ fontWeight: 500, color: '#fff' }}>Product Design Foundations</div>
          <div className="widget-text" style={{ fontSize: 13, marginTop: 4 }}>Recommended: Skilio · 6 hours</div>
        </div>
        <button className="export-btn" onClick={() => alert('Simulating PDF export…')}><Download size={16} /> Export Roadmap as PDF</button>
      </div>
    </div>
  );

  /* ═══════ TAB: SKILL MAP ═══════ */
  const renderSkillMap = () => (
    <div style={{ maxWidth: 800 }}>
      <div className="quiet-heading">Capabilities</div>
      <h2 className="section-heading">Skill Map</h2>
      <p style={{ color: '#a1a1aa', marginBottom: 40, fontSize: 15 }}>A visual overview of the abilities you're building across your journey.</p>
      <div className="skill-tree">
        <div className="skill-tree-root"><Trophy size={20} color="#8b5cf6" /> {data.careerDirection}</div>
        {allSkillModules.map(sm => {
          const pct = skillPct(sm);
          const done = sm.tasks.filter(t => completedTasks.has(t.id)).length;
          return (
            <div key={sm.id} className="skill-tree-node">
              <div className="skill-tree-label">
                <span>{sm.name}</span> <span className="deep-skill-cat">{sm.category}</span>
              </div>
              <div className="skill-bar-wrap">
                <div className="skill-bar-bg"><div className="skill-bar-fill" style={{ width: `${pct}%` }} /></div>
                <span className="skill-bar-pct">{pct}%</span>
              </div>
              <div style={{ fontSize: 12, color: '#52525b', marginTop: 4 }}>{done}/{sm.tasks.length} tasks · {sm.tasks.length - done} remaining</div>
            </div>
          );
        })}
      </div>
    </div>
  );

  /* ═══════ TAB: WEEKLY MISSIONS ═══════ */
  const renderMissions = () => (
    <div style={{ maxWidth: 700 }}>
      <div className="quiet-heading">Weekly Plan</div>
      <h2 className="section-heading">Weekly Missions</h2>
      <p style={{ color: '#a1a1aa', marginBottom: 40, fontSize: 15 }}>Your roadmap broken into weekly goals to keep momentum.</p>
      {data.weeklyMissions.map(m => {
        const done = m.tasks.filter(id => completedTasks.has(id)).length;
        const total = m.tasks.length;
        const pct = Math.round(done / Math.max(total, 1) * 100);
        const complete = done === total;
        return (
          <div key={m.id} className={`mission-card ${complete ? 'complete' : ''}`}>
            <div className="mission-header">
              <div className="mission-week">Week {m.week}</div>
              <div className="mission-title">{m.title}</div>
            </div>
            <div className="mission-footer">
              <div className="progress-bar-container" style={{ height: 3, flex: 1, background: 'rgba(255,255,255,0.06)' }}>
                <div className="progress-bar-fill" style={{ width: `${pct}%`, background: complete ? '#3bf0e4' : '#7c3aed' }} />
              </div>
              <span style={{ fontSize: 12, color: '#71717a', marginLeft: 12 }}>{done}/{total}</span>
              {complete && <CheckCircle2 size={16} color="#3bf0e4" style={{ marginLeft: 8 }} />}
            </div>
          </div>
        );
      })}
    </div>
  );

  /* ═══════ TAB: OPPORTUNITIES ═══════ */
  const renderOpportunities = () => {
    const isPhaseComplete = (pid: string) => phasePct(pid) >= 80;
    return (
      <div style={{ maxWidth: 800 }}>
        <div className="quiet-heading">Real-World Execution</div>
        <h2 className="section-heading">Opportunity Engine</h2>
        <p style={{ color: '#a1a1aa', marginBottom: 40, fontSize: 15 }}>Opportunities unlock as you progress through your roadmap.</p>
        <div className="opp-grid">
          {data.opportunities.map((opp: Opportunity) => {
            const unlocked = isPhaseComplete(opp.unlockAfter);
            return (
              <div key={opp.id} className={`opp-card ${unlocked ? 'unlocked' : 'locked'}`}>
                <div className="opp-icon">{oppIcon(opp.type)}</div>
                <div className="opp-type">{opp.type}</div>
                <div className="opp-title">{opp.title}</div>
                <div className="opp-desc">{opp.description}</div>
                {!unlocked && <div className="opp-lock">Complete {opp.unlockAfter === 'phase1' ? 'Phase 1' : opp.unlockAfter === 'phase2' ? 'Phase 2' : 'Phase 3'} to unlock</div>}
                {unlocked && opp.url && <a href={opp.url} target="_blank" rel="noreferrer" className="opp-link">Explore <ExternalLink size={14} /></a>}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  /* ═══════ TAB: AI MENTOR ═══════ */
  const renderMentor = () => (
    <div style={{ maxWidth: 700 }}>
      <div className="quiet-heading">Career Guidance</div>
      <h2 className="section-heading">AI Mentor</h2>
      <p style={{ color: '#a1a1aa', marginBottom: 32, fontSize: 15 }}>Ask questions about your roadmap, skills, tools, or strategy.</p>
      <div className="mentor-chat">
        {mentorChat.map((m, i) => (
          <div key={i} className={`mentor-msg ${m.role}`}>
            <div className="mentor-avatar">{m.role === 'ai' ? <Sparkles size={16} /> : <User size={16} />}</div>
            <div className="mentor-bubble">{m.text}</div>
          </div>
        ))}
      </div>
      <div className="mentor-input-wrap">
        <input className="mentor-input" placeholder="Ask your AI mentor anything…" value={mentorInput}
          onChange={e => setMentorInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMentor()} />
        <button className="mentor-send" onClick={sendMentor}><Send size={18} /></button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
        {['How do I validate my idea?', 'Best tools for my phase?', 'How to get freelance clients?', 'How to launch on Product Hunt?'].map(q => (
          <button key={q} className="mentor-suggest" onClick={() => { setMentorInput(q); }}>{q}</button>
        ))}
      </div>
    </div>
  );

  /* ═══════ TAB: PROFILE ═══════ */
  const renderProfile = () => (
    <div style={{ maxWidth: 700 }}>
      <div className="quiet-heading">Your Identity</div>
      <h2 className="section-heading">Portfolio Profile</h2>

      <div className="profile-card">
        <div className="profile-avatar"><User size={40} color="#8b5cf6" /></div>
        <div>
          <div className="profile-name">Pathfinder User</div>
          <div className="profile-path">{data.careerDirection}</div>
          <div className="profile-url">pathfinder.ai/user</div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat"><div className="profile-stat-val">{completedTasks.size}</div><div className="profile-stat-label">Tasks Done</div></div>
        <div className="profile-stat"><div className="profile-stat-val">{allProjects.filter(p => p.steps.every(s => completedTasks.has(s.id))).length}</div><div className="profile-stat-label">Projects Shipped</div></div>
        <div className="profile-stat"><div className="profile-stat-val">{completedPct}%</div><div className="profile-stat-label">Journey Progress</div></div>
        <div className="profile-stat"><div className="profile-stat-val">{allDeliverables.length}</div><div className="profile-stat-label">Deliverables</div></div>
      </div>

      <div className="quiet-heading" style={{ marginTop: 40 }}>Skills Developed</div>
      {allSkillModules.map(sm => {
        const pct = skillPct(sm);
        return (
          <div key={sm.id} className="profile-skill-row">
            <span>{sm.name}</span>
            <div className="skill-bar-wrap" style={{ flex: 1, maxWidth: 300 }}>
              <div className="skill-bar-bg"><div className="skill-bar-fill" style={{ width: `${pct}%` }} /></div>
              <span className="skill-bar-pct">{pct}%</span>
            </div>
          </div>
        );
      })}

      <div className="quiet-heading" style={{ marginTop: 40 }}>Completed Projects</div>
      {allProjects.filter(p => p.steps.some(s => completedTasks.has(s.id))).length === 0
        ? <p style={{ color: '#52525b', fontSize: 14 }}>Complete project tasks to see them appear here.</p>
        : allProjects.filter(p => p.steps.some(s => completedTasks.has(s.id))).map(p => (
          <div key={p.id} className="profile-project-row">
            <Package size={16} color="#8b5cf6" /> <strong>{p.title}</strong> — <span style={{ color: '#71717a' }}>{p.deliverable}</span>
          </div>
        ))
      }
    </div>
  );

  /* ═══════ MAIN RENDER ═══════ */
  return (
    <div className="premium-layout fade-in">
      <div className="premium-container">

        {/* HERO */}
        <div className="premium-hero">
          <div className="brand-label" onClick={onReset} style={{ cursor: 'pointer' }}><Sparkles size={14} /> Pathfinder AI</div>
          <h1 className="hero-headline">{data.careerDirection}</h1>
          <p className="hero-subtitle">Your personalized career roadmap</p>
          <p className="hero-summary">{data.whyThisPath}</p>
          <div className="hero-actions">
            <button className="btn-primary-sculpted" onClick={() => { setTab('roadmap'); window.scrollTo({ top: 600, behavior: 'smooth' }); }}>
              Start Phase 1 <ArrowRight size={18} />
            </button>
            <button className="btn-secondary-sculpted" onClick={() => setShowRefine(!showRefine)}>
              <RefreshCw size={16} /> Refine Path
            </button>
          </div>

          {showRefine && (
            <div className="refine-panel fade-in">
              <div className="quiet-heading" style={{ marginBottom: 12 }}>Adjust your focus</div>
              <div className="refine-grid">
                {pathPresets.map(p => (
                  <button key={p.id} className="refine-option" onClick={() => { alert(`Simulating regeneration with focus: ${p.label}\n\n${p.focus}`); setShowRefine(false); }}>
                    <span style={{ fontSize: 24 }}>{p.icon}</span>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{p.label}</div>
                    <div style={{ fontSize: 12, color: '#71717a' }}>{p.focus}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="hero-metadata">
            <div className="meta-chip"><Clock size={16} color="#71717a" /> {data.timeline}</div>
            <div className="meta-chip"><Layers size={16} color="#71717a" /> {data.phases.length} phases</div>
            <div className="meta-chip"><Target size={16} color="#71717a" /> {totalTasks} milestones</div>
            <div className="meta-chip"><Briefcase size={16} color="#71717a" /> {allProjects.length} projects</div>
            <div className="meta-chip"><Package size={16} color="#71717a" /> {allDeliverables.length} deliverables</div>
          </div>
        </div>

        {/* TAB NAVIGATION */}
        <div className="cos-tabs">
          {([
            ['roadmap',       MapIcon,       'Roadmap'],
            ['skills',        Trophy,        'Skill Map'],
            ['missions',      CalendarDays,  'Missions'],
            ['opportunities', Compass,       'Opportunities'],
            ['mentor',        MessageCircle, 'AI Mentor'],
            ['profile',       User,          'Profile'],
          ] as [Tab, React.FC<{size?: number}>, string][]).map(([id, Icon, label]) => (
            <button key={id} className={`cos-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div className="cos-content fade-in" key={tab}>
          {tab === 'roadmap' && renderRoadmap()}
          {tab === 'skills' && renderSkillMap()}
          {tab === 'missions' && renderMissions()}
          {tab === 'opportunities' && renderOpportunities()}
          {tab === 'mentor' && renderMentor()}
          {tab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
