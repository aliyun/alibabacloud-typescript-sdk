// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumComputeMetricsByRecordResponseBodyDataDailyComputeRecords extends $dara.Model {
  /**
   * @remarks
   * The statistical date. The format is yyyyMMdd.
   * 
   * @example
   * 20260411
   */
  dateTime?: string;
  /**
   * @remarks
   * The percentage of the usage out of the total current usage. The value does not include the percent sign.
   * 
   * @example
   * 50
   */
  percentage?: number;
  /**
   * @remarks
   * The number of records.
   * 
   * @example
   * 1200
   */
  record?: string;
  static names(): { [key: string]: string } {
    return {
      dateTime: 'dateTime',
      percentage: 'percentage',
      record: 'record',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dateTime: 'string',
      percentage: 'number',
      record: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumComputeMetricsByRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of daily usage records.
   */
  dailyComputeRecords?: SumComputeMetricsByRecordResponseBodyDataDailyComputeRecords[];
  /**
   * @remarks
   * The usage type. Example: ComputationSql.
   * 
   * @example
   * ComputationSql
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      dailyComputeRecords: 'dailyComputeRecords',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dailyComputeRecords: { 'type': 'array', 'itemType': SumComputeMetricsByRecordResponseBodyDataDailyComputeRecords },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dailyComputeRecords)) {
      $dara.Model.validateArray(this.dailyComputeRecords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumComputeMetricsByRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: SumComputeMetricsByRecordResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code.
   * - 1xx: Informational - The request was received and is being processed.
   * - 2xx: Success - The request was successfully received, understood, and accepted by the server.
   * - 3xx: Redirection - The request was redirected, and further action is required to complete it.
   * - 4xx: Client error - The request contains invalid parameters, bad syntax, or specific request conditions cannot be met.
   * - 5xx: Server error - The server failed to fulfill the request due to other reasons.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0a06dfe517540143853845404e83af
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': SumComputeMetricsByRecordResponseBodyData },
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

