// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGatewayFeatureResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. Ok is returned if the request succeeds.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response message that indicates the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID used to track the call.
   * 
   * @example
   * 043360DA-ED3B-5386-9B7A-D94DECF99A30
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

