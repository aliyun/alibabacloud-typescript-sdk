// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBClusterShardNumberResponseBodyAvailableShardNumberList extends $dara.Model {
  /**
   * @remarks
   * The number of shards.
   * 
   * @example
   * 128
   */
  shardNumber?: number;
  static names(): { [key: string]: string } {
    return {
      shardNumber: 'ShardNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      shardNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDBClusterShardNumberResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of all supported shard counts, including the current shard count and the target shard counts to which the instance can be changed.
   */
  availableShardNumberList?: DescribeDBClusterShardNumberResponseBodyAvailableShardNumberList[];
  /**
   * @remarks
   * The target shard counts to which the instance can be changed, excluding the current shard count.
   * 
   * @example
   * [128,256,512]
   */
  availableShardNumbers?: number[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CBE843D8-964D-5EA3-9D31-822125611B6E
   */
  requestId?: string;
  /**
   * @remarks
   * The number of shards for the instance.
   * 
   * @example
   * 128
   */
  shardNumber?: number;
  static names(): { [key: string]: string } {
    return {
      availableShardNumberList: 'AvailableShardNumberList',
      availableShardNumbers: 'AvailableShardNumbers',
      requestId: 'RequestId',
      shardNumber: 'ShardNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableShardNumberList: { 'type': 'array', 'itemType': DescribeDBClusterShardNumberResponseBodyAvailableShardNumberList },
      availableShardNumbers: { 'type': 'array', 'itemType': 'number' },
      requestId: 'string',
      shardNumber: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.availableShardNumberList)) {
      $dara.Model.validateArray(this.availableShardNumberList);
    }
    if(Array.isArray(this.availableShardNumbers)) {
      $dara.Model.validateArray(this.availableShardNumbers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

