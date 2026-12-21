// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentSessionConfigRequestParams extends $dara.Model {
  /**
   * @remarks
   * The session ID returned by CreateAgentSession.
   * 
   * This parameter is required.
   * 
   * @example
   * 4a2b5e2f-1385-4b0b-84bc-79c8f20c9ba3
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentSessionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the caller request.
   * 
   * @example
   * session-config-001
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC version.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The session configuration query request.
   * 
   * This parameter is required.
   */
  params?: GetAgentSessionConfigRequestParams;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      params: GetAgentSessionConfigRequestParams,
    };
  }

  validate() {
    if(this.params && typeof (this.params as any).validate === 'function') {
      (this.params as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

