// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentUsageMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The conversation UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * 14bd2b24-0cb1-4b13-8c58-ec472830824f
   */
  conversationId?: string;
  /**
   * @remarks
   * The NextCursor returned by the previous query.
   * 
   * @example
   * 2026-12-02T08:15:42|7f4a9b2c-63de-4e81-9a27-5cb8d103e6f2
   */
  cursor?: string;
  /**
   * @remarks
   * The number of items per page. Valid values: 1 to 100. Default value: 50.
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * The model IDs, separated by commas. If a match is found, the total consumption of the conversation or message is displayed.
   * 
   * @example
   * deepseek-v4.1-flash
   */
  modelIds?: string;
  /**
   * @remarks
   * The calendar month in YYYY-MM format. If omitted, all settled usage for the conversation is queried.
   * 
   * @example
   * 2026-12
   */
  month?: string;
  static names(): { [key: string]: string } {
    return {
      conversationId: 'ConversationId',
      cursor: 'Cursor',
      limit: 'Limit',
      modelIds: 'ModelIds',
      month: 'Month',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationId: 'string',
      cursor: 'string',
      limit: 'number',
      modelIds: 'string',
      month: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

