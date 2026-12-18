// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMemoryRuleResponseBodyDataStrategy extends $dara.Model {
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
   * The type of the memory extraction strategy. Valid values: auto (automatic extraction, which currently generates semantic memories), semantic (semantic memory), skill (skill), user_profile (user preference), and session_summary (session summary).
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

export class GetMemoryRuleResponseBodyDataTrigger extends $dara.Model {
  /**
   * @remarks
   * The trigger interval. Timing starts when the server receives the earliest message to be extracted in the same session, and extraction is triggered when the specified interval is reached. Subsequent messages do not reset the timer. Extraction is not triggered when there are no messages to be extracted. Unit: seconds. Valid values: 10 to 3,000. Default value: 20.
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
   * The threshold for the number of messages to be extracted in the same session. Extraction is triggered when the cumulative number of messages reaches this value. Each message is counted once, regardless of the role and message type. Valid values: 1 to 50. Default value: 6.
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
   * The threshold for the number of tokens in the text of messages to be extracted in the same session. Extraction is triggered when the cumulative number of tokens reaches this value. Valid values: 100 to 500,000. Default value: 5,000.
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

export class GetMemoryRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the rule was created. The time is in RFC 3339 format with time zone information.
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
   * The number of failed tasks corresponding to the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  failedTaskCount?: number;
  /**
   * @remarks
   * The start time of the latest task. The time is in RFC 3339 format with time zone information.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  lastExecutedAt?: string;
  /**
   * @remarks
   * The ID of the latest task for the rule.
   * 
   * @example
   * task-2f5f9c5a8d0e4c3b
   */
  lastTaskId?: string;
  /**
   * @remarks
   * The execution status of the latest task for the rule.
   * 
   * @example
   * SUCCEEDED
   */
  lastTaskStatus?: string;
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
   * The memory extraction strategy, including the strategy type and custom extraction requirements.
   * 
   * This parameter is required.
   */
  strategy?: GetMemoryRuleResponseBodyDataStrategy;
  /**
   * @remarks
   * The number of successful tasks corresponding to the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  succeededTaskCount?: number;
  /**
   * @remarks
   * The total number of tasks corresponding to the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  taskCount?: number;
  /**
   * @remarks
   * Returns all custom conditions with default values populated. Extraction is triggered when any condition is met. This field is not returned when the system default strategy is used.
   */
  trigger?: GetMemoryRuleResponseBodyDataTrigger;
  /**
   * @remarks
   * The time when the rule was last updated. The time is in RFC 3339 format with time zone information.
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
      failedTaskCount: 'failedTaskCount',
      lastExecutedAt: 'lastExecutedAt',
      lastTaskId: 'lastTaskId',
      lastTaskStatus: 'lastTaskStatus',
      memoryStoreId: 'memoryStoreId',
      name: 'name',
      ruleId: 'ruleId',
      strategy: 'strategy',
      succeededTaskCount: 'succeededTaskCount',
      taskCount: 'taskCount',
      trigger: 'trigger',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      enabled: 'boolean',
      failedTaskCount: 'number',
      lastExecutedAt: 'string',
      lastTaskId: 'string',
      lastTaskStatus: 'string',
      memoryStoreId: 'string',
      name: 'string',
      ruleId: 'string',
      strategy: GetMemoryRuleResponseBodyDataStrategy,
      succeededTaskCount: 'number',
      taskCount: 'number',
      trigger: GetMemoryRuleResponseBodyDataTrigger,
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

export class GetMemoryRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The code of the request processing result.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The processing result of the request.
   */
  data?: GetMemoryRuleResponseBodyData;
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
   * The unique identifier of the request. You can provide this value for troubleshooting.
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
      data: GetMemoryRuleResponseBodyData,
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

