'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card } from '@/components/ui';

const AVAILABLE_INTERESTS = [
  'Fitness', 'Cooking', 'Coding', 'Reading', 'Gardening',
  'Photography', 'Gaming', 'Music', 'Traveling', 'Art',
  'Sustainability', 'Mental Health', 'Personal Finance', 'DIY'
];

export default function SurveyPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async () => {
    if (selectedInterests.length === 0) return;

    setLoading(true);
    try {
      const res = await fetch('/api/user/interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests: selectedInterests }),
      });

      if (res.ok) {
        // We'll redirect to dashboard once implemented
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Failed to save interests');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Tell us what you <span className="text-indigo-600">love</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Select at least one interest to get your first quest.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {AVAILABLE_INTERESTS.map((interest) => (
            <button
              key={interest}
              onClick={() => toggleInterest(interest)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-center font-semibold ${
                selectedInterests.includes(interest)
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md transform scale-105'
                  : 'border-white bg-white text-slate-600 hover:border-slate-200 shadow-sm'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            onClick={handleSubmit}
            disabled={selectedInterests.length === 0 || loading}
            className="px-12 py-4 text-lg"
          >
            {loading ? 'Setting up...' : 'Start My Journey'}
          </Button>
        </div>
      </div>
    </div>
  );
}
