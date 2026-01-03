import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const MAX_ENERGY = 10;
const RECHARGE_RATE_MS = 5 * 60 * 1000; // 5 minutes per point

type EnergyState = {
  energy: number;
  lastRechargeTimestamp: number;
  recharge: () => void;
  spendEnergy: (amount: number) => boolean;
  getEnergy: () => number;
};

export const useEnergyStore = create<EnergyState>()(
  persist(
    (set, get) => ({
      energy: MAX_ENERGY,
      lastRechargeTimestamp: Date.now(),
      recharge: () => {
        set(state => {
          const now = Date.now();
          const elapsed = now - state.lastRechargeTimestamp;
          const pointsToRecharge = Math.floor(elapsed / RECHARGE_RATE_MS);

          if (pointsToRecharge > 0) {
            const newEnergy = Math.min(
              state.energy + pointsToRecharge,
              MAX_ENERGY
            );
            const newTimestamp =
              state.lastRechargeTimestamp + pointsToRecharge * RECHARGE_RATE_MS;
            return { energy: newEnergy, lastRechargeTimestamp: newTimestamp };
          }
          return state;
        });
      },
      spendEnergy: amount => {
        const currentEnergy = get().getEnergy();
        if (currentEnergy >= amount) {
          set(state => ({
            energy: state.energy - amount,
            lastRechargeTimestamp: state.energy === MAX_ENERGY ? Date.now() : state.lastRechargeTimestamp
          }));
          return true;
        }
        return false;
      },
      getEnergy: () => {
        const state = get();
        const now = Date.now();
        const elapsed = now - state.lastRechargeTimestamp;
        const pointsToRecharge = Math.floor(elapsed / RECHARGE_RATE_MS);
        return Math.min(state.energy + pointsToRecharge, MAX_ENERGY);
      }
    }),
    {
      name: 'energy-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// A hook that exposes the state and recharge logic
import { useEffect, useState } from 'react';

export const useEnergy = () => {
    const { getEnergy, spendEnergy, recharge } = useEnergyStore();
    const [energy, setEnergy] = useState(getEnergy());

    useEffect(() => {
        recharge(); // Initial recharge check
        setEnergy(getEnergy());

        const interval = setInterval(() => {
            recharge();
            setEnergy(getEnergy());
        }, 1000); // Check every second

        return () => clearInterval(interval);
    }, [getEnergy, recharge]);
    
    return { energy, spendEnergy };
};
