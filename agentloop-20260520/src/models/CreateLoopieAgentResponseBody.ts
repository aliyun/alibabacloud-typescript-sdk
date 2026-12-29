// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the agent was created. This field may be omitted in the creation response. You can call GetLoopieAgent to query it.
   * 
   * @example
   * 2026-12-01T08:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description submitted in the current request. After a repeated creation, you can call GetLoopieAgent to query the saved description.
   * 
   * @example
   * AgentLoop global assistant
   */
  description?: string;
  /**
   * @remarks
   * The business name of the Loopie assistant. This name is used when creating a session.
   * 
   * @example
   * agentloop_bot
   */
  name?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The time when the agent was last updated. This field may be omitted in the creation response. You can call GetLoopieAgent to query it.
   * 
   * @example
   * 2026-12-01T09:00:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the agent belongs.
   * 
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

