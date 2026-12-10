// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisasterRecoveryPartitionsResponseBodyDataDisasterRecoveriesPartitions extends $dara.Model {
  /**
   * @remarks
   * The key is the zone ID and the value is the disaster recovery readiness status of the partition. The same value is returned for the same partition across all configured zones. An empty object is returned if no zone is configured.
   * 
   * @example
   * {"cn-hangzhou-h":100.0,"cn-hangzhou-i":100.0}
   */
  azStatus?: { [key: string]: number };
  /**
   * @remarks
   * The logical data size of the partition, in bytes.
   * 
   * @example
   * 1048576
   */
  dataSize?: number;
  /**
   * @remarks
   * This parameter is not returned by the current API operation.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * The last modified time of the partition, represented as a UNIX timestamp in milliseconds. 0 is returned if the modification time is unavailable.
   * 
   * @example
   * 1735689600000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The name of the partition.
   * 
   * @example
   * ds=20250101
   */
  partitionName?: string;
  /**
   * @remarks
   * The name of the project to which the partition belongs.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * This parameter is not returned by the current API operation.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the schema to which the partition belongs.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The name of the table to which the partition belongs.
   * 
   * @example
   * sales_detail
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      azStatus: 'azStatus',
      dataSize: 'dataSize',
      id: 'id',
      lastModifiedTime: 'lastModifiedTime',
      partitionName: 'partitionName',
      projectName: 'projectName',
      region: 'region',
      schemaName: 'schemaName',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      azStatus: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      dataSize: 'number',
      id: 'number',
      lastModifiedTime: 'number',
      partitionName: 'string',
      projectName: 'string',
      region: 'string',
      schemaName: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(this.azStatus) {
      $dara.Model.validateMap(this.azStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryPartitionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of partitions on the current page. If there are no records on the current page, the list is [] and the pagination fields are omitted in the response.
   * 
   * @example
   * []
   */
  disasterRecoveriesPartitions?: ListDisasterRecoveryPartitionsResponseBodyDataDisasterRecoveriesPartitions[];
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
   * The actual page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of partitions that meet the filtering conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      disasterRecoveriesPartitions: 'disasterRecoveriesPartitions',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disasterRecoveriesPartitions: { 'type': 'array', 'itemType': ListDisasterRecoveryPartitionsResponseBodyDataDisasterRecoveriesPartitions },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.disasterRecoveriesPartitions)) {
      $dara.Model.validateArray(this.disasterRecoveriesPartitions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryPartitionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results of zone-disaster recovery partitions for the project and table.
   */
  data?: ListDisasterRecoveryPartitionsResponseBodyData;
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
   * The status code in the response body. This parameter is empty if the query is successful.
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
      data: ListDisasterRecoveryPartitionsResponseBodyData,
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

