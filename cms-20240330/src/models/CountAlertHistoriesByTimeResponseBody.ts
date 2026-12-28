// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountAlertHistoriesByTimeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The value of the sub-grouping query field. If the value is null, it represents the total count at this point in time.
   * 
   * @example
   * CRITICAL
   */
  subGroupFieldValue?: string;
  /**
   * @remarks
   * The timestamp corresponding to the statistical data point.
   * 
   * @example
   * 1739866071668
   */
  ts?: number;
  /**
   * @remarks
   * The number of alert history records.
   * 
   * @example
   * 15
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      subGroupFieldValue: 'subGroupFieldValue',
      ts: 'ts',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subGroupFieldValue: 'string',
      ts: 'number',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CountAlertHistoriesByTimeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of time series statistical data. Each element represents the data at a specific point in time.
   */
  data?: CountAlertHistoriesByTimeResponseBodyData[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': CountAlertHistoriesByTimeResponseBodyData },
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

