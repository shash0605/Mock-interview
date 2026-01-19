'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';

interface LengthOption {
  label: string;
  count: number;
  type: string;
}

export default function MockInterviewPage() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState("");
  const [role, setRole] = useState("");
  const [length, setLength] = useState<LengthOption | null>(null);
  const [difficultyFeedback, setDifficultyFeedback] = useState("");
  const [roleFeedback, setRoleFeedback] = useState("");
  const [lengthFeedback, setLengthFeedback] = useState("");

  const difficulties = [
    { label: "Beginner", level: "Beginner" },
    { label: "Intermediate", level: "Intermediate" }, 
    { label: "Advanced", level: "Advanced" }
  ];

  const roles = [
    "Frontend Developer", 
    "Backend Developer", 
    "Full Stack Developer", 
    "Data Scientist"
  ];

  const lengths: LengthOption[] = [
    { label: "Short", count: 3, type: "Quick practice" },
    { label: "Medium", count: 5, type: "Standard session" },
    { label: "Long", count: 10, type: "Full interview" }
  ];

  const difficultyComments = {
    Beginner: [
      "Starting slow and steady, smart move 💡",
      "Big journeys begin with easy steps 👣",
      "Building confidence one step at a time 🧱",
      "Every pro starts with basics 🌱",
      "No pressure, just cool moves and good vibes 😎🌸 Let's gooo!",
      "Let's warm up those neurons 🧠",
      "Confidence boost, incoming! 🚀",
      "Chill mode but focused—nice! ❄️",
      "Starting light ☀️ — smart move, brain's in warm-up mode 🧠✨",
      "Getting comfy before we conquer 🔥",
    ],
    Intermediate: [
      "Balanced and ready. Let's do this! 💪",
      "The sweet spot of challenge and fun 😌",
      "Testing your skills like a champ 🎯",
      "Medium is where growth happens 🌱",
      "Ready for some real thinking? 😎",
      "Keeping it classy and clever 💼",
      "Balanced choice ⚖️ Let's test those skills the smart way 🧠",
      "You're not afraid of a little challenge 😏",
      "Right in the learning groove 🌀",
      "A solid challenge 💼 — you're clearly not here to play small 💪",
    ],
    Advanced: [
      "Whoa! That's the spirit 🔥 You're aiming high!",
      "Bold. Brave. Brilliant. 😤",
      "You're not here to play—it's game on 🎮",
      "Cracking the code like a pro 💻",
      "You want war? We'll bring questions 😈",
      "No fear in those eyes 👀 — just ambition 🏆 Let's do this 💥",
      "Hard mode is just another day for you 💪",
      "Big boss energy detected 💥",
      "Brains and guts combo activated 🧠",
      "Woah 😳 Respect ✊ You're clearly here to level up for real 🚀",
    ],
  };

  const roleComments = {
    "Frontend Developer": [
      "Frontend? More like Front-runner 💃🏽🕺",
      "Let's paint the web with code 🎨",
      "Frontend flair incoming ✨",
      "Your canvas awaits, designer-dev 👩‍💻",
      "You don't just build interfaces — you make magic happen on screen ✨🧙‍♀️",
      "Get ready to flex your React muscles ⚛️",
      "That DOM is yours to command 👑",
      "From Figma to functional, you slay every step 💻💅",
      "You bring the beauty to logic 😍",
      "Your UI's got drip 💧 and your confidence? Even better 😌✨",
    ],
    "Backend Developer": [
      "The server side is your kingdom 🔐",
      "Where APIs are smooth and bugs disappear ✨",
      "Bringing backend brains to the table 🧠",
      "You speak in endpoints and logic 🧩",
      "No UI? No problem. Just pure power 💥",
      "Let the server games begin ⚙️",
      "Time to scale those databases 📈",
      "You're the brain behind the beauty 🤖",
      "They don't see it, but you run it all ⚙️ You're the real MVP 💼",
      "Let's move that data like a boss 💼",
    ],
    "Full Stack Developer": [
      "A true warrior—front to back 💫",
      "End-to-end, you've got this 😎",
      "Both sides, one boss 😤 You're the whole package 🎁",
      "Full power, full confidence 🚀",
      "They code half, you code all 💪 One word: unstoppable 🔥",
      "Front or back, you attack 😎",
      "The architect of web empires 🏛️",
      "Both sides of the coin? That's hot 🪙",
      "Brains, code, and elegance 🪄",
      "Juggling layers like a magician 🎩",
    ],
    "Data Scientist": [
      "Time to crunch numbers and slay 💻",
      "Turning data into decisions 👩‍🔬",
      "Predicting success—and you're the model 🔮",
      "Graphs and algorithms? Yes please 📈",
      "ML magic loading... ✨",
      "Statistically speaking, you're awesome 📊",
      "The world needs your insights 🌍",
      "Data never looked this good 🔥",
      "Turning chaos into clarity ✨",
      "You don't guess — you know 📊🧠 Let's show off those smarts 👓",
    ],
  };

  const lengthComments = {
    Short: [
      "Quick and focused—love the efficiency ⏱️",
      "Short but mighty! Perfect for sharpening skills 🔪",
      "Boom! Quick session coming right up 💥",
      "3 questions to rule them all 👑",
      "Short but sweet like your code 🍬",
      "Precision practice mode activated 🎯",
      "Quick session? More like quick domination 🚀",
      "3 questions to flex those skills 💪",
      "Short, sweet, and to the point—just like good code ✨",
      "Fast and focused—just how we like it 🏎️",
    ],
    Medium: [
      "5 questions of pure growth potential 🌱",
      "The perfect balance—enough to challenge but not overwhelm ⚖️",
      "5 questions to show what you're made of 💎",
      "Goldilocks zone—not too short, not too long, just right 🐻",
      "Standard session? More like standard excellence 💼",
      "5 questions to flex those brain muscles 🧠💪",
      "The sweet spot for learning and growing 🌟",
      "Just enough to push your limits without breaking 💫",
      "5 questions to show off those skills 👑",
      "Medium length, maximum impact 💥",
    ],
    Long: [
      "Full interview mode—you're going all in! 🎰",
      "10 questions? More like 10 opportunities to shine ✨",
      "Endurance mode activated—you got this! 🏋️",
      "Going the distance like a true champion 🏆",
      "10 questions to prove you're the real deal 💎",
      "Marathon session incoming—prepare for greatness 🏃‍♂️",
      "Full interview? More like full domination 💪",
      "10 questions to show your full potential 🌟",
      "No half measures—you're going all the way 🚀",
      "Long session? More like long list of successes 📜",
    ],
  };

  const getRandomComment = (comments: string[]) => {
    return comments[Math.floor(Math.random() * comments.length)];
  };

  const handleDifficultySelect = (level: string) => {
    setDifficulty(level);
    setDifficultyFeedback(getRandomComment(difficultyComments[level as keyof typeof difficultyComments]));
  };

  const handleRoleSelect = (selectedRole: string) => {
    setRole(selectedRole);
    setRoleFeedback(getRandomComment(roleComments[selectedRole as keyof typeof roleComments]));
  };

  const handleLengthSelect = (option: LengthOption) => {
    setLength(option);
    setLengthFeedback(getRandomComment(lengthComments[option.label as keyof typeof lengthComments]));
  };

  const startInterview = () => {
    if (difficulty && role && length) {
      router.push(
        `/mock-interview/interview?difficulty=${difficulty}` +
        `&role=${role}` +
        `&length=${length.label}` +
        `&count=${length.count}`
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#833ab4]/5 via-[#fd1d1d]/5 to-[#fcb045]/5 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] p-1">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#833ab4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#833ab4] mb-3">
            Mock Interview Prep
          </h1>
          <p className="text-lg text-gray-600 max-w-lg mx-auto">
            Customize your practice session to match your goals and skill level
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Difficulty Selection */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-[#833ab4]">1. Select Difficulty Level</h2>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              {difficulties.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleDifficultySelect(item.level)}
                  className={clsx(
                    "py-4 px-2 rounded-lg border-2 transition-all flex flex-col items-center hover:shadow-md",
                    difficulty === item.level
                      ? "border-[#833ab4] bg-[#833ab4]/5"
                      : "border-gray-200 hover:border-[#833ab4]/50"
                  )}
                >
                  <span className="text-lg font-medium text-gray-800">{item.label}</span>
                </button>
              ))}
            </div>
            {difficultyFeedback && (
              <div className="px-6 pb-4">
                <p className="text-sm text-[#833ab4] font-medium animate-fade-in">
                  {difficultyFeedback}
                </p>
              </div>
            )}
          </div>

          {/* Role Selection */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-[#fd1d1d]">2. Choose Your Role</h2>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => handleRoleSelect(r)}
                  className={clsx(
                    "py-5 px-4 rounded-lg border-2 transition-all flex flex-col items-center hover:shadow-md",
                    role === r
                      ? "border-[#fd1d1d] bg-[#fd1d1d]/5"
                      : "border-gray-200 hover:border-[#fd1d1d]/50"
                  )}
                >
                  <span className="text-lg font-medium text-gray-800">{r}</span>
                </button>
              ))}
            </div>
            {roleFeedback && (
              <div className="px-6 pb-4">
                <p className="text-sm text-[#fd1d1d] font-medium animate-fade-in">
                  {roleFeedback}
                </p>
              </div>
            )}
          </div>

          {/* Length Selection */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-[#fcb045]">3. Select Interview Length</h2>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              {lengths.map((option) => (
                <button
                  key={option.label}
                  onClick={() => handleLengthSelect(option)}
                  className={clsx(
                    "py-5 px-2 rounded-lg border-2 transition-all flex flex-col items-center hover:shadow-md",
                    length?.label === option.label
                      ? "border-[#fcb045] bg-[#fcb045]/5"
                      : "border-gray-200 hover:border-[#fcb045]/50"
                  )}
                >
                  <span className="text-2xl font-bold text-gray-800">{option.count}</span>
                  <span className="text-lg font-medium text-gray-800 mt-1">{option.label}</span>
                </button>
              ))}
            </div>
            {lengthFeedback && (
              <div className="px-6 pb-4">
                <p className="text-sm text-[#fcb045] font-medium animate-fade-in">
                  {lengthFeedback}
                </p>
              </div>
            )}
          </div>

          {/* Start Button */}
          <div className="pt-4">
            <button
              onClick={startInterview}
              disabled={!difficulty || !role || !length}
              className={clsx(
                "w-full py-4 rounded-xl text-lg font-semibold transition-all hover:translate-y-[-2px]",
                !difficulty || !role || !length
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#833ab4] to-[#fd1d1d] text-white shadow-lg hover:shadow-xl"
              )}
            >
              Start Mock Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}