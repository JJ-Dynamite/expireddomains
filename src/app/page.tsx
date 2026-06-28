'use client'
import { useState } from 'react'
export default function Home() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const search = async () => {
    setLoading(true)
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }
  const statusColor = (s: string) => s === 'expired' ? 'text-red-400 bg-red-500/20' : s === 'dropping' ? 'text-yellow-400 bg-yellow-500/20' : 'text-green-400 bg-green-500/20'
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">ExpiredDomains</h1>
        <p className="text-gray-400 mb-8">Hunt expired & drooping domains</p>
        <div className="flex gap-2 mb-8">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Enter keyword..." className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" />
          <button onClick={search} disabled={loading} className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold disabled:opacity-50 transition">{loading ? 'Searching...' : 'Search'}</button>
        </div>
        {result && (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
            <div className="p-4 border-b border-white/10"><h2 className="font-semibold">{result.count} domains found for "{result.query}"</h2></div>
            <table className="w-full">
              <thead><tr className="text-left text-gray-400 text-sm"><th className="p-3">Domain</th><th className="p-3">Status</th><th className="p-3">Backlinks</th><th className="p-3">Price</th></tr></thead>
              <tbody>{result.domains?.map((d: any, i: number) => (
                <tr key={i} className="border-t border-white/10 hover:bg-white/5">
                  <td className="p-3 font-mono">{d.name}</td>
                  <td className="p-3"><span className={`text-xs px-2 py-1 rounded-full ${statusColor(d.status)}`}>{d.status}</span></td>
                  <td className="p-3 text-gray-300">{d.backlinks}</td>
                  <td className="p-3 text-green-400 font-semibold">{d.price || 'Free'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
