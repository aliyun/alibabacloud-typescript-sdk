// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentUsageMessagesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The UUID of the associated instant messaging (IM) channel. This parameter can be empty if there is no associated IM channel or if the channel is invisible to the caller.
   * 
   * @example
   * c72ca8e4-70f7-4a2a-9a09-c3c35c4738ec
   */
  channelId?: string;
  /**
   * @remarks
   * The ID of the associated flow. This parameter can be empty if no visible association exists.
   * 
   * @example
   * flow-0bf1640de8714271a2d5
   */
  flowId?: string;
  /**
   * @remarks
   * The execution completion time corresponding to the most recent usage settlement for the record. The time is recorded in UTC, with the date and time separated by T. Fractional seconds are allowed, and the time zone suffix is omitted.
   * 
   * @example
   * 2026-12-02T08:15:42
   */
  lastUsedAt?: string;
  /**
   * @remarks
   * The UUID of the message that generated the usage.
   * 
   * @example
   * 7f4a9b2c-63de-4e81-9a27-5cb8d103e6f2
   */
  messageId?: string;
  /**
   * @remarks
   * The list of model IDs that generated the usage.
   */
  models?: string[];
  /**
   * @remarks
   * The message source. A value of chat indicates a regular conversation, im indicates instant messaging, and scheduled_task indicates a scheduled task.
   * 
   * @example
   * im
   */
  source?: string;
  /**
   * @remarks
   * The settled usage for the record, in credits, rounded to one decimal place.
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
      channelId: 'ChannelId',
      flowId: 'FlowId',
      lastUsedAt: 'LastUsedAt',
      messageId: 'MessageId',
      models: 'Models',
      source: 'Source',
      totalCredits: 'TotalCredits',
      usageType: 'UsageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelId: 'string',
      flowId: 'string',
      lastUsedAt: 'string',
      messageId: 'string',
      models: { 'type': 'array', 'itemType': 'string' },
      source: 'string',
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

export class ListAgentUsageMessagesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The settled message usage records on the current page.
   */
  items?: ListAgentUsageMessagesResponseBodyDataItems[];
  /**
   * @remarks
   * The cursor for the next page. This parameter is empty when the end of the list is reached.
   * 
   * @example
   * 2026-12-02T08:15:42|7f4a9b2c-63de-4e81-9a27-5cb8d103e6f2
   */
  nextCursor?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      nextCursor: 'NextCursor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListAgentUsageMessagesResponseBodyDataItems },
      nextCursor: 'string',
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

export class ListAgentUsageMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The settled message usage for the specified conversation. The usage type can be free, postpay, included, or mixed.
   */
  data?: ListAgentUsageMessagesResponseBodyData;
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
      data: ListAgentUsageMessagesResponseBodyData,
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

