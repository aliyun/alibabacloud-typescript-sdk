// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The POP response code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Indicates whether the CodeAgent sandbox session was successfully deleted.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The details of the deletion result returned by CodeAgent.
   * 
   * @example
   * {"success":true,"message":"Session exampleSessionId was deleted (state=Conv Idle, sandbox=sandbox-example)"}
   */
  detail?: { [key: string]: any };
  /**
   * @remarks
   * The identifier of the CodeAgent environment where the delete operation was actually performed.
   * 
   * @example
   * prod
   */
  env?: string;
  /**
   * @remarks
   * The response message. The value is success if the request is successful, or an error description if the request fails.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID, used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the session for which the delete operation was performed.
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      deleted: 'deleted',
      detail: 'detail',
      env: 'env',
      message: 'message',
      requestId: 'requestId',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      deleted: 'boolean',
      detail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      env: 'string',
      message: 'string',
      requestId: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    if(this.detail) {
      $dara.Model.validateMap(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

