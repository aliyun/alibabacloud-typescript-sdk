// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountAlertHistoriesByFieldsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The aggregation data. The key is the name of the field used for grouping.
   * 
   * @example
   * {"workspace":{"test2":15}}
   */
  data?: { [key: string]: {[key: string]: any} };
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 350779DC-980D-58FD-BECB-D2275D2487CA
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of alert history records that meet the query conditions.
   * 
   * @example
   * 6370
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'map', 'keyType': 'string', 'valueType': '{[key: string]: any}' },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

