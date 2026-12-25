// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExpandCacheDiskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The URL that is used to pay for the subscription cache disk.
   * 
   * @example
   * https://common-buy.aliyun.com/?commodityCode=hcs_sgw_csg_pre&request={"gateway_id":"gw-0007va9bnidei3s8a***”,”directBuy":"false","gateway_class":"standard","cache_cloud_efficiency_size":0}&regionId=cn-hangzhou#/buy
   */
  buyURL?: string;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The message that is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F8B59F29-453D-49BF-8673-EEB8F9F2D5C6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * t-000eg44nmxbsh3qk3***
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      buyURL: 'BuyURL',
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyURL: 'string',
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

