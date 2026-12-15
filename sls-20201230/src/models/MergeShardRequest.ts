// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MergeShardRequest extends $dara.Model {
  /**
   * @remarks
   * The number of shards to merge. Valid values: 2 to 16. The merge operation starts from the specified shard and merges the specified number of consecutive adjacent read/write shards. If the preceding conditions are not met, an error is reported.
   * 
   * @example
   * 2
   */
  shardCount?: number;
  static names(): { [key: string]: string } {
    return {
      shardCount: 'shardCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      shardCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

