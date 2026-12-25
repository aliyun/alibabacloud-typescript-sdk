// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the notification policy returned upon successful deletion. The value is the same as the notifyStrategyId request parameter.
   * 
   * @example
   * 5c3a1e8078364b4f9d11c9a2e041b782
   */
  notifyStrategyId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A1CF20-34D7-1C52-9B6E-42C7E5A83D10
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      notifyStrategyId: 'notifyStrategyId',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      notifyStrategyId: 'string',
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

