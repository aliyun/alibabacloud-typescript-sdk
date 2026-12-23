// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieAgentRequest extends $dara.Model {
  /**
   * @example
   * AgentLoop 全局助手
   */
  description?: string;
  /**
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

