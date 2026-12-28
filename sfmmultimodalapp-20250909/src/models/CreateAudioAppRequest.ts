// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ModelConfigFunctionCallingFunctionParametersPropertiesValue } from "./ModelConfigFunctionCallingFunctionParametersPropertiesValue";


/**
 */
export class CreateAudioAppRequestModelConfigFunctionCallingFunctionParameters extends $dara.Model {
  properties?: { [key: string]: ModelConfigFunctionCallingFunctionParametersPropertiesValue };
  required?: string[];
  static names(): { [key: string]: string } {
    return {
      properties: 'Properties',
      required: 'Required',
    };
  }

  static types(): { [key: string]: any } {
    return {
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': ModelConfigFunctionCallingFunctionParametersPropertiesValue },
      required: { 'type': 'array', 'itemType': 'string' },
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

export class CreateAudioAppRequestModelConfigFunctionCallingFunction extends $dara.Model {
  description?: string;
  name?: string;
  parameters?: CreateAudioAppRequestModelConfigFunctionCallingFunctionParameters;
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
      parameters: CreateAudioAppRequestModelConfigFunctionCallingFunctionParameters,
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

export class CreateAudioAppRequestModelConfigFunctionCalling extends $dara.Model {
  function?: CreateAudioAppRequestModelConfigFunctionCallingFunction;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: CreateAudioAppRequestModelConfigFunctionCallingFunction,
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

export class CreateAudioAppRequestModelConfigMcpServers extends $dara.Model {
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

export class CreateAudioAppRequestModelConfigUserPromptParams extends $dara.Model {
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

export class CreateAudioAppRequestModelConfig extends $dara.Model {
  audioModel?: string;
  functionCalling?: CreateAudioAppRequestModelConfigFunctionCalling[];
  historyLimit?: number;
  language?: string;
  mcpServers?: CreateAudioAppRequestModelConfigMcpServers[];
  openFunctionCalling?: boolean;
  openMcp?: boolean;
  openWebSearch?: boolean;
  userPromptParams?: CreateAudioAppRequestModelConfigUserPromptParams[];
  static names(): { [key: string]: string } {
    return {
      audioModel: 'AudioModel',
      functionCalling: 'FunctionCalling',
      historyLimit: 'HistoryLimit',
      language: 'Language',
      mcpServers: 'McpServers',
      openFunctionCalling: 'OpenFunctionCalling',
      openMcp: 'OpenMcp',
      openWebSearch: 'OpenWebSearch',
      userPromptParams: 'UserPromptParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioModel: 'string',
      functionCalling: { 'type': 'array', 'itemType': CreateAudioAppRequestModelConfigFunctionCalling },
      historyLimit: 'number',
      language: 'string',
      mcpServers: { 'type': 'array', 'itemType': CreateAudioAppRequestModelConfigMcpServers },
      openFunctionCalling: 'boolean',
      openMcp: 'boolean',
      openWebSearch: 'boolean',
      userPromptParams: { 'type': 'array', 'itemType': CreateAudioAppRequestModelConfigUserPromptParams },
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAudioAppRequest extends $dara.Model {
  appName?: string;
  modelConfig?: CreateAudioAppRequestModelConfig;
  prompt?: string;
  /**
   * @example
   * llm-xxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      modelConfig: 'ModelConfig',
      prompt: 'Prompt',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      modelConfig: CreateAudioAppRequestModelConfig,
      prompt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.modelConfig && typeof (this.modelConfig as any).validate === 'function') {
      (this.modelConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

