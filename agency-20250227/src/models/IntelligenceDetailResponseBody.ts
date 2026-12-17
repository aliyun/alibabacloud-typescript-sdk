// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud logon name of the customer that corresponds to the UID.
   * 
   * @example
   * admin
   */
  accountName?: string;
  /**
   * @remarks
   * The account association type. Valid values: 1: Cloud association. 2: MaaS association.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The name of the customer.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The names of the employees following up. Multiple names are separated by commas.
   * 
   * @example
   * Zhang San
   */
  employeeAccountName?: string;
  /**
   * @remarks
   * The latest feedback information.
   * 
   * @example
   * Contacted the customer. The customer is interested. An order has been placed
   */
  feedbackInfo?: string;
  /**
   * @remarks
   * The operator who provided the most recent feedback.
   * 
   * @example
   * abc
   */
  feedbackOperator?: string;
  /**
   * @remarks
   * The feedback status.
   */
  feedbackStatus?: string;
  /**
   * @remarks
   * The time of the first feedback.
   * 
   * @example
   * 2026-05-07 10:27:46
   */
  feedbackTime?: string;
  /**
   * @remarks
   * The follow-up duration in working days. This value is calculated only when GroupStatus is 2. Otherwise, the value is null.
   * 
   * @example
   * 2
   */
  followDays?: number;
  /**
   * @remarks
   * The creation time of the group.
   * 
   * @example
   * 2026-05-07 10:27:46
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The ID of the group.
   * 
   * @example
   * 12331
   */
  groupId?: number;
  /**
   * @remarks
   * The group status. Valid values: 1: Unprocessed. 2: Following up. 3: Not interested. 4: Interested. 5: Invalidated.
   * 
   * @example
   * 1
   */
  groupStatus?: number;
  /**
   * @remarks
   * The number of intelligence items in the group.
   * 
   * @example
   * 2
   */
  intelligenceCount?: number;
  /**
   * @remarks
   * The time of the latest intelligence. This field is used for sorting the list.
   */
  latestIntelligenceTime?: string;
  /**
   * @remarks
   * The ID of the opportunity associated with the feedback.
   * 
   * @example
   * 202610121123
   */
  opportunityId?: string;
  /**
   * @remarks
   * The name of the opportunity associated with the feedback.
   * 
   * @example
   * Cloud migration opportunity
   */
  opportunityName?: string;
  /**
   * @remarks
   * The partner PK.
   * 
   * @example
   * 123453267812
   */
  partnerPk?: number;
  /**
   * @remarks
   * The customer UID.
   * 
   * @example
   * 1647668856741998
   */
  uid?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      employeeAccountName: 'EmployeeAccountName',
      feedbackInfo: 'FeedbackInfo',
      feedbackOperator: 'FeedbackOperator',
      feedbackStatus: 'FeedbackStatus',
      feedbackTime: 'FeedbackTime',
      followDays: 'FollowDays',
      gmtCreate: 'GmtCreate',
      groupId: 'GroupId',
      groupStatus: 'GroupStatus',
      intelligenceCount: 'IntelligenceCount',
      latestIntelligenceTime: 'LatestIntelligenceTime',
      opportunityId: 'OpportunityId',
      opportunityName: 'OpportunityName',
      partnerPk: 'PartnerPk',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      businessRelationType: 'number',
      customerName: 'string',
      employeeAccountName: 'string',
      feedbackInfo: 'string',
      feedbackOperator: 'string',
      feedbackStatus: 'string',
      feedbackTime: 'string',
      followDays: 'number',
      gmtCreate: 'string',
      groupId: 'number',
      groupStatus: 'number',
      intelligenceCount: 'number',
      latestIntelligenceTime: 'string',
      opportunityId: 'string',
      opportunityName: 'string',
      partnerPk: 'number',
      uid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IntelligenceDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial when the RAM user lacks the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {}
   */
  data?: IntelligenceDetailResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * success
   */
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9C14ADFE-DF0A-54D4-8BD5-45D0839246B4
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: IntelligenceDetailResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

