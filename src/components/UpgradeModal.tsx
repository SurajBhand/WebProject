import React from 'react';
import { X, Crown, Check, LogIn } from 'lucide-react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn?: boolean;
  onLoginRequired?: () => void;
}

export default function UpgradeModal({ isOpen, onClose, isLoggedIn = false, onLoginRequired }: UpgradeModalProps) {
  if (!isOpen) return null;

  const features = [
    'Unlimited image processing',
    'Batch processing up to 100 files',
    'Premium optimization algorithms',
    'Advanced format support',
    'Priority processing',
    'No watermarks'
  ];

  const handleUpgrade = () => {
    if (!isLoggedIn) {
      onLoginRequired?.();
      return;
    }
    // Proceed with upgrade logic
    console.log('Proceeding with upgrade...');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            Upgrade to Pro
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isLoggedIn && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 text-blue-700">
              <LogIn className="w-4 h-4" />
              <span className="text-sm font-medium">Please sign in to upgrade to Pro</span>
            </div>
          </div>
        )}

        <div className="mb-6">
          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-blue-600">₹999</div>
            <div className="text-gray-500">per month</div>
          </div>

          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Maybe Later
          </button>
          <button 
            onClick={handleUpgrade}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            {!isLoggedIn && <LogIn className="w-4 h-4" />}
            {!isLoggedIn ? 'Sign In to Upgrade' : 'Upgrade Now'}
          </button>
        </div>
      </div>
    </div>
  );
}