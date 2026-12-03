// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSummaryComparedResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The start date.
   * The format is YYYYMMDD.
   * 
   * @example
   * 20250601
   */
  beginDate?: string;
  /**
   * @remarks
   * The end date.
   * The format is YYYYMMDD.
   * 
   * @example
   * 20250604
   */
  endDate?: string;
  /**
   * @remarks
   * The year-over-year changes in storage volumes from the start date to the end date. Includes the following metrics:
   * - lowFreqStorageRate
   * - totalStorageRate
   * - standardStorageRate
   * - longTermStorageRate
   */
  rate?: { [key: string]: number };
  /**
   * @remarks
   * The units of the changes in storage volumes from the start date to the end date. Includes the following metrics:
   * - lowFreqStorageUnit
   * - totalStorageUnit
   * - standardStorageUnit
   * - longTermStorageUnit
   */
  unit?: { [key: string]: string };
  /**
   * @remarks
   * The changes in storage volumes from the start date to the end date. Includes the following metrics:
   * - lowFreqStorage
   * - totalStorage
   * - standardStorage
   * - longTermStorage
   */
  value?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      beginDate: 'beginDate',
      endDate: 'endDate',
      rate: 'rate',
      unit: 'unit',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginDate: 'string',
      endDate: 'string',
      rate: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      unit: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      value: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
    if(this.rate) {
      $dara.Model.validateMap(this.rate);
    }
    if(this.unit) {
      $dara.Model.validateMap(this.unit);
    }
    if(this.value) {
      $dara.Model.validateMap(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStorageSummaryComparedResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetStorageSummaryComparedResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * success
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * plan \"***\" does not exist
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code. Valid values:
   * - 1xx: Informational response. The request was received and is being processed.
   * - 2xx: Success. The request was successfully received, understood, and accepted by the server.
   * - 3xx: Redirection. The request was redirected, and further action is required to complete the request.
   * - 4xx: Client error. The request contains invalid parameters, bad syntax, or cannot be fulfilled due to specific conditions.
   * - 5xx: Server error. The server failed to fulfill the request due to other reasons.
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
   * 0bc3b4b016674434996033675e71ee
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
      data: GetStorageSummaryComparedResponseBodyData,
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

