// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmRequestToolCalls extends $dara.Model {
  /**
   * @remarks
   * The tool ID returned by the Chat operation.
   * 
   * @example
   * call_662cc029b3444d8d923a7ea6
   */
  id?: string;
  /**
   * @remarks
   * The parameters for the tool invocation, returned by the Chat operation.
   * 
   * @example
   * {
   *     "region": "cn-beijing",
   *      "command": "api put-bucket-acl --bucket xxx --acl private"
   * }
   */
  input?: { [key: string]: any };
  /**
   * @remarks
   * The type of the tool invocation, returned by the Chat operation.
   * 
   * @example
   * create_bucket
   */
  inputType?: string;
  /**
   * @remarks
   * The command executed during the tool invocation, returned by the Chat operation.
   * 
   * @example
   * {
   *     "command": "api put-bucket-acl --bucket xxx --acl private",
   *     "region": "cn-hangzhou"
   * }
   */
  modifiedInput?: { [key: string]: any };
  /**
   * @remarks
   * The consumer name.
   * 
   * @example
   * ossutil_safe
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the user needs to provide the confirmed field. This value is returned by the Chat operation.
   * 
   * @example
   * true
   */
  requiresConfirmation?: boolean;
  /**
   * @remarks
   * Specifies whether the user needs to provide modified parameters. This value is returned by the Chat operation.
   * 
   * @example
   * true
   */
  requiresParamInput?: boolean;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      input: 'input',
      inputType: 'inputType',
      modifiedInput: 'modifiedInput',
      name: 'name',
      requiresConfirmation: 'requiresConfirmation',
      requiresParamInput: 'requiresParamInput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      input: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      inputType: 'string',
      modifiedInput: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      name: 'string',
      requiresConfirmation: 'boolean',
      requiresParamInput: 'boolean',
    };
  }

  validate() {
    if(this.input) {
      $dara.Model.validateMap(this.input);
    }
    if(this.modifiedInput) {
      $dara.Model.validateMap(this.modifiedInput);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ConfirmRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the tool execution is approved.
   * 
   * @example
   * true
   */
  confirmed?: boolean;
  /**
   * @remarks
   * The current execution phase.
   * 
   * @example
   * PARAM_INPUT
   */
  phase?: string;
  /**
   * @remarks
   * The reason for the tool call decision.
   * 
   * @example
   * null
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the Q&A session.
   * 
   * @example
   * UUID
   */
  sessionId?: string;
  /**
   * @remarks
   * The tool invocations.
   */
  toolCalls?: ConfirmRequestToolCalls[];
  /**
   * @remarks
   * The dedicated environment name of the agent.
   * 
   * @example
   * poc
   */
  env?: string;
  static names(): { [key: string]: string } {
    return {
      confirmed: 'confirmed',
      phase: 'phase',
      reason: 'reason',
      sessionId: 'sessionId',
      toolCalls: 'toolCalls',
      env: 'env',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmed: 'boolean',
      phase: 'string',
      reason: 'string',
      sessionId: 'string',
      toolCalls: { 'type': 'array', 'itemType': ConfirmRequestToolCalls },
      env: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.toolCalls)) {
      $dara.Model.validateArray(this.toolCalls);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

