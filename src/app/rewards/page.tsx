'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';
import Link from 'next/link';

const REWARDS = [
  { id: '1', name: '$5 Amazon Voucher', partner: 'Amazon', cost: 100, image: '🛒' },
  { id: '2', name: '15% Nike Discount', partner: 'Nike', cost: 150, image: '👟' },
  { id: '3', name: 'Free Coffee', partner: 'Starbucks', cost: 50, image: '☕' },
  { id: '4', name: '$10 Uber Credit', partner: 'Uber', cost: 200, image: '🚗' },
  { id: '5', name: '1 Month Spotify', partner: 'Spotify', cost: 300, image: '🎵' },
  { id: '6', name: 'Movie Ticket', partner: 'AMC', cost: 120, image: '🍿' },
];

export default function RewardsPage() {
  const { data: session, status, update } = useSession();
  const [loading, setLoading] = useState<string | null>(null);
  const [redeemedCode, setRedeemedCode] = useState<{ name: string; code: string } | null>(null);
  const router = useRouter();

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const handleRedeem = async (reward: typeof REWARDS[0]) => {
    setLoading(reward.id);
    try {
      const res = await fetch('/api/rewards/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cost: reward.cost, rewardName: reward.name }),
      });

      if (res.ok) {
        const data = await res.json();
        setRedeemedCode({ name: reward.name, code: data.code });
        update(); // Refresh session to show new balance
      } else {
        alert('Not enough coins!');
      }
    } catch (err) {
      console.error('Redemption failed');
    } finally {
      setLoading(null);
    }
  };

  const userCoins = (session?.user as any)?.coinBalance || 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <Link href="/dashboard" className="text-2xl font-bold text-indigo-600 tracking-tight">Questaholic</Link>
        <div className="flex items-center gap-6">
          <div className="flex items-center bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
            <span className="text-amber-600 mr-1 font-bold">🪙</span>
            <span className="font-bold text-amber-800">{userCoins}</span>
          </div>
          <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600">Dashboard</Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 mt-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Rewards Marketplace</h1>
          <p className="text-slate-600 text-lg">Redeem your coins for exclusive deals and vouchers.</p>
        </div>

        {redeemedCode && (
          <Card className="mb-10 bg-emerald-50 border-emerald-200 text-center animate-bounce">
            <h3 className="text-xl font-bold text-emerald-900">Redemption Successful!</h3>
            <p className="text-emerald-700 mt-2">Here is your code for <strong>{redeemedCode.name}</strong>:</p>
            <div className="mt-4 inline-block bg-white px-6 py-3 rounded-xl border-2 border-dashed border-emerald-400 font-mono text-2xl font-bold text-slate-800 tracking-widest">
              {redeemedCode.code}
            </div>
            <button
              onClick={() => setRedeemedCode(null)}
              className="block mx-auto mt-4 text-emerald-600 font-semibold hover:underline"
            >
              Dismiss
            </button>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REWARDS.map((reward) => (
            <Card key={reward.id} className="group hover:border-indigo-200 transition-all duration-300">
              <div className="text-5xl mb-4 bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {reward.image}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{reward.name}</h3>
              <p className="text-slate-500 text-sm mb-6">Partner: {reward.partner}</p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                <div className="flex items-center text-amber-700 font-bold">
                  <span className="mr-1">🪙</span> {reward.cost}
                </div>
                <Button
                  onClick={() => handleRedeem(reward)}
                  disabled={userCoins < reward.cost || loading === reward.id}
                  variant={userCoins >= reward.cost ? 'secondary' : 'outline'}
                >
                  {loading === reward.id ? 'Redeeming...' : 'Redeem'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
