// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTotalPublicUrlRequest extends $dara.Model {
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
   * 2568900****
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
   * > **CallTime** does not support parameters in the timestamp format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-03-05 12:00:00
   */
  callTime?: string;
  /**
   * @remarks
   * Specifies whether to verify the binding relationship. Valid values:
   * 
   * **true**: The binding relationship is verified.
   * 
   * **false**: The binding relationship is not verified.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  checkSubs?: boolean;
  ownerId?: number;
  /**
   * @remarks
   * The key of the number pool.
   * 
   * You can obtain the **number pool key** on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page in the Phone Number Privacy Protection console.
   * 
   * This parameter is required.
   * 
   * @example
   * FC12256****
   */
  partnerKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      callId: 'CallId',
      callTime: 'CallTime',
      checkSubs: 'CheckSubs',
      ownerId: 'OwnerId',
      partnerKey: 'PartnerKey',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callId: 'string',
      callTime: 'string',
      checkSubs: 'boolean',
      ownerId: 'number',
      partnerKey: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

