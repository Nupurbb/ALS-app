import React, { useState, useEffect } from "react";

// Navbar
function Navbar({ page, setPage, dark, setDark }) {
  const tabs = ["Home", "About", "Resources", "Quiz", "Contact", "Podcast"];
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-red-800 text-white shadow-md">
      <h1 className="font-bold text-xl">ALS Awareness By DNHS IGEM</h1>
      <div className="flex space-x-4">
        {tabs.map((tab) => (
          <button
            key={tab}npm install

            onClick={() => setPage(tab)}
            className={`hover:underline ${page === tab ? "font-bold underline" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <button
        onClick={() => setDark((d) => !d)}
        className="px-3 py-1 bg-white/90 text-red-800 rounded-lg shadow hover:bg-white"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

// Card
function Card({ children }) {
  return (
    <div className="p-6 bg-white/90 dark:bg-gray-800 rounded-2xl shadow-lg mb-6">
      {children}
    </div>
  );
}

function Home() {
  return (
    <section className="px-6 py-10 text-center">
      <h2 className="text-3xl font-bold text-white">Welcome to ALS Awareness</h2>
      <p className="mt-3 text-lg text-white max-w-2xl mx-auto">
        Learn, support, and take action to help those living with ALS. Together, we can make a difference.
      </p>
      <div className="mt-6 flex justify-center">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6e/ALS_Awareness_Ribbon.png"
          alt="ALS Awareness Ribbon"
          className="w-64 rounded-2xl shadow-xl border-4 border-yellow-200"
        />
      </div>
      <div className="mt-6 flex justify-center">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/N_5UTvHlxOo"
          title="ALS Awareness Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-2xl shadow-lg"
        ></iframe>
      </div>
    </section>
  );
}

// About
function About() {
  return (
    <section className="px-6 py-10 max-w-4xl mx-auto">
      <Card>
        <h2 className="text-3xl font-bold text-red-800 mb-4">What is ALS?</h2>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          <strong>Amyotrophic Lateral Sclerosis (ALS)</strong>, often called <em>Lou Gehrig’s Disease</em>, is a progressive neurodegenerative disorder that attacks motor neurons—nerve cells in the brain and spinal cord that control voluntary muscle movements like walking, talking, swallowing, and breathing.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🧾 Symptoms</h3>
        <ul className="list-disc list-inside text-gray-800 dark:text-gray-200 mb-4">
          <li>Muscle weakness, twitching, or cramping</li>
          <li>Slurred or slowed speech</li>
          <li>Difficulty swallowing and breathing</li>
          <li>Loss of motor control and fine motor skills</li>
          <li>In later stages, respiratory failure</li>
        </ul>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🔎 Causes</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          ALS is caused by a mix of <strong>genetic</strong> and <strong>environmental factors</strong>. About 5–10% of cases are hereditary, often linked to mutations in genes like <code>SOD1</code> and <code>C9orf72</code>. The majority (90–95%) of cases are sporadic, meaning they occur without a family history.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🌍 Prevalence</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          ALS is rare, with around <strong>2 out of every 100,000 people</strong> diagnosed each year. In the U.S., roughly <strong>30,000 people</strong> are living with ALS at any time.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🧪 Diagnosis</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          Diagnosis involves neurological exams, <strong>electromyography (EMG)</strong>, MRIs, and genetic testing in familial cases. Early symptoms can resemble other neuromuscular disorders.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">💊 Treatment</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          There is currently <strong>no cure</strong> for ALS. Treatments focus on slowing progression and managing symptoms:
        </p>
        <ul className="list-disc list-inside text-gray-800 dark:text-gray-200 mb-4">
          <li><strong>Riluzole (Rilutek):</strong> Extends survival by a few months.</li>
          <li><strong>Edaravone (Radicava):</strong> Slows functional decline in some patients.</li>
          <li>Speech therapy, physical therapy, respiratory support, feeding tubes.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">⏳ Prognosis</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          Average life expectancy is 2–5 years after diagnosis, though ~10% of patients live 10+ years. Progression varies greatly among individuals.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🧬 Research & Hope</h3>
        <p className="text-gray-800 dark:text-gray-200 mb-4">
          Scientists are exploring gene therapy, stem cells, and antisense oligonucleotides (ASOs) targeting faulty genes. Clinical trials are ongoing, and organizations like the <a href="https://www.als.org/" className="text-yellow-400 hover:underline" target="_blank" rel="noopener noreferrer">ALS Association</a> support research.
        </p>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">⭐ Famous Figures with ALS</h3>
        <ul className="list-disc list-inside text-gray-800 dark:text-gray-200 mb-4">
          <li>Lou Gehrig – Baseball legend</li>
          <li>Stephen Hawking – Physicist who lived 50+ years with ALS</li>
          <li>Jason Becker – Musician composing using eye-tracking software</li>
        </ul>

        <h3 className="text-2xl font-semibold text-red-700 mt-6">🤝 How You Can Help</h3>
        <ul className="list-disc list-inside text-gray-800 dark:text-gray-200 mb-4">
          <li>Raise awareness by educating others and sharing resources.</li>
          <li>Donate or fundraise to support ALS research.</li>
          <li>Volunteer with local ALS support groups.</li>
          <li>Advocate for better healthcare policies and research funding.</li>
        </ul>

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Neuron.png"
          alt="Neuron diagram"
          className="mt-4 rounded-xl shadow-lg"
        />
      </Card>
    </section>
  );
}

  
// Resources
function Resources() {
  const links = [
    { name: "ALS Association", url: "https://www.als.org/" },
    { name: "MDA ALS Research", url: "https://www.mda.org/disease/amyotrophic-lateral-sclerosis" },
    { name: "National Institute of Neurological Disorders", url: "https://www.ninds.nih.gov/als" },
  ];
  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-red-800">Resources</h2>
        <ul className="mt-4 space-y-2">
          {links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline">
                {l.name}
              </a>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-red-700 font-semibold">Podcasts</h3>
        <p className="text-gray-800 dark:text-gray-200">
          {/* Placeholder: Add podcast links here */}
          Stay tuned for ALS-related podcasts.
        </p>
      </Card>
    </section>
  );
}

// Quiz
function Quiz() {
  const questions = [
    {
      q: "What does ALS stand for?",
      choices: ["Acute Lymphocytic Syndrome", "Amyotrophic Lateral Sclerosis", "Autoimmune Lupus Syndrome"],
      a: 1,
      img: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Amyotrophic_lateral_sclerosis_neuron.png",
    },
    {
      q: "Which is an early symptom of ALS?",
      choices: ["Muscle weakness", "Loss of vision", "Severe headaches"],
      a: 0,
      img: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Muscle_Twitch.jpg",
    },
    {
      q: "Is there a cure for ALS?",
      choices: ["Yes", "No", "Only in rare cases"],
      a: 1,
    },
  ];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  function answer(i) {
    if (i === questions[step].a) setScore((s) => s + 1);
    setStep((s) => s + 1);
  }

  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-red-800">ALS Quiz</h2>
        {step >= questions.length ? (
          <div className="text-center">
            <p className="font-semibold text-lg">🎉 Score: {score}/{questions.length}</p>
            <button
              onClick={() => { setStep(0); setScore(0); }}
              className="mt-4 px-4 py-2 bg-yellow-400 text-red-800 rounded-lg shadow hover:bg-yellow-300"
            >
              Retake Quiz
            </button>
          </div>
        ) : (
          <div>
            <p className="font-semibold mt-3">{questions[step].q}</p>
            {questions[step].img && (
              <img src={questions[step].img} alt="Question visual" className="mt-3 rounded-lg shadow" />
            )}
            <div className="mt-3 space-y-3">
              {questions[step].choices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  className="block w-full text-left px-4 py-2 border rounded-lg bg-gray-100 hover:bg-yellow-100 dark:bg-gray-700 dark:hover:bg-gray-600"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}
      </Card>
    </section>
  );
}

// Contact
function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setMsg("");
  }

  return (
    <section className="px-6 py-10 max-w-3xl mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-red-800">Get Involved</h2>
        <p className="mt-2 text-gray-800 dark:text-gray-200">
          Leave a message or sign up to volunteer.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Message"
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-red-800 rounded-lg shadow hover:bg-yellow-300"
            >
              Submit
            </button>
          </form>
        ) : (
          <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-lg">
            ✅ Thanks for reaching out! Your message has been received.
          </div>
        )}
      </Card>
    </section>
  );
}

// Main App
export default function App() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("Home");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-red-700 text-white font-sans flex flex-col">
      <Navbar page={page} setPage={setPage} dark={dark} setDark={setDark} />
      <main className="flex-grow">
        {page === "Home" && <Home />}
        {page === "About" && <About />}
        {page === "Resources" && <Resources />}
        {page === "Quiz" && <Quiz />}
        {page === "Contact" && <Contact />}
      </main>
      <footer className="p-4 text-center text-sm bg-red-800 text-white">
        © {new Date().getFullYear()} ALS Awareness — Built with 💙
      </footer>
    </div>
  );
}


