// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @example
   * a5197a2c-3b8e-41d6-9f2c-6a907f34b528
   */
  requestId?: string;
  success?: boolean;
  /**
   * @remarks
   * 已启用的 SNS uuid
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

