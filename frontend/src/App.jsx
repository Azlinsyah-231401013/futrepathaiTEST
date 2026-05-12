import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [search, setSearch] = useState("");
  const [analysis, setAnalysis] = useState({
    jobRole: "Fullstack Web Developer",
    matchPercentage: 85,
    skills: ["JavaScript", "Node.js", "PHP"],
    roadmap: ["Mastering React Hooks", "API Integration"],
    suggestions: [
      { level: "URGENT", text: "Pelajari TypeScript untuk skalabilitas" },
      { level: "RECOMMENDED", text: "Pahami CI/CD Pipelines" }
    ]
  });

  const handleSearch = async (e) => {
    if (e.key === 'Enter') {
      try {
        const response = await axios.get(`http://localhost:5000/api/analyze?q=${search}`);
        setAnalysis(response.data);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-800">
      <aside className="w-64 bg-indigo-900 text-white flex flex-col shadow-xl">
        <div className="p-6 text-2xl font-bold border-b border-indigo-800">
          FuturePath <span className="text-blue-400">AI</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="bg-indigo-700 p-3 rounded-lg cursor-pointer transition">📊 Dashboard</div>
          <div className="hover:bg-indigo-800 p-3 rounded-lg cursor-pointer transition">📂 History</div>
          <div className="hover:bg-indigo-800 p-3 rounded-lg cursor-pointer transition">⚙️ Settings</div>
        </nav>
        <div className="p-4 border-t border-indigo-800 text-xs text-indigo-300 italic">
          2026 - FuturePathAI
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white shadow-sm flex items-center justify-between px-8">
          <div className="w-96 relative">
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              placeholder="Ketik skill & tekan Enter..." 
              className="w-full bg-gray-100 border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">Ramzi Azizan</p>
              <p className="text-xs text-gray-500 font-medium">Mahasiswa</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-lg">
              RA
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto">
          <div className="grid grid-cols-12 gap-6">
            <section className="col-span-12 md:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">📍 Roadmap</h3>
              <div className="space-y-5">
                {analysis.roadmap.map((step, index) => (
                  <div key={index} className={`border-l-2 ${index === 0 ? 'border-blue-500' : 'border-gray-200'} pl-4 py-1`}>
                    <p className={`text-[10px] font-black uppercase tracking-wider ${index === 0 ? 'text-blue-500' : 'text-gray-400'}`}>Step {index + 1}</p>
                    <p className={`text-sm font-bold ${index === 0 ? 'text-gray-900' : 'text-gray-500'}`}>{step}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="col-span-12 md:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-4 text-gray-900">Saran Analisis Pekerjaan</h3>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <p className="text-blue-900 font-semibold mb-3">Skill terdeteksi:</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {analysis.skills.map((skill, index) => (
                    <span key={index} className="px-4 py-1 bg-white rounded-full text-xs font-bold text-indigo-700 shadow-sm border border-indigo-100 uppercase tracking-tighter">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <p className="text-sm font-medium text-gray-600">Kecocokan Role: <span className="text-indigo-900 font-black block text-xl">{analysis.jobRole}</span></p>
                    <p className="text-2xl font-black text-blue-600">{analysis.matchPercentage}%</p>
                  </div>
                  <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-1000 ease-out" 
                      style={{ width: `${analysis.matchPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </section>

            <section className="col-span-12 md:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-4 text-gray-900 italic">Saran Peningkatan</h3>
              <div className="space-y-4">
                {analysis.suggestions.map((sug, index) => (
                  <div key={index} className={`p-4 rounded-xl border ${sug.level === 'URGENT' ? 'bg-orange-50 border-orange-100' : 'bg-emerald-50 border-emerald-100'}`}>
                    <p className={`text-[10px] font-black tracking-widest uppercase mb-1 ${sug.level === 'URGENT' ? 'text-orange-600' : 'text-emerald-600'}`}>
                      {sug.level}
                    </p>
                    <p className="text-sm font-bold text-gray-700 leading-tight italic">"{sug.text}"</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;