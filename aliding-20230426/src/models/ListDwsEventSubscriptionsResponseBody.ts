// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDwsEventSubscriptionsResponseBodyItemsItems extends $dara.Model {
  /**
   * @example
   * APP_UNSUBSCRIBE
   */
  cancelReason?: string;
  /**
   * @example
   * {"openConversationId":"cid+H54/dXSvbqLg3j1J560qw=="}
   */
  filterRule?: string;
  /**
   * @example
   * 1797925556000
   */
  gmtCreate?: number;
  /**
   * @example
   * 1797925936000
   */
  gmtModified?: number;
  /**
   * @example
   * ACTIVE
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      cancelReason: 'cancelReason',
      filterRule: 'filterRule',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelReason: 'string',
      filterRule: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDwsEventSubscriptionsResponseBodyItems extends $dara.Model {
  /**
   * @example
   * 1
   */
  activeItemCount?: number;
  /**
   * @example
   * user_im_message_receive_group
   */
  eventKey?: string;
  /**
   * @example
   * 1797925556000
   */
  gmtCreate?: number;
  /**
   * @example
   * 1797926002000
   */
  gmtModified?: number;
  items?: ListDwsEventSubscriptionsResponseBodyItemsItems[];
  /**
   * @example
   * ACTIVE
   */
  state?: string;
  /**
   * @example
   * asub_7c8b6e4f574c40acb1be73580cb29041
   */
  subscriptionId?: string;
  /**
   * @example
   * 2
   */
  totalItemCount?: number;
  /**
   * @example
   * 375509
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      activeItemCount: 'activeItemCount',
      eventKey: 'eventKey',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      items: 'items',
      state: 'state',
      subscriptionId: 'subscriptionId',
      totalItemCount: 'totalItemCount',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeItemCount: 'number',
      eventKey: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      items: { 'type': 'array', 'itemType': ListDwsEventSubscriptionsResponseBodyItemsItems },
      state: 'string',
      subscriptionId: 'string',
      totalItemCount: 'number',
      userId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDwsEventSubscriptionsResponseBody extends $dara.Model {
  /**
   * @example
   * true
   */
  hasMore?: boolean;
  items?: ListDwsEventSubscriptionsResponseBodyItems[];
  /**
   * @example
   * 2
   */
  nextCursorId?: number;
  /**
   * @example
   * 0FAAEC9C-C6C8-5C87-AF8E-1195889BBXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      hasMore: 'hasMore',
      items: 'items',
      nextCursorId: 'nextCursorId',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasMore: 'boolean',
      items: { 'type': 'array', 'itemType': ListDwsEventSubscriptionsResponseBodyItems },
      nextCursorId: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

