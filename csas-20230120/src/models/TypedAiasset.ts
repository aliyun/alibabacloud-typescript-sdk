// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TypedAIAssetIdentityIdentifiersPeProductIdentity extends $dara.Model {
  /**
   * @example
   * Example Corp
   */
  companyName?: string;
  /**
   * @example
   * Example Agent
   */
  productName?: string;
  static names(): { [key: string]: string } {
    return {
      companyName: 'company_name',
      productName: 'product_name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      companyName: 'string',
      productName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetIdentityIdentifiersWindowsAppxIdentity extends $dara.Model {
  /**
   * @example
   * Example.Agent
   */
  name?: string;
  /**
   * @example
   * CN=Example Corp, O=Example Corp, C=US
   */
  publisher?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      publisher: 'publisher',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      publisher: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetIdentityIdentifiers extends $dara.Model {
  /**
   * @example
   * ["Example Agent"]
   */
  desktopManifestName?: string[];
  /**
   * @example
   * ["com.example.agent.plugin"]
   */
  jetbrainsPluginId?: string[];
  /**
   * @example
   * ["com.example.agent"]
   */
  macosBundleId?: string[];
  /**
   * @example
   * ["@example/agent-cli"]
   */
  npmPackage?: string[];
  /**
   * @example
   * [{"product_name":"Example Agent","company_name":"Example Corp"}]
   */
  peProductIdentity?: TypedAIAssetIdentityIdentifiersPeProductIdentity[];
  /**
   * @example
   * ["example-agent-sdk"]
   */
  pypiPackage?: string[];
  /**
   * @example
   * ["example.agent-assistant"]
   */
  vscodeExtensionId?: string[];
  /**
   * @example
   * [{"name":"Example.Agent","publisher":"CN=Example Corp, O=Example Corp, C=US"}]
   */
  windowsAppxIdentity?: TypedAIAssetIdentityIdentifiersWindowsAppxIdentity[];
  /**
   * @example
   * ["Example.Agent_123456789abcd"]
   */
  windowsPackageFamilyName?: string[];
  static names(): { [key: string]: string } {
    return {
      desktopManifestName: 'desktop_manifest_name',
      jetbrainsPluginId: 'jetbrains_plugin_id',
      macosBundleId: 'macos_bundle_id',
      npmPackage: 'npm_package',
      peProductIdentity: 'pe_product_identity',
      pypiPackage: 'pypi_package',
      vscodeExtensionId: 'vscode_extension_id',
      windowsAppxIdentity: 'windows_appx_identity',
      windowsPackageFamilyName: 'windows_package_family_name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desktopManifestName: { 'type': 'array', 'itemType': 'string' },
      jetbrainsPluginId: { 'type': 'array', 'itemType': 'string' },
      macosBundleId: { 'type': 'array', 'itemType': 'string' },
      npmPackage: { 'type': 'array', 'itemType': 'string' },
      peProductIdentity: { 'type': 'array', 'itemType': TypedAIAssetIdentityIdentifiersPeProductIdentity },
      pypiPackage: { 'type': 'array', 'itemType': 'string' },
      vscodeExtensionId: { 'type': 'array', 'itemType': 'string' },
      windowsAppxIdentity: { 'type': 'array', 'itemType': TypedAIAssetIdentityIdentifiersWindowsAppxIdentity },
      windowsPackageFamilyName: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.desktopManifestName)) {
      $dara.Model.validateArray(this.desktopManifestName);
    }
    if(Array.isArray(this.jetbrainsPluginId)) {
      $dara.Model.validateArray(this.jetbrainsPluginId);
    }
    if(Array.isArray(this.macosBundleId)) {
      $dara.Model.validateArray(this.macosBundleId);
    }
    if(Array.isArray(this.npmPackage)) {
      $dara.Model.validateArray(this.npmPackage);
    }
    if(Array.isArray(this.peProductIdentity)) {
      $dara.Model.validateArray(this.peProductIdentity);
    }
    if(Array.isArray(this.pypiPackage)) {
      $dara.Model.validateArray(this.pypiPackage);
    }
    if(Array.isArray(this.vscodeExtensionId)) {
      $dara.Model.validateArray(this.vscodeExtensionId);
    }
    if(Array.isArray(this.windowsAppxIdentity)) {
      $dara.Model.validateArray(this.windowsAppxIdentity);
    }
    if(Array.isArray(this.windowsPackageFamilyName)) {
      $dara.Model.validateArray(this.windowsPackageFamilyName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidenceAgentDeclaration extends $dara.Model {
  /**
   * @example
   * An AI agent that plans tasks and uses configured tools.
   */
  content?: string;
  /**
   * @example
   * /opt/example-agent/package.json
   */
  sourcePath?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourcePath: 'source_path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      sourcePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidenceAutonomousExecution extends $dara.Model {
  /**
   * @example
   * An AI agent that plans tasks and uses configured tools.
   */
  content?: string;
  /**
   * @example
   * /opt/example-agent/package.json
   */
  sourcePath?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourcePath: 'source_path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      sourcePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidenceModelCall extends $dara.Model {
  /**
   * @example
   * An AI agent that plans tasks and uses configured tools.
   */
  content?: string;
  /**
   * @example
   * /opt/example-agent/package.json
   */
  sourcePath?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourcePath: 'source_path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      sourcePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidenceStateManagement extends $dara.Model {
  /**
   * @example
   * An AI agent that plans tasks and uses configured tools.
   */
  content?: string;
  /**
   * @example
   * /opt/example-agent/package.json
   */
  sourcePath?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourcePath: 'source_path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      sourcePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidenceToolCall extends $dara.Model {
  /**
   * @example
   * An AI agent that plans tasks and uses configured tools.
   */
  content?: string;
  /**
   * @example
   * /opt/example-agent/package.json
   */
  sourcePath?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourcePath: 'source_path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      sourcePath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRecognitionEvidence extends $dara.Model {
  /**
   * @example
   * [{"source_path":"/opt/example-agent/package.json","content":"An AI agent that plans tasks and uses configured tools."}]
   */
  agentDeclaration?: TypedAIAssetRecognitionEvidenceAgentDeclaration[];
  /**
   * @example
   * [{"source_path":"/opt/example-agent/agent.py"}]
   */
  autonomousExecution?: TypedAIAssetRecognitionEvidenceAutonomousExecution[];
  /**
   * @example
   * [{"source_path":"/opt/example-agent/model.py"}]
   */
  modelCall?: TypedAIAssetRecognitionEvidenceModelCall[];
  /**
   * @example
   * [{"source_path":"/opt/example-agent/session.py"}]
   */
  stateManagement?: TypedAIAssetRecognitionEvidenceStateManagement[];
  /**
   * @example
   * [{"source_path":"/opt/example-agent/tools.py"}]
   */
  toolCall?: TypedAIAssetRecognitionEvidenceToolCall[];
  static names(): { [key: string]: string } {
    return {
      agentDeclaration: 'agent_declaration',
      autonomousExecution: 'autonomous_execution',
      modelCall: 'model_call',
      stateManagement: 'state_management',
      toolCall: 'tool_call',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentDeclaration: { 'type': 'array', 'itemType': TypedAIAssetRecognitionEvidenceAgentDeclaration },
      autonomousExecution: { 'type': 'array', 'itemType': TypedAIAssetRecognitionEvidenceAutonomousExecution },
      modelCall: { 'type': 'array', 'itemType': TypedAIAssetRecognitionEvidenceModelCall },
      stateManagement: { 'type': 'array', 'itemType': TypedAIAssetRecognitionEvidenceStateManagement },
      toolCall: { 'type': 'array', 'itemType': TypedAIAssetRecognitionEvidenceToolCall },
    };
  }

  validate() {
    if(Array.isArray(this.agentDeclaration)) {
      $dara.Model.validateArray(this.agentDeclaration);
    }
    if(Array.isArray(this.autonomousExecution)) {
      $dara.Model.validateArray(this.autonomousExecution);
    }
    if(Array.isArray(this.modelCall)) {
      $dara.Model.validateArray(this.modelCall);
    }
    if(Array.isArray(this.stateManagement)) {
      $dara.Model.validateArray(this.stateManagement);
    }
    if(Array.isArray(this.toolCall)) {
      $dara.Model.validateArray(this.toolCall);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAssetRiskInfo extends $dara.Model {
  /**
   * @example
   * 1
   */
  highRiskCnt?: number;
  /**
   * @example
   * 0
   */
  lowRiskCnt?: number;
  /**
   * @example
   * 0
   */
  mediumRiskCnt?: number;
  static names(): { [key: string]: string } {
    return {
      highRiskCnt: 'highRiskCnt',
      lowRiskCnt: 'lowRiskCnt',
      mediumRiskCnt: 'mediumRiskCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      highRiskCnt: 'number',
      lowRiskCnt: 'number',
      mediumRiskCnt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TypedAIAsset extends $dara.Model {
  /**
   * @example
   * local_process
   */
  accessType?: string;
  /**
   * @example
   * 1234567890123456789
   */
  agentId?: string;
  /**
   * @example
   * /home/example/.config/example-agent/config.json
   */
  configPath?: string;
  /**
   * @example
   * 读取并整理指定目录中的文档。
   */
  description?: string;
  /**
   * @example
   * https://api.example.com/v1
   */
  endpoint?: string;
  /**
   * @example
   * official
   */
  endpointType?: string;
  /**
   * @example
   * 2026-10-16 10:30:00.000000
   */
  firstSeen?: string;
  /**
   * @example
   * cli
   */
  form?: string;
  /**
   * @example
   * 1234567890123456789
   */
  id?: string;
  /**
   * @example
   * {"macos_bundle_id":["com.example.agent"],"npm_package":["@example/agent-cli"]}
   */
  identityIdentifiers?: TypedAIAssetIdentityIdentifiers;
  /**
   * @example
   * /opt/example-agent
   */
  installPath?: string;
  /**
   * @example
   * sha256:70e28ce51d55863f2ac5bb81efcee54026ff9fdde9b52346c659f4e24017e7f6
   */
  instanceLocalId?: string;
  /**
   * @example
   * 2026-10-16 10:30:00.000000
   */
  lastCheckTime?: string;
  /**
   * @example
   * 1234567890123456791
   */
  lastDetectTaskId?: string;
  /**
   * @example
   * 2026-10-16 11:30:00.000000
   */
  lastSeen?: string;
  /**
   * @example
   * ["model_call","tool_call"]
   */
  matchedRules?: string[];
  /**
   * @example
   * 1234567890123456790
   */
  mcpId?: string;
  /**
   * @example
   * example_agent
   */
  productCode?: string;
  /**
   * @example
   * example_provider
   */
  providerId?: string;
  /**
   * @example
   * Example MCP
   */
  providerName?: string;
  /**
   * @example
   * 示例模型服务商
   */
  providerNameCn?: string;
  /**
   * @example
   * Example Model Provider
   */
  providerNameEn?: string;
  /**
   * @example
   * mcp
   */
  providerType?: string;
  /**
   * @example
   * {"model_call":[{"source_path":"/opt/example-agent/model.py"}]}
   */
  recognitionEvidence?: TypedAIAssetRecognitionEvidence;
  /**
   * @example
   * identified
   */
  recognitionStatus?: string;
  /**
   * @example
   * {"highRiskCnt":1,"mediumRiskCnt":0,"lowRiskCnt":0}
   */
  riskInfo?: TypedAIAssetRiskInfo;
  /**
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @example
   * scan-0123456789abcdef0123456789abcdef
   */
  scanId?: string;
  /**
   * @example
   * unknown
   */
  sourceType?: string;
  /**
   * @example
   * 60d3292dd23fe7d2760d6a228123d1e4eb3d91bdb511089015e854d68ea9e460
   */
  standardSha256?: string;
  /**
   * @example
   * stdio
   */
  transport?: string;
  /**
   * @example
   * 1000
   */
  vendor?: number;
  /**
   * @example
   * 1.2.3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      agentId: 'AgentId',
      configPath: 'ConfigPath',
      description: 'Description',
      endpoint: 'Endpoint',
      endpointType: 'EndpointType',
      firstSeen: 'FirstSeen',
      form: 'Form',
      id: 'Id',
      identityIdentifiers: 'IdentityIdentifiers',
      installPath: 'InstallPath',
      instanceLocalId: 'InstanceLocalId',
      lastCheckTime: 'LastCheckTime',
      lastDetectTaskId: 'LastDetectTaskId',
      lastSeen: 'LastSeen',
      matchedRules: 'MatchedRules',
      mcpId: 'McpId',
      productCode: 'ProductCode',
      providerId: 'ProviderId',
      providerName: 'ProviderName',
      providerNameCn: 'ProviderNameCn',
      providerNameEn: 'ProviderNameEn',
      providerType: 'ProviderType',
      recognitionEvidence: 'RecognitionEvidence',
      recognitionStatus: 'RecognitionStatus',
      riskInfo: 'RiskInfo',
      riskLevel: 'RiskLevel',
      scanId: 'ScanId',
      sourceType: 'SourceType',
      standardSha256: 'StandardSha256',
      transport: 'Transport',
      vendor: 'Vendor',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      agentId: 'string',
      configPath: 'string',
      description: 'string',
      endpoint: 'string',
      endpointType: 'string',
      firstSeen: 'string',
      form: 'string',
      id: 'string',
      identityIdentifiers: TypedAIAssetIdentityIdentifiers,
      installPath: 'string',
      instanceLocalId: 'string',
      lastCheckTime: 'string',
      lastDetectTaskId: 'string',
      lastSeen: 'string',
      matchedRules: { 'type': 'array', 'itemType': 'string' },
      mcpId: 'string',
      productCode: 'string',
      providerId: 'string',
      providerName: 'string',
      providerNameCn: 'string',
      providerNameEn: 'string',
      providerType: 'string',
      recognitionEvidence: TypedAIAssetRecognitionEvidence,
      recognitionStatus: 'string',
      riskInfo: TypedAIAssetRiskInfo,
      riskLevel: 'string',
      scanId: 'string',
      sourceType: 'string',
      standardSha256: 'string',
      transport: 'string',
      vendor: 'number',
      version: 'string',
    };
  }

  validate() {
    if(this.identityIdentifiers && typeof (this.identityIdentifiers as any).validate === 'function') {
      (this.identityIdentifiers as any).validate();
    }
    if(Array.isArray(this.matchedRules)) {
      $dara.Model.validateArray(this.matchedRules);
    }
    if(this.recognitionEvidence && typeof (this.recognitionEvidence as any).validate === 'function') {
      (this.recognitionEvidence as any).validate();
    }
    if(this.riskInfo && typeof (this.riskInfo as any).validate === 'function') {
      (this.riskInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

