// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7C4A2901-2E57-4D16-A864-93F89C07B652
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the deletion operation is successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The UUID of the deleted subscription and notification policy. If the deletion is successful, the value is the same as the `uuid` request parameter.
   * 
   * @example
   * e7a1c9b26d3f4e859ab137cdf60e4d22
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

