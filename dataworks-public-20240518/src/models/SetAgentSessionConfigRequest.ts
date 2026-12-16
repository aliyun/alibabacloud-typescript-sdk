// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetAgentSessionConfigRequestParams extends $dara.Model {
  /**
   * @remarks
   * Optional. The target execution mode. Valid values: plan, default, auto-edit, auto, and yolo. The actual valid values depend on the modes allowed for the current session.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the target model. Specify a model ID supported by the current session.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * Optional. The target reasoning effort. You can call ListAgentModels to query the reasoning effort levels supported by the target model. If you set this parameter to default, the default value of the model is used.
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

