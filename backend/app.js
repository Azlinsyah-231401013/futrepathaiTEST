const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const jobDatabase = [
  {
    role: "Frontend Developer",
    keywords: ["react", "html", "css", "javascript", "tailwind", "frontend"],
    match: 95,
    skills: ["React.js", "Tailwind CSS", "JavaScript ES6"],
    roadmap: ["Mastering State Management", "Build Portfolio Project", "Learn Next.js"],
    suggestions: [
      { level: "URGENT", text: "Perdalam pemahaman React Hooks" },
      { level: "RECOMMENDED", text: "Pelajari Unit Testing (Jest)" }
    ]
  },
  {
    role: "Backend Developer",
    keywords: ["node", "express", "mysql", "php", "laravel", "backend", "api"],
    match: 88,
    skills: ["Node.js", "Express", "MariaDB/MySQL"],
    roadmap: ["Design RESTful API", "Database Normalization", "Server Deployment"],
    suggestions: [
      { level: "URGENT", text: "Optimasi query database" },
      { level: "RECOMMENDED", text: "Pelajari Redis untuk Caching" }
    ]
  },
  {
    role: "Data Scientist",
    keywords: ["python", "data", "ai", "ml", "machine learning", "sql"],
    match: 92,
    skills: ["Python", "TensorFlow", "PostgreSQL"],
    roadmap: ["Statistics Fundamentals", "Data Cleaning", "Model Training"],
    suggestions: [
      { level: "URGENT", text: "Visualisasi data dengan Seaborn" },
      { level: "RECOMMENDED", text: "Pelajari Cloud Computing (AWS/GCP)" }
    ]
  }
];

app.get('/api/analyze', (req, res) => {
  const query = req.query.q ? req.query.q.toLowerCase() : "";
  
  if (!query) {
    return res.json({
      jobRole: "Ready to Analyze",
      matchPercentage: 0,
      skills: ["Silahkan ketik skill"],
      roadmap: ["Langkah 1", "Langkah 2"],
      suggestions: [{ level: "INFO", text: "Masukkan skill kamu di kolom pencarian" }]
    });
  }

  const findMatch = jobDatabase.find(job => 
    job.keywords.some(keyword => query.includes(keyword))
  );

  if (findMatch) {
    res.json({
      jobRole: findMatch.role,
      matchPercentage: findMatch.match,
      skills: findMatch.skills,
      roadmap: findMatch.roadmap,
      suggestions: findMatch.suggestions
    });
  } else {
    res.json({
      jobRole: "General Developer",
      matchPercentage: 50,
      skills: [query.toUpperCase()],
      roadmap: ["Basic Programming", "Algorithm & Data Structure"],
      suggestions: [{ level: "RECOMMENDED", text: "Skill unik! Cari roadmap spesifik di forum." }]
    });
  }
});

app.listen(PORT, () => {
  console.log(`FuturePath AI Backend Gacor di http://localhost:${PORT}`);
});