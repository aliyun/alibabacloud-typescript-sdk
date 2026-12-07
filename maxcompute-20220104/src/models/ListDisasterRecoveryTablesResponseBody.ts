// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisasterRecoveryTablesResponseBodyDataDisasterRecoveriesTables extends $dara.Model {
  /**
   * @remarks
   * The key is the zone ID, and the value is the disaster recovery coverage percentage of the table. For partitioned tables, this value is calculated based on the proportion of partitions included in the statistics that meet the disaster recovery storage conditions. For non-partitioned tables, the value is 0 or 100. The same percentage is returned for the same table across all configured zones.
   * 
   * @example
   * {"cn-hangzhou-h":75.0,"cn-hangzhou-i":75.0}
   */
  azStatus?: { [key: string]: number };
  /**
   * @remarks
   * The logical data size of the table, in bytes. For partitioned tables, this value is the sum of the data sizes of the partitions included in the statistics.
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
   * Specifies whether the table is a partitioned table.
   * 
   * @example
   * true
   */
  isPartitioned?: boolean;
  /**
   * @remarks
   * The last modification time, represented as a UNIX timestamp in milliseconds. For partitioned tables, this value is the most recent modification time among the partitions included in the statistics. If the time is missing, 0 is returned.
   * 
   * @example
   * 1735689600000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The name of the project to which the table belongs.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * This field is not returned by the current API operation.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The name of the table.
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
      isPartitioned: 'isPartitioned',
      lastModifiedTime: 'lastModifiedTime',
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
      isPartitioned: 'boolean',
      lastModifiedTime: 'number',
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

export class ListDisasterRecoveryTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of tables on the current page. If no records exist on the current page, the list is [] and the pagination fields are omitted in the response.
   * 
   * @example
   * []
   */
  disasterRecoveriesTables?: ListDisasterRecoveryTablesResponseBodyDataDisasterRecoveriesTables[];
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
   * The total number of tables that meet the filtering conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      disasterRecoveriesTables: 'disasterRecoveriesTables',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disasterRecoveriesTables: { 'type': 'array', 'itemType': ListDisasterRecoveryTablesResponseBodyDataDisasterRecoveriesTables },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.disasterRecoveriesTables)) {
      $dara.Model.validateArray(this.disasterRecoveriesTables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisasterRecoveryTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results of zone-disaster recovery tables in the project.
   */
  data?: ListDisasterRecoveryTablesResponseBodyData;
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
      data: ListDisasterRecoveryTablesResponseBodyData,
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

