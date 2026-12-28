// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ModelConfigFunctionCallingFunctionParametersPropertiesValue } from "./ModelConfigFunctionCallingFunctionParametersPropertiesValue";


export class DescribeMmAppResponseBodyAppConfig extends $dara.Model {
  enableTransition?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableTransition: 'EnableTransition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableTransition: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyBindingConfigCommands extends $dara.Model {
  /**
   * @example
   * xxx
   */
  domainCode?: string;
  tools?: string[];
  /**
   * @example
   * BAILIAN
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      domainCode: 'DomainCode',
      tools: 'Tools',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainCode: 'string',
      tools: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tools)) {
      $dara.Model.validateArray(this.tools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyBindingConfigMcps extends $dara.Model {
  /**
   * @example
   * xxx
   */
  code?: string;
  toolList?: string[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      toolList: 'ToolList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      toolList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.toolList)) {
      $dara.Model.validateArray(this.toolList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyBindingConfigRagConfig extends $dara.Model {
  /**
   * @example
   * true
   */
  enableSearch?: string;
  knowledgeBaseCodeList?: string[];
  /**
   * @example
   * top_k
   */
  promptStrategy?: string;
  rankWeights?: { [key: string]: number };
  /**
   * @example
   * 1000
   */
  retrieveMaxLength?: number;
  /**
   * @example
   * 5
   */
  topK?: number;
  static names(): { [key: string]: string } {
    return {
      enableSearch: 'EnableSearch',
      knowledgeBaseCodeList: 'KnowledgeBaseCodeList',
      promptStrategy: 'PromptStrategy',
      rankWeights: 'RankWeights',
      retrieveMaxLength: 'RetrieveMaxLength',
      topK: 'TopK',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableSearch: 'string',
      knowledgeBaseCodeList: { 'type': 'array', 'itemType': 'string' },
      promptStrategy: 'string',
      rankWeights: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      retrieveMaxLength: 'number',
      topK: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.knowledgeBaseCodeList)) {
      $dara.Model.validateArray(this.knowledgeBaseCodeList);
    }
    if(this.rankWeights) {
      $dara.Model.validateMap(this.rankWeights);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyBindingConfig extends $dara.Model {
  commands?: DescribeMmAppResponseBodyBindingConfigCommands[];
  mcps?: DescribeMmAppResponseBodyBindingConfigMcps[];
  ragConfig?: DescribeMmAppResponseBodyBindingConfigRagConfig;
  static names(): { [key: string]: string } {
    return {
      commands: 'Commands',
      mcps: 'Mcps',
      ragConfig: 'RagConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commands: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyBindingConfigCommands },
      mcps: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyBindingConfigMcps },
      ragConfig: DescribeMmAppResponseBodyBindingConfigRagConfig,
    };
  }

  validate() {
    if(Array.isArray(this.commands)) {
      $dara.Model.validateArray(this.commands);
    }
    if(Array.isArray(this.mcps)) {
      $dara.Model.validateArray(this.mcps);
    }
    if(this.ragConfig && typeof (this.ragConfig as any).validate === 'function') {
      (this.ragConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyConversationConfig extends $dara.Model {
  /**
   * @example
   * xxxx
   */
  asrModel?: string;
  openAsr?: boolean;
  openTts?: boolean;
  /**
   * @example
   * xxxx
   */
  ttsModel?: string;
  static names(): { [key: string]: string } {
    return {
      asrModel: 'AsrModel',
      openAsr: 'OpenAsr',
      openTts: 'OpenTts',
      ttsModel: 'TtsModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asrModel: 'string',
      openAsr: 'boolean',
      openTts: 'boolean',
      ttsModel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigFunctionCallingFunctionParameters extends $dara.Model {
  properties?: { [key: string]: ModelConfigFunctionCallingFunctionParametersPropertiesValue };
  required?: string[];
  type?: string;
  static names(): { [key: string]: string } {
    return {
      properties: 'Properties',
      required: 'Required',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': ModelConfigFunctionCallingFunctionParametersPropertiesValue },
      required: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    if(Array.isArray(this.required)) {
      $dara.Model.validateArray(this.required);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigFunctionCallingFunction extends $dara.Model {
  description?: string;
  name?: string;
  parameters?: DescribeMmAppResponseBodyModelConfigFunctionCallingFunctionParameters;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      parameters: 'Parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      parameters: DescribeMmAppResponseBodyModelConfigFunctionCallingFunctionParameters,
    };
  }

  validate() {
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigFunctionCalling extends $dara.Model {
  function?: DescribeMmAppResponseBodyModelConfigFunctionCallingFunction;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: DescribeMmAppResponseBodyModelConfigFunctionCallingFunction,
      type: 'string',
    };
  }

  validate() {
    if(this.function && typeof (this.function as any).validate === 'function') {
      (this.function as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigMcpServers extends $dara.Model {
  allowedTools?: string[];
  authorization?: string;
  headers?: { [key: string]: string };
  serverLabel?: string;
  serverUrl?: string;
  static names(): { [key: string]: string } {
    return {
      allowedTools: 'AllowedTools',
      authorization: 'Authorization',
      headers: 'Headers',
      serverLabel: 'ServerLabel',
      serverUrl: 'ServerUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedTools: { 'type': 'array', 'itemType': 'string' },
      authorization: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      serverLabel: 'string',
      serverUrl: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowedTools)) {
      $dara.Model.validateArray(this.allowedTools);
    }
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigUserPromptParams extends $dara.Model {
  defaultValue?: string;
  description?: string;
  name?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      description: 'Description',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      description: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfigUserQueryParams extends $dara.Model {
  defaultValue?: string;
  description?: string;
  name?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      description: 'Description',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      description: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBodyModelConfig extends $dara.Model {
  audioModel?: string;
  enableIntentRecognize?: boolean;
  enableTransition?: boolean;
  functionCalling?: DescribeMmAppResponseBodyModelConfigFunctionCalling[];
  /**
   * @example
   * 5
   */
  historyLimit?: number;
  intentOnlySwitch?: boolean;
  language?: string;
  mcpServers?: DescribeMmAppResponseBodyModelConfigMcpServers[];
  /**
   * @example
   * MMH
   */
  modelType?: string;
  openFunctionCalling?: boolean;
  openMcp?: boolean;
  openMemory?: boolean;
  openWebSearch?: boolean;
  searchModel?: string;
  searchStrategy?: string;
  /**
   * @example
   * xxxx
   */
  textModal?: string;
  userPromptParams?: DescribeMmAppResponseBodyModelConfigUserPromptParams[];
  userQueryParams?: DescribeMmAppResponseBodyModelConfigUserQueryParams[];
  static names(): { [key: string]: string } {
    return {
      audioModel: 'AudioModel',
      enableIntentRecognize: 'EnableIntentRecognize',
      enableTransition: 'EnableTransition',
      functionCalling: 'FunctionCalling',
      historyLimit: 'HistoryLimit',
      intentOnlySwitch: 'IntentOnlySwitch',
      language: 'Language',
      mcpServers: 'McpServers',
      modelType: 'ModelType',
      openFunctionCalling: 'OpenFunctionCalling',
      openMcp: 'OpenMcp',
      openMemory: 'OpenMemory',
      openWebSearch: 'OpenWebSearch',
      searchModel: 'SearchModel',
      searchStrategy: 'SearchStrategy',
      textModal: 'TextModal',
      userPromptParams: 'UserPromptParams',
      userQueryParams: 'UserQueryParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioModel: 'string',
      enableIntentRecognize: 'boolean',
      enableTransition: 'boolean',
      functionCalling: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyModelConfigFunctionCalling },
      historyLimit: 'number',
      intentOnlySwitch: 'boolean',
      language: 'string',
      mcpServers: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyModelConfigMcpServers },
      modelType: 'string',
      openFunctionCalling: 'boolean',
      openMcp: 'boolean',
      openMemory: 'boolean',
      openWebSearch: 'boolean',
      searchModel: 'string',
      searchStrategy: 'string',
      textModal: 'string',
      userPromptParams: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyModelConfigUserPromptParams },
      userQueryParams: { 'type': 'array', 'itemType': DescribeMmAppResponseBodyModelConfigUserQueryParams },
    };
  }

  validate() {
    if(Array.isArray(this.functionCalling)) {
      $dara.Model.validateArray(this.functionCalling);
    }
    if(Array.isArray(this.mcpServers)) {
      $dara.Model.validateArray(this.mcpServers);
    }
    if(Array.isArray(this.userPromptParams)) {
      $dara.Model.validateArray(this.userPromptParams);
    }
    if(Array.isArray(this.userQueryParams)) {
      $dara.Model.validateArray(this.userQueryParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMmAppResponseBody extends $dara.Model {
  appConfig?: DescribeMmAppResponseBodyAppConfig;
  /**
   * @example
   * mm_xxxx
   */
  appId?: string;
  /**
   * @example
   * 多模态应用xxxx
   */
  appName?: string;
  bindingConfig?: DescribeMmAppResponseBodyBindingConfig;
  conversationConfig?: DescribeMmAppResponseBodyConversationConfig;
  /**
   * @example
   * 243433
   */
  createUserId?: string;
  /**
   * @example
   * xxxx
   */
  createUserName?: string;
  /**
   * @example
   * xxx
   */
  gmtCreate?: string;
  /**
   * @example
   * xxx
   */
  gmtModified?: string;
  modelConfig?: DescribeMmAppResponseBodyModelConfig;
  /**
   * @example
   * 56673435
   */
  modifyUserId?: string;
  /**
   * @example
   * xxxx
   */
  modifyUserName?: string;
  /**
   * @example
   * 提示词xxxx
   */
  prompt?: string;
  /**
   * @example
   * 1
   */
  publishVersion?: number;
  /**
   * @example
   * xxxx
   */
  requestId?: string;
  /**
   * @example
   * 1
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      appConfig: 'AppConfig',
      appId: 'AppId',
      appName: 'AppName',
      bindingConfig: 'BindingConfig',
      conversationConfig: 'ConversationConfig',
      createUserId: 'CreateUserId',
      createUserName: 'CreateUserName',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      modelConfig: 'ModelConfig',
      modifyUserId: 'ModifyUserId',
      modifyUserName: 'ModifyUserName',
      prompt: 'Prompt',
      publishVersion: 'PublishVersion',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appConfig: DescribeMmAppResponseBodyAppConfig,
      appId: 'string',
      appName: 'string',
      bindingConfig: DescribeMmAppResponseBodyBindingConfig,
      conversationConfig: DescribeMmAppResponseBodyConversationConfig,
      createUserId: 'string',
      createUserName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      modelConfig: DescribeMmAppResponseBodyModelConfig,
      modifyUserId: 'string',
      modifyUserName: 'string',
      prompt: 'string',
      publishVersion: 'number',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.appConfig && typeof (this.appConfig as any).validate === 'function') {
      (this.appConfig as any).validate();
    }
    if(this.bindingConfig && typeof (this.bindingConfig as any).validate === 'function') {
      (this.bindingConfig as any).validate();
    }
    if(this.conversationConfig && typeof (this.conversationConfig as any).validate === 'function') {
      (this.conversationConfig as any).validate();
    }
    if(this.modelConfig && typeof (this.modelConfig as any).validate === 'function') {
      (this.modelConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

