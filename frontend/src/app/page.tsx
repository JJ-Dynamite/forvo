'use client'
import { useState } from 'react'
export default function Home() {
  const [word, setWord] = useState('')
  const [pronunciations, setPronunciations] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const pronounce = async () => {
    setLoading(true)
    const res = await fetch('/api/pronounce', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ word, language: 'en' }) })
    const data = await res.json()
    setPronunciations(data.pronunciations || [])
    setLoading(false)
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">Forvo</h1>
        <p className="text-gray-400 mb-8">Hear how words are pronounced by native speakers</p>
        <div className="flex gap-3 mb-8">
          <input value={word} onChange={e => setWord(e.target.value)} onKeyDown={e => e.key === 'Enter' && pronounce()}
            placeholder="Type a word..."
            className="flex-1 bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500" />
          <button onClick={pronounce} disabled={!word || loading}
            className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50">
            {loading ? 'Loading...' : 'Pronounce'}
          </button>
        </div>
        <div className="space-y-4">
          {pronunciations.map(p => (
            <div key={p.id} className="bg-white/10 backdrop-blur rounded-xl p-5 flex items-center gap-4 hover:bg-white/20 transition">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-2xl">🔊</div>
              <div className="flex-1">
                <p className="font-semibold text-lg">{p.word}</p>
                <p className="text-gray-400 text-sm">by {p.speaker} - {p.language}</p>
              </div>
              <button className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition">▶ Play</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
