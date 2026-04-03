'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    caseType: '',
    jurisdiction: 'Federal',
    parties: '',
    legalIssue: '',
    factsSummary: '',
    argumentStyle: 'Balanced persuasive',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.caseType || !form.legalIssue) {
      setError('Case type and legal issue are required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">⚖️</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              AI Court Brief Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Draft comprehensive legal briefs and memoranda with table of authorities, statement of facts, and persuasive arguments.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Case Type *</label>
              <select name="caseType" value={form.caseType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required>
                <option value="">Select case type...</option>
                <option value="Contract Dispute">Contract Dispute</option>
                <option value="Tort / Personal Injury">Tort / Personal Injury</option>
                <option value="Employment Discrimination">Employment Discrimination</option>
                <option value="Civil Rights Violation">Civil Rights Violation</option>
                <option value="Intellectual Property Dispute">Intellectual Property Dispute</option>
                <option value="Constitutional Law">Constitutional Law</option>
                <option value="Administrative Law">Administrative Law</option>
                <option value="Criminal Defense / Appeal">Criminal Defense / Appeal</option>
                <option value="Class Action">Class Action</option>
                <option value="Appeals / Appellate">Appeals / Appellate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Jurisdiction *</label>
              <select name="jurisdiction" value={form.jurisdiction} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required>
                <option value="Federal">Federal</option>
                <option value="California State">California State</option>
                <option value="New York State">New York State</option>
                <option value="Texas State">Texas State</option>
                <option value="Delaware State">Delaware State</option>
                <option value="Florida State">Florida State</option>
                <option value="Other State">Other State</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Parties</label>
              <input type="text" name="parties" value={form.parties} onChange={handleChange} placeholder="e.g., Smith v. Jones Corp" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Argument Style</label>
              <select name="argumentStyle" value={form.argumentStyle} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500">
                <option value="Highly persuasive - aggressive">Highly persuasive - aggressive</option>
                <option value="Balanced persuasive">Balanced persuasive</option>
                <option value="Neutral / objective">Neutral / objective</option>
                <option value="Defensive / respondent">Defensive / respondent</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Legal Issue *</label>
              <input type="text" name="legalIssue" value={form.legalIssue} onChange={handleChange} placeholder="e.g., Whether the non-compete clause is enforceable under California Business and Professions Code Section 16600" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Facts Summary</label>
              <textarea name="factsSummary" value={form.factsSummary} onChange={handleChange} rows={4} placeholder="Provide a detailed summary of the relevant facts of the case..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" />
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-green-600 to-green-800 hover:from-green-500 hover:to-green-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Drafting Brief...' : 'Generate Legal Brief'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-green-400 mb-4">Legal Brief</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
