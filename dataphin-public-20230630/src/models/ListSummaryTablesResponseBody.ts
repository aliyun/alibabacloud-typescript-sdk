// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSummaryTablesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The ID of the business unit to which the aggregate table belongs. Use this value when querying GetSummaryTable.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The development status of the aggregate table. Valid values: DRAFT (draft), DEVELOPING (developing), and SUBMITTED (submitted).
   * 
   * @example
   * SUBMITTED
   */
  devStatus?: string;
  /**
   * @remarks
   * The Chinese name of the aggregate table.
   * 
   * @example
   * 联调对象c21c3ac0an_天_汇总表_天
   */
  displayName?: string;
  /**
   * @remarks
   * The statistical granularity ID. It can be used to identify aggregate tables of the same granularity, but cannot be used as a ModelId.
   * 
   * @example
   * 223551
   */
  granularityId?: number;
  /**
   * @remarks
   * The aggregate table ID. You can use it with BizUnitId and Env to query details, and use it with ProjectId to take the table offline or delete it.
   * 
   * @example
   * 223553
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the aggregate table.
   * 
   * @example
   * dws_c21c3ac0aon
   */
  name?: string;
  /**
   * @remarks
   * The time granularity of the aggregate table. Valid values: DAY (day), HOUR (hour), and MINUTE (minute).
   * 
   * @example
   * DAY
   */
  periodType?: string;
  /**
   * @remarks
   * The ID of the project to which the aggregate table belongs. Use this value when calling OfflineSummaryTable, DeleteSummaryTable, and subsequent GetModelAsyncResult.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      devStatus: 'DevStatus',
      displayName: 'DisplayName',
      granularityId: 'GranularityId',
      modelId: 'ModelId',
      name: 'Name',
      periodType: 'PeriodType',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitId: 'number',
      devStatus: 'string',
      displayName: 'string',
      granularityId: 'number',
      modelId: 'number',
      name: 'string',
      periodType: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSummaryTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of aggregate tables on the current page. An empty array is returned if no matching records are found or the last page is exceeded.
   */
  items?: ListSummaryTablesResponseBodyDataItems[];
  /**
   * @remarks
   * The total number of entries that meet the filter conditions. You can stop pagination when the number of retrieved entries reaches this value.
   * 
   * @example
   * 3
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
      items: { 'type': 'array', 'itemType': ListSummaryTablesResponseBodyDataItems },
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

export class ListSummaryTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated results returned based on the filter conditions, including TotalCount and Items on the current page.
   */
  data?: ListSummaryTablesResponseBodyData;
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
   * The result message of the request. If the request fails, use Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or asynchronous query credential.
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
      data: ListSummaryTablesResponseBodyData,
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

