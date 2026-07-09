import { useState } from 'react'
import PayloadGenerator from './components/PayloadGenerator'
import MyPayloads from './components/MyPayloads'
import { Shield, Code2, BookOpen } from "lucide-react";
import './index.css'

function App() {
    const [currentPage, setCurrentPage] = useState('generator')

    return (
        <div className="bg-slate-950 min-h-screen flex flex-col">
            {/* Navigation */}
            <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50 backdrop-blur">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-cyan-400" />
                        <div>
                            <h1 className="text-xl font-bold text-white">PenToolKit</h1>
                            <p className="text-xs text-slate-400">Penetration Testing Platform</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setCurrentPage('generator')}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${
                                currentPage === 'generator'
                                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/50'
                                    : 'text-slate-300 hover:bg-slate-800'
                            }`}
                        >
                            Generator
                        </button>
                        <button
                            onClick={() => setCurrentPage('payloads')}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${
                                currentPage === 'payloads'
                                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/50'
                                    : 'text-slate-300 hover:bg-slate-800'
                            }`}
                        >
                            My Payloads
                        </button>

                        {import.meta.env.DEV && (

                            <a href="http://localhost:8000/admin"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 transition"
                            >
                            Admin
                            </a>
                            )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1">
                {currentPage === 'generator' && <PayloadGenerator />}
                {currentPage === 'payloads' && <MyPayloads />}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 border-t border-slate-700 mt-12">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-white font-bold mb-3">PenToolKit</h3>
                            <p className="text-slate-400 text-sm">Professional penetration testing payload generator for authorized security testing.</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-3">Features</h4>
                            <ul className="text-slate-400 text-sm space-y-2">
                                <li>✓ 10+ Vulnerability Types</li>
                                <li>✓ Customizable Payloads</li>
                                <li>✓ Copy & Download</li>
                                <li>✓ Professional Reference</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-3">Legal Notice</h4>
                            <p className="text-slate-400 text-sm">For authorized testing only. Use responsibly. No warranty provided.</p>
                        </div>
                    </div>
                    <div className="border-t border-slate-700 mt-8 pt-8 flex justify-between items-center">
                        <p className="text-slate-500 text-sm">© 2026 PenToolKit. Cybersecurity Research Platform.</p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-cyan-400 transition">
                                <Code2 size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-cyan-400 transition">
                                <BookOpen size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App