// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDiskPoolsResponseBodyDiskPools extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID.
   * 
   * @example
   * 1295858888******
   */
  aliUid?: string;
  /**
   * @remarks
   * The automatic expansion policy.
   * 
   * @example
   * {}
   */
  autoResizePolicy?: string;
  /**
   * @remarks
   * The performance density, which is the throughput provisioned per GiB.
   * 
   * @example
   * 0.1
   */
  bpsPerGb?: number;
  /**
   * @remarks
   * The capacity of the DiskPool in GiB.
   * 
   * @example
   * 10240
   */
  capacityGb?: number;
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1797584227
   */
  createAt?: number;
  /**
   * @remarks
   * The release timestamp.
   * 
   * @example
   * 1797584227
   */
  deleteAt?: number;
  /**
   * @remarks
   * The number of created cloud disks.
   * 
   * @example
   * 1
   */
  deviceCreatedCount?: number;
  /**
   * @remarks
   * The total capacity of the created cloud disks.
   * 
   * @example
   * 1024
   */
  deviceCreatedSizeGb?: number;
  /**
   * @remarks
   * Currently unused.
   * 
   * @example
   * 0
   */
  deviceUsedSizeBytes?: number;
  /**
   * @remarks
   * The cloud disk category. Valid values:
   * 
   * cloud_agentic_disk: Agentic Disk.
   * 
   * @example
   * cloud_agentic_disk
   */
  diskCategory?: string;
  /**
   * @remarks
   * The ID of the DiskPool instance.
   * 
   * @example
   * dp-xxxx
   */
  diskPoolId?: string;
  /**
   * @remarks
   * The name of the DiskPool.
   * 
   * @example
   * test
   */
  diskPoolName?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic capacity expansion. Default value: true.
   * 
   * @example
   * true
   */
  enableAutoExpand?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic scale-in for the cluster. Default value: false. This parameter cannot be modified.
   * 
   * @example
   * false
   */
  enableAutoShrink?: boolean;
  /**
   * @remarks
   * The timestamp of the last expansion.
   * 
   * @example
   * 1797584227
   */
  lastResizeAt?: number;
  /**
   * @remarks
   * The modification timestamp.
   * 
   * @example
   * 1797584227
   */
  modifyAt?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the DiskPool.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The DiskPool type. Valid values:
   * 
   * Standard: Basic. Default value: Standard.
   * 
   * @example
   * Standard
   */
  type?: string;
  /**
   * @remarks
   * The timestamp of the type change.
   * 
   * @example
   * 1797584227
   */
  typeChangedAt?: number;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-shanghai-f
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      autoResizePolicy: 'AutoResizePolicy',
      bpsPerGb: 'BpsPerGb',
      capacityGb: 'CapacityGb',
      createAt: 'CreateAt',
      deleteAt: 'DeleteAt',
      deviceCreatedCount: 'DeviceCreatedCount',
      deviceCreatedSizeGb: 'DeviceCreatedSizeGb',
      deviceUsedSizeBytes: 'DeviceUsedSizeBytes',
      diskCategory: 'DiskCategory',
      diskPoolId: 'DiskPoolId',
      diskPoolName: 'DiskPoolName',
      enableAutoExpand: 'EnableAutoExpand',
      enableAutoShrink: 'EnableAutoShrink',
      lastResizeAt: 'LastResizeAt',
      modifyAt: 'ModifyAt',
      regionId: 'RegionId',
      status: 'Status',
      type: 'Type',
      typeChangedAt: 'TypeChangedAt',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'string',
      autoResizePolicy: 'string',
      bpsPerGb: 'number',
      capacityGb: 'number',
      createAt: 'number',
      deleteAt: 'number',
      deviceCreatedCount: 'number',
      deviceCreatedSizeGb: 'number',
      deviceUsedSizeBytes: 'number',
      diskCategory: 'string',
      diskPoolId: 'string',
      diskPoolName: 'string',
      enableAutoExpand: 'boolean',
      enableAutoShrink: 'boolean',
      lastResizeAt: 'number',
      modifyAt: 'number',
      regionId: 'string',
      status: 'string',
      type: 'string',
      typeChangedAt: 'number',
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

export class ListDiskPoolsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of DiskPool instances.
   * 
   * @example
   * []
   */
  diskPools?: ListDiskPoolsResponseBodyDiskPools[];
  /**
   * @remarks
   * The maximum number of results returned for the current request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken value returned by the previous API call.
   * 
   * @example
   * NextToken
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the API call is successful.
   * 
   * @example
   * AAA478A0-BEE6-1D42-BEB6-A9CFEAD6****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      diskPools: 'DiskPools',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskPools: { 'type': 'array', 'itemType': ListDiskPoolsResponseBodyDiskPools },
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.diskPools)) {
      $dara.Model.validateArray(this.diskPools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

