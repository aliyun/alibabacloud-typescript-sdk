// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLogicalTablesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The ID of the data domain to which the table belongs. You can add it to Query.DataDomainIds to filter tables in the same data domain.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The development status of the logical table. Valid values: DRAFT (draft), DEVELOPING (developing), SUBMITTING (submitting), and SUBMITTED (submitted).
   * 
   * @example
   * SUBMITTED
   */
  devStatus?: string;
  /**
   * @remarks
   * The Chinese name of the logical table.
   * 
   * @example
   * 联调c21c3ac0an
   */
  displayName?: string;
  /**
   * @remarks
   * The logical table ID. Pass it to the ModelId parameter of GetDimTable or GetFactTable based on TableType.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the logical table.
   * 
   * @example
   * dim_c21c3ac0an
   */
  name?: string;
  /**
   * @remarks
   * The period type of the logical table. Valid values: DAY (day), HOUR (hour), and MINUTE (minute).
   * 
   * @example
   * DAY
   */
  periodType?: string;
  /**
   * @remarks
   * For DIM, valid values are NORMAL_DIM (normal), ENUM_DIM (enumeration), and VIRTUAL_DIM (virtual). For FACT, valid values are TRANSACTION_FACT (transaction), SNAPSHOT_FACT (snapshot), and ACCUMULATING_FACT (accumulating). HIERARCHY_DIM may be returned for historical hierarchy dimensions and cannot be used as a filter value for SubTypes.
   * 
   * @example
   * NORMAL_DIM
   */
  subType?: string;
  /**
   * @remarks
   * DIM indicates a dimension table, and FACT indicates a fact table.
   * 
   * @example
   * DIM
   */
  tableType?: string;
  static names(): { [key: string]: string } {
    return {
      dataDomainId: 'DataDomainId',
      devStatus: 'DevStatus',
      displayName: 'DisplayName',
      modelId: 'ModelId',
      name: 'Name',
      periodType: 'PeriodType',
      subType: 'SubType',
      tableType: 'TableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDomainId: 'number',
      devStatus: 'string',
      displayName: 'string',
      modelId: 'number',
      name: 'string',
      periodType: 'string',
      subType: 'string',
      tableType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLogicalTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of logical tables on the current page. An empty array is returned if no matching records are found or the last page is exceeded.
   */
  items?: ListLogicalTablesResponseBodyDataItems[];
  /**
   * @remarks
   * The total number of entries that meet the filter conditions. You can stop paging when the number of retrieved entries reaches this value.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListLogicalTablesResponseBodyDataItems },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLogicalTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, use it together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated results returned based on the filter conditions, including TotalCount and Items on the current page.
   */
  data?: ListLogicalTablesResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The business success depends on Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, use it together with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. If the value is true, read Data.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListLogicalTablesResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

