// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 36A2F6BC-29D8-40E3-A42F-5B19D7CBE2AF
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the disable operation is successful. A value of true indicates success, and a value of false indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the disabled subscription and notification policy, which is the same as the uuid in the request path.
   * 
   * @example
   * 9e1a5a7f03ad4ec39c1fbc0846e77a21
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

