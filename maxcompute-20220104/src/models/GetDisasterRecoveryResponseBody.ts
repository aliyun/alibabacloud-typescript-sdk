// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataAzStatusDetailValue } from "./DataAzStatusDetailValue";


export class GetDisasterRecoveryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The disaster recovery status of each zone. The key is the zone identifier, and the value is the status object of the zone.
   * 
   * @example
   * {"cn-hangzhou-h":{"storageAzStatus":"inuse","computeAzStatus":"inuse"}}
   */
  azStatusDetail?: { [key: string]: DataAzStatusDetailValue };
  /**
   * @remarks
   * The creation time of the disaster recovery. This field is not returned by the current operation.
   * 
   * @example
   * 2026-12-04T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The volume of data stored in the project.
   * 
   * @example
   * 1048576
   */
  dataSize?: number;
  /**
   * @remarks
   * The creation time of the disaster recovery registration for the project. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735689600000
   */
  drCreateTime?: number;
  /**
   * @remarks
   * The storage disaster recovery status of the project. Valid values:
   * - preparing: Enabling.
   * - inuse: Enabled.
   * - shrinking: Disabling.
   * - normal: Restored to normal storage.
   * - failed: The status transition failed.
   * 
   * @example
   * inuse
   */
  drStatus?: string;
  /**
   * @remarks
   * This field is not returned by the current operation.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether disaster recovery is enabled for compute resources.
   */
  isComputeDr?: boolean;
  /**
   * @remarks
   * Specifies whether disaster recovery is enabled for resources.
   */
  isResourceDr?: boolean;
  /**
   * @remarks
   * The time when the default compute quota of the project was last switched to another zone. The value is a UNIX timestamp in milliseconds. This field is empty if no switchover time is available.
   * 
   * @example
   * 1735776000000
   */
  lastSwitchTime?: number;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The quota name. This field is not returned by the current operation.
   * 
   * @example
   * quota-demo
   */
  quotaNickname?: string;
  /**
   * @remarks
   * The region. This field is not returned by the current operation.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The running status. This field is not returned by the current operation.
   * 
   * @example
   * inuse
   */
  status?: string;
  /**
   * @remarks
   * The number of tables recorded in the disaster recovery metadata.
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
      azStatusDetail: { 'type': 'map', 'keyType': 'string', 'valueType': DataAzStatusDetailValue },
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

export class GetDisasterRecoveryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The disaster recovery details of the specified project. This field is empty if no disaster recovery registration records exist.
   */
  data?: GetDisasterRecoveryResponseBodyData;
  /**
   * @remarks
   * The error code. This field is empty if the query is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is empty if the query is successful.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the response body. This field is empty if the query is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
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
      data: GetDisasterRecoveryResponseBodyData,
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

