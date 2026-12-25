// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteDataCorrectRequest extends $dara.Model {
  /**
   * @remarks
   * Parameters for executing the data change:
   * 
   * ```
   * json
   * "actionDetail" : {
   *     "grayType": "FIRST", // Grayscale type. Valid values: "NONE", "FIRST", and "EACH". NONE means no grayscale. FIRST means pause after the first SQL statement runs successfully. EACH means pause after each SQL statement runs successfully.
   *     "startTime" :"2021-07-01 00:00:00", // Start time for scheduled execution. Omit this parameter if you run immediately.
   *     "endTime" : "2021-07-01 01:00:00", // End time for scheduled execution. Omit this parameter if you run immediately.
   *     "transaction" : false,  // Run in transaction mode.
   *     "backupData" : true, // Back up data.
   *     "readOnlyCheckEnable": true // Enable primary/secondary check. Set to true to enable or false to disable.
   *   }
   * ```
   * 
   * @example
   * { "grayType": "FIRST","startTime" : "2021-07-01 00:00:00", "endTime" : "2021-07-01 01:00:00", "transaction" : false, "backupData" : true,
   * "readOnlyCheckEnable": true }
   */
  actionDetail?: { [key: string]: any };
  /**
   * @remarks
   * Ticket ID. Call [ListOrders](https://help.aliyun.com/document_detail/144643.html) to get this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 406****
   */
  orderId?: number;
  /**
   * @remarks
   * Alibaba Cloud account UID of the user who calls the API.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * Tenant ID. Call [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) to get this value.
   * 
   * @example
   * 3***
   */
  tid?: string;
  static names(): { [key: string]: string } {
    return {
      actionDetail: 'ActionDetail',
      orderId: 'OrderId',
      realLoginUserUid: 'RealLoginUserUid',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      orderId: 'number',
      realLoginUserUid: 'string',
      tid: 'string',
    };
  }

  validate() {
    if(this.actionDetail) {
      $dara.Model.validateMap(this.actionDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

