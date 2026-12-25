// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExpandGatewayNetworkBandwidthResponseBody extends $dara.Model {
  /**
   * @remarks
   * The payment URL for the subscription gateway.
   * 
   * @example
   * https://common-buy.aliyun.com/?commodityCode=hcs_sgw_csg_pre&orderType=UPGRADE&i
   */
  buyURL?: string;
  /**
   * @remarks
   * The status code. A value of 200 indicates that the request is successful. Other values indicate that the request failed.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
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
   * 89398CFB-4EB6-4C7E-BB3C-EF213AC8****
   */
  requestId?: string;
  /**
   * @remarks
   * The result of the request. Valid values:
   * 
   * - true: The request was successful.
   * - false: The request failed.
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
   * t-0001xv7je357xv4s****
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

