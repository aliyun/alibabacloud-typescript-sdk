// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryRuleRequestBodyStrategy extends $dara.Model {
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

export class CreateMemoryRuleRequestBodyTrigger extends $dara.Model {
  /**
   * @remarks
   * Triggers extraction after a specified time elapses from the first new message in the same session. Valid values: 10 to 3000 seconds.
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
   * Triggers extraction when the cumulative number of new messages in the same session reaches the specified threshold. Valid values: 1 to 50.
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
   * Triggers extraction when the cumulative token count of new messages in the same session reaches the specified threshold. Valid values: 100 to 500000. If the message count is not configured, extraction is also triggered when the cumulative number of messages reaches 100.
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

export class CreateMemoryRuleRequestBody extends $dara.Model {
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
   * Specifies whether the rule is enabled. If this parameter is omitted during creation, the default value is true.
   */
  enabled?: boolean;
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
   * The memory extraction strategy, which includes the strategy type and custom extraction requirements.
   * 
   * This parameter is required.
   */
  strategy?: CreateMemoryRuleRequestBodyStrategy;
  /**
   * @remarks
   * Specifies the conditions that trigger extraction. Extraction can be triggered based on the message count, token count, or time interval. Extraction is triggered when any configured condition is met. If this parameter is omitted or an empty object {} is passed, the system default policy is used.
   * 
   * **if can be null:**
   * false
   */
  trigger?: CreateMemoryRuleRequestBodyTrigger;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      enabled: 'enabled',
      name: 'name',
      strategy: 'strategy',
      trigger: 'trigger',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      enabled: 'boolean',
      name: 'string',
      strategy: CreateMemoryRuleRequestBodyStrategy,
      trigger: CreateMemoryRuleRequestBodyTrigger,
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

export class CreateMemoryRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The request body for this operation.
   * 
   * This parameter is required.
   */
  body?: CreateMemoryRuleRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateMemoryRuleRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

