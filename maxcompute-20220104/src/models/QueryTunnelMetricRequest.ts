// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTunnelMetricRequest extends $dara.Model {
  /**
   * @remarks
   * The list of HTTP status codes of the requests.
   */
  codeList?: number[];
  /**
   * @remarks
   * The list of grouping criteria.
   */
  groupList?: string[];
  /**
   * @remarks
   * The list of operation types.
   */
  operationList?: string[];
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
   * default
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
   * The limit on the number of data records.
   * 
   * This parameter takes effect when the grouping criterion includes table or ip.
   * 
   * Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  topN?: number;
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
  /**
   * @remarks
   * The data aggregation strategy. Default value: max.
   * 
   * The data collection frequency is 1 minute. When the query time range is large, the adaptive step size for data display exceeds 1 minute, and the metrics are aggregated. This parameter specifies the data aggregation logic.
   * 
   * @example
   * max
   */
  strategy?: string;
  static names(): { [key: string]: string } {
    return {
      codeList: 'codeList',
      groupList: 'groupList',
      operationList: 'operationList',
      project: 'project',
      quotaNickname: 'quotaNickname',
      tableList: 'tableList',
      topN: 'topN',
      endTime: 'endTime',
      startTime: 'startTime',
      strategy: 'strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeList: { 'type': 'array', 'itemType': 'number' },
      groupList: { 'type': 'array', 'itemType': 'string' },
      operationList: { 'type': 'array', 'itemType': 'string' },
      project: 'string',
      quotaNickname: 'string',
      tableList: { 'type': 'array', 'itemType': 'string' },
      topN: 'number',
      endTime: 'number',
      startTime: 'number',
      strategy: 'string',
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

