
'use client';

import { motion } from 'framer-motion';
import { Coins, CreditCard, Gift } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { ROLL_PRICE_USD } from '../lib/constants';

interface PayGateProps {
  variant?: 'eth' | 'stripe' | 'gift';
  onPayWithETH?: () => void;
  onPayWithStripe?: () => void;
  onGiftCredits?: () => void;
  isProcessing?: boolean;
  userBalance?: string;
}

export function PayGate({
  variant = 'eth',
  onPayWithETH,
  onPayWithStripe, 
  onGiftCredits,
  isProcessing = false,
  userBalance = '0'
}: PayGateProps) {
  const hasEnoughBalance = parseFloat(userBalance) >= 0.0002;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card space-y-4"
    >
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Get Your Next Fortune</h3>
        <p className="text-sm text-muted">
          Each roll costs 0.0002 ETH (${ROLL_PRICE_USD})
        </p>
      </div>

      <div className="space-y-3">
        {/* ETH Payment */}
        <ActionButton
          variant="pay"
          onClick={onPayWithETH}
          disabled={!hasEnoughBalance || isProcessing}
          loading={isProcessing && variant === 'eth'}
          className="w-full"
        >
          <Coins className="w-4 h-4" />
          Pay with ETH
        </ActionButton>

        {!hasEnoughBalance && (
          <p className="text-xs text-accent text-center">
            Insufficient ETH balance
          </p>
        )}

        {/* Stripe Fallback */}
        <ActionButton
          variant="share"
          onClick={onPayWithStripe}
          loading={isProcessing && variant === 'stripe'}
          className="w-full"
        >
          <CreditCard className="w-4 h-4" />
          Pay ${ROLL_PRICE_USD} USD
        </ActionButton>

        {/* Gift Option */}
        <ActionButton
          variant="stash"
          onClick={onGiftCredits}
          loading={isProcessing && variant === 'gift'}
          className="w-full"
        >
          <Gift className="w-4 h-4" />
          Buy Gift Pack ($5)
        </ActionButton>
      </div>

      <div className="text-center pt-2 border-t border-surface">
        <p className="text-xs text-muted">
          Or upgrade to Premium for unlimited rolls
        </p>
        <button className="text-xs text-primary hover:underline mt-1">
          Learn more about Premium
        </button>
      </div>
    </motion.div>
  );
}
