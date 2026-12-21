// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetAgentSessionConfigRequestParams extends $dara.Model {
  /**
   * @remarks
   * Optional. Specify `plan`, `default`, `auto-edit`, `auto`, or `yolo`, subject to the modes allowed by the current session.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * The ID of a model supported by the current session.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * Optional. Call `ListAgentModels` to see the reasoning effort levels supported by the target model. Use `default` to apply the model\"s default level.
   * 
   * @example
   * medium
   */
  reasoningEffort?: string;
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
      mode: 'Mode',
      modelId: 'ModelId',
      reasoningEffort: 'ReasoningEffort',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      modelId: 'string',
      reasoningEffort: 'string',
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

export class SetAgentSessionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the caller request.
   * 
   * @example
   * session-config-set-001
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
   * The session configuration update request.
   * 
   * This parameter is required.
   */
  params?: SetAgentSessionConfigRequestParams;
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
      params: SetAgentSessionConfigRequestParams,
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

