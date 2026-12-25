// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";
import { Hook } from "./Hook";
import { AutoPassPolicy } from "./AutoPassPolicy";


export class GetDigitalEmployeeResponseBodyKnowledgesBailian extends $dara.Model {
  /**
   * @remarks
   * The attributes of the knowledge base.
   * 
   * @example
   * test
   */
  attributes?: string;
  /**
   * @remarks
   * The Model Studio index ID.
   * 
   * @example
   * index-xxxx
   */
  indexId?: string;
  /**
   * @remarks
   * The region of the Model Studio knowledge base.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The Model Studio workspace ID.
   * 
   * @example
   * llm-xxxxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      indexId: 'indexId',
      region: 'region',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: 'string',
      indexId: 'string',
      region: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodyKnowledges extends $dara.Model {
  /**
   * @remarks
   * The list of Model Studio knowledge bases.
   */
  bailian?: GetDigitalEmployeeResponseBodyKnowledgesBailian[];
  /**
   * @remarks
   * The list of SOP knowledge bases.
   */
  sop?: { [key: string]: any }[];
  static names(): { [key: string]: string } {
    return {
      bailian: 'bailian',
      sop: 'sop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bailian: { 'type': 'array', 'itemType': GetDigitalEmployeeResponseBodyKnowledgesBailian },
      sop: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
    };
  }

  validate() {
    if(Array.isArray(this.bailian)) {
      $dara.Model.validateArray(this.bailian);
    }
    if(Array.isArray(this.sop)) {
      $dara.Model.validateArray(this.sop);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodySandboxNetworkPolicy extends $dara.Model {
  /**
   * @remarks
   * 允许访问的 CIDR 或 IP 列表，最多 50 个。
   */
  allowCidrs?: string[];
  /**
   * @remarks
   * 允许访问的 FQDN 列表，最多 50 个。
   */
  allowFqdns?: string[];
  /**
   * @remarks
   * 是否启用沙箱网络 ACL。
   * 
   * @example
   * false
   */
  enableAcl?: boolean;
  static names(): { [key: string]: string } {
    return {
      allowCidrs: 'allowCidrs',
      allowFqdns: 'allowFqdns',
      enableAcl: 'enableAcl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowCidrs: { 'type': 'array', 'itemType': 'string' },
      allowFqdns: { 'type': 'array', 'itemType': 'string' },
      enableAcl: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.allowCidrs)) {
      $dara.Model.validateArray(this.allowCidrs);
    }
    if(Array.isArray(this.allowFqdns)) {
      $dara.Model.validateArray(this.allowFqdns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodyToolPolicyAliyunStatements extends $dara.Model {
  /**
   * @remarks
   * Aliyun OpenAPI Action 列表，格式为 product:ApiName、product:Prefix* 或 product:*。
   * 
   * @example
   * ["log:GetProject","log:CreateDashboard"]
   */
  actions?: string[];
  /**
   * @remarks
   * 本条语句对应的 Aliyun OpenAPI API 版本。
   * 
   * @example
   * 2020-12-30
   * 
   * @deprecated
   */
  apiVersion?: string;
  /**
   * @remarks
   * 命中该 API 后的执行策略。
   * 
   * @example
   * user_ack
   */
  decision?: string;
  /**
   * @remarks
   * 本条语句对应的 Aliyun OpenAPI 产品名。
   * 
   * @example
   * Sls
   */
  product?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      apiVersion: 'apiVersion',
      decision: 'decision',
      product: 'product',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      apiVersion: 'string',
      decision: 'string',
      product: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodyToolPolicyAliyun extends $dara.Model {
  /**
   * @remarks
   * 自动放行策略。条目为 RAM Action 字符串，格式为 product:ApiName、product:Prefix* 或 product:*。命中则自动放行，不走人工确认。为空或不配置时内置只读（Get*、List*、Describe*）自动放行；未命中一律走人工确认（HIL）。
   * 
   * @example
   * ["log:Get*","log:List*"]
   */
  autoPassPolicy?: string[];
  /**
   * @remarks
   * 显式拒绝策略，优先级最高。条目为 RAM Action 字符串，格式为 product:ApiName、product:Prefix* 或 product:*。为空或不配置时不主动拒绝任何操作。STAROps 命中直接拒绝；Pop 侧再做二次兜底。
   * 
   * @example
   * ["ecs:RunCommand","ecs:Delete*"]
   */
  denyPolicy?: string[];
  /**
   * @remarks
   * 是否启用 Aliyun MCP 工具策略。缺省为启用，仅显式设置为 false 时关闭。
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * 已废弃，请改用 denyPolicy 与 autoPassPolicy。过渡期仍会回读。 原说明：Aliyun OpenAPI 工具策略语句列表。
   * 
   * @example
   * [{"decision":"user_ack","product":"Sls","apiVersion":"2020-12-30","actions":["log:GetProject","log:CreateDashboard"]}]
   * 
   * @deprecated
   */
  statements?: GetDigitalEmployeeResponseBodyToolPolicyAliyunStatements[];
  static names(): { [key: string]: string } {
    return {
      autoPassPolicy: 'autoPassPolicy',
      denyPolicy: 'denyPolicy',
      enable: 'enable',
      statements: 'statements',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPassPolicy: { 'type': 'array', 'itemType': 'string' },
      denyPolicy: { 'type': 'array', 'itemType': 'string' },
      enable: 'boolean',
      statements: { 'type': 'array', 'itemType': GetDigitalEmployeeResponseBodyToolPolicyAliyunStatements },
    };
  }

  validate() {
    if(Array.isArray(this.autoPassPolicy)) {
      $dara.Model.validateArray(this.autoPassPolicy);
    }
    if(Array.isArray(this.denyPolicy)) {
      $dara.Model.validateArray(this.denyPolicy);
    }
    if(Array.isArray(this.statements)) {
      $dara.Model.validateArray(this.statements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodyToolPolicyGlobal extends $dara.Model {
  /**
   * @remarks
   * 自动放行规则列表。每项对应 SessionApprovalOptions 的一个选择：version 必填，fullCommand 与 commandPrefix 必须且只能选择一个；commandPrefix 仅包含一个选中的命令前缀。
   * 
   * @example
   * [{"version":"v1.0.0","fullCommand":"starops tool list"},{"version":"v1.0.0","commandPrefix":["starops sls"]}]
   */
  autoPassPolicy?: AutoPassPolicy[];
  static names(): { [key: string]: string } {
    return {
      autoPassPolicy: 'autoPassPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPassPolicy: { 'type': 'array', 'itemType': AutoPassPolicy },
    };
  }

  validate() {
    if(Array.isArray(this.autoPassPolicy)) {
      $dara.Model.validateArray(this.autoPassPolicy);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBodyToolPolicy extends $dara.Model {
  /**
   * @remarks
   * Aliyun MCP 工具调用安全策略配置。
   * 
   * @example
   * {"enable":true,"denyPolicy":["ecs:RunCommand","ecs:Delete*"],"autoPassPolicy":["log:Get*","log:List*"],"statements":[{"decision":"user_ack","product":"Sls","apiVersion":"2020-12-30","actions":["log:GetProject","log:CreateDashboard"]}]}
   */
  aliyun?: GetDigitalEmployeeResponseBodyToolPolicyAliyun;
  /**
   * @remarks
   * 数字员工全局工具自动放行策略配置。
   */
  global?: GetDigitalEmployeeResponseBodyToolPolicyGlobal;
  /**
   * @remarks
   * 完整的 Hook 配置列表，按数组顺序加载和执行；每个 Hook 配置一个处理器和一个事件，仅启用且匹配 scope、event 和工具名称时执行。同名 Hook 独立执行。空数组表示不加载数字员工 Hook。
   */
  hooks?: Hook[];
  static names(): { [key: string]: string } {
    return {
      aliyun: 'aliyun',
      global: 'global',
      hooks: 'hooks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyun: GetDigitalEmployeeResponseBodyToolPolicyAliyun,
      global: GetDigitalEmployeeResponseBodyToolPolicyGlobal,
      hooks: { 'type': 'array', 'itemType': Hook },
    };
  }

  validate() {
    if(this.aliyun && typeof (this.aliyun as any).validate === 'function') {
      (this.aliyun as any).validate();
    }
    if(this.global && typeof (this.global as any).validate === 'function') {
      (this.global as any).validate();
    }
    if(Array.isArray(this.hooks)) {
      $dara.Model.validateArray(this.hooks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDigitalEmployeeResponseBody extends $dara.Model {
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * 数字员工渠道类型。
   * 
   * @example
   * default
   */
  channel?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ssZ
   * 
   * @example
   * 2025-03-11T08:21:58Z
   */
  createTime?: string;
  /**
   * @remarks
   * The default rule.
   * 
   * @example
   * test
   */
  defaultRule?: string;
  /**
   * @remarks
   * The description of the digital employee.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The display name of the digital employee.
   * 
   * @example
   * test
   */
  displayName?: string;
  /**
   * @remarks
   * The type of the digital employee.
   * 
   * @example
   * custom
   */
  employeeType?: string;
  /**
   * @remarks
   * The list of knowledge bases.
   */
  knowledges?: GetDigitalEmployeeResponseBodyKnowledges;
  /**
   * @remarks
   * The name of the digital employee.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0B9377D9-C56B-5C2E-A8A4-************
   */
  requestId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-ae******ey
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ARN of the role.
   * 
   * @example
   * acs:ram::12345678912:role/testrole
   */
  roleArn?: string;
  /**
   * @remarks
   * 数字员工沙箱网络 ACL 策略配置。
   * 
   * @example
   * {"allowFqdns":["api.example.com"],"allowCidrs":["1.2.3.0/24","8.8.8.8"],"enableAcl":false}
   */
  sandboxNetworkPolicy?: GetDigitalEmployeeResponseBodySandboxNetworkPolicy;
  /**
   * @remarks
   * 数字员工状态：0 表示正常，1 表示禁用。
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The tags.
   */
  tags?: Tag[];
  /**
   * @remarks
   * 数字员工工具调用安全策略配置。
   * 
   * @example
   * {"aliyun":{"enable":true,"denyPolicy":["ecs:RunCommand","ecs:Delete*"],"autoPassPolicy":["log:Get*","log:List*"],"statements":[{"decision":"user_ack","product":"Sls","apiVersion":"2020-12-30","actions":["log:GetProject","log:CreateDashboard"]}]}}
   */
  toolPolicy?: GetDigitalEmployeeResponseBodyToolPolicy;
  /**
   * @remarks
   * The update time.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ssZ
   * 
   * @example
   * 2025-02-18T02:25:06Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      channel: 'channel',
      createTime: 'createTime',
      defaultRule: 'defaultRule',
      description: 'description',
      displayName: 'displayName',
      employeeType: 'employeeType',
      knowledges: 'knowledges',
      name: 'name',
      regionId: 'regionId',
      requestId: 'requestId',
      resourceGroupId: 'resourceGroupId',
      roleArn: 'roleArn',
      sandboxNetworkPolicy: 'sandboxNetworkPolicy',
      status: 'status',
      tags: 'tags',
      toolPolicy: 'toolPolicy',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      channel: 'string',
      createTime: 'string',
      defaultRule: 'string',
      description: 'string',
      displayName: 'string',
      employeeType: 'string',
      knowledges: GetDigitalEmployeeResponseBodyKnowledges,
      name: 'string',
      regionId: 'string',
      requestId: 'string',
      resourceGroupId: 'string',
      roleArn: 'string',
      sandboxNetworkPolicy: GetDigitalEmployeeResponseBodySandboxNetworkPolicy,
      status: 'number',
      tags: { 'type': 'array', 'itemType': Tag },
      toolPolicy: GetDigitalEmployeeResponseBodyToolPolicy,
      updateTime: 'string',
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    if(this.knowledges && typeof (this.knowledges as any).validate === 'function') {
      (this.knowledges as any).validate();
    }
    if(this.sandboxNetworkPolicy && typeof (this.sandboxNetworkPolicy as any).validate === 'function') {
      (this.sandboxNetworkPolicy as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.toolPolicy && typeof (this.toolPolicy as any).validate === 'function') {
      (this.toolPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

