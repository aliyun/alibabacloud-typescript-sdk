// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnsubscribeDwsEventResponseBodyItemsCondition extends $dara.Model {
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

export class UnsubscribeDwsEventResponseBodyItems extends $dara.Model {
  condition?: UnsubscribeDwsEventResponseBodyItemsCondition;
  /**
   * @example
   * UNSUBSCRIBE_FAILED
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
      condition: UnsubscribeDwsEventResponseBodyItemsCondition,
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

export class UnsubscribeDwsEventResponseBody extends $dara.Model {
  /**
   * @example
   * 1
   */
  cancelledCount?: number;
  /**
   * @example
   * 0
   */
  failedCount?: number;
  items?: UnsubscribeDwsEventResponseBodyItems[];
  /**
   * @example
   * 0
   */
  remainingActiveCount?: number;
  /**
   * @example
   * 0FAAEC9C-C6C8-5C87-AF8E-1195889BBXXX
   */
  requestId?: string;
  /**
   * @example
   * CANCELLED
   */
  state?: string;
  /**
   * @example
   * asub_7c8b6e4f574c40acb1be73580cb29041
   */
  subscriptionId?: string;
  /**
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      cancelledCount: 'cancelledCount',
      failedCount: 'failedCount',
      items: 'items',
      remainingActiveCount: 'remainingActiveCount',
      requestId: 'requestId',
      state: 'state',
      subscriptionId: 'subscriptionId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelledCount: 'number',
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': UnsubscribeDwsEventResponseBodyItems },
      remainingActiveCount: 'number',
      requestId: 'string',
      state: 'string',
      subscriptionId: 'string',
      totalCount: 'number',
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

