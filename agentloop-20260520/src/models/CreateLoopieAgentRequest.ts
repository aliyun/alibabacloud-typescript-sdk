// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the agent. The existing description is not updated when you repeatedly create the agent.
   * 
   * @example
   * AgentLoop global assistant
   */
  description?: string;
  /**
   * @remarks
   * The business name of the Loopie assistant. This parameter is required. Set this parameter to agentloop_bot.
   * 
   * @example
   * agentloop_bot
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

