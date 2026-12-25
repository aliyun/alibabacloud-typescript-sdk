// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateManagedAgentRequestBodyAgenticFsMounts extends $dara.Model {
  /**
   * @example
   * ap-0123456789abcdef0
   */
  accessPointId?: string;
  /**
   * @example
   * 0123456789
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The absolute mount path in the container, such as /data/train. Mount targets must not be duplicated or overlap in parent-child relationships, and must avoid platform-reserved directories.
   * 
   * @example
   * /mnt/agenticfs/data
   */
  mountPath?: string;
  /**
   * @remarks
   * The existing non-empty relative directory under the access point. This parameter is required for each mount item and validated by the backend. Root directories, absolute paths, and parent directory segments are not allowed.
   * 
   * @example
   * workspace/data
   */
  path?: string;
  /**
   * @remarks
   * Specifies whether the mount is read-only. If omitted, the default value is false. This does not represent a RAM role read-only policy.
   * 
   * @example
   * false
   */
  readOnly?: boolean;
  /**
   * @remarks
   * The domain name of the access point. This parameter is required for each mount item and validated by the backend. It must not include the protocol, port, or path. Use the DomainName value from the NAS ListAccessPoints response.
   * 
   * @example
   * ap-0123456789abcdef0.0123456789-vlm36.cn-hangzhou.nas.aliyuncs.com
   */
  server?: string;
  static names(): { [key: string]: string } {
    return {
      accessPointId: 'accessPointId',
      fileSystemId: 'fileSystemId',
      mountPath: 'mountPath',
      path: 'path',
      readOnly: 'readOnly',
      server: 'server',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPointId: 'string',
      fileSystemId: 'string',
      mountPath: 'string',
      path: 'string',
      readOnly: 'boolean',
      server: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyContextConfigurationBindings extends $dara.Model {
  /**
   * @remarks
   * The context resource ID in the current workspace.
   * 
   * @example
   * kb-example
   */
  resourceId?: string;
  /**
   * @remarks
   * The context resource type.
   * 
   * @example
   * KNOWLEDGE_BASE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'resourceId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'string',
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

export class CreateManagedAgentRequestBodyContextConfiguration extends $dara.Model {
  /**
   * @remarks
   * The context resource selection.
   * 
   * **if can be null:**
   * false
   */
  bindings?: CreateManagedAgentRequestBodyContextConfigurationBindings[];
  /**
   * @remarks
   * Specifies whether to enable context resources.
   * 
   * @example
   * true
   * 
   * **if can be null:**
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      bindings: 'bindings',
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindings: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyContextConfigurationBindings },
      enabled: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.bindings)) {
      $dara.Model.validateArray(this.bindings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPoliciesTimePoints extends $dara.Model {
  /**
   * @remarks
   * The target maximum number of instances.
   * 
   * @example
   * 5
   */
  maxInstances?: number;
  /**
   * @remarks
   * The target minimum number of instances.
   * 
   * @example
   * 1
   */
  minInstances?: number;
  /**
   * @remarks
   * The day of month list.
   */
  monthDays?: number[];
  /**
   * @remarks
   * The trigger time.
   * 
   * @example
   * 09:00:00
   */
  time?: string;
  /**
   * @remarks
   * The weekday list.
   */
  weekdays?: number[];
  static names(): { [key: string]: string } {
    return {
      maxInstances: 'maxInstances',
      minInstances: 'minInstances',
      monthDays: 'monthDays',
      time: 'time',
      weekdays: 'weekdays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxInstances: 'number',
      minInstances: 'number',
      monthDays: { 'type': 'array', 'itemType': 'number' },
      time: 'string',
      weekdays: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.monthDays)) {
      $dara.Model.validateArray(this.monthDays);
    }
    if(Array.isArray(this.weekdays)) {
      $dara.Model.validateArray(this.weekdays);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPolicies extends $dara.Model {
  /**
   * @remarks
   * The validity end time.
   * 
   * @example
   * 2026-12-01T00:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The policy identifier.
   * 
   * @example
   * policy-weekday
   */
  id?: string;
  /**
   * @remarks
   * The policy priority.
   * 
   * @example
   * 5
   */
  priority?: number;
  /**
   * @remarks
   * The repeat cycle.
   * 
   * @example
   * weekly
   */
  repeat?: string;
  /**
   * @remarks
   * The validity start time.
   * 
   * @example
   * 2026-11-01T00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The cycle trigger time points.
   */
  timePoints?: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPoliciesTimePoints[];
  /**
   * @remarks
   * The policy time zone.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  /**
   * @remarks
   * The policy validity period type.
   * 
   * @example
   * range
   */
  validity?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      id: 'id',
      priority: 'priority',
      repeat: 'repeat',
      startTime: 'startTime',
      timePoints: 'timePoints',
      timeZone: 'timeZone',
      validity: 'validity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      id: 'string',
      priority: 'number',
      repeat: 'string',
      startTime: 'string',
      timePoints: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPoliciesTimePoints },
      timeZone: 'string',
      validity: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.timePoints)) {
      $dara.Model.validateArray(this.timePoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicy extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the dynamic policy.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The complete dynamic policy list.
   */
  policies?: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPolicies[];
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      policies: 'policies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      policies: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicyPolicies },
    };
  }

  validate() {
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicy extends $dara.Model {
  /**
   * @remarks
   * The dynamic policy configuration.
   */
  dynamicPolicy?: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicy;
  /**
   * @remarks
   * Specifies whether to enable the automatic elasticity mode.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The reserved maximum number of base instances.
   * 
   * @example
   * 5
   */
  maxSandboxCount?: number;
  /**
   * @remarks
   * The minimum number of idle sessions.
   * 
   * @example
   * 2
   */
  minIdleSessions?: number;
  /**
   * @remarks
   * The reserved minimum number of base instances.
   * 
   * @example
   * 1
   */
  minSandboxCount?: number;
  /**
   * @remarks
   * The endpoint elasticity type.
   * 
   * @example
   * SESSION_WATERLINE
   */
  scalingMode?: string;
  static names(): { [key: string]: string } {
    return {
      dynamicPolicy: 'dynamicPolicy',
      enabled: 'enabled',
      maxSandboxCount: 'maxSandboxCount',
      minIdleSessions: 'minIdleSessions',
      minSandboxCount: 'minSandboxCount',
      scalingMode: 'scalingMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dynamicPolicy: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicyDynamicPolicy,
      enabled: 'boolean',
      maxSandboxCount: 'number',
      minIdleSessions: 'number',
      minSandboxCount: 'number',
      scalingMode: 'string',
    };
  }

  validate() {
    if(this.dynamicPolicy && typeof (this.dynamicPolicy as any).validate === 'function') {
      (this.dynamicPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyEnvironmentCredentialReferences extends $dara.Model {
  /**
   * @remarks
   * The credential ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cred-1
   */
  credentialId?: string;
  static names(): { [key: string]: string } {
    return {
      credentialId: 'credentialId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyEnvironmentVariables extends $dara.Model {
  /**
   * @remarks
   * The name of the environment variable.
   * 
   * This parameter is required.
   * 
   * @example
   * API_KEY
   */
  name?: string;
  /**
   * @remarks
   * The value of the environment variable.
   * 
   * This parameter is required.
   * 
   * @example
   * sk-xxxx
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      value: 'value',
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

export class CreateManagedAgentRequestBodyEnvironment extends $dara.Model {
  /**
   * @remarks
   * The list of credential references.
   */
  credentialReferences?: CreateManagedAgentRequestBodyEnvironmentCredentialReferences[];
  /**
   * @remarks
   * The list of environment variables.
   */
  variables?: CreateManagedAgentRequestBodyEnvironmentVariables[];
  static names(): { [key: string]: string } {
    return {
      credentialReferences: 'credentialReferences',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialReferences: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyEnvironmentCredentialReferences },
      variables: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyEnvironmentVariables },
    };
  }

  validate() {
    if(Array.isArray(this.credentialReferences)) {
      $dara.Model.validateArray(this.credentialReferences);
    }
    if(Array.isArray(this.variables)) {
      $dara.Model.validateArray(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyHarnessConfiguration extends $dara.Model {
  /**
   * @remarks
   * The ID of the account key record in the qodercli connector. You can query this ID by calling the ListConnectors operation. This is not the original key. If there is only one record, this parameter can be omitted. If there are multiple records, this parameter is required. Do not specify this parameter for qwenpaw.
   * 
   * @example
   * key-example
   */
  connectorServiceAccountKey?: string;
  /**
   * @remarks
   * The name of the connector account bound to qodercli. Do not specify this parameter for qwenpaw.
   * 
   * @example
   * my-connector-key
   */
  connectorServiceAccountName?: string;
  static names(): { [key: string]: string } {
    return {
      connectorServiceAccountKey: 'connectorServiceAccountKey',
      connectorServiceAccountName: 'connectorServiceAccountName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectorServiceAccountKey: 'string',
      connectorServiceAccountName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyHarness extends $dara.Model {
  /**
   * @remarks
   * The runtime framework configuration.
   */
  configuration?: CreateManagedAgentRequestBodyHarnessConfiguration;
  /**
   * @remarks
   * The type of the runtime framework. This parameter is required when harness is provided. Valid values: qwenpaw and qodercli.
   * 
   * @example
   * qodercli
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: CreateManagedAgentRequestBodyHarnessConfiguration,
      type: 'string',
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyHitlAskUser extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow the agent to confirm details or collect required information through a form when executing a task. A value of true indicates that the feature is enabled. A value of false indicates that the feature is explicitly disabled. If the field is missing or set to null, it indicates that the feature is not specified, which is not equivalent to false.
   * 
   * @example
   * true
   * 
   * **if can be null:**
   * true
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyHitl extends $dara.Model {
  /**
   * @remarks
   * The optional agent question configuration. An empty object or null is allowed. The default value of `enabled` is not automatically populated.
   * 
   * **if can be null:**
   * true
   */
  askUser?: CreateManagedAgentRequestBodyHitlAskUser;
  static names(): { [key: string]: string } {
    return {
      askUser: 'askUser',
    };
  }

  static types(): { [key: string]: any } {
    return {
      askUser: CreateManagedAgentRequestBodyHitlAskUser,
    };
  }

  validate() {
    if(this.askUser && typeof (this.askUser as any).validate === 'function') {
      (this.askUser as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyMemoryScopeMapping extends $dara.Model {
  /**
   * @remarks
   * 可选的单值 JSONPath（以 $ 开头，≤ 256 字节），用于从请求体提取记忆隔离的 agentId；未配置或未命中时省略。
   * 
   * @example
   * $.forwardedProps.customer.agentId
   */
  agentId?: string;
  /**
   * @remarks
   * 预留字段，当前运行时不消费（sessionId 由系统自动管理）。可选的单值 JSONPath（以 $ 开头，≤ 256 字节）；控制面校验格式并保留存储与返回，不投影到运行时配置。
   * 
   * @example
   * $.threadId
   */
  sessionId?: string;
  /**
   * @remarks
   * 可选的单值 JSONPath（以 $ 开头，≤ 256 字节），用于从请求体提取记忆隔离的 teamId；未配置或未命中时省略。
   * 
   * @example
   * $.forwardedProps.customer.teamId
   */
  teamId?: string;
  /**
   * @remarks
   * 可选的单值 JSONPath（以 $ 开头，≤ 256 字节），用于从请求体提取记忆隔离的 userId；未配置或未命中时省略。
   * 
   * @example
   * $.forwardedProps.customer.uid
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      sessionId: 'sessionId',
      teamId: 'teamId',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      sessionId: 'string',
      teamId: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyMemoryScope extends $dara.Model {
  /**
   * @remarks
   * 仅在 mode 为 custom_mapping 时有效（其他模式包括 custom 禁止传入）。通过单值 JSONPath 从请求体提取 agentId、userId、teamId（sessionId 为预留字段，当前运行时不消费，由系统自动管理）；省略、传 null 或 {} 时按 none 默认模式处理。
   * 
   * **if can be null:**
   * true
   */
  mapping?: CreateManagedAgentRequestBodyMemoryScopeMapping;
  /**
   * @remarks
   * 记忆范围策略模式，支持 none（默认模式）、agent_identity（用户认证）、appflow（IM 集成）、custom（显式传参）、custom_mapping（参数指定）。
   * 
   * @example
   * custom
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      mapping: 'mapping',
      mode: 'mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mapping: CreateManagedAgentRequestBodyMemoryScopeMapping,
      mode: 'string',
    };
  }

  validate() {
    if(this.mapping && typeof (this.mapping as any).validate === 'function') {
      (this.mapping as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyMemory extends $dara.Model {
  /**
   * @remarks
   * 托管智能体的记忆范围配置，投影输出到 agent.yaml 的 spec.memory.scope。
   * 
   * **if can be null:**
   * true
   */
  scope?: CreateManagedAgentRequestBodyMemoryScope;
  static names(): { [key: string]: string } {
    return {
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      scope: CreateManagedAgentRequestBodyMemoryScope,
    };
  }

  validate() {
    if(this.scope && typeof (this.scope as any).validate === 'function') {
      (this.scope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyModelQuota extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the token quota. If not specified, the default value is true. If set to false, the quota is disabled and existing quota rules are deleted.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The type of the quota limit. This parameter is required and validated by the backend when the quota is enabled. Valid value: token.
   * 
   * @example
   * token
   */
  limitType?: string;
  /**
   * @remarks
   * The statistical period of the quota. This parameter is required and validated by the backend when the quota is enabled. Valid values: day (daily) and month (monthly).
   * 
   * @example
   * day
   */
  periodType?: string;
  /**
   * @remarks
   * The maximum number of tokens that can be consumed in a single period. This parameter is required and validated by the backend when the quota is enabled. The value must be greater than 0.
   * 
   * @example
   * 1000000
   */
  usageLimit?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      limitType: 'limitType',
      periodType: 'periodType',
      usageLimit: 'usageLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      limitType: 'string',
      periodType: 'string',
      usageLimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyModel extends $dara.Model {
  /**
   * @remarks
   * For qwenpaw, use the workspace model connection ID. For qodercli, use the available model identifier returned by ListConnectorModels.
   * 
   * This parameter is required.
   * 
   * @example
   * mc-1
   */
  modelConnectionId?: string;
  /**
   * @remarks
   * For qwenpaw, use the name of the upstream model created under the model connection. This parameter is required for qwenpaw. For qodercli, this parameter can be omitted.
   * 
   * @example
   * qwen-max
   */
  modelName?: string;
  /**
   * @remarks
   * The model token quota configuration. If this parameter is not provided, no quota is configured.
   */
  quota?: CreateManagedAgentRequestBodyModelQuota;
  /**
   * @remarks
   * The thinking level.
   * 
   * @example
   * high
   */
  thinkingLevel?: string;
  static names(): { [key: string]: string } {
    return {
      modelConnectionId: 'modelConnectionId',
      modelName: 'modelName',
      quota: 'quota',
      thinkingLevel: 'thinkingLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelConnectionId: 'string',
      modelName: 'string',
      quota: CreateManagedAgentRequestBodyModelQuota,
      thinkingLevel: 'string',
    };
  }

  validate() {
    if(this.quota && typeof (this.quota as any).validate === 'function') {
      (this.quota as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyNetworkAccessInternet extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow Internet access.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyNetworkAccessVpc extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow VPC access.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyNetwork extends $dara.Model {
  /**
   * @remarks
   * The public network access configuration.
   */
  accessInternet?: CreateManagedAgentRequestBodyNetworkAccessInternet;
  /**
   * @remarks
   * The VPC access configuration.
   */
  accessVpc?: CreateManagedAgentRequestBodyNetworkAccessVpc;
  static names(): { [key: string]: string } {
    return {
      accessInternet: 'accessInternet',
      accessVpc: 'accessVpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessInternet: CreateManagedAgentRequestBodyNetworkAccessInternet,
      accessVpc: CreateManagedAgentRequestBodyNetworkAccessVpc,
    };
  }

  validate() {
    if(this.accessInternet && typeof (this.accessInternet as any).validate === 'function') {
      (this.accessInternet as any).validate();
    }
    if(this.accessVpc && typeof (this.accessVpc as any).validate === 'function') {
      (this.accessVpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyOssMounts extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket. This parameter is required for each mount item and is validated by the backend.
   * 
   * @example
   * bucket-001
   */
  bucketName?: string;
  /**
   * @remarks
   * The absolute mount path in the container, such as /data/train. Mount targets must not be duplicated or overlap in parent-child relationships, and must avoid platform-reserved directories.
   * 
   * @example
   * /mnt/oss/datasets
   */
  mountPath?: string;
  /**
   * @remarks
   * The non-empty relative object directory prefix in the bucket. This parameter is required for each mount item.
   * 
   * @example
   * datasets
   */
  path?: string;
  /**
   * @remarks
   * Specifies whether to mount the directory as read-only. Default value: false.
   */
  readOnly?: boolean;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'bucketName',
      mountPath: 'mountPath',
      path: 'path',
      readOnly: 'readOnly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      mountPath: 'string',
      path: 'string',
      readOnly: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyPromptVariables extends $dara.Model {
  /**
   * @remarks
   * The default value.
   * 
   * @example
   * default
   */
  defaultValue?: string;
  /**
   * @remarks
   * The description of the variable.
   * 
   * @example
   * desc
   */
  description?: string;
  /**
   * @remarks
   * The name of the variable.
   * 
   * @example
   * brand
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'defaultValue',
      description: 'description',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      description: 'string',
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

export class CreateManagedAgentRequestBodyRuntimeCompute extends $dara.Model {
  /**
   * @remarks
   * The compute specification.
   * 
   * This parameter is required.
   * 
   * @example
   * STANDARD
   */
  computeClass?: string;
  static names(): { [key: string]: string } {
    return {
      computeClass: 'computeClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeClass: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyRuntimeHpa extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable elastic scaling. Default value: false.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The maximum number of concurrent sessions allowed per instance. Valid values: 1 to 20. Default value: 20.
   * 
   * @example
   * 20
   */
  maxConcurrentSessionsPerSandbox?: number;
  /**
   * @remarks
   * The maximum number of instances. Valid values: 0 to 100. Default value: 10. The value cannot be less than minSandboxCount.
   * 
   * @example
   * 3
   */
  maxSandboxCount?: number;
  /**
   * @remarks
   * The minimum number of instances. Valid values: 0 to 100. Default value: 1. The value cannot be greater than maxSandboxCount.
   * 
   * @example
   * 1
   */
  minSandboxCount?: number;
  /**
   * @remarks
   * The maximum idle time for a session, in seconds. Valid values: 60 to 86400. Default value: 600.
   * 
   * @example
   * 3600
   */
  sessionTtlSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      maxConcurrentSessionsPerSandbox: 'maxConcurrentSessionsPerSandbox',
      maxSandboxCount: 'maxSandboxCount',
      minSandboxCount: 'minSandboxCount',
      sessionTtlSeconds: 'sessionTtlSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      maxConcurrentSessionsPerSandbox: 'number',
      maxSandboxCount: 'number',
      minSandboxCount: 'number',
      sessionTtlSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyRuntimeSessionPolicy extends $dara.Model {
  /**
   * @remarks
   * The name of the request header for session identification. This parameter is required when type is set to ISOLATED_HEADER_FIELD and must be a valid HTTP request header name. Do not specify this parameter for other policies.
   * 
   * @example
   * X-Session-Id
   */
  headerName?: string;
  /**
   * @remarks
   * The session policy type.
   * 
   * This parameter is required.
   * 
   * @example
   * DISABLED
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      headerName: 'headerName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headerName: 'string',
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

export class CreateManagedAgentRequestBodyRuntime extends $dara.Model {
  /**
   * @remarks
   * The compute configuration.
   * 
   * This parameter is required.
   */
  compute?: CreateManagedAgentRequestBodyRuntimeCompute;
  /**
   * @remarks
   * The elasticity and session configuration. Omitted fields use default values. To retain the original policy during an update, submit the complete hpa or omit the entire runtime.
   */
  hpa?: CreateManagedAgentRequestBodyRuntimeHpa;
  /**
   * @remarks
   * The session policy configuration.
   * 
   * This parameter is required.
   */
  sessionPolicy?: CreateManagedAgentRequestBodyRuntimeSessionPolicy;
  static names(): { [key: string]: string } {
    return {
      compute: 'compute',
      hpa: 'hpa',
      sessionPolicy: 'sessionPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compute: CreateManagedAgentRequestBodyRuntimeCompute,
      hpa: CreateManagedAgentRequestBodyRuntimeHpa,
      sessionPolicy: CreateManagedAgentRequestBodyRuntimeSessionPolicy,
    };
  }

  validate() {
    if(this.compute && typeof (this.compute as any).validate === 'function') {
      (this.compute as any).validate();
    }
    if(this.hpa && typeof (this.hpa as any).validate === 'function') {
      (this.hpa as any).validate();
    }
    if(this.sessionPolicy && typeof (this.sessionPolicy as any).validate === 'function') {
      (this.sessionPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodySkillsVersionSelector extends $dara.Model {
  /**
   * @remarks
   * The type of the version selector. Valid values: LABEL (select by tag) and VERSION (select by specific version).
   * 
   * @example
   * LABEL
   */
  type?: string;
  /**
   * @remarks
   * The value of the selector. For LABEL, this is the tag name, such as latest. For VERSION, this is the specific version number.
   * 
   * @example
   * latest
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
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

export class CreateManagedAgentRequestBodySkills extends $dara.Model {
  /**
   * @remarks
   * The name of the skill.
   * 
   * This parameter is required.
   * 
   * @example
   * code-analysis
   */
  name?: string;
  /**
   * @remarks
   * The source type of the skill. Valid values: REFERENCE (references the AI Registry) and STATIC (statically provided with the package).
   * 
   * @example
   * REFERENCE
   */
  sourceType?: string;
  /**
   * @remarks
   * The skill version field for compatibility with legacy requests. For new requests, use sourceType and versionSelector. Do not submit this parameter in combination with sourceType.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  /**
   * @remarks
   * The version selector for the skill reference. Supports LABEL for tags and VERSION for specific versions. If omitted, LABEL/latest is used. Selectors are not provided for STATIC sources.
   */
  versionSelector?: CreateManagedAgentRequestBodySkillsVersionSelector;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      sourceType: 'sourceType',
      version: 'version',
      versionSelector: 'versionSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      sourceType: 'string',
      version: 'string',
      versionSelector: CreateManagedAgentRequestBodySkillsVersionSelector,
    };
  }

  validate() {
    if(this.versionSelector && typeof (this.versionSelector as any).validate === 'function') {
      (this.versionSelector as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodySubAgentsSkills extends $dara.Model {
  /**
   * @remarks
   * The name of the skill.
   * 
   * @example
   * web-search
   */
  name?: string;
  /**
   * @remarks
   * The version of the skill.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodySubAgents extends $dara.Model {
  /**
   * @remarks
   * The instruction for the sub-agent.
   * 
   * This parameter is required.
   * 
   * @example
   * Review the code
   */
  instruction?: string;
  /**
   * @remarks
   * The name of the sub-agent.
   * 
   * This parameter is required.
   * 
   * @example
   * reviewer-agent
   */
  name?: string;
  /**
   * @remarks
   * The list of skills for the sub-agent.
   */
  skills?: CreateManagedAgentRequestBodySubAgentsSkills[];
  static names(): { [key: string]: string } {
    return {
      instruction: 'instruction',
      name: 'name',
      skills: 'skills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instruction: 'string',
      name: 'string',
      skills: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodySubAgentsSkills },
    };
  }

  validate() {
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyTemplateAiRegistry extends $dara.Model {
  /**
   * @remarks
   * The name of the template in the AI registry.
   * 
   * This parameter is required.
   * 
   * @example
   * code-review-template
   */
  name?: string;
  /**
   * @remarks
   * The version of the template in the AI registry.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyTemplate extends $dara.Model {
  /**
   * @remarks
   * The AI registry template configuration.
   */
  aiRegistry?: CreateManagedAgentRequestBodyTemplateAiRegistry;
  static names(): { [key: string]: string } {
    return {
      aiRegistry: 'aiRegistry',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiRegistry: CreateManagedAgentRequestBodyTemplateAiRegistry,
    };
  }

  validate() {
    if(this.aiRegistry && typeof (this.aiRegistry as any).validate === 'function') {
      (this.aiRegistry as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequestBodyTools extends $dara.Model {
  /**
   * @remarks
   * The name of the tool.
   * 
   * This parameter is required.
   * 
   * @example
   * code-reviewer
   */
  name?: string;
  /**
   * @remarks
   * The type of the tool.
   * 
   * This parameter is required.
   * 
   * @example
   * MCP
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class CreateManagedAgentRequestBody extends $dara.Model {
  /**
   * @remarks
   * The inbound access mode.
   * 
   * @example
   * API_KEY
   */
  accessMode?: string;
  /**
   * @remarks
   * The user access scope.
   * 
   * @example
   * ALL
   */
  accessScope?: string;
  /**
   * @remarks
   * The NAS storage mount configuration. Currently supports the AgenticFS type, which is used to mount file directories from access points to agent runtime instances. This is a list of AgenticFS directory mounts. The total number of AgenticFS and OSS mounts cannot exceed 10. If omitted or set to [] during creation, no mounts are configured. If omitted during an update, the existing mounts are retained. If set to [] during an update, the mounts are cleared. Null is not accepted.
   */
  agenticFsMounts?: CreateManagedAgentRequestBodyAgenticFsMounts[];
  /**
   * @remarks
   * The context resource configuration.
   * 
   * **if can be null:**
   * false
   */
  contextConfiguration?: CreateManagedAgentRequestBodyContextConfiguration;
  /**
   * @remarks
   * The initial elastic policy of the default endpoint.
   */
  defaultEndpointElasticityPolicy?: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicy;
  /**
   * @remarks
   * The description of the managed Harness agent.
   * 
   * @example
   * Agent for code review
   */
  description?: string;
  /**
   * @remarks
   * The environment configuration.
   */
  environment?: CreateManagedAgentRequestBodyEnvironment;
  /**
   * @remarks
   * The runtime framework object. If omitted, the default value is qwenpaw. Supported values are qwenpaw and qodercli. The type cannot be changed after creation.
   */
  harness?: CreateManagedAgentRequestBodyHarness;
  /**
   * @remarks
   * The optional human-in-the-loop (HITL) configuration. You can set `hitl.askUser.enabled` to specify whether to allow the agent to ask questions. Valid values: true and false. If `hitl` is omitted or set to null during creation, this configuration is not set and no default value is automatically populated.
   * 
   * **if can be null:**
   * true
   */
  hitl?: CreateManagedAgentRequestBodyHitl;
  /**
   * @remarks
   * The agent instruction, which is used to guide the behavior of the agent.
   * 
   * @example
   * You are a code review assistant
   */
  instruction?: string;
  /**
   * @remarks
   * 可选的记忆范围配置（memory.scope）。支持 mode（none | agent_identity | appflow | custom | custom_mapping）及 custom_mapping 下的 JSONPath 参数映射（mapping，消费 agentId/userId/teamId；sessionId 为预留字段，当前运行时不消费）；省略或传 null 时不设置该配置。
   * 
   * **if can be null:**
   * true
   */
  memory?: CreateManagedAgentRequestBodyMemory;
  /**
   * @remarks
   * The model configuration.
   * 
   * This parameter is required.
   */
  model?: CreateManagedAgentRequestBodyModel;
  /**
   * @remarks
   * The name of the managed Harness agent.
   * 
   * This parameter is required.
   * 
   * @example
   * my-agent
   */
  name?: string;
  /**
   * @remarks
   * The runtime network configuration. If provided, you must include both accessInternet.enabled and accessVpc.enabled. Actual access is subject to workspace network restrictions.
   */
  network?: CreateManagedAgentRequestBodyNetwork;
  /**
   * @remarks
   * The list of OSS directory mounts. The total number of items in this list and agenticFsMounts cannot exceed 10. During an update, this list is replaced entirely. Pass an empty array [] to clear the list.
   */
  ossMounts?: CreateManagedAgentRequestBodyOssMounts[];
  /**
   * @remarks
   * The prompt variable declarations.
   */
  promptVariables?: CreateManagedAgentRequestBodyPromptVariables[];
  /**
   * @remarks
   * The runtime configuration. You must provide both compute and sessionPolicy. Omitted fields in hpa use default values.
   * 
   * This parameter is required.
   */
  runtime?: CreateManagedAgentRequestBodyRuntime;
  /**
   * @remarks
   * The list of skill configurations.
   */
  skills?: CreateManagedAgentRequestBodySkills[];
  /**
   * @remarks
   * The list of sub-agent configurations.
   */
  subAgents?: CreateManagedAgentRequestBodySubAgents[];
  /**
   * @remarks
   * The agent template configuration.
   */
  template?: CreateManagedAgentRequestBodyTemplate;
  /**
   * @remarks
   * The list of tool configurations.
   */
  tools?: CreateManagedAgentRequestBodyTools[];
  static names(): { [key: string]: string } {
    return {
      accessMode: 'accessMode',
      accessScope: 'accessScope',
      agenticFsMounts: 'agenticFsMounts',
      contextConfiguration: 'contextConfiguration',
      defaultEndpointElasticityPolicy: 'defaultEndpointElasticityPolicy',
      description: 'description',
      environment: 'environment',
      harness: 'harness',
      hitl: 'hitl',
      instruction: 'instruction',
      memory: 'memory',
      model: 'model',
      name: 'name',
      network: 'network',
      ossMounts: 'ossMounts',
      promptVariables: 'promptVariables',
      runtime: 'runtime',
      skills: 'skills',
      subAgents: 'subAgents',
      template: 'template',
      tools: 'tools',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessMode: 'string',
      accessScope: 'string',
      agenticFsMounts: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyAgenticFsMounts },
      contextConfiguration: CreateManagedAgentRequestBodyContextConfiguration,
      defaultEndpointElasticityPolicy: CreateManagedAgentRequestBodyDefaultEndpointElasticityPolicy,
      description: 'string',
      environment: CreateManagedAgentRequestBodyEnvironment,
      harness: CreateManagedAgentRequestBodyHarness,
      hitl: CreateManagedAgentRequestBodyHitl,
      instruction: 'string',
      memory: CreateManagedAgentRequestBodyMemory,
      model: CreateManagedAgentRequestBodyModel,
      name: 'string',
      network: CreateManagedAgentRequestBodyNetwork,
      ossMounts: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyOssMounts },
      promptVariables: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyPromptVariables },
      runtime: CreateManagedAgentRequestBodyRuntime,
      skills: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodySkills },
      subAgents: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodySubAgents },
      template: CreateManagedAgentRequestBodyTemplate,
      tools: { 'type': 'array', 'itemType': CreateManagedAgentRequestBodyTools },
    };
  }

  validate() {
    if(Array.isArray(this.agenticFsMounts)) {
      $dara.Model.validateArray(this.agenticFsMounts);
    }
    if(this.contextConfiguration && typeof (this.contextConfiguration as any).validate === 'function') {
      (this.contextConfiguration as any).validate();
    }
    if(this.defaultEndpointElasticityPolicy && typeof (this.defaultEndpointElasticityPolicy as any).validate === 'function') {
      (this.defaultEndpointElasticityPolicy as any).validate();
    }
    if(this.environment && typeof (this.environment as any).validate === 'function') {
      (this.environment as any).validate();
    }
    if(this.harness && typeof (this.harness as any).validate === 'function') {
      (this.harness as any).validate();
    }
    if(this.hitl && typeof (this.hitl as any).validate === 'function') {
      (this.hitl as any).validate();
    }
    if(this.memory && typeof (this.memory as any).validate === 'function') {
      (this.memory as any).validate();
    }
    if(this.model && typeof (this.model as any).validate === 'function') {
      (this.model as any).validate();
    }
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
    }
    if(Array.isArray(this.ossMounts)) {
      $dara.Model.validateArray(this.ossMounts);
    }
    if(Array.isArray(this.promptVariables)) {
      $dara.Model.validateArray(this.promptVariables);
    }
    if(this.runtime && typeof (this.runtime as any).validate === 'function') {
      (this.runtime as any).validate();
    }
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    if(Array.isArray(this.subAgents)) {
      $dara.Model.validateArray(this.subAgents);
    }
    if(this.template && typeof (this.template as any).validate === 'function') {
      (this.template as any).validate();
    }
    if(Array.isArray(this.tools)) {
      $dara.Model.validateArray(this.tools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: CreateManagedAgentRequestBody;
  /**
   * @remarks
   * The reserved query parameter. The backend currently does not provide idempotency guarantees for deduplication or restoring original acceptance results based on this identifier.
   * 
   * @example
   * client-token-1
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateManagedAgentRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

