// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnsubscribeDwsEventRequestFilterConditions extends $dara.Model {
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

export class UnsubscribeDwsEventRequest extends $dara.Model {
  filterConditions?: UnsubscribeDwsEventRequestFilterConditions[];
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * asub_7c8b6e4f574c40acb1be73580cb29041
   */
  subscriptionId?: string;
  static names(): { [key: string]: string } {
    return {
      filterConditions: 'filterConditions',
      subscriptionId: 'subscriptionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filterConditions: { 'type': 'array', 'itemType': UnsubscribeDwsEventRequestFilterConditions },
      subscriptionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filterConditions)) {
      $dara.Model.validateArray(this.filterConditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

