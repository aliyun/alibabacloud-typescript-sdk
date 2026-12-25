// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRecordFileDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The call record ID, which is used to identify a call record.
   * 
   * You can obtain the call record ID by using one of the following methods:
   * - Query call records on the [Call Record Query](https://dyplsnext.console.aliyun.com/call) page in the console to obtain the **call record ID**.
   * - View the **call_id** field in the **Recording Status Report** receipt message.
   * 
   * This parameter is required.
   * 
   * @example
   * 416*********bd50
   */
  callId?: string;
  /**
   * @remarks
   * The call start time in the call record.
   * 
   * You can obtain the call start time by using one of the following methods:
   * 
   * - Query call records on the [Call Record Query](https://dyplsnext.console.aliyun.com/call) page in the console to obtain the **call start** time in the **Call Time** column.
   * - View the **call_time** field in the **Recording Status Report** receipt message.
   * 
   * > **CallTime** does not support parameters in the timestamp format.
   * 
   * @example
   * 2019-03-05 12:00:00
   */
  callTime?: string;
  ownerId?: number;
  /**
   * @remarks
   * The number pool key.
   * 
   * You can obtain the **number pool key** on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page in the Phone Number Privacy Protection console.
   * 
   * > Required when **ProductType** is empty.
   * 
   * @example
   * FC10000012345****
   */
  poolKey?: string;
  /**
   * @remarks
   * The product type. Valid values:
   * - **AXB_170**
   * - **AXN_170**
   * - **AXN_95**
   * - **AXN_EXTENSION_REUSE**
   * 
   * > - This parameter applies to former Alidayu customers and can be ignored by Alibaba Cloud users.
   * > - Required when **PoolKey** is empty.
   * 
   * @example
   * AXB_170
   */
  productType?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      callId: 'CallId',
      callTime: 'CallTime',
      ownerId: 'OwnerId',
      poolKey: 'PoolKey',
      productType: 'ProductType',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callId: 'string',
      callTime: 'string',
      ownerId: 'number',
      poolKey: 'string',
      productType: 'string',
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

