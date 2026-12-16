// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions extends $dara.Model {
  /**
   * @remarks
   * Used only for display. The candidate value is used when the runtime does not provide a name.
   * 
   * @example
   * Plan
   */
  name?: string;
  /**
   * @remarks
   * Pass this value to the corresponding Mode or ReasoningEffort field when configuring.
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

export class GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions extends $dara.Model {
  /**
   * @remarks
   * mode indicates the execution mode, and thought_level indicates the reasoning effort. Used only for display grouping.
   * 
   * @example
   * mode
   */
  category?: string;
  /**
   * @remarks
   * Consistent with the corresponding active field in the same response.
   * 
   * @example
   * plan
   */
  currentValue?: string;
  /**
   * @remarks
   * mode corresponds to Mode, and reasoningEffort corresponds to ReasoningEffort. Unrecognized IDs are ignored.
   * 
   * @example
   * mode
   */
  id?: string;
  /**
   * @remarks
   * Returned in runtime order. The server still validates the values during actual configuration.
   */
  options?: GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions[];
  /**
   * @remarks
   * select indicates a single selection from candidate values.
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
      options: { 'type': 'array', 'itemType': GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptionsOptions },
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

export class GetAgentSessionConfigResponseBodyJsonRpcResponseResult extends $dara.Model {
  /**
   * @remarks
   * The execution modes and reasoning effort levels that the current runtime reports and the API supports. The options vary by model. The response omits any option without a complete set of values and omits this field if no options remain. Use the latest response to refresh the options. To list available models, call `ListAgentModels`.
   */
  configOptions?: GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions[];
  /**
   * @remarks
   * Omitted when the runtime does not provide this value.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * Corresponds to the ModelId returned by ListAgentModels. When specifying a model in InitialConfigOptions, set the Model field to this value.
   * 
   * @example
   * qwen3.8-max
   */
  modelId?: string;
  /**
   * @remarks
   * Omitted when the runtime does not provide this value.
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
      configOptions: { 'type': 'array', 'itemType': GetAgentSessionConfigResponseBodyJsonRpcResponseResultConfigOptions },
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

export class GetAgentSessionConfigResponseBodyJsonRpcResponse extends $dara.Model {
  /**
   * @remarks
   * The request ID of the caller.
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
   * The current configuration of the session.
   */
  result?: GetAgentSessionConfigResponseBodyJsonRpcResponseResult;
  /**
   * @remarks
   * The UNIX timestamp in milliseconds.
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
      result: GetAgentSessionConfigResponseBodyJsonRpcResponseResult,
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

export class GetAgentSessionConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC response.
   */
  jsonRpcResponse?: GetAgentSessionConfigResponseBodyJsonRpcResponse;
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
      jsonRpcResponse: GetAgentSessionConfigResponseBodyJsonRpcResponse,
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

