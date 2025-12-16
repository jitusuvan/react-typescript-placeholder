


export default function Footer() {
  return (
    
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">⚡</span>
              <div className="text-2xl font-bold text-blue-500">TypeScript Starter</div>
            </div>
            <p className="text-gray-400 max-w-md">
              A modern React + TypeScript starter template with Vite, Tailwind CSS, and essential development tools.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Components</a></li>
              <li><a href="#" className="hover:text-white">Custom Hooks</a></li>
              <li><a href="#" className="hover:text-white">TypeScript</a></li>
              <li><a href="#" className="hover:text-white">Tailwind CSS</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Documentation</a></li>
              <li><a href="#" className="hover:text-white">GitHub</a></li>
              <li><a href="#" className="hover:text-white">Examples</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 TypeScript Starter. Built with React + Vite.</p>
        </div>
      </div>
    </footer>
  )
}