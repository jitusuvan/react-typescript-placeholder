

export default function Home() {
  return (
    <main className="grow px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
        
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            React + TypeScript
            <span className="text-blue-600"> Starter Kit</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A modern development setup with React, TypeScript, Vite, and Tailwind CSS.
            Pre-configured with hooks, components, and best practices.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Get Started
            </button>
            <button className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              View Components
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
