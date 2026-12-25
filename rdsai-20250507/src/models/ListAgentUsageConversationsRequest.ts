// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentUsageConversationsRequest extends $dara.Model {
  /**
   * @remarks
   * The UUIDs of the IM channels. Separate multiple UUIDs with commas (,). This parameter takes effect only when the IM source is selected.
   * 
   * @example
   * c72ca8e4-70f7-4a2a-9a09-c3c35c4738ec
   */
  channelIds?: string;
  /**
   * @remarks
   * The NextCursor returned by the previous query.
   * 
   * @example
   * 2026-12-02T08:15:42|14bd2b24-0cb1-4b13-8c58-ec472830824f
   */
  cursor?: string;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 50.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The model IDs. Separate multiple IDs with commas (,). If a match is found, the total consumption of the session or message is displayed.
   * 
   * @example
   * qwen4-max
   */
  modelIds?: string;
  /**
   * @remarks
   * The calendar month in the YYYY-MM format. If omitted, the current month is queried.
   * 
   * @example
   * 2026-12
   */
  month?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Maximum value: 2147483647. If you specify this parameter, the corresponding page is directly queried. This parameter cannot be used together with a non-empty Cursor. If this parameter is omitted, cursor-based pagination is used.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The sources. Valid values: chat, im, scheduled_task, and ai_post. Separate multiple values with commas (,).
   * 
   * @example
   * chat,im
   */
  sources?: string;
  /**
   * @remarks
   * Filters the usage types aggregated by session or task. Valid values: free, postpay, included, and mixed. Separate multiple values with commas. Only the specified types are matched. The total count is calculated and the results are paginated after filtering.
   * 
   * @example
   * postpay
   */
  usageTypes?: string;
  static names(): { [key: string]: string } {
    return {
      channelIds: 'ChannelIds',
      cursor: 'Cursor',
      limit: 'Limit',
      modelIds: 'ModelIds',
      month: 'Month',
      pageNumber: 'PageNumber',
      sources: 'Sources',
      usageTypes: 'UsageTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelIds: 'string',
      cursor: 'string',
      limit: 'number',
      modelIds: 'string',
      month: 'string',
      pageNumber: 'number',
      sources: 'string',
      usageTypes: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

