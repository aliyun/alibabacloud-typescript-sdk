// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountAlertRulesByFieldsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The key is the name of the field used for grouping.
   * 
   * @example
   * {"level":{"CRITICAL":1}}
   */
  data?: { [key: string]: {[key: string]: any} };
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of rules that meet the query conditions.
   * 
   * @example
   * 66
   */
  totalCount?: string;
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
      totalCount: 'string',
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

