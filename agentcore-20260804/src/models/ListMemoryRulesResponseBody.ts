// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMemoryRulesResponseBodyItemsStrategy extends $dara.Model {
  /**
   * @remarks
   * The custom extraction requirements used to restrict the content to be retained. If a conflict occurs with the memory store extraction instruction, the settings of this rule prevail. The auto type does not support non-empty instructions.
   * 
   * @example
   * Retain only long-term preferences explicitly expressed by the user
   */
  instruction?: string;
  /**
   * @remarks
   * The type of the memory extraction strategy. Valid values:
   * - auto: Automatic extraction, which currently generates semantic memories.
   * - semantic: Semantic memory.
   * - skill: Skill memory.
   * - user_profile: User preference.
   * - session_summary: Session summary.
   * 
   * This parameter is required.
   * 
   * @example
   * auto
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      instruction: 'instruction',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instruction: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMemoryRulesResponseBodyItemsTrigger extends $dara.Model {
  /**
   * @remarks
   * The time interval for triggering extraction. Timing starts when the server receives the earliest message to be extracted in the same session, and extraction is triggered when the specified interval is reached. Subsequent messages do not reset the timer. Extraction is not triggered when there are no messages to be extracted. Unit: seconds. Valid values: 10 to 3,000. Default value for custom settings: 20.
   * 
   * @example
   * 60
   * 
   * **if can be null:**
   * false
   */
  intervalSeconds?: number;
  /**
   * @remarks
   * The threshold for the number of messages to be extracted in the same session. Extraction is triggered when the cumulative number of messages reaches this value. Each message is counted once, regardless of the role and message type. Valid values: 1 to 50. Default value for custom settings: 6.
   * 
   * @example
   * 5
   * 
   * **if can be null:**
   * false
   */
  messageCount?: number;
  /**
   * @remarks
   * The threshold for the number of tokens in the text of messages to be extracted in the same session. Extraction is triggered when the cumulative number of tokens reaches this value. Valid values: 100 to 500,000. Default value for custom settings: 5,000.
   * 
   * @example
   * 1024
   * 
   * **if can be null:**
   * false
   */
  tokenCount?: number;
  static names(): { [key: string]: string } {
    return {
      intervalSeconds: 'intervalSeconds',
      messageCount: 'messageCount',
      tokenCount: 'tokenCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      intervalSeconds: 'number',
      messageCount: 'number',
      tokenCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMemoryRulesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The time when the rule was created. The time is displayed in the RFC 3339 format with a time zone.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the memory rule. The description can be up to 1,024 characters in length.
   * 
   * @example
   * Extract long-term preferences explicitly expressed by the user
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the rule is enabled.
   * 
   * This parameter is required.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique ID of the memory store.
   * 
   * This parameter is required.
   * 
   * @example
   * ms-2f5f9c5a8d0e4c3b
   */
  memoryStoreId?: string;
  /**
   * @remarks
   * The name of the memory rule. The name must be 1 to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Long-term preference
   */
  name?: string;
  /**
   * @remarks
   * The unique ID of the memory rule.
   * 
   * This parameter is required.
   * 
   * @example
   * rule-2f5f9c5a8d0e4c3b
   */
  ruleId?: string;
  /**
   * @remarks
   * The memory extraction strategy, including the strategy type and custom extraction requirements.
   * 
   * This parameter is required.
   */
  strategy?: ListMemoryRulesResponseBodyItemsStrategy;
  /**
   * @remarks
   * The custom conditions with default values filled in. Extraction is triggered when any condition is met. This field is not returned when the system default strategy is used.
   */
  trigger?: ListMemoryRulesResponseBodyItemsTrigger;
  /**
   * @remarks
   * The time when the rule was last updated. The time is displayed in the RFC 3339 format with a time zone.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      enabled: 'enabled',
      memoryStoreId: 'memoryStoreId',
      name: 'name',
      ruleId: 'ruleId',
      strategy: 'strategy',
      trigger: 'trigger',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      enabled: 'boolean',
      memoryStoreId: 'string',
      name: 'string',
      ruleId: 'string',
      strategy: ListMemoryRulesResponseBodyItemsStrategy,
      trigger: ListMemoryRulesResponseBodyItemsTrigger,
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.strategy && typeof (this.strategy as any).validate === 'function') {
      (this.strategy as any).validate();
    }
    if(this.trigger && typeof (this.trigger as any).validate === 'function') {
      (this.trigger as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMemoryRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code corresponding to the request processing result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The records on the current page.
   */
  items?: ListMemoryRulesResponseBodyItems[];
  /**
   * @remarks
   * The maximum number of records to return per page. Default value: 100. Valid values: 1 to 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The description of the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The token for the next page. If this parameter is not returned, no more results exist.
   * 
   * @example
   * eyJvZmZzZXQiOjIwMH0=
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique ID of the request. You can provide this value when troubleshooting call issues.
   * 
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records that meet the filter conditions. This field may be empty if statistics are not provided.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      httpStatusCode: 'httpStatusCode',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListMemoryRulesResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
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

