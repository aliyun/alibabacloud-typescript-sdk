// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSnapshotsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of backup snapshot entries returned on the current page.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The current page number in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The token used to query the next page.
   * 
   * @example
   * CAESGgoSChAKDGNvbXBsZXRlVGltZRABCgQiAggAGAAiQAoJAGYXFWIAAAAACjMDLgAAADFTNzMyZDMwMzAzMDM1Mzc3Njc4MzA2ODY5NmI2YTY1Nzg2NTcxNjE2NDc4****
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of backup snapshot entries returned per page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of backup snapshot entries returned.
   * 
   * @example
   * 149
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      nextToken: 'string',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSnapshotsResponseBodySnapshots extends $dara.Model {
  /**
   * @remarks
   * The actual data size of the snapshot after deduplication. Unit: bytes.
   * 
   * @example
   * 686188****
   */
  actualBytes?: number;
  /**
   * @remarks
   * The actual number of items in the snapshot.
   * 
   * > This parameter is available only for file backups.
   * 
   * @example
   * 123
   */
  actualItems?: number;
  /**
   * @remarks
   * The data size of the incremental backup. Unit: bytes.
   * 
   * @example
   * 800
   */
  bytesDone?: number;
  /**
   * @remarks
   * The total data size of the data source. Unit: bytes.
   * 
   * @example
   * 3484541815****
   */
  bytesTotal?: number;
  /**
   * @remarks
   * The ID of the backup client. This parameter is valid only when the **SourceType** parameter is set to **ECS_FILE**.
   * 
   * @example
   * c-000dbefaw9f7gnbw****
   */
  clientId?: string;
  /**
   * @remarks
   * The version number of the anti-ransomware client.
   * 
   * @example
   * 2.10.0
   */
  clientVersion?: string;
  /**
   * @remarks
   * The time when the backup snapshot was created. The value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1646793988
   */
  createdTime?: number;
  /**
   * @remarks
   * The file that records backup failure information, including information about partially completed backups.
   * 
   * @example
   * s-0008ndhgrflh55i5****.csv
   */
  errorFile?: string;
  /**
   * @remarks
   * The expiration timestamp of the snapshot. Unit: milliseconds.
   * 
   * @example
   * 1799132915000
   */
  expireTime?: number;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-2ze78zfakirgh1yl****
   */
  instanceId?: string;
  /**
   * @remarks
   * The number of backed-up items.
   * 
   * > This parameter is available only for file backups.
   * 
   * @example
   * 6
   */
  itemsDone?: number;
  /**
   * @remarks
   * The total number of items in the data source.
   * 
   * > This parameter is available only for file backups.
   * 
   * @example
   * 7
   */
  itemsTotal?: number;
  /**
   * @remarks
   * The ID of the backup task.
   * 
   * @example
   * job-000a2q5vg6awgo01****
   */
  jobId?: string;
  /**
   * @remarks
   * The hash value of the parent backup snapshot.
   * 
   * @example
   * a0181606689c9562f092b3190bddb8a62bb5a24784424ba2102bc7fe92ae****
   */
  parentSnapshotHash?: string;
  /**
   * @remarks
   * The path of the backed-up file. This parameter is valid only when the **SourceType** parameter is set to **ECS_FILE**.
   * 
   * @example
   * ["/home"]
   */
  path?: string;
  /**
   * @remarks
   * The paths of the backed-up files. This parameter is valid only when the **SourceType** parameter is set to **NAS**.
   */
  paths?: string[];
  /**
   * @remarks
   * The ID of the backup plan.
   * 
   * @example
   * plan-000ee8gh2ljelsnb****
   */
  planId?: string;
  /**
   * @remarks
   * The region ID of the backup service.
   * 
   * @example
   * us-east-1
   */
  regionId?: string;
  /**
   * @remarks
   * The retention period of the backup snapshot. Unit: days.
   * 
   * @example
   * 7
   */
  retention?: number;
  /**
   * @remarks
   * The hash value of the snapshot.
   * 
   * @example
   * 9ee47cf12351e4ddecce8c12f4957d3946cd96fbe24cd4ab264c7200839d****
   */
  snapshotHash?: string;
  /**
   * @remarks
   * The ID of the snapshot.
   * 
   * @example
   * s-0003ahfuqpjdztsg****
   */
  snapshotId?: string;
  /**
   * @remarks
   * The type of the data source. Valid values:
   * 
   * - **ECS_FILE**: Backup snapshots of ECS files.
   * - **OSS**: Backup snapshots of Alibaba Cloud OSS.
   * - **NAS**: Backup snapshots of Alibaba Cloud NAS.
   * - **OTS_TABLE**: Backup snapshots of Alibaba Cloud Tablestore.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The status of the backup snapshot task. Valid values:
   * 
   * - **COMPLETE**: Successful.
   * - **PARTIAL_COMPLETE**: Partially successful.
   * - **FAILED**: Failed.
   * 
   * @example
   * COMPLETE
   */
  status?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * d332af48-1269-4a55-a6db-8543a80f****
   */
  uuid?: string;
  /**
   * @remarks
   * The ID of the vault that stores the backup snapshot.
   * 
   * @example
   * v-000ccok3zmw7fbzz****
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      actualBytes: 'ActualBytes',
      actualItems: 'ActualItems',
      bytesDone: 'BytesDone',
      bytesTotal: 'BytesTotal',
      clientId: 'ClientId',
      clientVersion: 'ClientVersion',
      createdTime: 'CreatedTime',
      errorFile: 'ErrorFile',
      expireTime: 'ExpireTime',
      instanceId: 'InstanceId',
      itemsDone: 'ItemsDone',
      itemsTotal: 'ItemsTotal',
      jobId: 'JobId',
      parentSnapshotHash: 'ParentSnapshotHash',
      path: 'Path',
      paths: 'Paths',
      planId: 'PlanId',
      regionId: 'RegionId',
      retention: 'Retention',
      snapshotHash: 'SnapshotHash',
      snapshotId: 'SnapshotId',
      sourceType: 'SourceType',
      status: 'Status',
      uuid: 'Uuid',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualBytes: 'number',
      actualItems: 'number',
      bytesDone: 'number',
      bytesTotal: 'number',
      clientId: 'string',
      clientVersion: 'string',
      createdTime: 'number',
      errorFile: 'string',
      expireTime: 'number',
      instanceId: 'string',
      itemsDone: 'number',
      itemsTotal: 'number',
      jobId: 'string',
      parentSnapshotHash: 'string',
      path: 'string',
      paths: { 'type': 'array', 'itemType': 'string' },
      planId: 'string',
      regionId: 'string',
      retention: 'number',
      snapshotHash: 'string',
      snapshotId: 'string',
      sourceType: 'string',
      status: 'string',
      uuid: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.paths)) {
      $dara.Model.validateArray(this.paths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSnapshotsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeSnapshotsResponseBodyPageInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A4EB8B1C-1DEC-5E18-BCD0-D1BBB393****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of snapshots.
   */
  snapshots?: DescribeSnapshotsResponseBodySnapshots[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      snapshots: 'Snapshots',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeSnapshotsResponseBodyPageInfo,
      requestId: 'string',
      snapshots: { 'type': 'array', 'itemType': DescribeSnapshotsResponseBodySnapshots },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.snapshots)) {
      $dara.Model.validateArray(this.snapshots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

