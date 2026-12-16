// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentSessionRequestParamsMetaAgent extends $dara.Model {
  /**
   * @remarks
   * The name of the agent bound to the session. This parameter is required.
   * * dataworks_data_agent: DataWorks built-in agent - Data Agent, which provides AI capabilities for the entire data development lifecycle, including data integration, development, O&M, governance, and analysis.
   * * dataworks_chatbi_agent: DataWorks built-in agent - ChatBI, which uses natural language processing and intelligent analysis technologies to automate the entire analysis process from requirement parsing, data extraction, and automatic code generation to visual report output through conversational interaction.
   * * dataworks_ai_assistant_agent: DataWorks built-in agent - AI Assistant Service, an enterprise-grade AI assistant for DataWorks built on open-source frameworks such as OpenClaw and Hermes Agent.
   * 
   * @example
   * dataworks_data_agent
   */
  agentName?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentSessionRequestParamsMetaConfigSessionTags extends $dara.Model {
  /**
   * @remarks
   * The session tag. You can filter sessions based on session tags. For example, if you use a fixed RAM user to call an API operation, but the calling system has its own account system, and you need to filter the session list based on the account ID, you can pass the account ID of the calling system as this tag. The value can be up to 128 characters in length and can contain letters, digits, hyphens (-), and underscores (_).
   * 
   * @example
   * chatbi
   */
  sessionTagCode?: string;
  static names(): { [key: string]: string } {
    return {
      sessionTagCode: 'SessionTagCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sessionTagCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentSessionRequestParamsMetaConfig extends $dara.Model {
  /**
   * @remarks
   * The session source identifier, which facilitates retrieval by source. For example, if an agent is used on both Page A and Page B, and you want to display only sessions created on Page A when viewing Page A, you can filter sessions based on this parameter. The value can be up to 128 characters in length and can contain letters, digits, hyphens (-), and underscores (_).
   * 
   * @example
   * openapi_sdk
   */
  sessionSource?: string;
  /**
   * @remarks
   * The list of session tags. You can search and filter sessions based on these tags later.
   */
  sessionTags?: CreateAgentSessionRequestParamsMetaConfigSessionTags[];
  static names(): { [key: string]: string } {
    return {
      sessionSource: 'SessionSource',
      sessionTags: 'SessionTags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sessionSource: 'string',
      sessionTags: { 'type': 'array', 'itemType': CreateAgentSessionRequestParamsMetaConfigSessionTags },
    };
  }

  validate() {
    if(Array.isArray(this.sessionTags)) {
      $dara.Model.validateArray(this.sessionTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentSessionRequestParamsMetaInitialConfigOptions extends $dara.Model {
  /**
   * @remarks
   * The CU specifications of the session instance. Only 2, 4, 8, and 12 are supported. If omitted, the instance CU is not specified, and reuse in shared mode is not restricted by CU. If specified, shared mode only reuses instances with the same CU, and creates a new instance if the CU does not match.
   * 
   * @example
   * 4
   */
  cu?: string;
  /**
   * @remarks
   * The execution mode.
   * * `chat` uses conversational mode for simple data queries and questions. It responds quickly and uses fewer tokens. Use it for simple tasks.
   * * `cli` uses sandbox mode for complex tasks such as data analysis, data processing, and coding. The model can analyze and solve problems independently. This mode runs more slowly and uses more tokens than `chat`.
   * 
   * @example
   * chat
   */
  executionLane?: string;
  /**
   * @remarks
   * The authorization mode for script execution. Currently, OpenAPI supports only the yolo mode.
   * * yolo: automatic authorization, which requires no manual intervention and allows the model to process automatically.
   * 
   * @example
   * yolo
   */
  mode?: string;
  /**
   * @remarks
   * The model ID. Use the full model identifier supported by the target environment. If omitted, the default model is used. If specified, the server verifies its availability and applies it before the session is successfully created.
   * 
   * @example
   * qwen3.7-max(openai)
   */
  model?: string;
  /**
   * @remarks
   * The DataWorks workspace ID. Used to initialize the session project context. If omitted, it is processed as having no project, and can be corrected or switched later by the project context of PromptAgentSession.
   * 
   * @example
   * 12345
   */
  projectId?: string;
  /**
   * @remarks
   * The reasoning effort. Use a value that the target model supports. Set this field to `none` to disable reasoning or to `default` to use the model\"s default. Session creation fails if the value is unsupported or the runtime fails to apply it. Omit this field to keep the current setting. A successful update also changes the default for the daemon workspace.
   * 
   * @example
   * none
   */
  reasoningEffort?: string;
  /**
   * @remarks
   * The ID of the resource group used for initialization.
   * 
   * @example
   * Serverless_res_group_123123123_564657857
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The names of the loaded custom skills. Separate multiple names with commas (,).
   * 
   * @example
   * skill-name-1,skill-name2,skill-name-3
   */
  skills?: string;
  static names(): { [key: string]: string } {
    return {
      cu: 'Cu',
      executionLane: 'ExecutionLane',
      mode: 'Mode',
      model: 'Model',
      projectId: 'ProjectId',
      reasoningEffort: 'ReasoningEffort',
      resourceGroupId: 'ResourceGroupId',
      skills: 'Skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'string',
      executionLane: 'string',
      mode: 'string',
      model: 'string',
      projectId: 'string',
      reasoningEffort: 'string',
      resourceGroupId: 'string',
      skills: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentSessionRequestParamsMeta extends $dara.Model {
  /**
   * @remarks
   * The agent configuration for this session. Valid values are the results returned by the ListAgents operation.
   */
  agent?: CreateAgentSessionRequestParamsMetaAgent;
  /**
   * @remarks
   * The session parameter settings, such as filter parameter settings based on the session source and session tags.
   */
  config?: CreateAgentSessionRequestParamsMetaConfig;
  /**
   * @remarks
   * The advanced parameter settings for the agent execution environment.
   */
  initialConfigOptions?: CreateAgentSessionRequestParamsMetaInitialConfigOptions;
  static names(): { [key: string]: string } {
    return {
      agent: 'Agent',
      config: 'Config',
      initialConfigOptions: 'InitialConfigOptions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agent: CreateAgentSessionRequestParamsMetaAgent,
      config: CreateAgentSessionRequestParamsMetaConfig,
      initialConfigOptions: CreateAgentSessionRequestParamsMetaInitialConfigOptions,
    };
  }

  validate() {
    if(this.agent && typeof (this.agent as any).validate === 'function') {
      (this.agent as any).validate();
    }
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(this.initialConfigOptions && typeof (this.initialConfigOptions as any).validate === 'function') {
      (this.initialConfigOptions as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentSessionRequestParams extends $dara.Model {
  /**
   * @remarks
   * The extended metadata that carries agent binding, session source, and tags.
   */
  meta?: CreateAgentSessionRequestParamsMeta;
  static names(): { [key: string]: string } {
    return {
      meta: 'Meta',
    };
  }

  static types(): { [key: string]: any } {
    return {
      meta: CreateAgentSessionRequestParamsMeta,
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

export class CreateAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID passed by the requester, which is returned as-is.
   * 
   * @example
   * 4758330557805415712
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
  params?: CreateAgentSessionRequestParams;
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
      params: CreateAgentSessionRequestParams,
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

