// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PromptAgentSessionRequestParamsMetaInitialConfigOptions extends $dara.Model {
  /**
   * @remarks
   * Supports plan, default, auto-edit, auto, and yolo. The permission mode is not changed due to model downgrade.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * Specifies the model identifier to use for the current turn. If the model is offline, the runtime attempts to use the currently available default model.
   * 
   * @example
   * qwen4-max
   */
  model?: string;
  /**
   * @remarks
   * Supports none, default, low, medium, high, xhigh, and max. If the selected model does not support the specified reasoning effort, the default value of the model is used.
   * 
   * @example
   * high
   */
  reasoningEffort?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      model: 'Model',
      reasoningEffort: 'ReasoningEffort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      model: 'string',
      reasoningEffort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PromptAgentSessionRequestParamsMeta extends $dara.Model {
  /**
   * @remarks
   * The map type. In custom agent scenarios, some placeholder parameters can be replaced by using this value.
   * 
   * @example
   * {
   *    "key1": "value1",
   *    "key2": "value2"
   * }
   */
  context?: any;
  /**
   * @remarks
   * Applies only to Data Agent runtimes that support turn-level configuration. A value of true requests up to three suggestions, false disables suggestions for the current turn, and omitting or passing null inherits the runtime settings. This value applies only to the current turn and is not saved as a session configuration. Subscribe to followup_suggestion through GetAgentSessionEvents, and display the suggestions for the current turn after receiving the successful final state of the Prompt. The absence of suggestions does not affect the completion of the response.
   * 
   * @example
   * true
   */
  enableFollowupSuggestions?: boolean;
  /**
   * @remarks
   * Model, Mode, and ReasoningEffort can be specified independently to overwrite the session and agent default configurations by field. These values participate only in the configuration parse for the current turn and are not saved as default values for the session or agent.
   */
  initialConfigOptions?: PromptAgentSessionRequestParamsMetaInitialConfigOptions;
  static names(): { [key: string]: string } {
    return {
      context: 'Context',
      enableFollowupSuggestions: 'EnableFollowupSuggestions',
      initialConfigOptions: 'InitialConfigOptions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: 'any',
      enableFollowupSuggestions: 'boolean',
      initialConfigOptions: PromptAgentSessionRequestParamsMetaInitialConfigOptions,
    };
  }

  validate() {
    if(this.initialConfigOptions && typeof (this.initialConfigOptions as any).validate === 'function') {
      (this.initialConfigOptions as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PromptAgentSessionRequestParamsPromptMeta extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to hide the prompt from the user. For example, if a user asks a question in the chat dialog box, such as "Sales in the last 7 days", and the calling system retrieves some business domain knowledge through RAG before calling the API operation, this knowledge needs to be added to the agent context but not displayed to the user. In this case, you can set this value to true.
   * 
   * @example
   * true
   */
  hide?: boolean;
  static names(): { [key: string]: string } {
    return {
      hide: 'Hide',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hide: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PromptAgentSessionRequestParamsPrompt extends $dara.Model {
  /**
   * @remarks
   * The file description.
   * 
   * @example
   * Takes effect when Type is set to resource_link. Example value: Sales order details.csv
   */
  description?: string;
  /**
   * @remarks
   * The prompt metadata extended by DataWorks.
   */
  meta?: PromptAgentSessionRequestParamsPromptMeta;
  /**
   * @remarks
   * The MIME type of the file.
   * 
   * @example
   * Takes effect when Type is set to resource_link. Example value: text/csv
   */
  mimeType?: string;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * Takes effect when Type is set to resource_link. Example value: xxx.csv
   */
  name?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * Takes effect only when Type is set to `resource_link`.
   * 
   * @example
   * 1231231
   */
  size?: number;
  /**
   * @remarks
   * **The text content.**
   * 
   * @example
   * Takes effect when Type is set to text. Example value: Sales in the last 7 days
   */
  text?: string;
  /**
   * @remarks
   * The file title.
   * 
   * @example
   * Takes effect when Type is set to resource_link. Example value: Sales order details.csv
   */
  title?: string;
  /**
   * @remarks
   * **The content block type.**
   * 
   * @example
   * Currently supported values: text and resource_link
   */
  type?: string;
  /**
   * @remarks
   * The URI of the file.
   * 
   * @example
   * Takes effect when Type is set to resource_link. Example value: oss://${bucket}/${ossKey}
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      meta: 'Meta',
      mimeType: 'MimeType',
      name: 'Name',
      size: 'Size',
      text: 'Text',
      title: 'Title',
      type: 'Type',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      meta: PromptAgentSessionRequestParamsPromptMeta,
      mimeType: 'string',
      name: 'string',
      size: 'number',
      text: 'string',
      title: 'string',
      type: 'string',
      uri: 'string',
    };
  }

  validate() {
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PromptAgentSessionRequestParams extends $dara.Model {
  /**
   * @remarks
   * The extended metadata.
   * >Notice: If the name of the agent bound to the specified session is dataworks_ai_assistant_agent (AI Assistant Service), you must provide the instance ID of the AI Assistant Service in the Context.agent.instanceId field of the extended metadata.</notice>
   */
  meta?: PromptAgentSessionRequestParamsMeta;
  /**
   * @remarks
   * The array of user message content blocks. For more information, see https://agentclientprotocol.com/protocol/content.
   */
  prompt?: PromptAgentSessionRequestParamsPrompt[];
  /**
   * @remarks
   * The ID of the target session. If the session does not exist, an SSE error frame is returned.
   * 
   * @example
   * sess_0f12abc34
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      meta: 'Meta',
      prompt: 'Prompt',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      meta: PromptAgentSessionRequestParamsMeta,
      prompt: { 'type': 'array', 'itemType': PromptAgentSessionRequestParamsPrompt },
      sessionId: 'string',
    };
  }

  validate() {
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    if(Array.isArray(this.prompt)) {
      $dara.Model.validateArray(this.prompt);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PromptAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID passed by the requester. This value is echoed back as is.
   * 
   * @example
   * 1021418411
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC version. Fixed to 2.0.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The business parameters.
   */
  params?: PromptAgentSessionRequestParams;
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
      params: PromptAgentSessionRequestParams,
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

