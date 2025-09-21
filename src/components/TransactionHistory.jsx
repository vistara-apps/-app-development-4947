import React, { useState } from 'react';
import { ArrowUpRight, Heart, Repeat, Clock } from 'lucide-react';

const TransactionHistory = () => {
  const [filter, setFilter] = useState('all');

  // Mock transaction data
  const transactions = [
    {
      id: '1',
      type: 'like',
      amount: 0.0005,
      recipient: '@alice.eth',
      timestamp: new Date(Date.now() - 300000),
      status: 'completed',
      postId: 'cast123'
    },
    {
      id: '2',
      type: 'recast',
      amount: 0.0005,
      recipient: '@bob.fc',
      timestamp: new Date(Date.now() - 900000),
      status: 'completed',
      postId: 'cast456'
    },
    {
      id: '3',
      type: 'like',
      amount: 0.0005,
      recipient: '@charlie.sol',
      timestamp: new Date(Date.now() - 1800000),
      status: 'pending',
      postId: 'cast789'
    },
    {
      id: '4',
      type: 'recast',
      amount: 0.0005,
      recipient: '@diana.base',
      timestamp: new Date(Date.now() - 3600000),
      status: 'completed',
      postId: 'cast101'
    }
  ];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions.filter(tx => tx.type === filter);

  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart size={16} className="text-red-400" />;
      case 'recast':
        return <Repeat size={16} className="text-green-400" />;
      default:
        return <ArrowUpRight size={16} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'pending':
        return 'text-yellow-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-text-secondary';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="space-y-4">
      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h2 className="text-lg font-semibold text-text-primary mb-4">
          Transaction History
        </h2>
        
        <div className="flex space-x-2 mb-4">
          {['all', 'like', 'recast'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 rounded-md text-sm capitalize transition-all duration-200 ${
                filter === filterType
                  ? 'bg-accent text-black font-medium'
                  : 'bg-bg text-text-secondary hover:text-text-primary'
              }`}
            >
              {filterType}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="bg-surface rounded-lg p-6 text-center shadow-card">
            <Clock size={32} className="text-text-secondary mx-auto mb-2" />
            <p className="text-text-secondary">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-bg rounded-full flex items-center justify-center">
                    {getIcon(transaction.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-text-primary">
                        {transaction.recipient}
                      </span>
                      <span className={`text-xs ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary">
                      {formatTime(transaction.timestamp)}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-accent">
                    {transaction.amount} SOL
                  </div>
                  <div className="text-xs text-text-secondary capitalize">
                    {transaction.type}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;