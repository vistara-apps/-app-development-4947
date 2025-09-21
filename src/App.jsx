import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Configuration from './components/Configuration';
import TransactionHistory from './components/TransactionHistory';
import { Coins, Settings, History } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Coins },
    { id: 'config', label: 'Settings', icon: Settings },
    { id: 'history', label: 'History', icon: History },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'config':
        return <Configuration />;
      case 'history':
        return <TransactionHistory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg gradient-bg">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 px-4 py-6">
          {renderContent()}
        </main>

        <nav className="bg-surface border-t border-gray-700 px-4 py-2">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-2 px-3 rounded-md transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'text-accent bg-surface-light'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs mt-1">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export default App;