// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RespondAgentActionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the action to respond to. This value is obtained from the action_id field of the action event in the ChatSse event stream.
   * 
   * This parameter is required.
   * 
   * @example
   * exec:01J5ZKQ8M7N2P4R6T8V0W2X4Y6
   */
  actionId?: string;
  /**
   * @remarks
   * The action type. Valid values: exec (command execution approval), plugin (plugin operation approval), and question (clarification question). If this parameter is not specified, the type is inferred from the prefix of the actionId.
   * 
   * @example
   * exec
   */
  actionKind?: string;
  /**
   * @remarks
   * The agent type. Valid values: MaxAgent (default, MaxCompute intelligent assistant) and DataAgent (data analytics agent).
   * 
   * @example
   * DataAgent
   */
  agentType?: string;
  /**
   * @remarks
   * The conversation ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The approval decision. This parameter is required for approval actions. Valid values: allow-once (allows the action this time) and deny (rejects the action). The value allow-always is not accepted. This field is ignored for question actions. Use optionIds and freeText to answer questions instead.
   * 
   * This parameter is required.
   * 
   * @example
   * allow-once
   */
  decision?: string;
  /**
   * @remarks
   * The free-text answer for question actions. The maximum length is 2,048 characters. This parameter is accepted only when the question allows free-text answers.
   * 
   * @example
   * Analyze the data for the last 30 days
   */
  freeText?: string;
  /**
   * @remarks
   * The list of option IDs for question actions. A maximum of six options are allowed. For single-choice questions, a maximum of one option is allowed. You can specify zero options, but you must provide a non-empty freeText value in this case.
   */
  optionIds?: string[];
  /**
   * @remarks
   * A reserved field. The server does not consume this field.
   * 
   * @example
   * Supplementary description
   */
  responseText?: string;
  static names(): { [key: string]: string } {
    return {
      actionId: 'actionId',
      actionKind: 'actionKind',
      agentType: 'agentType',
      conversationId: 'conversationId',
      decision: 'decision',
      freeText: 'freeText',
      optionIds: 'optionIds',
      responseText: 'responseText',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionId: 'string',
      actionKind: 'string',
      agentType: 'string',
      conversationId: 'string',
      decision: 'string',
      freeText: 'string',
      optionIds: { 'type': 'array', 'itemType': 'string' },
      responseText: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.optionIds)) {
      $dara.Model.validateArray(this.optionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

