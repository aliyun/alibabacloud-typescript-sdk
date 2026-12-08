// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendAgentMessageRequest extends $dara.Model {
  /**
   * @remarks
   * The content of the message sent to the agent.
   * 
   * This parameter is required.
   * 
   * @example
   * Help me query the backup protection status of ECS instances in the China (Hangzhou) region
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

