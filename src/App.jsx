import React, { useState } from 'react';
import { Users, Plus, Minus, ChevronRight, ChevronLeft, Eye, Award, Zap, Target, AlertTriangle, PlayCircle, RotateCcw } from 'lucide-react';

// --- GAME DATA ---
const GAME_DECK = [
  {
    type: 'scenario',
    id: 1,
    title: 'Round 1: The Internship',
    text: "A student is accepted into a competitive internship partly because of a recommendation letter their advisor wrote — which described qualities the student knows they don't fully have yet. Do they say something?",
    options: [
      { id: 'A', text: "Yes — tell the advisor privately and commit to growing into the description." },
      { id: 'B', text: "No — the advisor wrote it in good faith; it's their call, not yours." },
      { id: 'C', text: "No — everyone exaggerates in recommendation letters; this is normal." },
      { id: 'D', text: "Yes — decline the internship entirely." }
    ],
    answer: 'A',
    notes: "Takeaway: Acting responsibly often means actively working to become the person others already believe you are."
  },
  {
    type: 'chaos',
    id: 2,
    title: 'CHAOS CARD! Structural Steal!',
    text: "Any team can steal the next card — but they must argue their answer by naming a SYSTEM or INSTITUTION (not just a person) that shares responsibility for the situation. \n\nName the system + give the answer = Full Points!"
  },
  {
    type: 'scenario',
    id: 3,
    title: 'Round 2: The College Essay',
    text: "A student realizes the college essay they're most proud of tells a story that is technically true — but frames it in a way that leaves out context that would significantly change how it reads. They've already submitted it. What now?",
    options: [
      { id: 'A', text: "Nothing — it's submitted, it's technically true, and this is normal in personal statements." },
      { id: 'B', text: "Contact admissions and clarify — even if it risks the application." },
      { id: 'C', text: "Wait and see — if admitted, volunteer the context in an interview." },
      { id: 'D', text: "Decide based on how much the missing context would actually change things." }
    ],
    answer: 'B',
    notes: "Takeaway: Performing responsibility looks like A. Actually being responsible looks like B. Integrity means accepting the consequences of the full truth."
  },
  {
    type: 'bonus',
    id: 4,
    title: 'BONUS CHALLENGE! The Ripple Audit',
    text: "Think back to the last scenario. Your team has 60 seconds to map EVERY person or institution affected by that decision, working outward. \n\nAward 1 point per layer reached, up to 5 points max!"
  },
  {
    type: 'scenario',
    id: 5,
    title: 'Round 3: Club History',
    text: "A student discovers that a club they've led for two years has a history — before their time — of excluding students from certain backgrounds. They didn't know, and they've done nothing wrong. Do they have any responsibility here?",
    options: [
      { id: 'A', text: "No — they inherited the club; they're not responsible for what happened before." },
      { id: 'B', text: "Yes — leadership comes with responsibility for the institution's history, not just its future." },
      { id: 'C', text: "Only if current members were directly affected." },
      { id: 'D', text: "Yes, but only if they stay as leader." }
    ],
    answer: 'B',
    notes: "Takeaway: We are often responsible for legacies we didn't create. Inaction here is a decision to endorse the past."
  },
  {
    type: 'chaos',
    id: 6,
    title: 'CHAOS CARD! Reframe It!',
    text: "The next scenario must be argued from the perspective of the person with the LEAST power in the situation. \n\nTeams must name who that is first. Award a +2 bonus if the class agrees they got the perspective right."
  },
  {
    type: 'scenario',
    id: 7,
    title: 'Round 4: Mental Health Secret',
    text: "A student's close friend confides that they've been struggling with their mental health seriously — and makes the student promise not to tell anyone. Two weeks later, the student is genuinely worried. What do they do?",
    options: [
      { id: 'A', text: "Keep the promise — trust is everything and breaking it could make things worse." },
      { id: 'B', text: "Break the promise and tell a trusted adult — a friend's safety is more important than a secret." },
      { id: 'C', text: "Ask the friend again to get help themselves, and give it one more week." },
      { id: 'D', text: "Tell the friend they plan to tell someone, giving them the chance to do it first." }
    ],
    answer: 'B',
    notes: "Takeaway: A barrier to responsibility is fear of social fallout. Prioritizing someone's life over their temporary anger is the responsible choice."
  },
  {
    type: 'bonus',
    id: 8,
    title: 'BONUS CHALLENGE! Legacy Statement',
    text: "Your team has 90 seconds to write a 3-sentence statement: \n\n'What kind of person do we want to be known as — and what would we need to do this week to live up to it?'\n\nRead it aloud. Up to 5 points for specificity and honesty."
  },
  {
    type: 'scenario',
    id: 9,
    title: 'Round 5: Privilege & Success',
    text: "A student realizes they've benefited significantly from a tutor their parents paid for — giving them an edge in a class where others didn't have that access. They get into a selective program. What, if anything, do they owe?",
    options: [
      { id: 'A', text: "Nothing — they still did the work; the tutor just helped." },
      { id: 'B', text: "Acknowledgment — being honest about the advantages they had when they talk about their success." },
      { id: 'C', text: "Action — using the opportunity to open doors for others who didn't have the same advantages." },
      { id: 'D', text: "Both B and C — acknowledgment and action." }
    ],
    answer: 'D',
    notes: "Takeaway: Systemic dimensions of responsibility. Recognizing your advantages doesn't erase your hard work, but it requires you to look out for those without them."
  },
  {
    type: 'scenario',
    id: 10,
    title: 'Round 6: The Friend Group',
    text: "A student is the only person in a group who realizes a decision their friend group is making — ditching a classmate who annoyed someone — is quietly cruel. Nobody asked for their opinion. Do they say something?",
    options: [
      { id: 'A', text: "No — they weren't asked, and it's not their conflict." },
      { id: 'B', text: "Yes — name it privately to one friend before it happens." },
      { id: 'C', text: "Yes — say it out loud in the group, even if it costs them socially." },
      { id: 'D', text: "Wait to see if anyone else says something first." }
    ],
    answer: 'C',
    notes: "Takeaway: Inaction is a decision with consequences. Silence is often interpreted as agreement by the group."
  },
  {
    type: 'chaos',
    id: 11,
    title: 'CHAOS CARD! The 10-Year Test!',
    text: "Before answering the next scenario, the buzzing team must say:\n\n'In 10 years, the person who made this choice will...' and finish the sentence.\n\nAward a +1 bonus for a compelling prediction."
  },
  {
    type: 'scenario',
    id: 12,
    title: 'Round 7: Employer Retaliation',
    text: "A student notices their part-time employer consistently schedules fewer hours for colleagues who have complained about working conditions — a quiet form of retaliation. The student hasn't been affected yet. What do they do?",
    options: [
      { id: 'A', text: "Nothing — it's not their conflict, and speaking up could cost them their hours too." },
      { id: 'B', text: "Document what they've observed and bring it to a manager above their employer." },
      { id: 'C', text: "Talk to the affected colleagues first to understand if they want support." },
      { id: 'D', text: "Report it anonymously to HR or a labor board." }
    ],
    answer: 'B', 
    notes: "Takeaway: You don't have to be the victim to be responsible for stopping the harm. B and D are both strong answers. Award points based on their moral reasoning!"
  },
  {
    type: 'lightning',
    id: 13,
    title: 'LIGHTNING ROUND! ⚡',
    text: "True or False: \n\nYou can be responsible for something you didn't cause — if you had the power to stop it and chose not to.",
    notes: "Answer: TRUE. Inaction when you have power is a choice."
  },
  {
    type: 'lightning',
    id: 14,
    title: 'LIGHTNING ROUND! ⚡',
    text: "Finish the sentence: \n\n'The difference between a regret and a mistake is...'",
    notes: "Award 2 points to the team with the most profound or accurate completion."
  }
];

const REFLECTIONS = [
  "Which scenario felt most relevant to something actually happening in your life right now? What does responsibility look like in that situation?",
  "What's the difference between doing the responsible thing and doing the thing that makes you look responsible?",
  "In 10 years, what do you want people to say about how you handled hard situations at this age?",
  "Is there a system or institution in your life that makes it harder to be responsible — that sets up the conditions for people to act irresponsibly?",
  "Have you ever made a choice you knew was right — and had to watch other people misunderstand it?",
  "Finish this sentence: 'The responsible version of me is someone who...'"
];

export default function App() {
  const [gameState, setGameState] = useState('setup'); // setup, playing, reflection
  const [teams, setTeams] = useState([
    { id: 1, name: 'Team 1', score: 0 },
    { id: 2, name: 'Team 2', score: 0 }
  ]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // --- HANDLERS ---
  const handleAddTeam = () => {
    if (teams.length < 5) {
      setTeams([...teams, { id: Date.now(), name: `Team ${teams.length + 1}`, score: 0 }]);
    }
  };

  const handleRemoveTeam = (id) => {
    if (teams.length > 2) {
      setTeams(teams.filter(t => t.id !== id));
    }
  };

  const handleTeamNameChange = (id, newName) => {
    setTeams(teams.map(t => t.id === id ? { ...t, name: newName } : t));
  };

  const adjustScore = (id, amount) => {
    setTeams(teams.map(t => t.id === id ? { ...t, score: t.score + amount } : t));
  };

  const startGame = () => setGameState('playing');

  const nextCard = () => {
    if (currentCardIndex < GAME_DECK.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      setShowAnswer(false);
    } else {
      setGameState('reflection');
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
      setShowAnswer(false);
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setTeams(teams.map(t => ({ ...t, score: 0 })));
    setCurrentCardIndex(0);
    setShowAnswer(false);
  };

  // --- RENDERERS ---
  const renderSetup = () => (
    <div className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
      <div className="bg-slate-900 text-white p-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Responsibility Showdown</h1>
        <p className="text-slate-300 text-lg">Identity. Legacy. The choices that follow you.</p>
      </div>
      
      <div className="p-8">
        
        {/* --- RULES SECTION --- */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 flex items-center">
             How to Play
          </h2>
          <ul className="space-y-2 text-lg text-slate-700 list-disc list-inside mb-8 ml-2">
            <li>Divide into 2-5 teams.</li>
            <li><strong>Scenarios:</strong> 1st team to "buzz" in gets to answer. No trick questions—the goal is to think!</li>
            <li><strong>Chaos Cards:</strong> These temporarily change the rules for the upcoming scenario.</li>
            <li><strong>Bonus Cards:</strong> Standalone team challenges that require communication and reasoning.</li>
            <li><strong>Lightning Rounds:</strong> Fast-paced whole class prompts.</li>
          </ul>
          
          <h3 className="text-xl font-bold mb-4 text-slate-800">Scoring Guide</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-bold text-slate-800 text-lg">3 pts</div>
              <div className="text-sm text-slate-500 font-medium">Correct Answer</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 text-center">
              <div className="text-3xl mb-2">💡</div>
              <div className="font-bold text-slate-800 text-lg">+2 pts</div>
              <div className="text-sm text-slate-500 font-medium">Best Explanation</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-bold text-slate-800 text-lg">2 pts</div>
              <div className="text-sm text-slate-500 font-medium">Lightning Round</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <div className="font-bold text-slate-800 text-lg">Up to 5</div>
              <div className="text-sm text-slate-500 font-medium">Bonus Challenge</div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-6 flex items-center text-slate-800">
          <Users className="mr-3 text-indigo-600" /> Team Setup
        </h2>
        
        <div className="space-y-4 mb-8">
          {teams.map((team, index) => (
            <div key={team.id} className="flex items-center gap-4">
              <div className="bg-indigo-100 text-indigo-800 font-bold px-4 py-2 rounded-lg flex-shrink-0">
                Team {index + 1}
              </div>
              <input 
                type="text" 
                value={team.name}
                onChange={(e) => handleTeamNameChange(team.id, e.target.value)}
                className="flex-grow text-lg border-2 border-slate-200 rounded-lg px-4 py-2 focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="Enter team name..."
              />
              {teams.length > 2 && (
                <button 
                  onClick={() => handleRemoveTeam(team.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove Team"
                >
                  <Minus size={24} />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
          <button 
            onClick={handleAddTeam}
            disabled={teams.length >= 5}
            className="flex items-center text-indigo-600 font-medium hover:bg-indigo-50 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
          >
            <Plus size={20} className="mr-2" /> Add Team (Max 5)
          </button>

          <button 
            onClick={startGame}
            className="flex items-center bg-indigo-600 text-white text-lg font-bold px-8 py-4 rounded-xl hover:bg-indigo-700 transition-transform active:scale-95 shadow-lg shadow-indigo-200"
          >
            Start Game <PlayCircle className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderScoreboard = () => (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-center gap-4">
        {teams.map(team => (
          <div key={team.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col items-center min-w-[200px] shadow-sm">
            <div className="font-bold text-slate-700 mb-1 truncate w-full text-center">{team.name}</div>
            <div className="text-3xl font-black text-indigo-600 mb-2">{team.score}</div>
            <div className="grid grid-cols-2 gap-1 w-full mt-1">
              <button onClick={() => adjustScore(team.id, 3)} title="Correct Answer" className="text-xs font-bold bg-indigo-600 text-white rounded p-1.5 hover:bg-indigo-700 transition-colors">Ans (+3)</button>
              <button onClick={() => adjustScore(team.id, 2)} title="Best Explanation / Lightning" className="text-xs font-bold bg-indigo-100 text-indigo-700 rounded p-1.5 hover:bg-indigo-200 transition-colors">Explain (+2)</button>
              <button onClick={() => adjustScore(team.id, 1)} title="Bonus Point" className="text-xs font-bold bg-indigo-100 text-indigo-700 rounded p-1.5 hover:bg-indigo-200 transition-colors">Bonus (+1)</button>
              <button onClick={() => adjustScore(team.id, -1)} title="Undo / Penalty" className="text-xs font-bold bg-red-100 text-red-700 rounded p-1.5 hover:bg-red-200 transition-colors">Undo (-1)</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCard = () => {
    const card = GAME_DECK[currentCardIndex];
    
    // Determine card styling based on type
    let cardTheme = {
      bg: "bg-white",
      headerBg: "bg-indigo-600",
      icon: <Target className="w-8 h-8" />,
      border: "border-indigo-100"
    };

    if (card.type === 'chaos') {
      cardTheme = { bg: "bg-orange-50", headerBg: "bg-orange-500", icon: <AlertTriangle className="w-8 h-8" />, border: "border-orange-200" };
    } else if (card.type === 'bonus') {
      cardTheme = { bg: "bg-emerald-50", headerBg: "bg-emerald-600", icon: <Award className="w-8 h-8" />, border: "border-emerald-200" };
    } else if (card.type === 'lightning') {
      cardTheme = { bg: "bg-purple-50", headerBg: "bg-purple-600", icon: <Zap className="w-8 h-8" />, border: "border-purple-200" };
    }

    return (
      <div className="max-w-4xl mx-auto mt-8 px-4 flex flex-col min-h-[60vh]">
        
        {/* Progress Bar */}
        <div className="mb-4 flex justify-between text-sm font-medium text-slate-500">
          <span>Card {currentCardIndex + 1} of {GAME_DECK.length}</span>
          <span>{Math.round(((currentCardIndex + 1) / GAME_DECK.length) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-6">
          <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${((currentCardIndex + 1) / GAME_DECK.length) * 100}%` }}></div>
        </div>

        {/* The Card */}
        <div className={`flex-grow rounded-2xl shadow-xl border-2 ${cardTheme.border} ${cardTheme.bg} overflow-hidden flex flex-col transition-all duration-300`}>
          <div className={`${cardTheme.headerBg} text-white p-6 flex items-center gap-4`}>
            {cardTheme.icon}
            <h2 className="text-3xl font-bold tracking-wide">{card.title}</h2>
          </div>
          
          <div className="p-8 flex-grow flex flex-col justify-center">
            <p className="text-2xl text-slate-800 leading-relaxed font-medium mb-8 whitespace-pre-wrap">
              {card.text}
            </p>

            {/* Scenario Options */}
            {card.type === 'scenario' && (
              <div className="space-y-4 mt-auto">
                {card.options.map(opt => {
                  const isCorrectAnswer = showAnswer && opt.id === card.answer;
                  const isWrongAnswer = showAnswer && opt.id !== card.answer;
                  
                  return (
                    <div 
                      key={opt.id}
                      className={`p-5 rounded-xl border-2 flex items-center transition-all duration-300 ${
                        isCorrectAnswer ? 'bg-green-100 border-green-500 text-green-900 shadow-md transform scale-[1.02]' : 
                        isWrongAnswer ? 'bg-slate-50 border-slate-200 text-slate-400 opacity-60' : 
                        'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                      }`}
                    >
                      <div className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold text-xl mr-4 flex-shrink-0 ${
                        isCorrectAnswer ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {opt.id}
                      </div>
                      <span className="text-xl font-medium">{opt.text}</span>
                    </div>
                  )
                })}
              </div>
            )}
            
            {/* Teacher Notes / Reveal */}
            {(card.notes || card.answer) && showAnswer && (
              <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-xl animate-fade-in">
                <h4 className="font-bold text-yellow-800 uppercase tracking-wider mb-2 flex items-center">
                  <Eye size={18} className="mr-2" /> Teacher Notes
                </h4>
                <p className="text-yellow-900 text-lg leading-relaxed whitespace-pre-wrap">{card.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex justify-between items-center gap-4">
          <button 
            onClick={prevCard}
            disabled={currentCardIndex === 0}
            className="flex items-center px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-300 transition-colors disabled:opacity-50"
          >
            <ChevronLeft className="mr-2" /> Previous
          </button>

          {(card.type === 'scenario' || card.notes) && (
             <button 
             onClick={() => setShowAnswer(!showAnswer)}
             className={`flex items-center px-8 py-3 rounded-xl font-bold text-lg transition-colors ${showAnswer ? 'bg-slate-800 text-white hover:bg-slate-900' : 'bg-amber-400 text-amber-900 hover:bg-amber-500 shadow-lg shadow-amber-200'}`}
           >
             <Eye className="mr-2" /> {showAnswer ? 'Hide Notes' : 'Reveal Answer & Notes'}
           </button>
          )}

          <button 
            onClick={nextCard}
            className="flex items-center px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200"
          >
            {currentCardIndex === GAME_DECK.length - 1 ? 'Finish Game' : 'Next Card'} <ChevronRight className="ml-2" />
          </button>
        </div>
      </div>
    );
  };

  const renderReflection = () => {
    // Sort teams to find winner
    const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
    const winner = sortedTeams[0];

    return (
      <div className="max-w-5xl mx-auto mt-8 px-4 pb-16">
        {/* Winner Announcement */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-10 text-center text-white shadow-2xl mb-12 transform hover:scale-[1.02] transition-transform">
          <Award className="w-20 h-20 mx-auto mb-4 text-yellow-300" />
          <h2 className="text-3xl font-medium mb-2">And the winner is...</h2>
          <h1 className="text-6xl font-black mb-4 tracking-tight">{winner.name}</h1>
          <p className="text-2xl text-indigo-100 font-bold">with {winner.score} points!</p>
        </div>

        {/* Debrief */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">The Debrief</h2>
            <p className="text-slate-400 text-lg">Choose 2-3 questions below to discuss as a class.</p>
          </div>
          
          <div className="p-8 grid gap-6 md:grid-cols-2">
            {REFLECTIONS.map((q, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all">
                <div className="text-indigo-500 font-bold mb-2">Question {i + 1}</div>
                <p className="text-xl text-slate-800 font-medium leading-relaxed">{q}</p>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50 p-10 text-center border-t border-indigo-100">
             <p className="text-2xl italic text-indigo-900 max-w-3xl mx-auto leading-relaxed font-serif">
              "The most common form of despair is not being who you are. Responsibility is the practice of closing that gap."
            </p>
            <p className="text-indigo-600 mt-4 font-bold">— Søren Kierkegaard</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button 
            onClick={resetGame}
            className="inline-flex items-center px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-300 transition-colors"
          >
            <RotateCcw className="mr-2" /> Start New Game
          </button>
        </div>
      </div>
    );
  };

  // --- MAIN RENDER ---
  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      {gameState === 'playing' && renderScoreboard()}
      
      <main className="py-8">
        {gameState === 'setup' && renderSetup()}
        {gameState === 'playing' && renderCard()}
        {gameState === 'reflection' && renderReflection()}
      </main>
    </div>
  );
}
