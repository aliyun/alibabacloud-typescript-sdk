// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ShardingPolicyShardGroup extends $dara.Model {
  /**
   * @remarks
   * The number of ShardGroups. The value must be a power of 2 and must be less than the number of shards. The value is typically in the range of 4 to 32.
   * 
   * This parameter is required.
   * 
   * @example
   * 8
   */
  groupCount?: number;
  /**
   * @remarks
   * The keys used to calculate hashes. The keys are case-sensitive and order-sensitive. The keys must be unique.
   * 
   * This parameter is required.
   */
  keys?: string[];
  static names(): { [key: string]: string } {
    return {
      groupCount: 'groupCount',
      keys: 'keys',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupCount: 'number',
      keys: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.keys)) {
      $dara.Model.validateArray(this.keys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ShardingPolicyShardHash extends $dara.Model {
  /**
   * @remarks
   * The keys used to calculate hashes. The keys are case-sensitive and order-sensitive. The keys must be unique.
   * 
   * This parameter is required.
   */
  keys?: string[];
  /**
   * @remarks
   * The number of hash retries. If a write fails, the system switches to another hash value to retry the write. Valid values: 1, 2, and 4. The value 1 indicates no retry. The value 2 indicates a maximum of one retry. The value 4 indicates a maximum of three retries.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  maxHashCount?: number;
  static names(): { [key: string]: string } {
    return {
      keys: 'keys',
      maxHashCount: 'maxHashCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keys: { 'type': 'array', 'itemType': 'string' },
      maxHashCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.keys)) {
      $dara.Model.validateArray(this.keys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ShardingPolicy extends $dara.Model {
  /**
   * @remarks
   * The enablement status. Default value: true. If you set the value to false, the shardingPolicy feature is disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The effective period of the query. The value is a UNIX timestamp.
   * 
   * @example
   * 1764659409
   */
  queryActiveTime?: number;
  /**
   * @remarks
   * The ShardGroup configuration. The hash range of the entire Logstore is evenly split into multiple ShardGroups of the same size. The system calculates the first-level hash of the data to be written and writes the data to the corresponding ShardGroup.
   */
  shardGroup?: ShardingPolicyShardGroup;
  /**
   * @remarks
   * The ShardHash configuration. This configuration is the second-level hash and is used to select a shard within a ShardGroup for writing.
   */
  shardHash?: ShardingPolicyShardHash;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      queryActiveTime: 'queryActiveTime',
      shardGroup: 'shardGroup',
      shardHash: 'shardHash',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      queryActiveTime: 'number',
      shardGroup: ShardingPolicyShardGroup,
      shardHash: ShardingPolicyShardHash,
    };
  }

  validate() {
    if(this.shardGroup && typeof (this.shardGroup as any).validate === 'function') {
      (this.shardGroup as any).validate();
    }
    if(this.shardHash && typeof (this.shardHash as any).validate === 'function') {
      (this.shardHash as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

