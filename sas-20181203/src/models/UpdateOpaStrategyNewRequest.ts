// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOpaStrategyNewRequestAlarmDetailBaselineItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the baseline check item.
   * > You can call the [GetOpaClusterBaseLineList](https://help.aliyun.com/document_detail/2539883.html) operation to query this value.
   * 
   * @example
   * hc.image.checklist.identify.hc_exploit_couchdb_linux.item
   */
  id?: string;
  /**
   * @remarks
   * The name of the baseline check item.
   * > You can call the [GetOpaClusterBaseLineList](https://help.aliyun.com/document_detail/2539883.html) operation to query this value.
   * 
   * @example
   * passwd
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

export class UpdateOpaStrategyNewRequestAlarmDetailBaseline extends $dara.Model {
  /**
   * @remarks
   * The baseline item information.
   */
  item?: UpdateOpaStrategyNewRequestAlarmDetailBaselineItem[];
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
      item: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailBaselineItem },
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

export class UpdateOpaStrategyNewRequestAlarmDetailBuildRiskItem extends $dara.Model {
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

export class UpdateOpaStrategyNewRequestAlarmDetailBuildRisk extends $dara.Model {
  /**
   * @remarks
   * The list of risk items.
   */
  item?: UpdateOpaStrategyNewRequestAlarmDetailBuildRiskItem[];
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
      item: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailBuildRiskItem },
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

export class UpdateOpaStrategyNewRequestAlarmDetailMaliciousFileItem extends $dara.Model {
  /**
   * @remarks
   * The ID of the malicious sample.
   * > You can call the [DescribeMatchedMaliciousNames](~~DescribeMatchedMaliciousNames~~) operation to query this value.
   * 
   * @example
   * 65201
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

export class UpdateOpaStrategyNewRequestAlarmDetailMaliciousFile extends $dara.Model {
  /**
   * @remarks
   * The list of malicious samples.
   */
  item?: UpdateOpaStrategyNewRequestAlarmDetailMaliciousFileItem[];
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
      item: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailMaliciousFileItem },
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

export class UpdateOpaStrategyNewRequestAlarmDetailSensitiveFileItem extends $dara.Model {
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

export class UpdateOpaStrategyNewRequestAlarmDetailSensitiveFile extends $dara.Model {
  /**
   * @remarks
   * The list of sensitive file check items.
   */
  item?: UpdateOpaStrategyNewRequestAlarmDetailSensitiveFileItem[];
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
      item: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailSensitiveFileItem },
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

export class UpdateOpaStrategyNewRequestAlarmDetailVulItem extends $dara.Model {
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
   * oval:com.redhat.rhsa:def:20227002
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

export class UpdateOpaStrategyNewRequestAlarmDetailVulRiskClass extends $dara.Model {
  /**
   * @remarks
   * The ID of the vulnerability type. Valid values:
   * - **cve**: System vulnerability
   * - **app**: Application vulnerability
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

export class UpdateOpaStrategyNewRequestAlarmDetailVul extends $dara.Model {
  /**
   * @remarks
   * The list of vulnerabilities.
   */
  item?: UpdateOpaStrategyNewRequestAlarmDetailVulItem[];
  /**
   * @remarks
   * The list of vulnerability types.
   */
  riskClass?: UpdateOpaStrategyNewRequestAlarmDetailVulRiskClass[];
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
      item: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailVulItem },
      riskClass: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestAlarmDetailVulRiskClass },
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

export class UpdateOpaStrategyNewRequestAlarmDetail extends $dara.Model {
  /**
   * @remarks
   * The baseline risk information.
   */
  baseline?: UpdateOpaStrategyNewRequestAlarmDetailBaseline;
  /**
   * @remarks
   * The information about risky image build commands.
   */
  buildRisk?: UpdateOpaStrategyNewRequestAlarmDetailBuildRisk;
  /**
   * @remarks
   * The malicious sample information.
   */
  maliciousFile?: UpdateOpaStrategyNewRequestAlarmDetailMaliciousFile;
  /**
   * @remarks
   * The sensitive file information.
   */
  sensitiveFile?: UpdateOpaStrategyNewRequestAlarmDetailSensitiveFile;
  /**
   * @remarks
   * The vulnerability item information.
   */
  vul?: UpdateOpaStrategyNewRequestAlarmDetailVul;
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
      baseline: UpdateOpaStrategyNewRequestAlarmDetailBaseline,
      buildRisk: UpdateOpaStrategyNewRequestAlarmDetailBuildRisk,
      maliciousFile: UpdateOpaStrategyNewRequestAlarmDetailMaliciousFile,
      sensitiveFile: UpdateOpaStrategyNewRequestAlarmDetailSensitiveFile,
      vul: UpdateOpaStrategyNewRequestAlarmDetailVul,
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

export class UpdateOpaStrategyNewRequestRegistryScopeExclude extends $dara.Model {
  /**
   * @remarks
   * The ACR namespace name. If only the namespace is specified, the scope covers both existing and future repositories within it.
   * 
   * @example
   * example-team
   */
  namespace?: string;
  /**
   * @remarks
   * The repository domain name in the image pull address, which can include a port. Use the domain name that is actually used when pulling the image.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com
   */
  registry?: string;
  /**
   * @remarks
   * The ACR repository name. If specified, only this repository is matched. If omitted, the entire namespace is matched.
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

export class UpdateOpaStrategyNewRequestRegistryScopeInclude extends $dara.Model {
  /**
   * @remarks
   * The ACR namespace name. If only the namespace is specified, the scope covers both existing and future repositories within it.
   * 
   * @example
   * example-team
   */
  namespace?: string;
  /**
   * @remarks
   * The repository domain name in the image pull address, which can include a port. Use the domain name that is actually used when pulling the image.
   * 
   * @example
   * registry.cn-hangzhou.aliyuncs.com
   */
  registry?: string;
  /**
   * @remarks
   * The ACR repository name. If specified, only this repository is matched. If omitted, the entire namespace is matched.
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

export class UpdateOpaStrategyNewRequestRegistryScope extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to clear the configured sources. Set to true to clear both the include and exclude lists.
   */
  clear?: boolean;
  /**
   * @remarks
   * The list of sources to exclude. If an image matches both an include item and an exclude item, the exclude item takes precedence.
   */
  exclude?: UpdateOpaStrategyNewRequestRegistryScopeExclude[];
  /**
   * @remarks
   * The list of sources to include in the check. If left empty, all sources are included.
   */
  include?: UpdateOpaStrategyNewRequestRegistryScopeInclude[];
  static names(): { [key: string]: string } {
    return {
      clear: 'Clear',
      exclude: 'Exclude',
      include: 'Include',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clear: 'boolean',
      exclude: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestRegistryScopeExclude },
      include: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestRegistryScopeInclude },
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

export class UpdateOpaStrategyNewRequestScopes extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the policy in the cluster.
   * > You can invoke the [GetOpaStrategyDetailNew](~~GetOpaStrategyDetailNew~~) operation to obtain the value of this parameter.
   * 
   * @example
   * ack-1
   */
  ackPolicyInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to include all namespaces. Valid values:
   * 
   * - **0**: No.
   * - **1**: Yes.
   * 
   * @example
   * 1
   */
  allNamespace?: number;
  /**
   * @remarks
   * The ID of the container cluster.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain the value of this parameter.
   * 
   * @example
   * cdcb56a931c**
   */
  clusterId?: string;
  /**
   * @remarks
   * The list of namespaces.
   * 
   * >Notice: This parameter takes effect only when AllNamespace is set to 0.</notice>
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

export class UpdateOpaStrategyNewRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the alert content included in the policy.
   */
  alarmDetail?: UpdateOpaStrategyNewRequestAlarmDetail;
  /**
   * @remarks
   * The cluster ID.
   * 
   * >Notice: **[Deprecated]** Use the Scopes parameter to specify the effective cluster scope.</notice>
   * 
   * @example
   * c870ec78ecbcb41d2a35c679823ef****
   * 
   * @deprecated
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * >Notice: **[Deprecated]**</notice>
   * 
   * @example
   * docker-law
   * 
   * @deprecated
   */
  clusterName?: string;
  /**
   * @remarks
   * The policy description.
   * 
   * @example
   * 4566
   */
  description?: string;
  /**
   * @remarks
   * The list of image names included in the policy.
   */
  imageName?: string[];
  /**
   * @remarks
   * The list of image tags included in the policy.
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
   * The ACR image sources to which the restriction rules apply. If omitted during creation, no source filtering is applied. If omitted during an update, the original configuration is retained.
   */
  registryScope?: UpdateOpaStrategyNewRequestRegistryScope;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The action to perform when the policy is triggered. Valid values:
   * 
   * - **1**: Alert.
   * - **2**: Block.
   * - **3**: Allow.
   * 
   * @example
   * 1
   */
  ruleAction?: number;
  /**
   * @remarks
   * The scope.
   */
  scopes?: UpdateOpaStrategyNewRequestScopes[];
  /**
   * @remarks
   * The policy ID.
   * > You can call the [ListOpaClusterStrategyNew](https://help.aliyun.com/document_detail/2623574.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 1003
   */
  strategyId?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * test
   */
  strategyName?: string;
  /**
   * @remarks
   * The policy template ID.
   * > You can call the [GetOpaStrategyTemplateSummary](https://help.aliyun.com/document_detail/2539952.html) operation to obtain the value of this parameter.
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
      alarmDetail: UpdateOpaStrategyNewRequestAlarmDetail,
      clusterId: 'string',
      clusterName: 'string',
      description: 'string',
      imageName: { 'type': 'array', 'itemType': 'string' },
      label: { 'type': 'array', 'itemType': 'string' },
      maliciousImage: 'boolean',
      registryScope: UpdateOpaStrategyNewRequestRegistryScope,
      resourceDirectoryAccountId: 'number',
      ruleAction: 'number',
      scopes: { 'type': 'array', 'itemType': UpdateOpaStrategyNewRequestScopes },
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

