// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSecretAsrDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the call record, which is used to identify a call record.
   * 
   * You can obtain the ID by using one of the following methods:
   * - Go to the [Call Record Query](https://dyplsnext.console.aliyun.com/call) page in the console to query and obtain the **call record ID**.
   * - View the **call_id** field in the **recording status report** receipt message.
   * 
   * This parameter is required.
   * 
   * @example
   * 225625****
   */
  callId?: string;
  /**
   * @remarks
   * The time when the call was initiated in the call record.
   * 
   * You can obtain the time by using one of the following methods:
   * 
   * - Go to the [Call Record Query](https://dyplsnext.console.aliyun.com/call) page in the console to query and obtain the **call initiation** time in the **Call Time** column.
   * - View the **call_time** field in the **recording status report** receipt message.
   * 
   * > The **CallTime** parameter does not support timestamps.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-03-05 12:00:00
   */
  callTime?: string;
  /**
   * @remarks
   * The key of the number pool.
   * 
   * You can obtain the key on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page in the Phone Number Privacy Protection console.
   * 
   * This parameter is required.
   * 
   * @example
   * FC2267****
   */
  poolKey?: string;
  static names(): { [key: string]: string } {
    return {
      callId: 'CallId',
      callTime: 'CallTime',
      poolKey: 'PoolKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callId: 'string',
      callTime: 'string',
      poolKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

