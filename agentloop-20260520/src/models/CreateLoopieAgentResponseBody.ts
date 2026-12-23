// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieAgentResponseBody extends $dara.Model {
  /**
   * @example
   * 2026-12-01T08:00:00Z
   */
  createdAt?: string;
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
  /**
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @example
   * 2026-12-01T09:00:00Z
   */
  updatedAt?: string;
  /**
   * @example
   * 1234567890123456
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      name: 'name',
      requestId: 'requestId',
      updatedAt: 'updatedAt',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      name: 'string',
      requestId: 'string',
      updatedAt: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

