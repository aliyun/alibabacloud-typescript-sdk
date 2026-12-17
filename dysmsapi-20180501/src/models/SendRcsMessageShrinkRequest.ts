// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRcsMessageShrinkRequest extends $dara.Model {
  /**
   * @example
   * demo-agent
   */
  agentId?: string;
  contentShrink?: string;
  /**
   * @example
   * APPT-001
   */
  extra?: string;
  /**
   * @example
   * +12025550123
   */
  recipient?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      contentShrink: 'Content',
      extra: 'Extra',
      recipient: 'Recipient',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      contentShrink: 'string',
      extra: 'string',
      recipient: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

