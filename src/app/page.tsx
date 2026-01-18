import Link from 'next/link';
import { Button } from '@/components/ui';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600 tracking-tight">Questaholic</div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
            Turn your <span className="text-indigo-600">interests</span> into <br />
            weekly <span className="text-amber-500">adventures.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Questaholic gives you one purposeful task every week based on what you love.
            Complete daily steps, earn coins, and redeem them at your favorite stores.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button className="px-10 py-4 text-lg">Start Your First Quest</Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-slate-50 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mb-6">🎯</div>
                <h3 className="text-xl font-bold mb-3">Tailored Quests</h3>
                <p className="text-slate-600 leading-relaxed">
                  Every Sunday, get a new "Quest" specifically chosen based on your unique interests and hobbies.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl mb-6">📅</div>
                <h3 className="text-xl font-bold mb-3">Daily Progression</h3>
                <p className="text-slate-600 leading-relaxed">
                  We break down complex activities into small, manageable daily steps to keep you consistent and motivated.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6">🎁</div>
                <h3 className="text-xl font-bold mb-3">Real Rewards</h3>
                <p className="text-slate-600 leading-relaxed">
                  Earn coins for every completed quest and redeem them for vouchers at major e-commerce websites.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your journey?</h2>
          <p className="text-slate-600 mb-10">Join thousands of others making every week count.</p>
          <Link href="/register">
            <Button variant="secondary" className="px-12 py-4 text-lg">Create Free Account</Button>
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-12 text-center text-slate-500 text-sm">
        <p>© 2026 Questaholic. All rights reserved.</p>
      </footer>
    </div>
  );
}
