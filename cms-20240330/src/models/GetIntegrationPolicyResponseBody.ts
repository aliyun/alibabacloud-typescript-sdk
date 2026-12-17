// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetIntegrationPolicyResponseBodyPolicyBindResourceApiServerAccess extends $dara.Model {
  /**
   * @remarks
   * The access control type of the Classic Load Balancer (CLB) listener. Valid values:
   * - off: Disabled.
   * - white: Whitelist.
   * - black: Blacklist.
   * This field is omitted for Network Load Balancer (NLB) instances.
   * 
   * @example
   * white
   */
  aclType?: string;
  /**
   * @remarks
   * Indicates whether the control plane can access the internal API server. If this field is not returned, the accessibility cannot be determined in the current query.
   * 
   * @example
   * true
   */
  controlPlaneAccessible?: boolean;
  /**
   * @remarks
   * Indicates whether the data plane can access the internal API server. If this field is not returned, the accessibility cannot be determined in the current query.
   * 
   * @example
   * false
   */
  dataPlaneAccessible?: boolean;
  /**
   * @remarks
   * The access control entries for the internal API server port listener. Bare IP addresses are normalized to /32 or /128. This field is omitted for Network Load Balancer (NLB) instances.
   */
  entries?: string[];
  /**
   * @remarks
   * The ID of the internal load balancer instance for the control plane. Both Classic Load Balancer (CLB) instances with the lb- prefix and Network Load Balancer (NLB) instances with the nlb- prefix are supported.
   * 
   * @example
   * lb-bp1example123456789
   */
  loadBalancerId?: string;
  static names(): { [key: string]: string } {
    return {
      aclType: 'aclType',
      controlPlaneAccessible: 'controlPlaneAccessible',
      dataPlaneAccessible: 'dataPlaneAccessible',
      entries: 'entries',
      loadBalancerId: 'loadBalancerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclType: 'string',
      controlPlaneAccessible: 'boolean',
      dataPlaneAccessible: 'boolean',
      entries: { 'type': 'array', 'itemType': 'string' },
      loadBalancerId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entries)) {
      $dara.Model.validateArray(this.entries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyBindResource extends $dara.Model {
  /**
   * @remarks
   * The internal API server connectivity of the cluster attached to the access policy. This field is returned only when you query a single Container Service (CS) policy and obtain the internal load balancer information.
   */
  apiServerAccess?: GetIntegrationPolicyResponseBodyPolicyBindResourceApiServerAccess;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * 00b1630f02814f95a9bce717d8d56bb2
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster type.
   * 
   * @example
   * ManagedKubernetes
   */
  clusterType?: string;
  /**
   * @remarks
   * The actual owner UID of the bound resource in cross-account scenarios.
   * 
   * @example
   * 12xxxx
   */
  entityUserId?: string;
  /**
   * @remarks
   * The VPC CIDR block.
   * 
   * @example
   * 10.12.0.1/16
   */
  vpcCidr?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-2zegqpeyxplhtmdg70xnr
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      apiServerAccess: 'apiServerAccess',
      clusterId: 'clusterId',
      clusterType: 'clusterType',
      entityUserId: 'entityUserId',
      vpcCidr: 'vpcCidr',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiServerAccess: GetIntegrationPolicyResponseBodyPolicyBindResourceApiServerAccess,
      clusterId: 'string',
      clusterType: 'string',
      entityUserId: 'string',
      vpcCidr: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(this.apiServerAccess && typeof (this.apiServerAccess as any).validate === 'function') {
      (this.apiServerAccess as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesAnnotations extends $dara.Model {
  /**
   * @remarks
   * The operation to perform.
   * 
   * @example
   * add
   */
  op?: string;
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * use
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag values.
   */
  tagValues?: string[];
  static names(): { [key: string]: string } {
    return {
      op: 'op',
      tagKey: 'tagKey',
      tagValues: 'tagValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      op: 'string',
      tagKey: 'string',
      tagValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tagValues)) {
      $dara.Model.validateArray(this.tagValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesFieldRules extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the field.
   * 
   * @example
   * test
   */
  fieldKey?: string;
  /**
   * @remarks
   * The field values.
   */
  fieldValues?: string[];
  /**
   * @remarks
   * The operation to perform.
   * 
   * @example
   * add
   */
  op?: string;
  static names(): { [key: string]: string } {
    return {
      fieldKey: 'fieldKey',
      fieldValues: 'fieldValues',
      op: 'op',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fieldKey: 'string',
      fieldValues: { 'type': 'array', 'itemType': 'string' },
      op: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fieldValues)) {
      $dara.Model.validateArray(this.fieldValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesIpMatchRule extends $dara.Model {
  /**
   * @remarks
   * The IP CIDR block.
   * 
   * @example
   * 10.10.0.1/16
   */
  ipCidr?: string;
  /**
   * @remarks
   * The key of the IP field.
   * 
   * @example
   * test-key
   */
  ipFieldKey?: string;
  static names(): { [key: string]: string } {
    return {
      ipCidr: 'ipCidr',
      ipFieldKey: 'ipFieldKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipCidr: 'string',
      ipFieldKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesLabels extends $dara.Model {
  /**
   * @remarks
   * The operation to perform.
   * 
   * @example
   * add
   */
  op?: string;
  /**
   * @remarks
   * The tag key of the instance.
   * 
   * @example
   * key1
   */
  tagKey?: string;
  /**
   * @remarks
   * The list of tag values.
   */
  tagValues?: string[];
  static names(): { [key: string]: string } {
    return {
      op: 'op',
      tagKey: 'tagKey',
      tagValues: 'tagValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      op: 'string',
      tagKey: 'string',
      tagValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tagValues)) {
      $dara.Model.validateArray(this.tagValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesTags extends $dara.Model {
  /**
   * @remarks
   * The operation to perform.
   * 
   * @example
   * add
   */
  op?: string;
  /**
   * @remarks
   * The tag key of the instance.
   * 
   * @example
   * key2
   */
  tagKey?: string;
  /**
   * @remarks
   * The list of tag values.
   */
  tagValues?: string[];
  static names(): { [key: string]: string } {
    return {
      op: 'op',
      tagKey: 'tagKey',
      tagValues: 'tagValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      op: 'string',
      tagKey: 'string',
      tagValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tagValues)) {
      $dara.Model.validateArray(this.tagValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRules extends $dara.Model {
  /**
   * @remarks
   * The annotations.
   */
  annotations?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesAnnotations[];
  /**
   * @remarks
   * The list of entity types.
   */
  entityTypes?: string[];
  /**
   * @remarks
   * The list of field rules.
   */
  fieldRules?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesFieldRules[];
  /**
   * @remarks
   * The instance IDs.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The IP match rule.
   */
  ipMatchRule?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesIpMatchRule;
  /**
   * @remarks
   * The labels.
   */
  labels?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesLabels[];
  /**
   * @remarks
   * The list of region IDs.
   */
  regionIds?: string[];
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-aek3aqsuvlv3yyq
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The tag values.
   */
  tags?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesTags[];
  static names(): { [key: string]: string } {
    return {
      annotations: 'annotations',
      entityTypes: 'entityTypes',
      fieldRules: 'fieldRules',
      instanceIds: 'instanceIds',
      ipMatchRule: 'ipMatchRule',
      labels: 'labels',
      regionIds: 'regionIds',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotations: { 'type': 'array', 'itemType': GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesAnnotations },
      entityTypes: { 'type': 'array', 'itemType': 'string' },
      fieldRules: { 'type': 'array', 'itemType': GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesFieldRules },
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      ipMatchRule: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesIpMatchRule,
      labels: { 'type': 'array', 'itemType': GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesLabels },
      regionIds: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRulesTags },
    };
  }

  validate() {
    if(Array.isArray(this.annotations)) {
      $dara.Model.validateArray(this.annotations);
    }
    if(Array.isArray(this.entityTypes)) {
      $dara.Model.validateArray(this.entityTypes);
    }
    if(Array.isArray(this.fieldRules)) {
      $dara.Model.validateArray(this.fieldRules);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(this.ipMatchRule && typeof (this.ipMatchRule as any).validate === 'function') {
      (this.ipMatchRule as any).validate();
    }
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.regionIds)) {
      $dara.Model.validateArray(this.regionIds);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyEntityGroup extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Access policy for production environment resources
   */
  description?: string;
  /**
   * @remarks
   * The entity group ID.
   * 
   * @example
   * eg-b79f65d11fb94e779867cf937c3a3002
   */
  entityGroupId?: string;
  /**
   * @remarks
   * The entity group name.
   * 
   * @example
   * prod-database
   */
  entityGroupName?: string;
  /**
   * @remarks
   * The entity rules.
   */
  entityRules?: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRules;
  /**
   * @remarks
   * Used for queries.
   * 
   * @example
   * status: 200 AND totalTime > 0.5
   */
  query?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-heyuan
   */
  regionId?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * u123456
   */
  userId?: string;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * test-api
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      entityGroupId: 'entityGroupId',
      entityGroupName: 'entityGroupName',
      entityRules: 'entityRules',
      query: 'query',
      regionId: 'regionId',
      userId: 'userId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      entityGroupId: 'string',
      entityGroupName: 'string',
      entityRules: GetIntegrationPolicyResponseBodyPolicyEntityGroupEntityRules,
      query: 'string',
      regionId: 'string',
      userId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.entityRules && typeof (this.entityRules as any).validate === 'function') {
      (this.entityRules as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyManagedInfo extends $dara.Model {
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-xxxxxx
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-xxxxxxxxx
   */
  vswitchId?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroupId: 'securityGroupId',
      vswitchId: 'vswitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupId: 'string',
      vswitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBodyPolicyTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * use
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * db
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class GetIntegrationPolicyResponseBodyPolicy extends $dara.Model {
  /**
   * @remarks
   * The names of all components installed in this policy.
   */
  addonNames?: string[];
  /**
   * @remarks
   * The policy version.
   * 
   * @example
   * v2
   */
  apiVersion?: string;
  /**
   * @remarks
   * The information about the bound resources.
   */
  bindResource?: GetIntegrationPolicyResponseBodyPolicyBindResource;
  /**
   * @remarks
   * The umodel installation status in the container environment.
   * 
   * @example
   * true
   */
  csUmodelStatus?: boolean;
  /**
   * @remarks
   * The entity group.
   */
  entityGroup?: GetIntegrationPolicyResponseBodyPolicyEntityGroup;
  /**
   * @remarks
   * The policy management information.
   */
  managedInfo?: GetIntegrationPolicyResponseBodyPolicyManagedInfo;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * policy-c9efed2b99c348d49e589c5f780fc074
   */
  policyId?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * ControlPolicy4DetailVportInfo
   */
  policyName?: string;
  /**
   * @remarks
   * The access policy type.
   * 
   * @example
   * CS
   */
  policyType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-heyuan
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-xxxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The tag key.
   */
  tags?: GetIntegrationPolicyResponseBodyPolicyTags[];
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * u123456
   */
  userId?: string;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * prometheus
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      addonNames: 'addonNames',
      apiVersion: 'apiVersion',
      bindResource: 'bindResource',
      csUmodelStatus: 'csUmodelStatus',
      entityGroup: 'entityGroup',
      managedInfo: 'managedInfo',
      policyId: 'policyId',
      policyName: 'policyName',
      policyType: 'policyType',
      regionId: 'regionId',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      userId: 'userId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addonNames: { 'type': 'array', 'itemType': 'string' },
      apiVersion: 'string',
      bindResource: GetIntegrationPolicyResponseBodyPolicyBindResource,
      csUmodelStatus: 'boolean',
      entityGroup: GetIntegrationPolicyResponseBodyPolicyEntityGroup,
      managedInfo: GetIntegrationPolicyResponseBodyPolicyManagedInfo,
      policyId: 'string',
      policyName: 'string',
      policyType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': GetIntegrationPolicyResponseBodyPolicyTags },
      userId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addonNames)) {
      $dara.Model.validateArray(this.addonNames);
    }
    if(this.bindResource && typeof (this.bindResource as any).validate === 'function') {
      (this.bindResource as any).validate();
    }
    if(this.entityGroup && typeof (this.entityGroup as any).validate === 'function') {
      (this.entityGroup as any).validate();
    }
    if(this.managedInfo && typeof (this.managedInfo as any).validate === 'function') {
      (this.managedInfo as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIntegrationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access policy.
   */
  policy?: GetIntegrationPolicyResponseBodyPolicy;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0B9377D9-C56B-5C2E-A8A4-A01D6CC3F4B8
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      policy: 'policy',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policy: GetIntegrationPolicyResponseBodyPolicy,
      requestId: 'string',
    };
  }

  validate() {
    if(this.policy && typeof (this.policy as any).validate === 'function') {
      (this.policy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

