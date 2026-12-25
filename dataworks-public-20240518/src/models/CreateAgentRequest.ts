// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentRequestCallableAgents extends $dara.Model {
  /**
   * @remarks
   * The name of the agent.
   * 
   * @example
   * agent-1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentRequestExpertSuites extends $dara.Model {
  /**
   * @remarks
   * The source of the expert suite.
   * 
   * @example
   * OFFICIAL
   */
  source?: string;
  /**
   * @remarks
   * The ID of the expert suite.
   * 
   * @example
   * dataworks-data-analysis-extension
   */
  suiteId?: string;
  /**
   * @remarks
   * The published version number of the custom expert suite.
   * 
   * @example
   * 1
   */
  version?: number;
  /**
   * @remarks
   * The version selection expression.
   * 
   * @example
   * ^1.2.3
   */
  versionSelector?: string;
  static names(): { [key: string]: string } {
    return {
      source: 'Source',
      suiteId: 'SuiteId',
      version: 'Version',
      versionSelector: 'VersionSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      source: 'string',
      suiteId: 'string',
      version: 'number',
      versionSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentRequestInitialConfigOptions extends $dara.Model {
  /**
   * @remarks
   * The default execution mode. Valid values: plan, default, auto-edit, auto, and yolo.
   * 
   * @example
   * plan
   */
  mode?: string;
  /**
   * @remarks
   * The identifier of the model used by default by the agent. The actual model selection is based on the available models in the catalog at execution time.
   * 
   * @example
   * qwen4-max
   */
  model?: string;
  /**
   * @remarks
   * The default reasoning effort. Valid values: none, default, low, medium, high, xhigh, and max.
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

export class CreateAgentRequestSkills extends $dara.Model {
  /**
   * @remarks
   * The name of the skill.
   * 
   * @example
   * skill-1
   */
  name?: string;
  /**
   * @remarks
   * The ID of the official skill.
   * 
   * @example
   * dataworks-semantic
   */
  skillId?: string;
  /**
   * @remarks
   * The source of the skill.
   * 
   * @example
   * OFFICIAL
   */
  source?: string;
  /**
   * @remarks
   * The published version number of the custom skill.
   * 
   * @example
   * 1
   */
  version?: number;
  /**
   * @remarks
   * The version selection expression.
   * 
   * @example
   * ^1.2.3
   */
  versionSelector?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      skillId: 'SkillId',
      source: 'Source',
      version: 'Version',
      versionSelector: 'VersionSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      skillId: 'string',
      source: 'string',
      version: 'number',
      versionSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentRequestTools extends $dara.Model {
  /**
   * @remarks
   * The name of the built-in toolset. Required when Kind is BUILTIN_TOOLSET. Use a name supported by the target server. Omit when Kind is MCP_TOOLSET.
   * 
   * @example
   * web_search
   */
  builtinName?: string;
  /**
   * @remarks
   * The tool type. A valid tool reference must specify BUILTIN_TOOLSET or MCP_TOOLSET. For the former, BuiltinName must also be specified. For the latter, McpServerName must also be specified. The target server validates the reference based on the tool type.
   * 
   * @example
   * MCP_TOOLSET
   */
  kind?: string;
  /**
   * @remarks
   * The list of selected MCP tool names. If this parameter is omitted or an empty array is passed, no filtering by tool name is performed. Each item must be the name of a tool that actually exists in the target service.
   * 
   * @example
   * ["only-this-tool"]
   */
  mcpItems?: string[];
  /**
   * @remarks
   * The MCP service name. This parameter is required when Kind is MCP_TOOLSET. The service must be one that the current caller has permission to reference and that has an available published version.
   * 
   * @example
   * mcp-a
   */
  mcpServerName?: string;
  /**
   * @remarks
   * A reserved field for the legacy model. Specifying Name alone does not constitute a valid tool configuration and cannot replace Kind, BuiltinName, or McpServerName.
   * 
   * @example
   * search_tables
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      builtinName: 'BuiltinName',
      kind: 'Kind',
      mcpItems: 'McpItems',
      mcpServerName: 'McpServerName',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      builtinName: 'string',
      kind: 'string',
      mcpItems: { 'type': 'array', 'itemType': 'string' },
      mcpServerName: 'string',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.mcpItems)) {
      $dara.Model.validateArray(this.mcpItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentRequestVisibilityScope extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of projects to which the agent is visible. This parameter takes effect when Visibility is `PROJECT`.
   */
  projectIds?: string[];
  /**
   * @remarks
   * The list of IDs of users to whom the agent is visible. This parameter takes effect when Visibility is `USER`.
   */
  userIds?: string[];
  static names(): { [key: string]: string } {
    return {
      projectIds: 'ProjectIds',
      userIds: 'UserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectIds: { 'type': 'array', 'itemType': 'string' },
      userIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.projectIds)) {
      $dara.Model.validateArray(this.projectIds);
    }
    if(Array.isArray(this.userIds)) {
      $dara.Model.validateArray(this.userIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The list of child agents that can be called by this agent.
   */
  callableAgents?: CreateAgentRequestCallableAgents[];
  /**
   * @remarks
   * The description of the agent.
   * 
   * @example
   * Data analytics assistant
   */
  description?: string;
  /**
   * @remarks
   * The display name of the agent.
   * 
   * @example
   * My Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The optional workspace environment variables. They take effect for new managed sessions after the agent is published. Both keys and values are strings. Variables are stored in plaintext. Do not store secrets or other sensitive information.
   * 
   * @example
   * {"reportMode":"compact"}
   */
  envVars?: { [key: string]: string };
  /**
   * @remarks
   * The list of expert suite references.
   * 
   * @example
   * [{"Source":"OFFICIAL","SuiteId":"dataworks-data-analysis-extension"},{"SuiteId":"suite_example","Version":1}]
   */
  expertSuites?: CreateAgentRequestExpertSuites[];
  /**
   * @remarks
   * Saves the default model, execution mode, and reasoning effort for the agent. Each field is independently optional. When passed together with the legacy Model, the fields filled in this object override the corresponding legacy values.
   */
  initialConfigOptions?: CreateAgentRequestInitialConfigOptions;
  /**
   * @remarks
   * The extended metadata in key-value pairs.
   * 
   * @example
   * {}
   */
  metadata?: { [key: string]: any };
  /**
   * @remarks
   * The model configuration.
   * 
   * @example
   * {
   *           "modelName": "dataworks-public-bailian/qwen-max"
   *         }
   */
  model?: { [key: string]: any };
  /**
   * @remarks
   * The name of the agent. The name must be unique within the current account.
   * 
   * This parameter is required.
   * 
   * @example
   * my-agent
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether to publish immediately after creation. Valid values:
   * - true: Saves the draft and then requests publication.
   * - false or omitted: Only saves the draft.
   * Saving and publishing are not atomic operations. If publishing fails, the draft may already exist. Call GetAgent to read it back before retrying.
   * 
   * @example
   * false
   */
  publishImmediately?: boolean;
  /**
   * @remarks
   * The list of skill references. Official references only include Source=OFFICIAL and SkillId. Custom references use Name, and can explicitly specify an existing integer Version. Official references do not carry version selection fields.
   * 
   * @example
   * [{"Source":"OFFICIAL","SkillId":"dataworks-semantic"}]
   */
  skills?: CreateAgentRequestSkills[];
  /**
   * @remarks
   * The system prompt.
   * 
   * @example
   * You are a data analytics assistant.
   */
  systemPrompt?: string;
  /**
   * @remarks
   * The list of tool references. Uses the same tool type configuration as UpdateAgent. Each item must specify Kind and the corresponding configuration, and cannot only specify Name. The MCP service and tool names in the examples should be replaced with real values available to the current identity.
   * 
   * @example
   * [{"Kind":"MCP_TOOLSET","McpServerName":"mcp-a","McpItems":["only-this-tool"]}]
   */
  tools?: CreateAgentRequestTools[];
  /**
   * @remarks
   * The visibility level.<br>
   * `TENANT`: Visible within the account.<br>
   * `PROJECT`: Visible to specified projects.<br>
   * `USER`: Visible to specified users.
   * 
   * @example
   * TENANT
   */
  visibility?: string;
  /**
   * @remarks
   * The visibility scope. The corresponding fields are used based on Visibility.
   */
  visibilityScope?: CreateAgentRequestVisibilityScope;
  static names(): { [key: string]: string } {
    return {
      callableAgents: 'CallableAgents',
      description: 'Description',
      displayName: 'DisplayName',
      envVars: 'EnvVars',
      expertSuites: 'ExpertSuites',
      initialConfigOptions: 'InitialConfigOptions',
      metadata: 'Metadata',
      model: 'Model',
      name: 'Name',
      publishImmediately: 'PublishImmediately',
      skills: 'Skills',
      systemPrompt: 'SystemPrompt',
      tools: 'Tools',
      visibility: 'Visibility',
      visibilityScope: 'VisibilityScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callableAgents: { 'type': 'array', 'itemType': CreateAgentRequestCallableAgents },
      description: 'string',
      displayName: 'string',
      envVars: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      expertSuites: { 'type': 'array', 'itemType': CreateAgentRequestExpertSuites },
      initialConfigOptions: CreateAgentRequestInitialConfigOptions,
      metadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      model: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      name: 'string',
      publishImmediately: 'boolean',
      skills: { 'type': 'array', 'itemType': CreateAgentRequestSkills },
      systemPrompt: 'string',
      tools: { 'type': 'array', 'itemType': CreateAgentRequestTools },
      visibility: 'string',
      visibilityScope: CreateAgentRequestVisibilityScope,
    };
  }

  validate() {
    if(Array.isArray(this.callableAgents)) {
      $dara.Model.validateArray(this.callableAgents);
    }
    if(this.envVars) {
      $dara.Model.validateMap(this.envVars);
    }
    if(Array.isArray(this.expertSuites)) {
      $dara.Model.validateArray(this.expertSuites);
    }
    if(this.initialConfigOptions && typeof (this.initialConfigOptions as any).validate === 'function') {
      (this.initialConfigOptions as any).validate();
    }
    if(this.metadata) {
      $dara.Model.validateMap(this.metadata);
    }
    if(this.model) {
      $dara.Model.validateMap(this.model);
    }
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    if(Array.isArray(this.tools)) {
      $dara.Model.validateArray(this.tools);
    }
    if(this.visibilityScope && typeof (this.visibilityScope as any).validate === 'function') {
      (this.visibilityScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

