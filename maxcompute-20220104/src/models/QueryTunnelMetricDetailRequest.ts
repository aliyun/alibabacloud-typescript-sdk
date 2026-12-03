// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTunnelMetricDetailRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort in ascending order.
   * 
   * @example
   * false
   */
  ascOrder?: boolean;
  /**
   * @remarks
   * The list of error codes.
   */
  codeList?: number[];
  /**
   * @remarks
   * The list of grouping criteria.
   */
  groupList?: string[];
  /**
   * @remarks
   * The maximum number of query results to return. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  limit?: number;
  /**
   * @remarks
   * The list of operation types.
   */
  operationList?: string[];
  /**
   * @remarks
   * The sort column.
   * 
   * @example
   * maxValue
   */
  orderColumn?: string;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * project_a
   */
  project?: string;
  /**
   * @remarks
   * The nickname of the Tunnel level-2 quota.
   * 
   * The nickname of a shared quota is default.
   * 
   * The nickname of an exclusive quota is in the format of quotaNickname#subQuotaNickname.
   * 
   * @example
   * quota_A
   */
  quotaNickname?: string;
  /**
   * @remarks
   * The list of table names.
   * 
   * Tables belong to a project. Therefore, if tableList is not empty, project cannot be empty.
   */
  tableList?: string[];
  /**
   * @remarks
   * The end time of the query time range. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1735536322
   */
  endTime?: number;
  /**
   * @remarks
   * The start time of the query time range. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1735534322
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      ascOrder: 'ascOrder',
      codeList: 'codeList',
      groupList: 'groupList',
      limit: 'limit',
      operationList: 'operationList',
      orderColumn: 'orderColumn',
      project: 'project',
      quotaNickname: 'quotaNickname',
      tableList: 'tableList',
      endTime: 'endTime',
      startTime: 'startTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ascOrder: 'boolean',
      codeList: { 'type': 'array', 'itemType': 'number' },
      groupList: { 'type': 'array', 'itemType': 'string' },
      limit: 'number',
      operationList: { 'type': 'array', 'itemType': 'string' },
      orderColumn: 'string',
      project: 'string',
      quotaNickname: 'string',
      tableList: { 'type': 'array', 'itemType': 'string' },
      endTime: 'number',
      startTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.codeList)) {
      $dara.Model.validateArray(this.codeList);
    }
    if(Array.isArray(this.groupList)) {
      $dara.Model.validateArray(this.groupList);
    }
    if(Array.isArray(this.operationList)) {
      $dara.Model.validateArray(this.operationList);
    }
    if(Array.isArray(this.tableList)) {
      $dara.Model.validateArray(this.tableList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

