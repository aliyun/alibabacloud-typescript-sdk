// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelAgentChatRequest extends $dara.Model {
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
   * The ID of the conversation to stop.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The ID of the turn to cancel, which can be up to 128 characters in length. If you specify this parameter, only the run corresponding to this turn is canceled. This prevents accidental cancellation of newly initiated turns in the same conversation. If you do not specify this parameter, the current active run is canceled.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  expectedTurnId?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'agentType',
      conversationId: 'conversationId',
      expectedTurnId: 'expectedTurnId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      conversationId: 'string',
      expectedTurnId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

