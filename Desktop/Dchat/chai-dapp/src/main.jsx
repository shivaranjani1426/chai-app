// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './style.css';

// Imports for Wagmi and RainbowKit
import '@rainbow-me/rainbowkit/styles.css';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';

// 1. Configure chains and create wagmi config
const config = getDefaultConfig({
  appName: 'Chai DApp',
  projectId: 'YOUR_WALLETCONNECT_PROJECT_ID', // <-- PASTE YOUR REAL PROJECT ID HERE
  chains: [sepolia],
  ssr: false, // Set to true if using server-side rendering
});

// 2. Create a QueryClient
const queryClient = new QueryClient();

// 3. Render the app with providers
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <App />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
);