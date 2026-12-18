// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryRuleResponseBodyDataStrategy extends $dara.Model {
  /**
   * @remarks
   * The custom extraction requirements used to restrict the content to be retained. If a conflict occurs with the extraction instructions of the memory store, the settings of this rule prevail. The auto type does not support non-empty instructions.
   * 
   * @example
   * Retain only long-term preferences explicitly expressed by the user
   */
  instruction?: string;
  /**
   * @remarks
   * The type of the memory extraction strategy. Valid values: auto (automatic extraction, which currently generates semantic memories), semantic (semantic memory), skill (skill memory), user_profile (user preference), and session_summary (session summary).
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

export class CreateMemoryRuleResponseBodyDataTrigger extends $dara.Model {
  /**
   * @remarks
   * Timing starts when the server receives the earliest pending message in the same session, and extraction is triggered when the specified interval is reached. Subsequent messages do not reset the timer. Extraction is not triggered when there are no pending messages. Unit: seconds. Valid values: 10 to 3,000. Default value: 20.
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
   * Extraction is triggered when the cumulative number of pending messages in the same session reaches this threshold. Each message is counted once, regardless of the role and message type. Valid values: 1 to 50. Default value: 6.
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
   * Extraction is triggered when the cumulative number of tokens in the text of pending messages in the same session reaches this threshold. Valid values: 100 to 500,000. Default value: 5,000.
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

export class CreateMemoryRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The creation time in RFC 3339 format with time zone.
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
   * Indicates whether the rule is enabled.
   * 
   * This parameter is required.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique identifier of the memory store.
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
   * Long-term preferences
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the memory rule.
   * 
   * This parameter is required.
   * 
   * @example
   * rule-2f5f9c5a8d0e4c3b
   */
  ruleId?: string;
  /**
   * @remarks
   * The memory extraction strategy, which includes the strategy type and custom extraction requirements.
   * 
   * This parameter is required.
   */
  strategy?: CreateMemoryRuleResponseBodyDataStrategy;
  /**
   * @remarks
   * Returns all custom conditions after default values are populated. Extraction is triggered when any condition is met. This field is not returned when the system default policy is used.
   */
  trigger?: CreateMemoryRuleResponseBodyDataTrigger;
  /**
   * @remarks
   * The last update time in RFC 3339 format with time zone.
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
      strategy: CreateMemoryRuleResponseBodyDataStrategy,
      trigger: CreateMemoryRuleResponseBodyDataTrigger,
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

export class CreateMemoryRuleResponseBody extends $dara.Model {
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
   * The processing result of the request.
   */
  data?: CreateMemoryRuleResponseBodyData;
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
   * The description of the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. Provide this value when troubleshooting call issues.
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
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateMemoryRuleResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

