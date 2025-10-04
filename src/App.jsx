import { useState } from "react";

function Navbar({ setPage }) {
  const tabs = ["Home", "About", "Resources", "Quiz", "Podcast", "Symptoms Tracker", "Contact"];
  return (
    <nav className="bg-red-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">ALS Awareness</h1>
        <div className="space-x-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setPage(tab)}
              className="hover:bg-red-800 px-3 py-1 rounded-md"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section className="px-6 py-10 text-center">
      <h2 className="text-3xl font-bold text-red-800 mb-4">Welcome to ALS Awareness</h2>
      <p className="text-gray-800 dark:text-gray-200">
        Learn, reflect, and take action to support ALS awareness and research.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-red-800 mb-4">About ALS</h2>
      <p className="text-gray-800 dark:text-gray-200">
        Amyotrophic Lateral Sclerosis (ALS) is a progressive neurodegenerative disease
        that affects nerve cells in the brain and spinal cord. Raising awareness helps
        support patients and research for a cure.
      </p>
    </section>
  );
}

function Resources() {
  return (
    <section className="px-6 py-10 grid gap-6 max-w-4xl mx-auto">
      <div className="p-6 shadow-md rounded-xl bg-white dark:bg-gray-800">
        <h3 className="text-xl font-semibold text-red-800">ALS Association</h3>
        <a
          href="https://www.als.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Visit Website
        </a>
      </div>
      <div className="p-6 shadow-md rounded-xl bg-white dark:bg-gray-800">
        <h3 className="text-xl font-semibold text-red-800">ALS Podcast</h3>
        <iframe
          src="https://open.spotify.com/embed/show/7pzlTdroiZqcuSwu3BeyJa?utm_source=generator"
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="rounded-xl"
        ></iframe>
      </div>
    </section>
  );
}

function Quiz() {
  const questions = [
    {
      q: "What does ALS primarily affect?",
      options: ["Muscles", "Bones", "Lungs", "Heart"],
      answer: "Muscles",
    },
    {
      q: "Who is ALS commonly associated with in the U.S.?",
      options: ["Lou Gehrig", "Stephen Hawking", "Michael J. Fox", "Jonas Salk"],
      answer: "Lou Gehrig",
    },
    {
      q: "Is ALS currently curable?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      q: "Which system in the body does ALS target?",
      options: ["Nervous system", "Digestive system", "Immune system", "Circulatory system"],
      answer: "Nervous system",
    },
    {
      q: "What is one common early symptom of ALS?",
      options: ["Muscle weakness", "High fever", "Vision loss", "Seizures"],
      answer: "Muscle weakness",
    },
    {
      q: "Which famous physicist lived with ALS for decades?",
      options: ["Albert Einstein", "Richard Feynman", "Stephen Hawking", "Niels Bohr"],
      answer: "Stephen Hawking",
    },
    {
      q: "How is ALS usually diagnosed?",
      options: [
        "Blood tests",
        "MRI scans",
        "Neurological exams and EMG tests",
        "X-rays"
      ],
      answer: "Neurological exams and EMG tests",
    },
    {
      q: "Which part of the body is typically affected first in ALS?",
      options: ["Hands/arms or legs", "Eyes", "Lungs", "Stomach"],
      answer: "Hands/arms or legs",
    },
    {
      q: "What does 'progressive' mean in ALS?",
      options: [
        "It improves over time",
        "It gets worse over time",
        "It stays the same",
        "It can be reversed"
      ],
      answer: "It gets worse over time",
    },
    {
      q: "Which of these is a supportive treatment for ALS?",
      options: [
        "Physical therapy",
        "Speech therapy",
        "Respiratory support",
        "All of the above"
      ],
      answer: "All of the above",
    },
  ];

  const [score, setScore] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    let s = 0;
    const form = new FormData(e.target);
    questions.forEach((q, i) => {
      if (form.get(`q${i}`) === q.answer) s++;
    });
    setScore(s);
  };

  return (
    <section className="px-6 py-10 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-red-800 mb-4">ALS Awareness Quiz</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q, i) => (
          <div key={i} className="p-4 shadow rounded-xl bg-white dark:bg-gray-800">
            <p className="font-semibold mb-2">{q.q}</p>
            {q.options.map((opt) => (
              <label key={opt} className="block">
                <input type="radio" name={`q${i}`} value={opt} className="mr-2" /> {opt}
              </label>
            ))}
          </div>
        ))}
        <button
          type="submit"
          className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg shadow"
        >
          Submit
        </button>
      </form>
      {score !== null && (
        <p className="mt-4 font-bold">
          You scored {score} out of {questions.length}
        </p>
      )}
    </section>
  );
}


function Podcast() {
  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-red-800 mb-4">🎙 ALS Podcast</h2>
      <iframe
        src="https://open.spotify.com/embed/show/7pzlTdroiZqcuSwu3BeyJa?utm_source=generator"
        width="100%"
        height="232"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-xl shadow-lg"
      ></iframe>
    </section>
  );
}

function SymptomsTracker() {
  const [notes, setNotes] = useState("");
  const [log, setLog] = useState([]);

  const handleAdd = () => {
    if (notes.trim()) {
      const entry = { text: notes, date: new Date().toLocaleString() };
      setLog([entry, ...log]);
      setNotes("");
    }
  };

  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-red-800 mb-4">📓 ALS Symptoms Tracker</h2>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your daily notes here..."
        className="w-full border p-3 rounded-lg mb-3"
        rows="4"
      ></textarea>
      <button
        onClick={handleAdd}
        className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg shadow"
      >
        Save Note
      </button>

      <div className="mt-6 space-y-4">
        {log.map((entry, i) => (
          <div key={i} className="p-4 shadow rounded-xl bg-white dark:bg-gray-800">
            <p className="text-sm text-gray-500">{entry.date}</p>
            <p>{entry.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="px-6 py-10 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-red-800 mb-4">Contact Us</h2>
      <p className="text-gray-800 dark:text-gray-200">
        For more information or support, visit{" "}
        <a href="https://www.als.org/" className="text-blue-600 hover:underline">
          ALS Association
        </a>
        .
      </p>
    </section>
  );
}

function App() {
  const [page, setPage] = useState("Home");

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar setPage={setPage} />
      <main className="flex-grow">
        {page === "Home" && <Home />}
        {page === "About" && <About />}
        {page === "Resources" && <Resources />}
        {page === "Quiz" && <Quiz />}
        {page === "Podcast" && <Podcast />}
        {page === "Symptoms Tracker" && <SymptomsTracker />}
        {page === "Contact" && <Contact />}
      </main>
    </div>
  );
}

export default App;



