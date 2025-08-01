'use client';

import React, { useState, useEffect } from 'react';

interface WalletData {
  balance: string;
  owner: string;
  isOwner: boolean;
}

const HomePage: React.FC = () => {
  const [walletData, setWalletData] = useState<WalletData>({
    balance: '0',
    owner: '',
    isOwner: false,
  });
  const [loading, setLoading] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [depositAmount, setDepositAmount] = useState('');
  const [currentAccount, setCurrentAccount] = useState('');

  // Mock data for now - sẽ được thay thế bằng real contract calls
  useEffect(() => {
    // Simulate loading wallet data
    setWalletData({
      balance: '0.5',
      owner: '0x1234...5678',
      isOwner: true,
    });
    setCurrentAccount('0x1234...5678');
  }, []);

  const handleConnectWallet = async () => {
    setLoading(true);
    // TODO: Implement wallet connection
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleGetBalance = async () => {
    setLoading(true);
    // TODO: Call contract getBalance()
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    setLoading(true);
    // TODO: Implement deposit transaction
    setTimeout(() => {
      setLoading(false);
      setDepositAmount('');
    }, 2000);
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (!withdrawAddress) {
      alert('Please enter a wallet address');
      return;
    }
    setLoading(true);
    // TODO: Call contract withdraw()
    setTimeout(() => {
      setLoading(false);
      setWithdrawAmount('');
      setWithdrawAddress('');
    }, 2000);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4'>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>
            Simple Wallet
          </h1>
          <p className='text-gray-600'>Simple blockchain wallet application</p>
        </div>

        {/* Wallet Connection */}
        <div className='bg-white rounded-lg shadow-lg p-6 mb-6'>
          <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
            Connect Wallet
          </h2>
          {!currentAccount ? (
            <button
              onClick={handleConnectWallet}
              disabled={loading}
              className='backdrop-blur-md bg-blue-600/80 hover:bg-blue-700/90 disabled:bg-gray-400/60 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border border-blue-400/30 hover:border-blue-300/50'
            >
              {loading ? 'Connecting...' : 'Connect Wallet'}
            </button>
          ) : (
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600'>Current wallet address:</p>
                <p className='font-mono text-sm bg-gray-100 p-2 rounded'>
                  {currentAccount}
                </p>
              </div>
              <button
                onClick={() => setCurrentAccount('')}
                className='backdrop-blur-md bg-red-500/80 hover:bg-red-600/90 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border border-red-400/30 hover:border-red-300/50'
              >
                Disconnect
              </button>
            </div>
          )}
        </div>

        {/* Balance Display */}
        <div className='bg-white rounded-lg shadow-lg p-6 mb-6'>
          <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
            Wallet Balance
          </h2>
          <div className='text-center'>
            <div className='text-4xl font-bold text-green-600 mb-2'>
              {walletData.balance} ETH
            </div>
            <button
              onClick={handleGetBalance}
              disabled={loading}
              className='backdrop-blur-md bg-green-600/80 hover:bg-green-700/90 disabled:bg-gray-400/60 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border border-green-400/30 hover:border-green-300/50'
            >
              {loading ? 'Loading...' : 'Refresh Balance'}
            </button>
          </div>
        </div>

        {/* Actions Grid */}
        <div className='grid md:grid-cols-2 gap-6'>
          {/* Deposit Section */}
          <div className='bg-white rounded-lg shadow-lg p-6'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
              Deposit
            </h2>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Amount (ETH)
                </label>
                <input
                  type='number'
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder='0.0'
                  step='0.01'
                  min='0'
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <button
                onClick={handleDeposit}
                disabled={loading || !currentAccount}
                className='w-full backdrop-blur-md bg-blue-600/80 hover:bg-blue-700/90 disabled:bg-gray-400/60 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border border-blue-400/30 hover:border-blue-300/50'
              >
                {loading ? 'Processing...' : 'Deposit'}
              </button>
            </div>
          </div>

          {/* Withdraw Section */}
          <div className='bg-white rounded-lg shadow-lg p-6'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
              Withdraw
            </h2>
            {walletData.isOwner ? (
              <div className='space-y-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Recipient Address
                  </label>
                  <input
                    type='text'
                    value={withdrawAddress}
                    onChange={(e) => setWithdrawAddress(e.target.value)}
                    placeholder='0x...'
                    className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Amount (ETH)
                  </label>
                  <input
                    type='number'
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder='0.0'
                    step='0.01'
                    min='0'
                    className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  />
                </div>
                <button
                  onClick={handleWithdraw}
                  disabled={loading || !currentAccount}
                  className='w-full backdrop-blur-md bg-red-600/80 hover:bg-red-700/90 disabled:bg-gray-400/60 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border border-red-400/30 hover:border-red-300/50'
                >
                  {loading ? 'Processing...' : 'Withdraw'}
                </button>
              </div>
            ) : (
              <div className='text-center py-8'>
                <div className='text-gray-500 mb-4'>
                  <svg
                    className='w-16 h-16 mx-auto mb-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                    />
                  </svg>
                  <p className='text-lg font-medium'>
                    Only wallet owner can withdraw
                  </p>
                  <p className='text-sm text-gray-400'>
                    You are not the owner of this smart contract
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contract Info */}
        <div className='bg-white rounded-lg shadow-lg p-6 mt-6'>
          <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
            Smart Contract Information
          </h2>
          <div className='grid md:grid-cols-2 gap-4'>
            <div>
              <p className='text-sm text-gray-600'>Wallet Owner:</p>
              <p className='font-mono text-sm bg-gray-100 p-2 rounded'>
                {walletData.owner}
              </p>
            </div>
            <div>
              <p className='text-sm text-gray-600'>Status:</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  walletData.isOwner
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {walletData.isOwner ? 'Owner' : 'User'}
              </span>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
            <div className='bg-white p-6 rounded-lg shadow-xl'>
              <div className='flex items-center space-x-3'>
                <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600'></div>
                <span className='text-gray-700'>Processing transaction...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
