import './App.css';

interface Card {
  name: string;
  role: string;
  skill: string;
}

const cards: Card[] = [
  { name: 'Aarav Sharma', role: 'Frontend Developer', skill: 'React + UI' },
  { name: 'Vaishnavi', role: 'Data Analyst', skill: 'Power BI' },
  { name: 'Prithvi', role: 'Python Developer', skill: 'Python' },
  { name: 'Rahul', role: 'UI/UX Designer', skill: 'Figma' },
];

function App() {
  return (
    <div className="bg-white min-h-screen">
      {/* Navbar */}
      <nav className="flex flex-col items-center justify-between px-8 sm:px-12 md:px-16 lg:px-28 py-7 sm:py-8 md:py-9 bg-white shadow-sm sticky top-0 z-50">
        <div className="text-5xl sm:text-5xl md:text-6xl font-bold text-gray-900 shrink-0">JALGO</div>
        <div className="flex   flex-row items-center gap-12 md:gap-16 lg:gap-20 text-gray-700">
          <a href="#" className="hover:text-gray-900 transition text-lg md:text-lg font-medium">
            Solutions
          </a>
          <a href="#" className="hover:text-gray-900 transition text-lg md:text-lg font-medium">
            Competitions
          </a>
          <button className="bg-purple-400 text-white px-8 md:px-9 py-3 md:py-3.5 rounded-full hover:bg-purple-500 transition text-base md:text-base font-semibold shrink-0 shadow-md hover:shadow-lg">
            Join Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-8 sm:px-14 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-32 gap-8 lg:gap-12 bg-gradient-to-br from-indigo-200 via-blue-100 to-indigo-200">
        {/* Left Text */}
        <div className="flex-1 w-full order-2 lg:order-1 max-w-4xl">
          <h1 className="text-6xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-slate-600 leading-snug mb-4 sm:mb-5 md:mb-6">
            Where Skills Meet <br /> Opportunity
          </h1>
          <p className="text-base sm:text-base md:text-lg lg:text-xl text-slate-500 mb-6 sm:mb-7 md:mb-8 leading-relaxed font-normal">
            JALGO is an AI-powered platform that intelligently connects your
            skills to the right learning paths, competitions, and careers.
          </p>
          <button className="bg-gray-700 text-white px-6 sm:px-7 md:px-8 py-2.5 sm:py-3 rounded-full hover:bg-gray-800 transition text-sm md:text-sm font-medium shadow-md hover:shadow-lg">
            Create your Profile
          </button>
        </div>
      </section>

      {/* Cards Section */}
      <section className="px-8 sm:px-14 md:px-16 lg:px-28 py-20 sm:py-24 md:py-28 lg:py-32 bg-white">
        <div className="flex flex-wrap gap-8 sm:gap-10 md:gap-12 lg:gap-14 justify-center max-w-7xl mx-auto">
          {cards.map((card, index) => (
            <div
              key={index}
              className="w-48 sm:w-52 md:w-56 lg:w-60 bg-white rounded-3xl shadow-lg md:shadow-xl hover:shadow-2xl hover:-translate-y-1 transition duration-300 p-7 sm:p-8 md:p-9 flex flex-col items-center justify-center text-center border border-gray-100"
            >
              <div className="w-18 h-18 sm:w-20 sm:h-20 md:w-20 md:h-20 rounded-full bg-gradient-to-b from-indigo-200 to-indigo-400 mb-5 sm:mb-6 md:mb-6 flex-shrink-0" />
              <h3 className="font-bold text-gray-900 text-base md:text-base mb-2 md:mb-3 leading-snug">{card.name}</h3>
              <p className="text-sm sm:text-sm text-gray-500 mb-4 sm:mb-5 md:mb-5 leading-snug">{card.role}</p>
              <span className="text-xs font-medium bg-purple-100 px-4 sm:px-4 py-2 sm:py-2 rounded-full text-purple-600 border border-purple-200">
                {card.skill}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
