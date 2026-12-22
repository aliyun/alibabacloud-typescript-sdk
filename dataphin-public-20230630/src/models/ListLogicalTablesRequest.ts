// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLogicalTablesRequestQuery extends $dara.Model {
  /**
   * @remarks
   * Optional. Pass an array of positive integer IDs for data domains to retain only tables in the selected data domains. If omitted or set to [], no data domain filtering is applied.
   */
  dataDomainIds?: number[];
  /**
   * @remarks
   * Optional. Pass an array of development statuses. Valid values: DRAFT (draft), DEVELOPING (developing), SUBMITTING (submitting), and SUBMITTED (submitted). Example: ["DRAFT","DEVELOPING"]. If omitted or set to [], no status restriction is applied.
   */
  devStatuses?: string[];
  /**
   * @remarks
   * Optional. Enter a part of the English or Chinese name for fuzzy match. If omitted or only blank spaces are passed, no name filtering is applied.
   * 
   * @example
   * c21c3ac0a
   */
  keyword?: string;
  /**
   * @remarks
   * Optional. The page number, starting from 1. Default value: 1. Increment Page by 1 for each subsequent page while keeping other filter conditions unchanged.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * Optional. The number of entries per page. Default value: 20. Both Page and PageSize must be positive integers, and their product must not exceed 2147483647.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * Optional. Pass an array of period type strings. Valid values: DAY (day), HOUR (hour), and MINUTE (minute). Example: ["DAY","HOUR"]. If omitted or set to [], no period type filtering is applied.
   */
  periodTypes?: string[];
  /**
   * @remarks
   * Optional. Pass an array of subtype strings. For DIM, valid values are NORMAL_DIM (normal), ENUM_DIM (enumeration), and VIRTUAL_DIM (virtual). For FACT, valid values are TRANSACTION_FACT (transaction), SNAPSHOT_FACT (snapshot), and ACCUMULATING_FACT (accumulating). If TableType is specified at the same time, all elements must belong to that type. If omitted or set to [], no subtype filtering is applied. Filtering by hierarchy dimension is not supported.
   */
  subTypes?: string[];
  /**
   * @remarks
   * Optional. Set to DIM to query dimension tables, or FACT to query fact tables. If omitted, both types of tables are returned. Pass enum names in uppercase.
   * 
   * @example
   * DIM
   */
  tableType?: string;
  static names(): { [key: string]: string } {
    return {
      dataDomainIds: 'DataDomainIds',
      devStatuses: 'DevStatuses',
      keyword: 'Keyword',
      page: 'Page',
      pageSize: 'PageSize',
      periodTypes: 'PeriodTypes',
      subTypes: 'SubTypes',
      tableType: 'TableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDomainIds: { 'type': 'array', 'itemType': 'number' },
      devStatuses: { 'type': 'array', 'itemType': 'string' },
      keyword: 'string',
      page: 'number',
      pageSize: 'number',
      periodTypes: { 'type': 'array', 'itemType': 'string' },
      subTypes: { 'type': 'array', 'itemType': 'string' },
      tableType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataDomainIds)) {
      $dara.Model.validateArray(this.dataDomainIds);
    }
    if(Array.isArray(this.devStatuses)) {
      $dara.Model.validateArray(this.devStatuses);
    }
    if(Array.isArray(this.periodTypes)) {
      $dara.Model.validateArray(this.periodTypes);
    }
    if(Array.isArray(this.subTypes)) {
      $dara.Model.validateArray(this.subTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLogicalTablesRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. Default value: PROD. In basic mode, only PROD (production environment) is used. In standard mode, you can select DEV (development environment) or PROD (production environment). Use the same environment for list and detail queries.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The ID of the target project that you have view permissions for. Reuse this ID when querying details.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. Pass pagination and filter conditions as a JSON object. If omitted, the first page is queried with 20 entries per page. Example: {"TableType":"FACT","SubTypes":["TRANSACTION_FACT"],"Page":1,"PageSize":20}.
   */
  query?: ListLogicalTablesRequestQuery;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      query: ListLogicalTablesRequestQuery,
    };
  }

  validate() {
    if(this.query && typeof (this.query as any).validate === 'function') {
      (this.query as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

