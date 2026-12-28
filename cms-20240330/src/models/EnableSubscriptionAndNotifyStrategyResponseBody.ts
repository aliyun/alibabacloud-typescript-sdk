// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * a5197a2c-3b8e-41d6-9f2c-6a907f34b528
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the enable operation was successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the subscription and notification policy enabled in this request, which is the same as the `uuid` in the request path.
   * 
   * @example
   * 4f9c63bd08da4ec4b6ee1df0a9b7c152
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      success: 'success',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      success: 'boolean',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

