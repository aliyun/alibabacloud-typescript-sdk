// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMemoryRuleRequestBodyStrategy extends $dara.Model {
  /**
   * @remarks
   * The extraction requirements to update. If omitted, the original value is retained. If an empty string is provided, the value is cleared. The auto type does not support non-empty instructions. When switching to auto, you must clear existing instructions.
   * 
   * @example
   * Retain only long-term preferences explicitly expressed by the user
   */
  instruction?: string;
  /**
   * @remarks
   * The type of the memory extraction strategy. Valid values: auto (automatic extraction, which currently generates semantic memories), semantic (semantic memory), skill (skill memory), user_profile (user preference), and session_summary (session summary).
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

export class UpdateMemoryRuleRequestBodyTrigger extends $dara.Model {
  /**
   * @remarks
   * Timing starts from the first new message in the same session. Extraction is triggered after the specified time elapses. Valid values: 10 to 3000.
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
   * Extraction is triggered when the cumulative number of new messages in the same session reaches the specified threshold. Valid values: 1 to 50.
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
   * Extraction is triggered when the cumulative number of tokens in the text of new messages within the same session reaches the specified threshold. Valid values: 100 to 500000. If the message count is not configured simultaneously, extraction is also triggered when the cumulative number of messages reaches 100.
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

export class UpdateMemoryRuleRequestBody extends $dara.Model {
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
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the memory rule. The name must be 1 to 128 characters in length.
   * 
   * @example
   * Long-term preferences
   */
  name?: string;
  /**
   * @remarks
   * The memory extraction strategy, including the strategy type and custom extraction requirements.
   */
  strategy?: UpdateMemoryRuleRequestBodyStrategy;
  /**
   * @remarks
   * The newly configured conditions replace the existing conditions. Extraction is triggered when any condition is met. If omitted, the original settings are retained. If {} is passed, the system default policy is restored.
   * 
   * **if can be null:**
   * false
   */
  trigger?: UpdateMemoryRuleRequestBodyTrigger;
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
      strategy: UpdateMemoryRuleRequestBodyStrategy,
      trigger: UpdateMemoryRuleRequestBodyTrigger,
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

export class UpdateMemoryRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The request body for this operation.
   * 
   * This parameter is required.
   */
  body?: UpdateMemoryRuleRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UpdateMemoryRuleRequestBody,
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

