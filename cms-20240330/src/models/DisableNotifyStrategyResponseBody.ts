// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The UUID of the notification policy.
   * 
   * @example
   * 12312-31-23-123-1-23123
   */
  notifyStrategyId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0CEC5375-C554-562B-A65F-*****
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

