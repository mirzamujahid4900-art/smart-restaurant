import StatusCard from './status-card';

export default function Home() {
  return (
    <main className="min-h-screen bg-charcoal-900 text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6">
        <h1 className="text-3xl font-semibold">Smart <span className="text-brand-500">Restaurant</span></h1>
        <p className="text-gray-300">Phase 1 foundation. Authentication and dashboards arrive in Phases 2 and 3.</p>
        <StatusCard />
      </div>
    </main>
  );
}
