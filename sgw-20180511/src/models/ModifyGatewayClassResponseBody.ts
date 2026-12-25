// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGatewayClassResponseBody extends $dara.Model {
  /**
   * @remarks
   * The purchase link for upgrading a subscription gateway.
   * 
   * @example
   * https://common-buy.aliyun.com/?commodityCode=hcs_sgw_csg_pre&orderType=UPGRADE&instanceId=gw-000c6hshwukjwc7e1***#/upgrade
   */
  buyURL?: string;
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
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
   * The request ID.
   * 
   * @example
   * 395B1136-982E-4F95-BDCE-7323FFEF499E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-0001xv7je3580bx6v***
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

