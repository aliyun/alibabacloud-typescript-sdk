// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossRegionReplicationsResponseBodyDataCrossRegionReplications extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup region for the replication task.
   * 
   * @example
   * cn-hangzhou
   */
  backupRegion?: string;
  /**
   * @remarks
   * The creation time of the replication task. The time is displayed in UTC+8 in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-12-01 09:30:00
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the cross-region replication task.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The time of the most recent backup security snapshot. The time is displayed in UTC+8 in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-12-03 16:20:00
   */
  lastBackupTime?: string;
  /**
   * @remarks
   * The name of the MaxCompute project that serves as the replication source.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The ID of the region where the source project resides.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The cross-region replication transfer volume of the task on the current day.
   * 
   * @example
   * 131072
   */
  repFlowDataSize?: number;
  /**
   * @remarks
   * The amount of data replicated in the backup region.
   * 
   * @example
   * 524288
   */
  replicatedDataSize?: number;
  /**
   * @remarks
   * The total amount of data in the source project.
   * 
   * @example
   * 1048576
   */
  totalDataSize?: number;
  /**
   * @remarks
   * The estimated cumulative cross-region replication traffic. Currently, this value is the amount of data replicated in the backup region.
   * 
   * @example
   * 524288
   */
  totalRepDataSize?: number;
  static names(): { [key: string]: string } {
    return {
      backupRegion: 'backupRegion',
      createTime: 'createTime',
      id: 'id',
      lastBackupTime: 'lastBackupTime',
      projectName: 'projectName',
      region: 'region',
      repFlowDataSize: 'repFlowDataSize',
      replicatedDataSize: 'replicatedDataSize',
      totalDataSize: 'totalDataSize',
      totalRepDataSize: 'totalRepDataSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegion: 'string',
      createTime: 'string',
      id: 'number',
      lastBackupTime: 'string',
      projectName: 'string',
      region: 'string',
      repFlowDataSize: 'number',
      replicatedDataSize: 'number',
      totalDataSize: 'number',
      totalRepDataSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossRegionReplicationsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of cross-region replication tasks on the current page. An empty list is returned if no matching tasks are found on the current page.
   */
  crossRegionReplications?: ListCrossRegionReplicationsResponseBodyDataCrossRegionReplications[];
  /**
   * @remarks
   * The page number used for the current query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The actual maximum number of entries per page used for the current query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of tasks that meet the filter conditions across all pages.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      crossRegionReplications: 'crossRegionReplications',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossRegionReplications: { 'type': 'array', 'itemType': ListCrossRegionReplicationsResponseBodyDataCrossRegionReplications },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.crossRegionReplications)) {
      $dara.Model.validateArray(this.crossRegionReplications);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossRegionReplicationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paging query results, which include the list of replication tasks on the current page and the paging information.
   */
  data?: ListCrossRegionReplicationsResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can provide this value for troubleshooting.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListCrossRegionReplicationsResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

