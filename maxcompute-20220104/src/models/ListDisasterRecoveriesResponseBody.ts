// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataDisasterRecoveriesAzStatusDetailValue } from "./DataDisasterRecoveriesAzStatusDetailValue";


export class ListDisasterRecoveriesResponseBodyDataDisasterRecoveries extends $dara.Model {
  /**
   * @remarks
   * The disaster recovery status of each zone. The key is the zone ID, and the value is the corresponding storage and compute disaster recovery status.
   * 
   * @example
   * {"cn-hangzhou-h":{"storageAzStatus":"inuse","computeAzStatus":"inuse"}}
   */
  azStatusDetail?: { [key: string]: DataDisasterRecoveriesAzStatusDetailValue };
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   * 
   * @example
   * 2026-12-04T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The amount of data stored in the project.
   * 
   * @example
   * 1048576
   */
  dataSize?: number;
  /**
   * @remarks
   * The creation time of the project disaster recovery registration, represented as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735689600000
   */
  drCreateTime?: number;
  /**
   * @remarks
   * The storage disaster recovery status. Valid values:
   * - preparing: The feature is being enabled.
   * - inuse: The feature is enabled.
   * - shrinking: The feature is being disabled.
   * - normal: Normal storage is restored.
   * - failed: The conversion failed.
   * 
   * @example
   * inuse
   */
  drStatus?: string;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   */
  isComputeDr?: boolean;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   */
  isResourceDr?: boolean;
  /**
   * @remarks
   * The time when the default compute quota of the project was last switched to another active zone, represented as a UNIX timestamp in milliseconds. This parameter is empty if there is no available time.
   * 
   * @example
   * 1735776000000
   */
  lastSwitchTime?: number;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * demo_sales_prod
   */
  projectName?: string;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   * 
   * @example
   * quota-demo
   */
  quotaNickname?: string;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * This field is not returned by the current list API operation.
   * 
   * @example
   * inuse
   */
  status?: string;
  /**
   * @remarks
   * The number of project tables recorded in the disaster recovery metadata.
   * 
   * @example
   * 12
   */
  tableCnt?: number;
  static names(): { [key: string]: string } {
    return {
      azStatusDetail: 'azStatusDetail',
      createTime: 'createTime',
      dataSize: 'dataSize',
      drCreateTime: 'drCreateTime',
      drStatus: 'drStatus',
      id: 'id',
      isComputeDr: 'isComputeDr',
      isResourceDr: 'isResourceDr',
      lastSwitchTime: 'lastSwitchTime',
      projectName: 'projectName',
      quotaNickname: 'quotaNickname',
      region: 'region',
      status: 'status',
      tableCnt: 'tableCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      azStatusDetail: { 'type': 'map', 'keyType': 'string', 'valueType': DataDisasterRecoveriesAzStatusDetailValue },
      createTime: 'string',
      dataSize: 'number',
      drCreateTime: 'number',
      drStatus: 'string',
      id: 'number',
      isComputeDr: 'boolean',
      isResourceDr: 'boolean',
      lastSwitchTime: 'number',
      projectName: 'string',
      quotaNickname: 'string',
      region: 'string',
      status: 'string',
      tableCnt: 'number',
    };
  }

  validate() {
    if(this.azStatusDetail) {
      $dara.Model.validateMap(this.azStatusDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveriesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of projects on the current page, sorted by disaster recovery registration time in descending order. An empty list is returned if no matching registration records exist.
   * 
   * @example
   * []
   */
  disasterRecoveries?: ListDisasterRecoveriesResponseBodyDataDisasterRecoveries[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The actual number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of disaster recovery registration records that meet the filtering conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      disasterRecoveries: 'disasterRecoveries',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disasterRecoveries: { 'type': 'array', 'itemType': ListDisasterRecoveriesResponseBodyDataDisasterRecoveries },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.disasterRecoveries)) {
      $dara.Model.validateArray(this.disasterRecoveries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paged query results of zone-disaster recovery projects returned by paging.
   */
  data?: ListDisasterRecoveriesResponseBodyData;
  /**
   * @remarks
   * The error code. This parameter is empty if the request is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is empty if the request is successful.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the response body. This parameter is empty if the query is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4C10A9B2-301D-4D8F-A772-7EC99C000001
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
      data: ListDisasterRecoveriesResponseBodyData,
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

