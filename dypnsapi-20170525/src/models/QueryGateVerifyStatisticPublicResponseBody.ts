// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryGateVerifyStatisticPublicResponseBodyDataDayStatistic extends $dara.Model {
  /**
   * @remarks
   * The date, accurate to the day. The format is YYYYMMDD, such as 20220103.
   * 
   * @example
   * 20220103
   */
  statisticDateStr?: string;
  /**
   * @remarks
   * The number of failed calls on the date.
   * 
   * @example
   * 20
   */
  totalFail?: number;
  /**
   * @remarks
   * The number of successful calls on the date.
   * 
   * @example
   * 0
   */
  totalSuccess?: number;
  /**
   * @remarks
   * The number of unknown calls on the date.
   * 
   * @example
   * 0
   */
  totalUnknown?: number;
  static names(): { [key: string]: string } {
    return {
      statisticDateStr: 'StatisticDateStr',
      totalFail: 'TotalFail',
      totalSuccess: 'TotalSuccess',
      totalUnknown: 'TotalUnknown',
    };
  }

  static types(): { [key: string]: any } {
    return {
      statisticDateStr: 'string',
      totalFail: 'number',
      totalSuccess: 'number',
      totalUnknown: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryGateVerifyStatisticPublicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The daily call details.
   */
  dayStatistic?: QueryGateVerifyStatisticPublicResponseBodyDataDayStatistic[];
  /**
   * @remarks
   * The total number of calls within the date range.
   * 
   * @example
   * 20
   */
  total?: number;
  /**
   * @remarks
   * The number of failed calls within the date range.
   * 
   * @example
   * 20
   */
  totalFail?: number;
  /**
   * @remarks
   * The number of successful calls within the date range.
   * 
   * @example
   * 0
   */
  totalSuccess?: number;
  /**
   * @remarks
   * The number of unknown calls within the date range.
   * 
   * @example
   * 0
   */
  totalUnknown?: number;
  static names(): { [key: string]: string } {
    return {
      dayStatistic: 'DayStatistic',
      total: 'Total',
      totalFail: 'TotalFail',
      totalSuccess: 'TotalSuccess',
      totalUnknown: 'TotalUnknown',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dayStatistic: { 'type': 'array', 'itemType': QueryGateVerifyStatisticPublicResponseBodyDataDayStatistic },
      total: 'number',
      totalFail: 'number',
      totalSuccess: 'number',
      totalUnknown: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dayStatistic)) {
      $dara.Model.validateArray(this.dayStatistic);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryGateVerifyStatisticPublicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * 
   * - OK: The request succeeded.
   * 
   * - Other error codes: For more information, see [Server API error codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The data that includes the total call volume, successful calls, failed calls, and unknown calls within the specified date range, along with daily usage statistics.
   */
  data?: QueryGateVerifyStatisticPublicResponseBodyData;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * The request succeeded
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8906582E-6722
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: QueryGateVerifyStatisticPublicResponseBodyData,
      message: 'string',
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

