// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOpaStrategyNewRequestAlarmDetailBaselineItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the baseline check item.
   * > You can call the [GetOpaClusterBaseLineList](https://help.aliyun.com/document_detail/2539883.html) operation to query this value (ItemKey).
   * 
   * @example
   * hc.image.checklist.identify.hc_exploit_couchdb_linux.item
   */
  id?: string;
  /**
   * @remarks
   * The name of the baseline check item.
   * > You can call the [GetOpaClusterBaseLineList](https://help.aliyun.com/document_detail/2539883.html) operation to query this value (Alias).
   * 
   * @example
   * Unauthorized access to CouchDB configuration risk
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailBaseline extends $dara.Model {
  /**
   * @remarks
   * The list of baseline check items.
   */
  item?: CreateOpaStrategyNewRequestAlarmDetailBaselineItem[];
  /**
   * @remarks
   * The risk level.
   */
  riskLevel?: string[];
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailBaselineItem },
      riskLevel: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.item)) {
      $dara.Model.validateArray(this.item);
    }
    if(Array.isArray(this.riskLevel)) {
      $dara.Model.validateArray(this.riskLevel);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestAlarmDetailBuildRiskItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the risky image build command type.
   * > You can call the [ListImageBuildRiskItem](~~ListImageBuildRiskItem~~) operation to query this value.
   * 
   * @example
   * key
   */
  id?: string;
  /**
   * @remarks
   * The name of the risky image build command type.
   * > You can call the [ListImageBuildRiskItem](~~ListImageBuildRiskItem~~) operation to query this value.
   * 
   * @example
   * name
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailBuildRisk extends $dara.Model {
  /**
   * @remarks
   * The list of risk items.
   */
  item?: CreateOpaStrategyNewRequestAlarmDetailBuildRiskItem[];
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevel?: string[];
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailBuildRiskItem },
      riskLevel: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.item)) {
      $dara.Model.validateArray(this.item);
    }
    if(Array.isArray(this.riskLevel)) {
      $dara.Model.validateArray(this.riskLevel);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestAlarmDetailMaliciousFileItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the malicious sample.
   * > You can call the [DescribeMatchedMaliciousNames](~~DescribeMatchedMaliciousNames~~) operation to query this value.
   * 
   * @example
   * 3685699
   */
  id?: string;
  /**
   * @remarks
   * The name of the malicious sample.
   * > You can call the [DescribeMatchedMaliciousNames](~~DescribeMatchedMaliciousNames~~) operation to query this value.
   * 
   * @example
   * abnormal binary file
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailMaliciousFile extends $dara.Model {
  /**
   * @remarks
   * The list of malicious samples.
   */
  item?: CreateOpaStrategyNewRequestAlarmDetailMaliciousFileItem[];
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevel?: string[];
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailMaliciousFileItem },
      riskLevel: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.item)) {
      $dara.Model.validateArray(this.item);
    }
    if(Array.isArray(this.riskLevel)) {
      $dara.Model.validateArray(this.riskLevel);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestAlarmDetailSensitiveFileItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the sensitive file type.
   * > You can call the [GetSensitiveDefineRuleConfig](~~GetSensitiveDefineRuleConfig~~) operation to query this value.
   * 
   * @example
   * key
   */
  id?: string;
  /**
   * @remarks
   * The name of the sensitive file type.
   * > You can call the [GetSensitiveDefineRuleConfig](~~GetSensitiveDefineRuleConfig~~) operation to query this value.
   * 
   * @example
   * name
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailSensitiveFile extends $dara.Model {
  /**
   * @remarks
   * The list of sensitive file check items.
   */
  item?: CreateOpaStrategyNewRequestAlarmDetailSensitiveFileItem[];
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevel?: string[];
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailSensitiveFileItem },
      riskLevel: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.item)) {
      $dara.Model.validateArray(this.item);
    }
    if(Array.isArray(this.riskLevel)) {
      $dara.Model.validateArray(this.riskLevel);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestAlarmDetailVulItem extends $dara.Model {
  /**
   * @remarks
   * The vulnerability ID.
   * > You can call the [DescribeVulListPage](https://help.aliyun.com/document_detail/471928.html) operation to query this value.
   * 
   * @example
   * CVE-2023-36034
   */
  id?: string;
  /**
   * @remarks
   * The vulnerability name.
   * > You can call the [DescribeVulListPage](https://help.aliyun.com/document_detail/471928.html) operation to query this value.
   * 
   * @example
   * Microsoft Edge vul
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailVulRiskClass extends $dara.Model {
  /**
   * @remarks
   * The ID of the vulnerability type. Valid values:
   * - **cve**: system vulnerability
   * - **app**: application vulnerability
   * 
   * @example
   * cve
   */
  id?: string;
  /**
   * @remarks
   * The name of the vulnerability type. Valid values:
   * - **System vulnerability**
   * - **Application vulnerability**
   * 
   * @example
   * System vulnerability
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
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

export class CreateOpaStrategyNewRequestAlarmDetailVul extends $dara.Model {
  /**
   * @remarks
   * The list of vulnerabilities.
   */
  item?: CreateOpaStrategyNewRequestAlarmDetailVulItem[];
  /**
   * @remarks
   * The list of vulnerability types.
   */
  riskClass?: CreateOpaStrategyNewRequestAlarmDetailVulRiskClass[];
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevel?: string[];
  static names(): { [key: string]: string } {
    return {
      item: 'Item',
      riskClass: 'RiskClass',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      item: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailVulItem },
      riskClass: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestAlarmDetailVulRiskClass },
      riskLevel: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.item)) {
      $dara.Model.validateArray(this.item);
    }
    if(Array.isArray(this.riskClass)) {
      $dara.Model.validateArray(this.riskClass);
    }
    if(Array.isArray(this.riskLevel)) {
      $dara.Model.validateArray(this.riskLevel);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestAlarmDetail extends $dara.Model {
  /**
   * @remarks
   * The baseline.
   */
  baseline?: CreateOpaStrategyNewRequestAlarmDetailBaseline;
  /**
   * @remarks
   * The information about risky image build commands.
   */
  buildRisk?: CreateOpaStrategyNewRequestAlarmDetailBuildRisk;
  /**
   * @remarks
   * The malicious sample information.
   */
  maliciousFile?: CreateOpaStrategyNewRequestAlarmDetailMaliciousFile;
  /**
   * @remarks
   * The sensitive file information.
   */
  sensitiveFile?: CreateOpaStrategyNewRequestAlarmDetailSensitiveFile;
  /**
   * @remarks
   * The vulnerability item information.
   */
  vul?: CreateOpaStrategyNewRequestAlarmDetailVul;
  static names(): { [key: string]: string } {
    return {
      baseline: 'Baseline',
      buildRisk: 'BuildRisk',
      maliciousFile: 'MaliciousFile',
      sensitiveFile: 'SensitiveFile',
      vul: 'Vul',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baseline: CreateOpaStrategyNewRequestAlarmDetailBaseline,
      buildRisk: CreateOpaStrategyNewRequestAlarmDetailBuildRisk,
      maliciousFile: CreateOpaStrategyNewRequestAlarmDetailMaliciousFile,
      sensitiveFile: CreateOpaStrategyNewRequestAlarmDetailSensitiveFile,
      vul: CreateOpaStrategyNewRequestAlarmDetailVul,
    };
  }

  validate() {
    if(this.baseline && typeof (this.baseline as any).validate === 'function') {
      (this.baseline as any).validate();
    }
    if(this.buildRisk && typeof (this.buildRisk as any).validate === 'function') {
      (this.buildRisk as any).validate();
    }
    if(this.maliciousFile && typeof (this.maliciousFile as any).validate === 'function') {
      (this.maliciousFile as any).validate();
    }
    if(this.sensitiveFile && typeof (this.sensitiveFile as any).validate === 'function') {
      (this.sensitiveFile as any).validate();
    }
    if(this.vul && typeof (this.vul as any).validate === 'function') {
      (this.vul as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestRegistryScopeExclude extends $dara.Model {
  /**
   * @remarks
   * The name of the ACR namespace. If only the namespace is specified, the scope covers existing and future repositories in the namespace.
   * 
   * @example
   * example-team
   */
  namespace?: string;
  /**
   * @remarks
   * The repository domain name in the image pull address, which can include a port. Use the domain name used when the image is actually pulled.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com
   */
  registry?: string;
  /**
   * @remarks
   * The name of the ACR repository. If specified, only this repository is matched. If omitted, the entire namespace is matched.
   * 
   * @example
   * order-api
   */
  repository?: string;
  static names(): { [key: string]: string } {
    return {
      namespace: 'Namespace',
      registry: 'Registry',
      repository: 'Repository',
    };
  }

  static types(): { [key: string]: any } {
    return {
      namespace: 'string',
      registry: 'string',
      repository: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestRegistryScopeInclude extends $dara.Model {
  /**
   * @remarks
   * The name of the ACR namespace. If only the namespace is specified, the scope covers existing and future repositories in the namespace.
   * 
   * @example
   * example-team
   */
  namespace?: string;
  /**
   * @remarks
   * The repository domain name in the image pull address, which can include a port. Use the domain name used when the image is actually pulled.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com
   */
  registry?: string;
  /**
   * @remarks
   * The name of the ACR repository. If specified, only this repository is matched. If omitted, the entire namespace is matched.
   * 
   * @example
   * order-api
   */
  repository?: string;
  static names(): { [key: string]: string } {
    return {
      namespace: 'Namespace',
      registry: 'Registry',
      repository: 'Repository',
    };
  }

  static types(): { [key: string]: any } {
    return {
      namespace: 'string',
      registry: 'string',
      repository: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestRegistryScope extends $dara.Model {
  /**
   * @remarks
   * The list of excluded sources. If an image matches both an included item and an excluded item, the exclusion takes precedence.
   */
  exclude?: CreateOpaStrategyNewRequestRegistryScopeExclude[];
  /**
   * @remarks
   * The list of sources included in the check. If left empty, all sources are included.
   */
  include?: CreateOpaStrategyNewRequestRegistryScopeInclude[];
  static names(): { [key: string]: string } {
    return {
      exclude: 'Exclude',
      include: 'Include',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exclude: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestRegistryScopeExclude },
      include: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestRegistryScopeInclude },
    };
  }

  validate() {
    if(Array.isArray(this.exclude)) {
      $dara.Model.validateArray(this.exclude);
    }
    if(Array.isArray(this.include)) {
      $dara.Model.validateArray(this.include);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequestScopes extends $dara.Model {
  /**
   * @remarks
   * The policy instance ID in the cluster.
   * 
   * >Notice: This parameter is not required when you create a policy.</notice>
   * 
   * @example
   * ack-p-1
   */
  ackPolicyInstanceId?: string;
  /**
   * @remarks
   * Specifies whether all namespaces are included. Valid values:
   * 
   * - **1**: yes
   * - **0**: no
   * 
   * @example
   * 1
   */
  allNamespace?: number;
  /**
   * @remarks
   * The ID of the cluster included in the policy.
   * > You can call the [DescribeGroupedContainerInstances](https://help.aliyun.com/document_detail/421736.html) operation to obtain this parameter.
   * 
   * @example
   * cc50d***015d2
   */
  clusterId?: string;
  /**
   * @remarks
   * The list of namespaces.
   * 
   * >Notice: This parameter is valid only when AllNamespace is set to 0.</notice>
   */
  namespaceList?: string[];
  static names(): { [key: string]: string } {
    return {
      ackPolicyInstanceId: 'AckPolicyInstanceId',
      allNamespace: 'AllNamespace',
      clusterId: 'ClusterId',
      namespaceList: 'NamespaceList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ackPolicyInstanceId: 'string',
      allNamespace: 'number',
      clusterId: 'string',
      namespaceList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.namespaceList)) {
      $dara.Model.validateArray(this.namespaceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateOpaStrategyNewRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the alert content included in the policy.
   */
  alarmDetail?: CreateOpaStrategyNewRequestAlarmDetail;
  /**
   * @remarks
   * The cluster ID.
   * >Notice: Deprecated.</notice>
   * 
   * @example
   * cfa7e2fb8c221483ba59e098c34c6****
   * 
   * @deprecated
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * >Notice: Deprecated.</notice>
   * 
   * @example
   * sas-test-cnnf
   * 
   * @deprecated
   */
  clusterName?: string;
  /**
   * @remarks
   * The policy description.
   * 
   * @example
   * default policy
   */
  description?: string;
  /**
   * @remarks
   * The list of image names.
   */
  imageName?: string[];
  /**
   * @remarks
   * The list of container labels.
   */
  label?: string[];
  /**
   * @remarks
   * Specifies whether the policy supports malicious images from the Internet. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  maliciousImage?: boolean;
  /**
   * @remarks
   * The list of sources included in the check. If left empty, all sources are included. Limits the ACR image sources to which the rule applies. If omitted, no filtering by source is performed.
   */
  registryScope?: CreateOpaStrategyNewRequestRegistryScope;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud accounts) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The action to perform when the policy is matched. Valid values:
   * 
   * - **1**: alert
   * - **2**: block
   * - **3**: allow
   * 
   * @example
   * 1
   */
  ruleAction?: number;
  /**
   * @remarks
   * The list of policy scopes.
   */
  scopes?: CreateOpaStrategyNewRequestScopes[];
  /**
   * @remarks
   * The policy ID.
   * > You can call the [ListOpaClusterStrategyNew](https://help.aliyun.com/document_detail/2623574.html) operation to obtain this parameter.
   * 
   * >Notice: This parameter is invalid when you create a policy.</notice>
   * 
   * @example
   * 16
   */
  strategyId?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * default
   */
  strategyName?: string;
  /**
   * @remarks
   * The policy template ID.
   * > You can call the [GetOpaStrategyTemplateSummary](https://help.aliyun.com/document_detail/2539952.html) operation to obtain this parameter.
   * 
   * @example
   * 109
   */
  strategyTemplateId?: number;
  /**
   * @remarks
   * Specifies whether the policy supports unscanned images. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  unScanedImage?: boolean;
  /**
   * @remarks
   * The whitelist.
   */
  whiteList?: string[];
  static names(): { [key: string]: string } {
    return {
      alarmDetail: 'AlarmDetail',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      description: 'Description',
      imageName: 'ImageName',
      label: 'Label',
      maliciousImage: 'MaliciousImage',
      registryScope: 'RegistryScope',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleAction: 'RuleAction',
      scopes: 'Scopes',
      strategyId: 'StrategyId',
      strategyName: 'StrategyName',
      strategyTemplateId: 'StrategyTemplateId',
      unScanedImage: 'UnScanedImage',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmDetail: CreateOpaStrategyNewRequestAlarmDetail,
      clusterId: 'string',
      clusterName: 'string',
      description: 'string',
      imageName: { 'type': 'array', 'itemType': 'string' },
      label: { 'type': 'array', 'itemType': 'string' },
      maliciousImage: 'boolean',
      registryScope: CreateOpaStrategyNewRequestRegistryScope,
      resourceDirectoryAccountId: 'number',
      ruleAction: 'number',
      scopes: { 'type': 'array', 'itemType': CreateOpaStrategyNewRequestScopes },
      strategyId: 'number',
      strategyName: 'string',
      strategyTemplateId: 'number',
      unScanedImage: 'boolean',
      whiteList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.alarmDetail && typeof (this.alarmDetail as any).validate === 'function') {
      (this.alarmDetail as any).validate();
    }
    if(Array.isArray(this.imageName)) {
      $dara.Model.validateArray(this.imageName);
    }
    if(Array.isArray(this.label)) {
      $dara.Model.validateArray(this.label);
    }
    if(this.registryScope && typeof (this.registryScope as any).validate === 'function') {
      (this.registryScope as any).validate();
    }
    if(Array.isArray(this.scopes)) {
      $dara.Model.validateArray(this.scopes);
    }
    if(Array.isArray(this.whiteList)) {
      $dara.Model.validateArray(this.whiteList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

