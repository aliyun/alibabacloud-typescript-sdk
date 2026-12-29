// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSnapshotWarmupRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://www.alibabacloud.com/help/en/ecs/developer-reference/how-to-ensure-idempotence).
   * 
   * @example
   * 5EC38E7D-389F-1925-ABE2-D7925A8F****
   */
  clientToken?: string;
  /**
   * @remarks
   * The maximum number of disks with lossless performance that can be concurrently created from a prefetched snapshot at a time.
   * 
   * Disks created within the specified limit have lossless data loading performance. Disks created beyond this limit do not benefit from the performance improvements provided by prefetching.
   * 
   * Valid values: 100 to 10000. The value must be a multiple of 100.
   * 
   * Default value: 100.
   * 
   * > This quota is automatically restored after it is consumed.
   * 
   * @example
   * 100
   */
  maxConcurrencyCreateDiskCount?: number;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://www.alibabacloud.com/help/en/ecs/developer-reference/api-ecs-2014-05-26-describeregions) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The validity period of snapshot prefetching. Unit: hours. The value cannot exceed the retention period of the snapshot.
   * 
   * Default value: 1.
   * 
   * @example
   * 3
   */
  retentionHours?: number;
  /**
   * @remarks
   * The snapshot ID.
   * 
   * This parameter is required.
   * 
   * @example
   * s-bp67acfmxazb4p****
   */
  snapshotId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-h
   * 
   * **if can be null:**
   * true
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      maxConcurrencyCreateDiskCount: 'MaxConcurrencyCreateDiskCount',
      regionId: 'RegionId',
      resourceOwnerId: 'ResourceOwnerId',
      retentionHours: 'RetentionHours',
      snapshotId: 'SnapshotId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      maxConcurrencyCreateDiskCount: 'number',
      regionId: 'string',
      resourceOwnerId: 'number',
      retentionHours: 'number',
      snapshotId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

