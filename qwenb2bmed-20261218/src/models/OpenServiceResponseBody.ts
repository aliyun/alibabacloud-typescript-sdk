// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * 关联本次开通申请的订单 ID，存在时返回。
   * 
   * @example
   * 2000000000000001
   */
  orderId?: string;
  /**
   * @remarks
   * 服务实例 ID
   * 
   * @example
   * 1234567890123456
   */
  spInstanceId?: string;
  /**
   * @remarks
   * 调用成功时返回。OPENING 表示已受理，ALREADY_OPENED 表示已开通。请参见正文的状态说明。
   * 
   * This parameter is required.
   * 
   * @example
   * OPENING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      orderId: 'orderId',
      spInstanceId: 'spInstanceId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'string',
      spInstanceId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

