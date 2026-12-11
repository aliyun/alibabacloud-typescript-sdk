// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the digital employee, represented as a decimal string.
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
   * The description of the business result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The technical name of the digital employee.
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      code: 'code',
      message: 'message',
      operatingObjectName: 'operatingObjectName',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      code: 'string',
      message: 'string',
      operatingObjectName: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

