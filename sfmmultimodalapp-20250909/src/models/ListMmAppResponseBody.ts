// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AppInfoListModelConfigFunctionCallingFunctionParametersPropertiesValue } from "./AppInfoListModelConfigFunctionCallingFunctionParametersPropertiesValue";


export class ListMmAppResponseBodyAppInfoListConversationConfig extends $dara.Model {
  /**
   * @example
   * xxx
   */
  asrModel?: string;
  openAsr?: boolean;
  openTts?: boolean;
  /**
   * @example
   * xxx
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

export class ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunctionParameters extends $dara.Model {
  properties?: { [key: string]: AppInfoListModelConfigFunctionCallingFunctionParametersPropertiesValue };
  required?: string;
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
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': AppInfoListModelConfigFunctionCallingFunctionParametersPropertiesValue },
      required: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunction extends $dara.Model {
  description?: string;
  name?: string;
  parameters?: ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunctionParameters;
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
      parameters: ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunctionParameters,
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

export class ListMmAppResponseBodyAppInfoListModelConfigFunctionCalling extends $dara.Model {
  function?: ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunction;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: ListMmAppResponseBodyAppInfoListModelConfigFunctionCallingFunction,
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

export class ListMmAppResponseBodyAppInfoListModelConfigMcpServers extends $dara.Model {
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

export class ListMmAppResponseBodyAppInfoListModelConfigUserPromptParams extends $dara.Model {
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

export class ListMmAppResponseBodyAppInfoListModelConfigUserQueryParams extends $dara.Model {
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

export class ListMmAppResponseBodyAppInfoListModelConfig extends $dara.Model {
  audioModel?: string;
  enableIntentRecognize?: boolean;
  enableTransition?: boolean;
  functionCalling?: ListMmAppResponseBodyAppInfoListModelConfigFunctionCalling[];
  /**
   * @example
   * 5
   */
  historyLimit?: string;
  intentOnlySwitch?: boolean;
  language?: string;
  mcpServers?: ListMmAppResponseBodyAppInfoListModelConfigMcpServers[];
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
   * xxx
   */
  textModal?: string;
  userPromptParams?: ListMmAppResponseBodyAppInfoListModelConfigUserPromptParams[];
  userQueryParams?: ListMmAppResponseBodyAppInfoListModelConfigUserQueryParams[];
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
      functionCalling: { 'type': 'array', 'itemType': ListMmAppResponseBodyAppInfoListModelConfigFunctionCalling },
      historyLimit: 'string',
      intentOnlySwitch: 'boolean',
      language: 'string',
      mcpServers: { 'type': 'array', 'itemType': ListMmAppResponseBodyAppInfoListModelConfigMcpServers },
      modelType: 'string',
      openFunctionCalling: 'boolean',
      openMcp: 'boolean',
      openMemory: 'boolean',
      openWebSearch: 'boolean',
      searchModel: 'string',
      searchStrategy: 'string',
      textModal: 'string',
      userPromptParams: { 'type': 'array', 'itemType': ListMmAppResponseBodyAppInfoListModelConfigUserPromptParams },
      userQueryParams: { 'type': 'array', 'itemType': ListMmAppResponseBodyAppInfoListModelConfigUserQueryParams },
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

export class ListMmAppResponseBodyAppInfoList extends $dara.Model {
  /**
   * @example
   * mm_xxxx
   */
  appId?: string;
  /**
   * @example
   * 多模态
   */
  appName?: string;
  conversationConfig?: ListMmAppResponseBodyAppInfoListConversationConfig;
  /**
   * @example
   * 454564
   */
  createUserId?: string;
  /**
   * @example
   * xxx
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
  modelConfig?: ListMmAppResponseBodyAppInfoListModelConfig;
  /**
   * @example
   * 56445
   */
  modifyUserId?: string;
  /**
   * @example
   * xxx
   */
  modifyUserName?: string;
  /**
   * @example
   * 提示词
   */
  prompt?: string;
  /**
   * @example
   * 1
   */
  publishVersion?: number;
  /**
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      appName: 'AppName',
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
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appName: 'string',
      conversationConfig: ListMmAppResponseBodyAppInfoListConversationConfig,
      createUserId: 'string',
      createUserName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      modelConfig: ListMmAppResponseBodyAppInfoListModelConfig,
      modifyUserId: 'string',
      modifyUserName: 'string',
      prompt: 'string',
      publishVersion: 'number',
      status: 'number',
    };
  }

  validate() {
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

export class ListMmAppResponseBody extends $dara.Model {
  appInfoList?: ListMmAppResponseBodyAppInfoList[];
  /**
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @example
   * xxxx
   */
  requestId?: string;
  /**
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      appInfoList: 'AppInfoList',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appInfoList: { 'type': 'array', 'itemType': ListMmAppResponseBodyAppInfoList },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.appInfoList)) {
      $dara.Model.validateArray(this.appInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

