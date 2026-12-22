// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDwsEventSubscriptionsRequest extends $dara.Model {
  /**
   * @example
   * 0
   */
  cursorId?: number;
  /**
   * @example
   * user_im_message_receive_group
   */
  eventKey?: string;
  /**
   * @example
   * true
   */
  includeItems?: boolean;
  /**
   * @example
   * 20
   */
  limit?: number;
  /**
   * @example
   * ACTIVE
   */
  state?: string;
  /**
   * @example
   * 375509
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      cursorId: 'cursorId',
      eventKey: 'eventKey',
      includeItems: 'includeItems',
      limit: 'limit',
      state: 'state',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cursorId: 'number',
      eventKey: 'string',
      includeItems: 'boolean',
      limit: 'number',
      state: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

