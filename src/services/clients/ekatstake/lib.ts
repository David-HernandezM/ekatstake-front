/* eslint-disable */

import { GearApi, BaseGearProgram, HexString } from '@gear-js/api';
import { TypeRegistry } from '@polkadot/types';
import { TransactionBuilder, ActorId, QueryBuilder, getServiceNamePrefix, getFnNamePrefix, ZERO_ADDRESS } from 'sails-js';

export class SailsProgram {
  public readonly registry: TypeRegistry;
  public readonly ekatstake: Ekatstake;
  private _program?: BaseGearProgram;

  constructor(public api: GearApi, programId?: `0x${string}`) {
    const types: Record<string, any> = {
      FixedStakingTime: {"last_era_registered":"u64","era_started_at_block":"u64","era_duration_in_blocks":"u64"},
      EkatstakeResponse: {"_enum":{"Stored":"u128","Unstake":"u128","Staked":"u128","UnstakeDeleted":"Null","AdminAdded":"Null","ProtocolUsers":"Vec<[u8;32]>","Initialized":"Null","Withdrawn":"u128","NewTokenValue":"u128","NominationsAdded":"Null","RewardsCollected":"Null","RewardsAccountChanged":"Null","AdminRemoved":"Null","ErrorWhileGettingRewards":"Null"}},
      BondDataIo: {"data":"BondData","id":"u64"},
      BondData: {"amount":"u128","bonded_at_timestamp":"u64","bonded_at_block":"u32","bonded_at_era":"u64"},
      StakingHistory: {"_enum":{"Bond":{"amount":"u128","bond_at_block":"u64","bond_at_timestamp":"u64"},"Unbond":{"amount":"u128","unbond_at_block":"u64","unbond_at_timestamp":"u64"},"Rebond":{"amount":"u128","rebond_at_block":"u64","rebond_at_timestamp":"u64"},"Withdraw":{"amount":"u128","withdraw_at_block":"u64","withdraw_at_timestamp":"u64"}}},
      Transaction: {"id":"u128","t_type":"String","amount":"U256","date":"String"},
      UnbondDataIo: {"data":"UnbondData","id":"u64"},
      UnbondData: {"amount":"u128","unbond_at_timestamp":"u64","unbond_at_block":"u64","unbond_at_era":"u64","can_withdraw_at_block":"u64","can_withdraw_at_era":"u64","withdrawn":"bool","rebonded":"bool"},
      Unstake: {"id":"u128","amount":"U256","reward":"U256","liberation_era":"u128","token_value_at":"U256"},
    }

    this.registry = new TypeRegistry();
    this.registry.setKnownTypes({ types });
    this.registry.register(types);
    if (programId) {
      this._program = new BaseGearProgram(programId, api);
    }

    this.ekatstake = new Ekatstake(this);
  }

  public get programId(): `0x${string}` {
    if (!this._program) throw new Error(`Program ID is not set`);
    return this._program.id;
  }

  newWithDataCtorFromCode(code: Uint8Array | Buffer | HexString, ekatstake_reward_account: ActorId, ekatvara_program_id: ActorId, token_decimals: number, on_mainnet: boolean, fixed_time: FixedStakingTime | null): TransactionBuilder<null> {
    const builder = new TransactionBuilder<null>(
      this.api,
      this.registry,
      'upload_program',
      null,
      'NewWithData',
      [ekatstake_reward_account, ekatvara_program_id, token_decimals, on_mainnet, fixed_time],
      '([u8;32], [u8;32], u8, bool, Option<FixedStakingTime>)',
      'String',
      code,
      async (programId) =>  {
        this._program = await BaseGearProgram.new(programId, this.api);
      }
    );
    return builder;
  }

  newWithDataCtorFromCodeId(codeId: `0x${string}`, ekatstake_reward_account: ActorId, ekatvara_program_id: ActorId, token_decimals: number, on_mainnet: boolean, fixed_time: FixedStakingTime | null) {
    const builder = new TransactionBuilder<null>(
      this.api,
      this.registry,
      'create_program',
      null,
      'NewWithData',
      [ekatstake_reward_account, ekatvara_program_id, token_decimals, on_mainnet, fixed_time],
      '([u8;32], [u8;32], u8, bool, Option<FixedStakingTime>)',
      'String',
      codeId,
      async (programId) =>  {
        this._program = await BaseGearProgram.new(programId, this.api);
      }
    );
    return builder;
  }
}

export class Ekatstake {
  constructor(private _program: SailsProgram) {}

  public addAdmin(admin: ActorId): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'AddAdmin',
      admin,
      '[u8;32]',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public collectReawardsFromBuiltInActor(): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'CollectReawardsFromBuiltInActor',
      null,
      null,
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public collectRewards(): TransactionBuilder<null> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<null>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'CollectRewards',
      null,
      null,
      'Null',
      this._program.programId,
    );
  }

  public nominate(targets: Array<ActorId>): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'Nominate',
      targets,
      'Vec<[u8;32]>',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public removeAdmin(admin: ActorId): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'RemoveAdmin',
      admin,
      '[u8;32]',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public setEkatstakeRewardAddress(address: ActorId): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'SetEkatstakeRewardAddress',
      address,
      '[u8;32]',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public setTokenValue(value: number | string | bigint): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'SetTokenValue',
      value,
      'U256',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public stake(): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'Stake',
      null,
      null,
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public unstake(amount: number | string | bigint): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'Unstake',
      amount,
      'U256',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public withdraw(unstake_id: number | string | bigint): TransactionBuilder<EkatstakeResponse> {
    if (!this._program.programId) throw new Error('Program ID is not set');
    return new TransactionBuilder<EkatstakeResponse>(
      this._program.api,
      this._program.registry,
      'send_message',
      'Ekatstake',
      'Withdraw',
      unstake_id,
      'u128',
      'EkatstakeResponse',
      this._program.programId,
    );
  }

  public activeEra(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'ActiveEra',
      null,
      null,
      'u64',
    );
  }

  public bondsOf(user: ActorId): QueryBuilder<Array<BondDataIo> | null> {
    return new QueryBuilder<Array<BondDataIo> | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'BondsOf',
      user,
      '[u8;32]',
      'Option<Vec<BondDataIo>>',
    );
  }

  public contractTotalBalance(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'ContractTotalBalance',
      null,
      null,
      'u128',
    );
  }

  public contractTotalStake(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'ContractTotalStake',
      null,
      null,
      'u128',
    );
  }

  public currentBlock(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'CurrentBlock',
      null,
      null,
      'u64',
    );
  }

  public ekatvaraTotalSupply(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'EkatvaraTotalSupply',
      null,
      null,
      'U256',
    );
  }

  public extraTokensInContract(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'ExtraTokensInContract',
      null,
      null,
      'u128',
    );
  }

  public fixedTime(): QueryBuilder<FixedStakingTime | null> {
    return new QueryBuilder<FixedStakingTime | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'FixedTime',
      null,
      null,
      'Option<FixedStakingTime>',
    );
  }

  public fixedTimeSet(): QueryBuilder<boolean> {
    return new QueryBuilder<boolean>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'FixedTimeSet',
      null,
      null,
      'bool',
    );
  }

  public nominations(): QueryBuilder<Array<ActorId>> {
    return new QueryBuilder<Array<ActorId>>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'Nominations',
      null,
      null,
      'Vec<[u8;32]>',
    );
  }

  public stakingHistoryOf(user: ActorId): QueryBuilder<Array<StakingHistory> | null> {
    return new QueryBuilder<Array<StakingHistory> | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'StakingHistoryOf',
      user,
      '[u8;32]',
      'Option<Vec<StakingHistory>>',
    );
  }

  public tokenHoldersAddress(): QueryBuilder<Array<ActorId>> {
    return new QueryBuilder<Array<ActorId>>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TokenHoldersAddress',
      null,
      null,
      'Vec<[u8;32]>',
    );
  }

  public tokenValue(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TokenValue',
      null,
      null,
      'u128',
    );
  }

  public totalBondOf(user: ActorId): QueryBuilder<number | string | bigint | null> {
    return new QueryBuilder<number | string | bigint | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TotalBondOf',
      user,
      '[u8;32]',
      'Option<u128>',
    );
  }

  public totalTokensOwned(): QueryBuilder<bigint> {
    return new QueryBuilder<bigint>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TotalTokensOwned',
      null,
      null,
      'u128',
    );
  }

  public totalUnbondOf(user: ActorId): QueryBuilder<number | string | bigint | null> {
    return new QueryBuilder<number | string | bigint | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TotalUnbondOf',
      user,
      '[u8;32]',
      'Option<u128>',
    );
  }

  public transactionsOf(user: ActorId): QueryBuilder<Array<Transaction>> {
    return new QueryBuilder<Array<Transaction>>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'TransactionsOf',
      user,
      '[u8;32]',
      'Vec<Transaction>',
    );
  }

  public unbondsOf(user: ActorId): QueryBuilder<Array<UnbondDataIo> | null> {
    return new QueryBuilder<Array<UnbondDataIo> | null>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'UnbondsOf',
      user,
      '[u8;32]',
      'Option<Vec<UnbondDataIo>>',
    );
  }

  public unstakesOf(user: ActorId): QueryBuilder<Array<Unstake>> {
    return new QueryBuilder<Array<Unstake>>(
      this._program.api,
      this._program.registry,
      this._program.programId,
      'Ekatstake',
      'UnstakesOf',
      user,
      '[u8;32]',
      'Vec<Unstake>',
    );
  }

  public subscribeToStakedEvent(callback: (data: bigint) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'Staked') {
        callback(this._program.registry.createType('(String, String, u128)', message.payload)[2].toBigInt() as unknown as bigint);
      }
    });
  }

  public subscribeToUnstakedEvent(callback: (data: bigint) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'Unstaked') {
        callback(this._program.registry.createType('(String, String, u128)', message.payload)[2].toBigInt() as unknown as bigint);
      }
    });
  }

  public subscribeToWithdrawnEvent(callback: (data: bigint) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'Withdrawn') {
        callback(this._program.registry.createType('(String, String, u128)', message.payload)[2].toBigInt() as unknown as bigint);
      }
    });
  }

  public subscribeToNewTokenValueEvent(callback: (data: bigint) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'NewTokenValue') {
        callback(this._program.registry.createType('(String, String, u128)', message.payload)[2].toBigInt() as unknown as bigint);
      }
    });
  }

  public subscribeToNominationsAddedEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'NominationsAdded') {
        callback(null);
      }
    });
  }

  public subscribeToRewardsCollectedEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'RewardsCollected') {
        callback(null);
      }
    });
  }

  public subscribeToRewardsAccountChangedEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'RewardsAccountChanged') {
        callback(null);
      }
    });
  }

  public subscribeToAdminAddedEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'AdminAdded') {
        callback(null);
      }
    });
  }

  public subscribeToAdminRemovedEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'AdminRemoved') {
        callback(null);
      }
    });
  }

  public subscribeToErrorWhileGettingRewardsEvent(callback: (data: null) => void | Promise<void>): Promise<() => void> {
    return this._program.api.gearEvents.subscribeToGearEvent('UserMessageSent', ({ data: { message } }) => {;
      if (!message.source.eq(this._program.programId) || !message.destination.eq(ZERO_ADDRESS)) {
        return;
      }

      const payload = message.payload.toHex();
      if (getServiceNamePrefix(payload) === 'Ekatstake' && getFnNamePrefix(payload) === 'ErrorWhileGettingRewards') {
        callback(null);
      }
    });
  }
}