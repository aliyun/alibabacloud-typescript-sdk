// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital employee. Use a decimal string.
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * The business execution status code. The value is 200 when the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The business result description.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the digital employee configuration has been saved.
   * 
   * @example
   * true
   */
  updated?: boolean;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      code: 'code',
      message: 'message',
      requestId: 'requestId',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      code: 'string',
      message: 'string',
      requestId: 'string',
      updated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

