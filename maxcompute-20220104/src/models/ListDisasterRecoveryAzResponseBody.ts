// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZonesStatus extends $dara.Model {
  /**
   * @remarks
   * The compute disaster recovery status. A value of inuse is returned for the zone where the source cluster resides, and a value of reserved is returned for the zone where the disaster recovery cluster resides. This value is not set for other zones.
   * 
   * @example
   * inuse
   */
  computeAzStatus?: string;
  /**
   * @remarks
   * The storage disaster recovery status. preparing indicates that preparation is in progress, and ready indicates that the zone is ready.
   * 
   * @example
   * ready
   */
  storageAzStatus?: string;
  static names(): { [key: string]: string } {
    return {
      computeAzStatus: 'computeAzStatus',
      storageAzStatus: 'storageAzStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeAzStatus: 'string',
      storageAzStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZones extends $dara.Model {
  /**
   * @remarks
   * The ID of the zone corresponding to this entry.
   * 
   * @example
   * cn-hangzhou-h
   */
  availableZone?: string;
  /**
   * @remarks
   * The amount of data stored in the project. Entries for different zones of the same project return the same project statistics.
   * 
   * @example
   * 1048576
   */
  dataSize?: number;
  /**
   * @remarks
   * This field is not returned by the current API operation.
   * 
   * @example
   * 1
   */
  id?: number;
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
   * The minimum number of compute units (CUs) for this compute quota.
   * 
   * @example
   * 16
   */
  quota?: number;
  /**
   * @remarks
   * The name of the parent quota to which the default compute quota of the project belongs.
   * 
   * @example
   * demo_parent_quota
   */
  quotaName?: string;
  /**
   * @remarks
   * The alias of the default compute quota for the project.
   * 
   * @example
   * demo_quota
   */
  quotaNickname?: string;
  /**
   * @remarks
   * The region. This field is not returned by the current API operation.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the source compute cluster.
   * 
   * @example
   * demo_cluster
   */
  srcCluster?: string;
  /**
   * @remarks
   * The status of the disaster recovery zone.
   */
  status?: ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZonesStatus;
  /**
   * @remarks
   * The time when the server generated the status entry for this zone. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735689600000
   */
  statusModifiedTime?: number;
  /**
   * @remarks
   * The number of project tables recorded in the disaster recovery metadata. Entries for different zones of the same project return the same project statistics.
   * 
   * @example
   * 12
   */
  tableCnt?: number;
  static names(): { [key: string]: string } {
    return {
      availableZone: 'availableZone',
      dataSize: 'dataSize',
      id: 'id',
      projectName: 'projectName',
      quota: 'quota',
      quotaName: 'quotaName',
      quotaNickname: 'quotaNickname',
      region: 'region',
      srcCluster: 'srcCluster',
      status: 'status',
      statusModifiedTime: 'statusModifiedTime',
      tableCnt: 'tableCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableZone: 'string',
      dataSize: 'number',
      id: 'number',
      projectName: 'string',
      quota: 'number',
      quotaName: 'string',
      quotaNickname: 'string',
      region: 'string',
      srcCluster: 'string',
      status: ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZonesStatus,
      statusModifiedTime: 'number',
      tableCnt: 'number',
    };
  }

  validate() {
    if(this.status && typeof (this.status as any).validate === 'function') {
      (this.status as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryAzResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of zone-disaster recovery zones configured for the project. Each element corresponds to a zone. This field is omitted in the response if the project has no disaster recovery registration records or if no compute disaster recovery quota is matched.
   */
  disasterRecoveriesAvailableZones?: ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZones[];
  static names(): { [key: string]: string } {
    return {
      disasterRecoveriesAvailableZones: 'disasterRecoveriesAvailableZones',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disasterRecoveriesAvailableZones: { 'type': 'array', 'itemType': ListDisasterRecoveryAzResponseBodyDataDisasterRecoveriesAvailableZones },
    };
  }

  validate() {
    if(Array.isArray(this.disasterRecoveriesAvailableZones)) {
      $dara.Model.validateArray(this.disasterRecoveriesAvailableZones);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryAzResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query result of the zone-disaster recovery zones for the project.
   */
  data?: ListDisasterRecoveryAzResponseBodyData;
  /**
   * @remarks
   * The error code. This parameter is empty if the query is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is empty if the query is successful.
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
      data: ListDisasterRecoveryAzResponseBodyData,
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

