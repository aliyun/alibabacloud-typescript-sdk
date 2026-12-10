// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWuyingServerResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 23429322113****
   */
  orderId?: string;
  /**
   * @remarks
   * The list of WUYING server IDs.
   * 
   * **When AutoPay is set to false and the order is unpaid, these IDs are pre-allocated for the order. The actual WUYING servers are not yet created, and you cannot perform deletion or other resource operations based on these IDs.** Pay the order corresponding to the returned OrderId first, and then call [ListWuyingServer](~~ListWuyingServer~~) to confirm that the WUYING servers are created and check their current status.
   */
  wuyingServerIdList?: string[];
  static names(): { [key: string]: string } {
    return {
      orderId: 'OrderId',
      wuyingServerIdList: 'WuyingServerIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'string',
      wuyingServerIdList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.wuyingServerIdList)) {
      $dara.Model.validateArray(this.wuyingServerIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateWuyingServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: CreateWuyingServerResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: CreateWuyingServerResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

