// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubscribeDwsEventResponseBodyItemsCondition extends $dara.Model {
  /**
   * @example
   * ["primary"]
   */
  calendarIds?: string[];
  /**
   * @example
   * ["eventCreated","eventUpdated"]
   */
  changeTypes?: string[];
  /**
   * @example
   * cid+H54/dXSvbqLg3j1J560qw==
   */
  openConversationId?: string;
  /**
   * @example
   * dentryUuid_xxx
   */
  resourceId?: string;
  /**
   * @example
   * team_file
   */
  resourceType?: string;
  /**
   * @example
   * ["creator","executor"]
   */
  roleTypes?: string[];
  /**
   * @example
   * 363784
   */
  targetUserId?: string;
  static names(): { [key: string]: string } {
    return {
      calendarIds: 'calendarIds',
      changeTypes: 'changeTypes',
      openConversationId: 'openConversationId',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      roleTypes: 'roleTypes',
      targetUserId: 'targetUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calendarIds: { 'type': 'array', 'itemType': 'string' },
      changeTypes: { 'type': 'array', 'itemType': 'string' },
      openConversationId: 'string',
      resourceId: 'string',
      resourceType: 'string',
      roleTypes: { 'type': 'array', 'itemType': 'string' },
      targetUserId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.calendarIds)) {
      $dara.Model.validateArray(this.calendarIds);
    }
    if(Array.isArray(this.changeTypes)) {
      $dara.Model.validateArray(this.changeTypes);
    }
    if(Array.isArray(this.roleTypes)) {
      $dara.Model.validateArray(this.roleTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubscribeDwsEventResponseBodyItems extends $dara.Model {
  condition?: SubscribeDwsEventResponseBodyItemsCondition;
  /**
   * @example
   * SUBSCRIBE_FAILED
   */
  errorCode?: string;
  errorMsg?: string;
  /**
   * @example
   * {"openConversationId":"cid+H54/dXSvbqLg3j1J560qw=="}
   */
  filterRule?: string;
  /**
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      condition: 'condition',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      filterRule: 'filterRule',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: SubscribeDwsEventResponseBodyItemsCondition,
      errorCode: 'string',
      errorMsg: 'string',
      filterRule: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.condition && typeof (this.condition as any).validate === 'function') {
      (this.condition as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubscribeDwsEventResponseBody extends $dara.Model {
  /**
   * @example
   * user_im_message_receive_group
   */
  eventKey?: string;
  /**
   * @example
   * 0
   */
  failedCount?: number;
  items?: SubscribeDwsEventResponseBodyItems[];
  /**
   * @example
   * 0FAAEC9C-C6C8-5C87-AF8E-1195889BBXXX
   */
  requestId?: string;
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
  successCount?: number;
  /**
   * @example
   * 2
   */
  totalCount?: number;
  /**
   * @example
   * 375509
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      eventKey: 'eventKey',
      failedCount: 'failedCount',
      items: 'items',
      requestId: 'requestId',
      state: 'state',
      subscriptionId: 'subscriptionId',
      successCount: 'successCount',
      totalCount: 'totalCount',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventKey: 'string',
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': SubscribeDwsEventResponseBodyItems },
      requestId: 'string',
      state: 'string',
      subscriptionId: 'string',
      successCount: 'number',
      totalCount: 'number',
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

