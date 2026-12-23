// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStatPeriodsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The code of the associated calendar. This can be empty if no calendar is associated. You only need to pass StatPeriodId when creating a derived metric.
   * 
   * @example
   * trade_calendar
   */
  calendarCode?: string;
  /**
   * @remarks
   * The name of the associated calendar. This can be empty if no calendar is associated.
   * 
   * @example
   * Trading calendar
   */
  calendarName?: string;
  /**
   * @remarks
   * The business description of the statistical period.
   * 
   * @example
   * Last 1 day
   */
  description?: string;
  /**
   * @remarks
   * The Chinese name of the statistical period.
   * 
   * @example
   * 最近1天
   */
  displayName?: string;
  /**
   * @remarks
   * The English name of the statistical period.
   * 
   * @example
   * 1d
   */
  name?: string;
  /**
   * @remarks
   * The end boundary defined for the statistical period. Read this together with PeriodStart and PeriodType.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodEnd?: string;
  /**
   * @remarks
   * The start boundary defined for the statistical period. Read this together with PeriodEnd and PeriodType.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodStart?: string;
  /**
   * @remarks
   * The time granularity of the statistical period. Valid values: DAY (day), HOUR (hour), and MINUTE (minute).
   * 
   * @example
   * DAY
   */
  periodType?: string;
  /**
   * @remarks
   * The statistical period ID. Use the same StatPeriodId in GetDerivedIndexOptions and BatchCreateDerivedIndexes.
   * 
   * @example
   * 120024
   */
  statPeriodId?: number;
  static names(): { [key: string]: string } {
    return {
      calendarCode: 'CalendarCode',
      calendarName: 'CalendarName',
      description: 'Description',
      displayName: 'DisplayName',
      name: 'Name',
      periodEnd: 'PeriodEnd',
      periodStart: 'PeriodStart',
      periodType: 'PeriodType',
      statPeriodId: 'StatPeriodId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calendarCode: 'string',
      calendarName: 'string',
      description: 'string',
      displayName: 'string',
      name: 'string',
      periodEnd: 'string',
      periodStart: 'string',
      periodType: 'string',
      statPeriodId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStatPeriodsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of statistical periods on the current page. An empty array is returned if no matching records are found or the last page is exceeded.
   */
  items?: ListStatPeriodsResponseBodyDataItems[];
  /**
   * @remarks
   * The total number of entries that meet the filtering conditions. You can stop pagination when the number of retrieved entries reaches this value.
   * 
   * @example
   * 13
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
      items: { 'type': 'array', 'itemType': ListStatPeriodsResponseBodyDataItems },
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

export class ListStatPeriodsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check Message together with this code to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated results returned based on the filtering conditions, including TotalCount and Items on the current page.
   */
  data?: ListStatPeriodsResponseBodyData;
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
   * The result message of the request. If the request fails, check Code and RequestId together with this message to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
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
      data: ListStatPeriodsResponseBodyData,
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

