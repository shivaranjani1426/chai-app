// src/App.jsx

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { contractAddress, contractABI } from './contract';

function App() {
  const { isConnected } = useAccount();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const { writeContractAsync } = useWriteContract();

  // State to store the transaction hash
  const [hash, setHash] = useState('');

  // CORRECTED: This line gets the memo data AND the isLoading status for the list
  const { data: memos, isLoading } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: 'getMemos',
    watch: true,
  });

  // This hook watches for the transaction to be confirmed
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  const handleBuyChai = async (e) => {
    e.preventDefault();
    if (!name || !message) {
      alert('Please enter your name and a message.');
      return;
    }
    try {
      const txHash = await writeContractAsync({
        address: contractAddress,
        abi: contractABI,
        functionName: 'buyChai',
        args: [name, message],
        value: parseEther('0.001'),
      });
      setHash(txHash);
      setName('');
      setMessage('');
    } catch (error) {
      console.error('Transaction failed:', error);
      alert('Transaction failed!');
    }
  };

  return (
    <div className="App">
      <header>
        <h1>Buy Me a Chai ☕</h1>
        <ConnectButton />
      </header>

      {isConnected && (
        <form onSubmit={handleBuyChai} className="chai-form">
          <div>
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label>Message</label>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Say something nice!"
              required
            />
          </div>
          <button type="submit">Send 1 Chai for 0.001 ETH</button>

          {isConfirming && <div className="status-message">Processing transaction...</div>}
          {isConfirmed && <div className="status-message success">Transaction successful!</div>}
        </form>
      )}

      <div className="memos-list">
        <h2>Memos Received</h2>
        {/* This line will now work because `isLoading` is defined */}
        {isLoading && <p>Loading memos...</p>}
        {memos && memos.map((memo, index) => (
          <div key={index} className="memo-card">
            <p><strong>From:</strong> {memo.name}</p>
            <p><strong>Message:</strong> "{memo.message}"</p>
            <p><small><strong>Address:</strong> {memo.from}</small></p>
          </div>
        )).reverse()}
      </div>
    </div>
  );
}

export default App;