// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOpaStrategyNewShrinkRequestScopes extends $dara.Model {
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

export class CreateOpaStrategyNewShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the alert content included in the policy.
   */
  alarmDetailShrink?: string;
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
  registryScopeShrink?: string;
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
  scopes?: CreateOpaStrategyNewShrinkRequestScopes[];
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
      alarmDetailShrink: 'AlarmDetail',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      description: 'Description',
      imageName: 'ImageName',
      label: 'Label',
      maliciousImage: 'MaliciousImage',
      registryScopeShrink: 'RegistryScope',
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
      alarmDetailShrink: 'string',
      clusterId: 'string',
      clusterName: 'string',
      description: 'string',
      imageName: { 'type': 'array', 'itemType': 'string' },
      label: { 'type': 'array', 'itemType': 'string' },
      maliciousImage: 'boolean',
      registryScopeShrink: 'string',
      resourceDirectoryAccountId: 'number',
      ruleAction: 'number',
      scopes: { 'type': 'array', 'itemType': CreateOpaStrategyNewShrinkRequestScopes },
      strategyId: 'number',
      strategyName: 'string',
      strategyTemplateId: 'number',
      unScanedImage: 'boolean',
      whiteList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.imageName)) {
      $dara.Model.validateArray(this.imageName);
    }
    if(Array.isArray(this.label)) {
      $dara.Model.validateArray(this.label);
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

