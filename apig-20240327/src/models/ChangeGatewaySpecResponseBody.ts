// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeGatewaySpecResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Optional. Returned when the transaction is accepted and the unique order ID can be determined. If omitted, you can query the order in the Order Center by gateway instance and submission time.
   * 
   * @example
   * 2000000000000001
   */
  orderId?: string;
  static names(): { [key: string]: string } {
    return {
      orderId: 'orderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChangeGatewaySpecResponseBody extends $dara.Model {
  /**
   * @remarks
   * Ok indicates that the transaction has been accepted. If the call fails, handle the error based on the HTTP status code and specific error code.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * Returned when the order ID can be determined, and contains the string orderId. Omitted when the transaction is accepted but the order ID cannot be determined.
   * 
   * @example
   * {"orderId":"2000000000000001"}
   */
  data?: ChangeGatewaySpecResponseBodyData;
  /**
   * @remarks
   * The specific cause returned when the call fails. This field is omitted in a successful response. The example shows the error description returned when the specified gateway does not exist.
   * 
   * @example
   * The specified gateway is not found.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier for this API call. You can provide this ID when troubleshooting request issues.
   * 
   * @example
   * 6E3C4A29-B3D1-4D51-A35E-904B077F21BC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ChangeGatewaySpecResponseBodyData,
      message: 'string',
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

