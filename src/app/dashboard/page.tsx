'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';

interface Step {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  dayNumber: number;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
  status: string;
  steps: Step[];
}

export default function DashboardPage() {
  const { data: session, status, update } = useSession();
  const [quest, setQuest] = useState<Quest | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchQuest();
    }
  }, [status]);

  const fetchQuest = async () => {
    try {
      const res = await fetch('/api/quests/current');
      if (res.ok) {
        const data = await res.json();
        setQuest(data);
      }
    } catch (err) {
      console.error('Error fetching quest:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = async (stepId: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/quests/steps', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stepId, isCompleted: !currentStatus }),
      });

      if (res.ok) {
        const data = await res.json();
        // Update local state
        if (quest) {
          const updatedSteps = quest.steps.map(s =>
            s.id === stepId ? { ...s, isCompleted: !currentStatus } : s
          );
          const isFinished = updatedSteps.every(s => s.isCompleted);
          setQuest({
            ...quest,
            steps: updatedSteps,
            status: isFinished ? 'COMPLETED' : 'IN_PROGRESS'
          });

          // Refresh session to update coin balance if quest was completed
          if (data.questStatus === 'COMPLETED') {
            update();
          }
        }
      }
    } catch (err) {
      console.error('Error updating step:', err);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const completedStepsCount = quest?.steps.filter(s => s.isCompleted).length || 0;
  const progressPercent = quest ? (completedStepsCount / quest.steps.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">Questaholic</h1>
        <div className="flex items-center gap-6">
          <div className="flex items-center bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
            <span className="text-amber-600 mr-1 font-bold">🪙</span>
            <span className="font-bold text-amber-800">{(session?.user as any)?.coinBalance || 0}</span>
          </div>
          <div className="text-sm font-medium text-slate-600">{session?.user?.name}</div>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="text-sm font-medium text-slate-400 hover:text-red-500 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 mt-8">
        {!quest ? (
          <Card className="text-center py-12">
            <p className="text-slate-600 mb-4">No quest found for this week. Visit your settings to update interests!</p>
            <Button onClick={() => router.push('/survey')}>Update Interests</Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Quest Overview */}
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-indigo-500 text-indigo-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Weekly Quest
                  </span>
                  <div className="flex items-center bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold">
                    Reward: <span className="text-amber-300 ml-1 font-bold">🪙 {quest.rewardCoins}</span>
                  </div>
                </div>
                <h2 className="text-3xl font-extrabold mb-2">{quest.title}</h2>
                <p className="text-indigo-100 mb-6 max-w-2xl">{quest.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Progress</span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="w-full bg-indigo-900/40 rounded-full h-3">
                    <div
                      className="bg-amber-400 h-3 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
              {/* Decorative Circle */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500 rounded-full opacity-20" />
            </div>

            {/* Daily Steps */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800 px-1">Daily Tasks</h3>
              <div className="grid gap-3">
                {quest.steps.sort((a, b) => a.dayNumber - b.dayNumber).map((step) => (
                  <div
                    key={step.id}
                    onClick={() => toggleStep(step.id, step.isCompleted)}
                    className={`group flex items-center p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      step.isCompleted
                        ? 'bg-slate-50 border-emerald-500/30 text-slate-500'
                        : 'bg-white border-slate-100 hover:border-indigo-200 text-slate-800'
                    }`}
                  >
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mr-4 font-bold ${
                      step.isCompleted
                        ? 'bg-emerald-100 text-emerald-600'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'
                    }`}>
                      {step.isCompleted ? '✓' : step.dayNumber}
                    </div>
                    <div className="flex-grow">
                      <div className={`font-bold ${step.isCompleted ? 'line-through opacity-60' : ''}`}>
                        {step.title}
                      </div>
                      <div className={`text-sm ${step.isCompleted ? 'opacity-50' : 'text-slate-500'}`}>
                        {step.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {quest.status === 'COMPLETED' && (
              <Card className="bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200 text-center py-8">
                <div className="text-4xl mb-2">🎉</div>
                <h3 className="text-2xl font-bold text-amber-900">Quest Completed!</h3>
                <p className="text-amber-800 mt-1 mb-4">You've earned {quest.rewardCoins} coins this week.</p>
                <Button variant="secondary" onClick={() => router.push('/rewards')}>Redeem Rewards</Button>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
