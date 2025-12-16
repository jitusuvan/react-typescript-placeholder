import { useState } from 'react'
import { Accordion, Alert, Avatar, Badge, Breadcrumb, Card, Checkbox, Dropdown, Modal, Pagination, Progress, RadioGroup, Select, Slider, Spinner, Switch, Tabs, Textarea, Toast, Tooltip } from '../components/ui'

const ComponentSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-16 animate-fade-in">
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
      <div className="flex-1 h-px bg-linear-to-r from-blue-500 to-transparent"></div>
    </div>
    {children}
  </section>
)

const DemoCard = ({ title, children, code }: { title: string; children: React.ReactNode; code?: string }) => {
  const [showCode, setShowCode] = useState(false)
  return (
    <div className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          {code && (
            <button 
              onClick={() => setShowCode(!showCode)}
              className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              {showCode ? 'Hide' : 'Code'}
            </button>
          )}
        </div>
        {children}
      </div>
      {code && showCode && (
        <div className="border-t bg-gray-50 p-4">
          <pre className="text-xs text-gray-700 overflow-x-auto">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  )
}

// const StatsCard = ({ label, value, change, color = 'blue' }: { label: string; value: string; change: string; color?: 'blue' | 'green' | 'yellow' | 'red' }) => {
//   const colors = {
//     blue: 'bg-blue-50 text-blue-600 border-blue-100',
//     green: 'bg-green-50 text-green-600 border-green-100',
//     yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
//     red: 'bg-red-50 text-red-600 border-red-100'
//   }
//   return (
//     <div className={`p-4 rounded-lg border ${colors[color]} hover:scale-105 transition-transform duration-200`}>
//       <div className="flex justify-between items-center mb-2">
//         <span className="text-sm font-medium">{label}</span>
//         <Badge color={color === 'green' ? 'success' : color === 'red' ? 'danger' : 'primary'} size="sm">{change}</Badge>
//       </div>
//       <div className="text-2xl font-bold">{value}</div>
//     </div>
//   )
// }

export default function ComponentDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [progress, setProgress] = useState(65)
  const [switchValue, setSwitchValue] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedOption, setSelectedOption] = useState('')
  const [sliderValue, setSliderValue] = useState(50)
  const [checkboxValue, setCheckboxValue] = useState(false)
  const [radioValue, setRadioValue] = useState('')
  const [selectValue, setSelectValue] = useState('')
  const [textareaValue, setTextareaValue] = useState('')
  const [showToast, setShowToast] = useState(false)
  const accordionItems = [
    {
      title: 'What is React?',
      content: 'React is a JavaScript library for building user interfaces, particularly web applications.'
    },
    {
      title: 'What is TypeScript?',
      content: 'TypeScript is a strongly typed programming language that builds on JavaScript.'
    },
    {
      title: 'What is Tailwind CSS?',
      content: 'Tailwind CSS is a utility-first CSS framework for rapidly building custom designs.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            15 Components Available
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            UI Components Library
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Production-ready React components with TypeScript, Tailwind CSS & Bootstrap integration
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border shadow-sm">
              <span className="text-blue-500">⚡</span>
              <span className="text-sm font-medium">Fast</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border shadow-sm">
              <span className="text-green-500">🎨</span>
              <span className="text-sm font-medium">Customizable</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border shadow-sm">
              <span className="text-purple-500">📱</span>
              <span className="text-sm font-medium">Responsive</span>
            </div>
          </div>
        </div>

        <ComponentSection title="🃏 Cards">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group">
              <div className="h-32 bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-2xl">🃏</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Default Card</h3>
                <p className="text-gray-600 text-sm">Standard card with border styling</p>
                <Badge color="primary" size="sm" className="mt-3">Default</Badge>
              </div>
            </Card>
            <Card hover={true} className="group">
              <div className="h-32 bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white text-2xl group-hover:scale-110 transition-transform">✨</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Shadow Card</h3>
                <p className="text-gray-600 text-sm">Enhanced with hover animations</p>
                <Badge color="success" size="sm" className="mt-3">Featured</Badge>
              </div>
            </Card>
            <Card className="group">
              <div className="h-32 bg-linear-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Flat Card</h3>
                <p className="text-gray-600 text-sm">Clean minimal design approach</p>
                <Badge color="secondary" size="sm" className="mt-3">Minimal</Badge>
              </div>
            </Card>
          </div>
        </ComponentSection>

        <ComponentSection title="🏷️ Badges & Status">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DemoCard 
              title="Solid Badges" 
              code={`<Badge color="primary">Primary</Badge>
<Badge color="success">Success</Badge>`}
            >
              <div className="flex flex-wrap gap-2">
                <Badge color="primary">Primary</Badge>
                <Badge color="success">Success</Badge>
                <Badge color="danger">Danger</Badge>
                <Badge color="warning">Warning</Badge>
                <Badge color="info">Info</Badge>
              </div>
            </DemoCard>
            <DemoCard title="Outline Variants">
              <div className="flex flex-wrap gap-2">
                <Badge color="primary" variant="outline">Outline</Badge>
                <Badge color="success" variant="outline">Success</Badge>
                <Badge color="danger" variant="outline">Error</Badge>
              </div>
            </DemoCard>
            <DemoCard title="Status Indicators">
              <div className="space-y-2">
                <Badge color="success" variant="dot">Online</Badge>
                <Badge color="warning" variant="dot">Away</Badge>
                <Badge color="danger" variant="dot">Offline</Badge>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <ComponentSection title="⚙️ Interactive Components">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard 
              title="Accordion" 
              code={`<Accordion items={[
  { title: 'What is React?', content: '...' }
]} />`}
            >
              <Accordion items={accordionItems} />
            </DemoCard>
            <DemoCard title="Controls">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Framework Selection</label>
                  <Dropdown
                    items={[
                      { label: '⚛️ React', value: 'react' },
                      { label: '💚 Vue', value: 'vue' },
                      { label: '🅰️ Angular', value: 'angular' }
                    ]}
                    placeholder="Choose your framework"
                    onSelect={(item) => setSelectedOption(item.label)}
                  />
                  {selectedOption && (
                    <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-700">
                      Selected: {selectedOption}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm">Push Notifications</div>
                    <div className="text-xs text-gray-500">Receive updates instantly</div>
                  </div>
                  <Switch checked={switchValue} onChange={setSwitchValue} color="success" />
                </div>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <ComponentSection title="📢 Feedback & Loading">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard title="Alert Messages">
              <div className="space-y-3">
                <Alert variant="success">✓ Operation completed successfully!</Alert>
                <Alert variant="warning">⚠️ Please review your settings</Alert>
                <Alert variant="danger" dismissible>❌ Error: Unable to save changes</Alert>
                <Alert variant="info">📊 New analytics report available</Alert>
              </div>
            </DemoCard>
            <DemoCard title="Progress & Loading">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Upload Progress</span>
                    <span className="text-sm text-gray-500">{progress}%</span>
                  </div>
                  <Progress value={progress} showLabel color="primary" />
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => setProgress(Math.max(0, progress - 10))} 
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition-colors"
                    >
                      -10%
                    </button>
                    <button 
                      onClick={() => setProgress(Math.min(100, progress + 10))} 
                      className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm transition-colors"
                    >
                      +10%
                    </button>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium mb-3">Loading States</div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Spinner size="sm" />
                      <span className="text-xs">Small</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Spinner size="md" color="success" />
                      <span className="text-xs">Medium</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Spinner size="lg" color="danger" />
                      <span className="text-xs">Large</span>
                    </div>
                  </div>
                </div>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <ComponentSection title="🧭 Navigation & Identity">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard title="Tabbed Navigation">
              <Tabs 
                items={[
                  { 
                    id: 'overview', 
                    label: '📊 Overview', 
                    content: (
                      <div className="p-4 bg-linear-to-br from-blue-50 to-indigo-50 rounded-lg">
                        <h4 className="font-semibold mb-2">Dashboard Overview</h4>
                        <p className="text-sm text-gray-600">Key metrics and performance indicators</p>
                      </div>
                    )
                  },
                  { 
                    id: 'settings', 
                    label: '⚙️ Settings', 
                    content: (
                      <div className="p-4 bg-linear-to-br from-green-50 to-emerald-50 rounded-lg">
                        <h4 className="font-semibold mb-2">Configuration</h4>
                        <p className="text-sm text-gray-600">Customize your preferences</p>
                      </div>
                    )
                  },
                  { 
                    id: 'analytics', 
                    label: '📈 Analytics', 
                    content: (
                      <div className="p-4 bg-linear-to-br from-purple-50 to-pink-50 rounded-lg">
                        <h4 className="font-semibold mb-2">Data Insights</h4>
                        <p className="text-sm text-gray-600">Detailed analytics and reports</p>
                      </div>
                    )
                  }
                ]}
                variant="pills"
              />
            </DemoCard>
            <DemoCard title="User Identity">
              <div className="space-y-6">
                <div>
                  <div className="text-sm font-medium mb-3">Navigation Path</div>
                  <Breadcrumb
                    items={[
                      { label: '🏠 Home', href: '/' },
                      { label: '🧭 Components', href: '/demo' },
                      { label: '🎨 Demo' }
                    ]}
                  />
                </div>
                <div>
                  <div className="text-sm font-medium mb-3">Team Members</div>
                  <div className="flex items-center gap-3">
                    <Tooltip content="John Doe - Frontend Developer">
                      <Avatar name="John Doe" size="sm" />
                    </Tooltip>
                    <Tooltip content="Jane Smith - UI Designer">
                      <Avatar name="Jane Smith" size="md" />
                    </Tooltip>
                    <Tooltip content="Bob Wilson - Product Manager">
                      <Avatar name="Bob Wilson" size="lg" variant="rounded" />
                    </Tooltip>
                    <div className="text-sm text-gray-500 ml-2">+5 more</div>
                  </div>
                </div>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <ComponentSection title="📝 Form Controls">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard title="Input Controls">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Volume Control</label>
                  <Slider 
                    min={0} 
                    max={100} 
                    value={sliderValue} 
                    onChange={setSliderValue}
                    color="primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Framework Selection</label>
                  <Select
                    options={[
                      { value: 'react', label: '⚛️ React' },
                      { value: 'vue', label: '💚 Vue.js' },
                      { value: 'angular', label: '🅰️ Angular' },
                      { value: 'svelte', label: '🧡 Svelte' }
                    ]}
                    value={selectValue}
                    onChange={setSelectValue}
                    placeholder="Choose framework"
                  />
                </div>
                <div>
                  <Checkbox 
                    checked={checkboxValue}
                    onChange={setCheckboxValue}
                    label="Enable notifications"
                    color="success"
                  />
                </div>
              </div>
            </DemoCard>
            <DemoCard title="Text & Options">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    value={textareaValue}
                    onChange={setTextareaValue}
                    placeholder="Enter your message..."
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Priority Level</label>
                  <RadioGroup
                    name="priority"
                    options={[
                      { value: 'low', label: '🟢 Low Priority' },
                      { value: 'medium', label: '🟡 Medium Priority' },
                      { value: 'high', label: '🔴 High Priority' }
                    ]}
                    value={radioValue}
                    onChange={setRadioValue}
                    color="primary"
                  />
                </div>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <ComponentSection title="💬 Overlays & Notifications">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard title="Interactive Tooltips">
              <div className="grid grid-cols-2 gap-4 p-6">
                <div className="text-center">
                  <Tooltip content="👆 Helpful information appears here" position="top">
                    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors">
                      Hover Top
                    </button>
                  </Tooltip>
                </div>
                <div className="text-center">
                  <Tooltip content="👇 More details below" position="bottom">
                    <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors">
                      Hover Bottom
                    </button>
                  </Tooltip>
                </div>
                <div className="text-center">
                  <Tooltip content="👈 Left side info" position="left">
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm transition-colors">
                      Hover Left
                    </button>
                  </Tooltip>
                </div>
                <div className="text-center">
                  <Tooltip content="👉 Right side details" position="right">
                    <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors">
                      Hover Right
                    </button>
                  </Tooltip>
                </div>
              </div>
            </DemoCard>
            <DemoCard title="Modal & Toast">
              <div className="space-y-6">
                <div className="text-center space-y-3">
                  <button 
                    onClick={() => setIsModalOpen(true)} 
                    className="px-6 py-3 bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 block w-full"
                  >
                    🚀 Launch Modal
                  </button>
                  <button 
                    onClick={() => setShowToast(true)} 
                    className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors block w-full"
                  >
                    📢 Show Toast
                  </button>
                </div>
                <div>
                  <div className="text-sm font-medium mb-3 text-center">Page Navigation</div>
                  <Pagination 
                    currentPage={currentPage} 
                    totalPages={8} 
                    onPageChange={setCurrentPage}
                    className="justify-center"
                  />
                </div>
              </div>
            </DemoCard>
          </div>
        </ComponentSection>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="🎉 Welcome to Our UI Library!" size="lg">
          <div className="space-y-4">
            <div className="text-center p-6 bg-linear-to-br from-blue-50 to-purple-50 rounded-lg">
              <div className="text-4xl mb-3">🎆</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Congratulations!</h3>
              <p className="text-gray-600">You've successfully opened a modal dialog. This component supports various sizes, custom content, and smooth animations.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <div className="text-2xl mb-1">✓</div>
                <div className="text-sm font-medium text-green-800">TypeScript</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <div className="text-2xl mb-1">🎨</div>
                <div className="text-sm font-medium text-blue-800">Tailwind CSS</div>
              </div>
            </div>
            
            <Alert variant="info" className="text-sm">
              💡 Tip: Press ESC or click outside to close this modal
            </Alert>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              Maybe Later
            </button>
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="flex-1 px-4 py-2 bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all"
            >
              Awesome! 🚀
            </button>
          </div>
        </Modal>

        {showToast && (
          <Toast
            message="Component demo updated successfully!"
            type="success"
            onClose={() => setShowToast(false)}
            position="top-right"
          />
        )}

        {/* <ComponentSection title="📊 Complete Dashboard">
          <Card className="max-w-5xl mx-auto overflow-hidden">
            <div className="bg-linear-to-r from-blue-600 to-purple-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-2">Analytics Dashboard</h3>
                  <Breadcrumb 
                    items={[{ label: 'Home' }, { label: 'Analytics' }, { label: 'Dashboard' }]} 
                    className="text-blue-100" 
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm opacity-90">Welcome back,</div>
                    <div className="font-semibold">Admin User</div>
                  </div>
                  <Avatar name="Admin User" size="md" />
                  <Badge color="success" variant="dot" className="bg-white text-green-600">Online</Badge>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <StatsCard label="Total Users" value="12,847" change="+12.5%" color="blue" />
                <StatsCard label="Revenue" value="$45,210" change="+8.2%" color="green" />
                <StatsCard label="Orders" value="1,429" change="+15.3%" color="blue" />
                <StatsCard label="Pending" value="23" change="-5.1%" color="red" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-800">Performance Metrics</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Server Response</span>
                        <span className="text-green-600">98.5%</span>
                      </div>
                      <Progress value={98.5} color="success" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Database Performance</span>
                        <span className="text-blue-600">87.2%</span>
                      </div>
                      <Progress value={87.2} color="primary" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Cache Hit Rate</span>
                        <span className="text-yellow-600">76.8%</span>
                      </div>
                      <Progress value={76.8} color="warning" />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-800">Recent Activity</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar name="John Doe" size="sm" />
                      <div className="flex-1">
                        <div className="text-sm font-medium">New user registered</div>
                        <div className="text-xs text-gray-500">2 minutes ago</div>
                      </div>
                      <Badge color="success" size="sm">New</Badge>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar name="Jane Smith" size="sm" />
                      <div className="flex-1">
                        <div className="text-sm font-medium">Order completed</div>
                        <div className="text-xs text-gray-500">5 minutes ago</div>
                      </div>
                      <Badge color="primary" size="sm">Order</Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              <Alert variant="info" className="border-l-4 border-l-blue-500">
                <div className="flex items-center gap-2">
                  <Spinner size="sm" color="primary" />
                  <span>System maintenance scheduled for tonight at 2:00 AM EST. Expected downtime: 30 minutes.</span>
                </div>
              </Alert>
            </div>
          </Card>
        </ComponentSection> */}
      </div>
    </div>
  )
}