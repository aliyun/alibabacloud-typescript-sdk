// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRestoreJobsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of restoration tasks returned on the current page.
   * 
   * @example
   * 2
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
   * The number of restoration tasks to return per page in a paging query. Default value: **10**, which indicates that 10 restoration tasks are displayed on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of restoration tasks returned.
   * 
   * @example
   * 69
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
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

export class DescribeRestoreJobsResponseBodyRestoreJobs extends $dara.Model {
  /**
   * @remarks
   * The size of the backup file. Unit: bytes.
   * 
   * @example
   * 20
   */
  actualBytes?: number;
  /**
   * @remarks
   * The total amount of data that is successfully restored. Unit: bytes.
   * 
   * @example
   * 20
   */
  bytesDone?: number;
  /**
   * @remarks
   * The total amount of data to be restored. Unit: bytes.
   * 
   * @example
   * 20
   */
  bytesTotal?: number;
  /**
   * @remarks
   * The ID of the client for the restoration task.
   * 
   * @example
   * c-000frxwusjauhp9ajpu6
   */
  clientId?: string;
  /**
   * @remarks
   * The timestamp when the restoration task was completed. Unit: milliseconds.
   * 
   * @example
   * 1583289054000
   */
  completeTime?: number;
  /**
   * @remarks
   * The timestamp when the restoration task was created. Unit: milliseconds.
   * 
   * @example
   * 1583289052000
   */
  createdTime?: number;
  /**
   * @remarks
   * The duration of the restoration task. Unit: seconds.
   * 
   * @example
   * 100
   */
  duration?: number;
  /**
   * @remarks
   * The number of restoration tasks that reported errors.
   * 
   * @example
   * 0
   */
  errorCount?: number;
  /**
   * @remarks
   * The name of the CSV file that contains the list of files that failed to be restored.
   * 
   * @example
   * s-000f4wxm8f7gur6g2otm.csv
   */
  errorFile?: string;
  /**
   * @remarks
   * The URL used to download the CSV file that contains the failed restoration tasks.
   * 
   * @example
   * ["/home/user"]
   */
  errorFileUrl?: string;
  /**
   * @remarks
   * The error code of the restoration task.
   * 
   * @example
   * NONE
   */
  errorType?: string;
  /**
   * @remarks
   * The estimated completion timestamp of the ongoing restoration task. Unit: seconds.
   * 
   * @example
   * 1583299054
   */
  eta?: number;
  /**
   * @remarks
   * The directories excluded from the restored files. These directories are specified when the anti-ransomware protection policy is created and represent the directories that do not need to be protected.
   * 
   * @example
   * ["/home/user"]
   */
  excludes?: string;
  /**
   * @remarks
   * The exit code of the restoration task.
   * 
   * @example
   * 0
   */
  exitCode?: string;
  /**
   * @remarks
   * The time when the restoration task was created.
   * 
   * @example
   * 2021-04-25T19:11Z
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the restoration task was updated.
   * 
   * @example
   * 2021-04-25T19:11Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The original directory of the restored files. This directory is specified when the anti-ransomware protection policy is created and represents the directory to be protected.
   * 
   * @example
   * ["/root/disk-uuid-test","/root/install.sh"]
   */
  includes?: string;
  /**
   * @remarks
   * The instance ID of the server whose data needs to be restored.
   * 
   * @example
   * i-bp12xnvdax6307gw****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the server whose data needs to be restored.
   * 
   * @example
   * win2012-01
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server whose data is restored.
   * 
   * @example
   * 1.1.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The internal IP address of the server whose data needs to be restored.
   * 
   * @example
   * 2.1.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The number of files that are successfully restored.
   * 
   * @example
   * 0
   */
  itemsDone?: number;
  /**
   * @remarks
   * The total number of files to be restored.
   * 
   * @example
   * 0
   */
  itemsTotal?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The progress percentage of the restoration task.
   * 
   * @example
   * 100
   */
  percentage?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0ED92280-4363-57D3-A4D3-4D3FBC99B29F
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the restoration task.
   * 
   * @example
   * r-000gmcypy5dyf9ey3uv7
   */
  restoreId?: string;
  /**
   * @remarks
   * The name of the restoration task.
   * 
   * @example
   * Restore
   */
  restoreName?: string;
  /**
   * @remarks
   * The type of the restored file. Valid values:
   * 
   * - **ECS_FILE**: Files from Elastic Compute Service (ECS) servers.
   * 
   * - **FILE**: Files from local servers.
   * 
   * @example
   * ECS_FILE
   */
  restoreType?: string;
  /**
   * @remarks
   * The hash value of the snapshot that stores the backup data when the server data is backed up.
   * 
   * @example
   * a3992de83f529b844135fe795d949181735a7d20e0ac8539485c61b7983e618f
   */
  snapshotHash?: string;
  /**
   * @remarks
   * The ID of the snapshot that stores the backup data when the server data is backed up.
   * 
   * @example
   * s-000gmcypy5dy54e39yny
   */
  snapshotId?: string;
  /**
   * @remarks
   * The restoration version of the server data, which is the backup version.
   * 
   * @example
   * 2020-03-03 18:00
   */
  snapshotVersion?: string;
  /**
   * @remarks
   * The restored content.
   * 
   * @example
   * ["/home/admin","\\\\servername\\sharename"]
   */
  source?: string;
  /**
   * @remarks
   * The ID of the anti-ransomware client that generated the backup data.
   * 
   * @example
   * c-000gmcypy5dyf9ey3uv7
   */
  sourceClientId?: string;
  /**
   * @remarks
   * The data restoration speed. Unit: bytes/s.
   * 
   * @example
   * 25766558
   */
  speed?: number;
  /**
   * @remarks
   * The status of the data backup. Valid values:
   * 
   * - **RUNNING**: The restoration task is running.
   * 
   * - **COMPLETE**: The restoration task is completed.
   * 
   * - **FAILED**: The restoration task failed.
   * 
   * - **CANCELING**: The restoration task is being canceled.
   * 
   * - **CANCELED**: The restoration task is canceled.
   * 
   * - **PARTIAL_COMPLETE**: The restoration task is partially completed.
   * 
   * - **CREATED**: The restoration task is created but not started.
   * 
   * - **EXPIRED**: The restoration task is not updated.
   * 
   * - **QUEUED**: The restoration task is queued for startup.
   * 
   * - **CLIENT_DELETED**: The anti-ransomware client is deleted, and the task failed.
   * 
   * @example
   * COMPLETE
   */
  status?: string;
  /**
   * @remarks
   * The destination folder where the backup data is stored. After the restoration task is created, the backup data is restored to this folder.
   * 
   * @example
   * /home
   */
  target?: string;
  /**
   * @remarks
   * The timestamp when the backup task was last updated. Unit: milliseconds.
   * 
   * @example
   * 1583289054000
   */
  updatedTime?: number;
  /**
   * @remarks
   * The UUID of the server whose backup data needs to be restored.
   * 
   * @example
   * 6E3DABB6-3F6A-40DB-9492-2C8B59C****
   */
  uuid?: string;
  /**
   * @remarks
   * The ID of the vault where the backup data is stored.
   * 
   * @example
   * v-000b0v0jqzmse2yz06zw
   */
  vaultId?: string;
  /**
   * @remarks
   * The region ID of the backup vault.
   * 
   * @example
   * cn-hangzhou
   */
  vaultRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      actualBytes: 'ActualBytes',
      bytesDone: 'BytesDone',
      bytesTotal: 'BytesTotal',
      clientId: 'ClientId',
      completeTime: 'CompleteTime',
      createdTime: 'CreatedTime',
      duration: 'Duration',
      errorCount: 'ErrorCount',
      errorFile: 'ErrorFile',
      errorFileUrl: 'ErrorFileUrl',
      errorType: 'ErrorType',
      eta: 'Eta',
      excludes: 'Excludes',
      exitCode: 'ExitCode',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      includes: 'Includes',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      itemsDone: 'ItemsDone',
      itemsTotal: 'ItemsTotal',
      message: 'Message',
      percentage: 'Percentage',
      requestId: 'RequestId',
      restoreId: 'RestoreId',
      restoreName: 'RestoreName',
      restoreType: 'RestoreType',
      snapshotHash: 'SnapshotHash',
      snapshotId: 'SnapshotId',
      snapshotVersion: 'SnapshotVersion',
      source: 'Source',
      sourceClientId: 'SourceClientId',
      speed: 'Speed',
      status: 'Status',
      target: 'Target',
      updatedTime: 'UpdatedTime',
      uuid: 'Uuid',
      vaultId: 'VaultId',
      vaultRegionId: 'VaultRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualBytes: 'number',
      bytesDone: 'number',
      bytesTotal: 'number',
      clientId: 'string',
      completeTime: 'number',
      createdTime: 'number',
      duration: 'number',
      errorCount: 'number',
      errorFile: 'string',
      errorFileUrl: 'string',
      errorType: 'string',
      eta: 'number',
      excludes: 'string',
      exitCode: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      includes: 'string',
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      itemsDone: 'number',
      itemsTotal: 'number',
      message: 'string',
      percentage: 'number',
      requestId: 'string',
      restoreId: 'string',
      restoreName: 'string',
      restoreType: 'string',
      snapshotHash: 'string',
      snapshotId: 'string',
      snapshotVersion: 'string',
      source: 'string',
      sourceClientId: 'string',
      speed: 'number',
      status: 'string',
      target: 'string',
      updatedTime: 'number',
      uuid: 'string',
      vaultId: 'string',
      vaultRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRestoreJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeRestoreJobsResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0ED92280-4363-57D3-A4D3-4D3FBC99B29F
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the restoration tasks.
   */
  restoreJobs?: DescribeRestoreJobsResponseBodyRestoreJobs[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      restoreJobs: 'RestoreJobs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeRestoreJobsResponseBodyPageInfo,
      requestId: 'string',
      restoreJobs: { 'type': 'array', 'itemType': DescribeRestoreJobsResponseBodyRestoreJobs },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.restoreJobs)) {
      $dara.Model.validateArray(this.restoreJobs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

