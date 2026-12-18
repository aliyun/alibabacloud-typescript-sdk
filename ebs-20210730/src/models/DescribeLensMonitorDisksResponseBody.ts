// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLensMonitorDisksResponseBodyDiskInfosTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * tag1
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * user
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLensMonitorDisksResponseBodyDiskInfos extends $dara.Model {
  /**
   * @remarks
   * The maximum throughput for read and write operations. Unit: MB/s.
   * 
   * @example
   * 300
   */
  bps?: number;
  /**
   * @remarks
   * Specifies whether the burst feature is enabled. Valid values:
   * 
   * - true: Yes.
   * - false: No.
   * 
   * This parameter is supported only when `DiskCategory` is set to `cloud_auto`. For more information, see [ESSD AutoPL cloud disks](https://help.aliyun.com/document_detail/368372.html).
   * 
   * @example
   * true
   */
  burstingEnabled?: boolean;
  /**
   * @remarks
   * The cloud disk category. Valid values:
   * 
   * - cloud: Basic cloud disk.
   * - cloud_efficiency: Ultra disk.
   * - cloud_ssd: Standard SSD.
   * - cloud_essd: ESSD.
   * - cloud_auto: ESSD AutoPL.
   * - cloud_essd_entry: ESSD Entry.
   * 
   * @example
   * cloud_essd
   */
  diskCategory?: string;
  /**
   * @remarks
   * The cloud disk ID.
   * 
   * @example
   * d-cd401****
   */
  diskId?: string;
  /**
   * @remarks
   * The cloud disk name.
   * 
   * @example
   * disk-28c6b****
   */
  diskName?: string;
  /**
   * @remarks
   * The cloud disk status. Valid values:
   * - Available: In use.
   * - Deleted: Deleted.
   * 
   * @example
   * Available
   */
  diskStatus?: string;
  /**
   * @remarks
   * The cloud disk type. Valid values:
   * 
   * - system: System cloud disk.
   * - data: Data cloud disk.
   * 
   * @example
   * system
   */
  diskType?: string;
  /**
   * @remarks
   * The maximum number of input/output operations per second (IOPS). Unit: operations per second.
   * 
   * @example
   * 4000
   */
  iops?: number;
  /**
   * @remarks
   * The event tags of the cloud disk. Event tags display the events that occurred on the cloud disk within the last 24 hours, with a delay of up to 1 hour compared to the actual events.
   */
  lensTags?: string[];
  /**
   * @remarks
   * The performance level (PL) of the ESSD. Valid values:
   * 
   * - PL0: A single cloud disk can deliver up to 10,000 random read/write IOPS.
   * - PL1: A single cloud disk can deliver up to 50,000 random read/write IOPS.
   * - PL2: A single cloud disk can deliver up to 100,000 random read/write IOPS.
   * - PL3: A single cloud disk can deliver up to 1,000,000 random read/write IOPS.
   * 
   * @example
   * PL0
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The provisioned read and write IOPS of the ESSD AutoPL cloud disk. Valid values: 0 to min{50000, 1000 × Capacity - Baseline performance}.
   * 
   * Baseline performance = min{1,800 + 50 × Capacity, 50,000}.
   * 
   * This parameter is supported only when `DiskCategory` is set to `cloud_auto`. For more information, see [ESSD AutoPL cloud disks](https://help.aliyun.com/document_detail/368372.html).
   * 
   * @example
   * 4000
   */
  provisionedIops?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether the cloud disk is shared.
   * 
   * @example
   * true
   */
  sharingEnabled?: string;
  /**
   * @remarks
   * The size of the cloud disk. Unit: GiB.
   * 
   * @example
   * 64
   */
  size?: number;
  /**
   * @remarks
   * The tags of the cloud disk.
   */
  tags?: DescribeLensMonitorDisksResponseBodyDiskInfosTags[];
  /**
   * @remarks
   * The zone ID of the cloud disk.
   * 
   * @example
   * cn-hangzhou-j
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      bps: 'Bps',
      burstingEnabled: 'BurstingEnabled',
      diskCategory: 'DiskCategory',
      diskId: 'DiskId',
      diskName: 'DiskName',
      diskStatus: 'DiskStatus',
      diskType: 'DiskType',
      iops: 'Iops',
      lensTags: 'LensTags',
      performanceLevel: 'PerformanceLevel',
      provisionedIops: 'ProvisionedIops',
      regionId: 'RegionId',
      sharingEnabled: 'SharingEnabled',
      size: 'Size',
      tags: 'Tags',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bps: 'number',
      burstingEnabled: 'boolean',
      diskCategory: 'string',
      diskId: 'string',
      diskName: 'string',
      diskStatus: 'string',
      diskType: 'string',
      iops: 'number',
      lensTags: { 'type': 'array', 'itemType': 'string' },
      performanceLevel: 'string',
      provisionedIops: 'number',
      regionId: 'string',
      sharingEnabled: 'string',
      size: 'number',
      tags: { 'type': 'array', 'itemType': DescribeLensMonitorDisksResponseBodyDiskInfosTags },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.lensTags)) {
      $dara.Model.validateArray(this.lensTags);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeLensMonitorDisksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of cloud disk information.
   */
  diskInfos?: DescribeLensMonitorDisksResponseBodyDiskInfos[];
  /**
   * @remarks
   * The pagination token. Set the value to the NextToken value returned from the previous API call.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the API call is successful.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 6
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      diskInfos: 'DiskInfos',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskInfos: { 'type': 'array', 'itemType': DescribeLensMonitorDisksResponseBodyDiskInfos },
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.diskInfos)) {
      $dara.Model.validateArray(this.diskInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

