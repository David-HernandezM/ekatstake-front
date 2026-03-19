import { ActorId } from 'sails-js';

declare global {
  export interface FixedStakingTime {
    last_era_registered: number | string | bigint;
    era_started_at_block: number | string | bigint;
    era_duration_in_blocks: number | string | bigint;
  }

  export type EkatstakeResponse = 
    | { Stored: number | string | bigint }
    | { Unstake: number | string | bigint }
    | { Staked: number | string | bigint }
    | { UnstakeDeleted: null }
    | { AdminAdded: null }
    | { ProtocolUsers: Array<ActorId> }
    | { Initialized: null }
    | { Withdrawn: number | string | bigint }
    | { NewTokenValue: number | string | bigint }
    | { NominationsAdded: null }
    | { RewardsCollected: null }
    | { RewardsAccountChanged: null }
    | { AdminRemoved: null }
    | { ErrorWhileGettingRewards: null };

  export interface BondDataIo {
    data: BondData;
    id: number | string | bigint;
  }

  export interface BondData {
    amount: number | string | bigint;
    bonded_at_timestamp: number | string | bigint;
    bonded_at_block: number;
    bonded_at_era: number | string | bigint;
  }

  export type StakingHistory = 
    | { Bond: { amount: number | string | bigint; bond_at_block: number | string | bigint; bond_at_timestamp: number | string | bigint } }
    | { Unbond: { amount: number | string | bigint; unbond_at_block: number | string | bigint; unbond_at_timestamp: number | string | bigint } }
    | { Rebond: { amount: number | string | bigint; rebond_at_block: number | string | bigint; rebond_at_timestamp: number | string | bigint } }
    | { Withdraw: { amount: number | string | bigint; withdraw_at_block: number | string | bigint; withdraw_at_timestamp: number | string | bigint } };

  export interface Transaction {
    id: number | string | bigint;
    t_type: string;
    amount: number | string | bigint;
    date: string;
  }

  export interface UnbondDataIo {
    data: UnbondData;
    id: number | string | bigint;
  }

  export interface UnbondData {
    amount: number | string | bigint;
    unbond_at_timestamp: number | string | bigint;
    unbond_at_block: number | string | bigint;
    unbond_at_era: number | string | bigint;
    can_withdraw_at_block: number | string | bigint;
    can_withdraw_at_era: number | string | bigint;
    withdrawn: boolean;
    rebonded: boolean;
  }

  export interface Unstake {
    id: number | string | bigint;
    amount: number | string | bigint;
    reward: number | string | bigint;
    liberation_era: number | string | bigint;
    token_value_at: number | string | bigint;
  }
};