// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions extends $dara.Model {
  /**
   * @remarks
   * The display name. This field is used only for display purposes. If no name is provided at runtime, the candidate value is used.
   * 
   * @example
   * Plan
   */
  name?: string;
  /**
   * @remarks
   * The candidate value. Pass this value to the corresponding Mode or ReasoningEffort field during configuration.
   * 
   * @example
   * plan
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions extends $dara.Model {
  /**
   * @remarks
   * The UI category. mode indicates the execution mode, and thought_level indicates the reasoning effort. This field is used only for display grouping.
   * 
   * @example
   * mode
   */
  category?: string;
  /**
   * @remarks
   * The current selected value. This value is consistent with the corresponding effective field in the same response.
   * 
   * @example
   * plan
   */
  currentValue?: string;
  /**
   * @remarks
   * The configuration ID. mode corresponds to Mode, and reasoningEffort corresponds to ReasoningEffort. Unrecognized IDs are ignored.
   * 
   * @example
   * mode
   */
  id?: string;
  /**
   * @remarks
   * The candidate options for the current session. The options are returned in the runtime order and are still verified by the server during actual configuration.
   */
  options?: SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions[];
  /**
   * @remarks
   * The configuration type. A value of select indicates single selection from candidate values.
   * 
   * @example
   * select
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      currentValue: 'CurrentValue',
      id: 'Id',
      options: 'Options',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      currentValue: 'string',
      id: 'string',
      options: { 'type': 'array', 'itemType': SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.options)) {
      $dara.Model.validateArray(this.options);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetAgentSessionConfigResponseBodyJsonRpcResponseResult extends $dara.Model {
  /**
   * @remarks
   * The modes and reasoning effort levels reported by the current runtime and supported by the operation. These options vary with the model. If no complete candidates are available, the corresponding items are omitted. If all items are missing, this field is omitted. Refresh the options based on the latest response each time. To query model candidates, call ListAgentModels.
   */
  configOptions?: SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions[];
  /**
   * @remarks
   * The current execution mode. This field is omitted if the value is not provided at runtime.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the effective model. This value corresponds to the ModelId returned by ListAgentModels. When specifying a model in InitialConfigOptions, set the Model field to this value.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * The effective reasoning effort. This field is omitted if the value is not provided at runtime. After a model switch, the actual value returned in this response prevails.
   * 
   * @example
   * medium
   */
  reasoningEffort?: string;
  static names(): { [key: string]: string } {
    return {
      configOptions: 'ConfigOptions',
      mode: 'Mode',
      modelId: 'ModelId',
      reasoningEffort: 'ReasoningEffort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configOptions: { 'type': 'array', 'itemType': SetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions },
      mode: 'string',
      modelId: 'string',
      reasoningEffort: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.configOptions)) {
      $dara.Model.validateArray(this.configOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetAgentSessionConfigResponseBodyJsonRpcResponse extends $dara.Model {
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
   * The current session configuration.
   */
  result?: SetAgentSessionConfigResponseBodyJsonRpcResponseResult;
  /**
   * @remarks
   * The UNIX timestamp. Unit: milliseconds.
   * 
   * @example
   * 1789549200000
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      result: 'Result',
      timestamp: 'Timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      result: SetAgentSessionConfigResponseBodyJsonRpcResponseResult,
      timestamp: 'number',
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetAgentSessionConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC response.
   */
  jsonRpcResponse?: SetAgentSessionConfigResponseBodyJsonRpcResponse;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A0B6E0-E005-1465-B5DE-5CD17677426F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      jsonRpcResponse: 'JsonRpcResponse',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jsonRpcResponse: SetAgentSessionConfigResponseBodyJsonRpcResponse,
      requestId: 'string',
    };
  }

  validate() {
    if(this.jsonRpcResponse && typeof (this.jsonRpcResponse as any).validate === 'function') {
      (this.jsonRpcResponse as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

