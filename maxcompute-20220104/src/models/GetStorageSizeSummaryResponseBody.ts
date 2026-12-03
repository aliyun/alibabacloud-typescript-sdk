// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSizeSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The statistical date.
   * The format is YYYYMMDD.
   * 
   * @example
   * 20241205
   */
  date?: string;
  /**
   * @remarks
   * The timestamp when the data was last updated.
   * 
   * @example
   * 1749090705919
   */
  timestamp?: number;
  /**
   * @remarks
   * The unit of the storage metric usage, including:
   * - lowFreqStorage
   * - standardStorage
   * - longTermStorage
   * - totalStorage
   */
  unit?: { [key: string]: string };
  /**
   * @remarks
   * The storage metrics, including:
   * - lowFreqStorage
   * - standardStorage
   * - longTermStorage
   * - totalStorage
   */
  value?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      timestamp: 'timestamp',
      unit: 'unit',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      timestamp: 'number',
      unit: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      value: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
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

export class GetStorageSizeSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetStorageSizeSummaryResponseBodyData;
  /**
   * @remarks
   * The business error code or a null value.
   * - If success is false, a business error code is returned.
   *  
   * - If success is true, a null value is returned.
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
   * this quota is not exist.
   */
  errorMsg?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. If the value is not empty and is not 200, the operation failed.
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
   * 0be3e0aa16667684362147582e038f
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
      data: GetStorageSizeSummaryResponseBodyData,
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

