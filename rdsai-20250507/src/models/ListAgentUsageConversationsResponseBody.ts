// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentUsageConversationsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The time when the alert occurred, in UTC ISO 8601 format. You can use this time to set the filter range for alert records.
   * 
   * @example
   * 2026-12-02T08:10:00Z
   */
  alertTime?: string;
  /**
   * @remarks
   * The UUID of the associated IM channel. This field can be empty if there is no associated IM channel or if the channel is invisible to the caller.
   * 
   * @example
   * c72ca8e4-70f7-4a2a-9a09-c3c35c4738ec
   */
  channelId?: string;
  /**
   * @remarks
   * The type of the visible IM channel. Valid values: dingtalk (DingTalk), feishu (Lark), and wechat (WeCom). This field is empty when the type is unknown.
   * 
   * @example
   * dingtalk
   */
  channelType?: string;
  /**
   * @remarks
   * The UUID of the session. Inspection or alert analysis records are identified by TaskId.
   * 
   * @example
   * 14bd2b24-0cb1-4b13-8c58-ec472830824f
   */
  conversationId?: string;
  /**
   * @remarks
   * The ID of the associated connection flow. This field can be empty when there is no visible association.
   * 
   * @example
   * flow-0bf1640de8714271a2d5
   */
  flowId?: string;
  /**
   * @remarks
   * Indicates whether the associated scheduled task or IM channel is deleted. If deleted, you can still view the usage details, but the related redirect fields are empty. This field is not returned for other sources or when the association is missing.
   */
  isDeleted?: boolean;
  /**
   * @remarks
   * The execution completion time corresponding to the most recent usage settlement for this record. The time is recorded in UTC, with the date and time separated by T. Fractional seconds are allowed, and the time zone suffix is omitted.
   * 
   * @example
   * 2026-12-02T08:15:42
   */
  lastUsedAt?: string;
  /**
   * @remarks
   * The list of model IDs that generated the usage.
   */
  models?: string[];
  /**
   * @remarks
   * The session title or the display name of the inspection or alert analysis record.
   * 
   * @example
   * Query instances in the Beijing region
   */
  name?: string;
  /**
   * @remarks
   * The execution type of intelligent O&M. Valid values: inspection and alert. This field is empty for session records.
   * 
   * @example
   * inspection
   */
  recordType?: string;
  /**
   * @remarks
   * The ID of the scheduled task associated with the current session. You can use this ID together with ConversationId to open the task run records.
   * 
   * @example
   * 68c91a09-59e0-4050-b477-5188653c82d4
   */
  scheduleId?: string;
  /**
   * @remarks
   * The name of the scheduled task. This field is returned only for scheduled task sessions and when the task is associated with the same Alibaba Cloud account and application.
   * 
   * @example
   * Daily instance check
   */
  scheduleName?: string;
  /**
   * @remarks
   * The ID of the scheduled inspection plan. You can use this ID to access the inspection report list of the plan. This field is empty for manual inspections.
   * 
   * @example
   * 97317830-5092-48a1-a1e2-15a7dc9fd204
   */
  scheduledId?: string;
  /**
   * @remarks
   * The usage source. A value of chat indicates a normal conversation, im indicates an IM channel, scheduled_task indicates a scheduled task, and ai_post indicates inspection or alert analysis.
   * 
   * @example
   * im
   */
  source?: string;
  /**
   * @remarks
   * The time when the inspection record was generated, in UTC ISO 8601 format. You can use this time to locate the inspection report.
   * 
   * @example
   * 2026-12-02T08:00:00Z
   */
  startedAt?: string;
  /**
   * @remarks
   * The ID of the task executed by intelligent O&M.
   * 
   * @example
   * 7aede8570a9945e08053a17a32fc3756
   */
  taskId?: string;
  /**
   * @remarks
   * The settled usage for this record, in credits, rounded to one decimal place.
   * 
   * @example
   * 48.5
   */
  totalCredits?: string;
  /**
   * @remarks
   * The usage type. A value of free indicates free quota, postpay indicates pay-as-you-go, included indicates usage within a plan, and mixed indicates a combination of multiple usage types.
   * 
   * @example
   * free
   */
  usageType?: string;
  static names(): { [key: string]: string } {
    return {
      alertTime: 'AlertTime',
      channelId: 'ChannelId',
      channelType: 'ChannelType',
      conversationId: 'ConversationId',
      flowId: 'FlowId',
      isDeleted: 'IsDeleted',
      lastUsedAt: 'LastUsedAt',
      models: 'Models',
      name: 'Name',
      recordType: 'RecordType',
      scheduleId: 'ScheduleId',
      scheduleName: 'ScheduleName',
      scheduledId: 'ScheduledId',
      source: 'Source',
      startedAt: 'StartedAt',
      taskId: 'TaskId',
      totalCredits: 'TotalCredits',
      usageType: 'UsageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertTime: 'string',
      channelId: 'string',
      channelType: 'string',
      conversationId: 'string',
      flowId: 'string',
      isDeleted: 'boolean',
      lastUsedAt: 'string',
      models: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      recordType: 'string',
      scheduleId: 'string',
      scheduleName: 'string',
      scheduledId: 'string',
      source: 'string',
      startedAt: 'string',
      taskId: 'string',
      totalCredits: 'string',
      usageType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.models)) {
      $dara.Model.validateArray(this.models);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentUsageConversationsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The session, inspection, or alert analysis usage records on the current page.
   */
  items?: ListAgentUsageConversationsResponseBodyDataItems[];
  /**
   * @remarks
   * The cursor for the next page. This field is empty when the end of the list is reached.
   * 
   * @example
   * 2026-12-02T08:15:42|14bd2b24-0cb1-4b13-8c58-ec472830824f
   */
  nextCursor?: string;
  /**
   * @remarks
   * The total number of sessions and tasks that meet the filter conditions. Intelligent O&M records are aggregated by executed tasks, while records from other sources are aggregated by session. The total count is not affected by the page size or cursor.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      nextCursor: 'NextCursor',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListAgentUsageConversationsResponseBodyDataItems },
      nextCursor: 'string',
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

export class ListAgentUsageConversationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The settled usage. Intelligent O&M records are aggregated by TaskId, while records from other sources are aggregated by session. The usage type can be free, postpay, included, or mixed.
   */
  data?: ListAgentUsageConversationsResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the API request.
   * 
   * @example
   * 20B57C06-AB61-4A87-9F43-D3AD4399319F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAgentUsageConversationsResponseBodyData,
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

