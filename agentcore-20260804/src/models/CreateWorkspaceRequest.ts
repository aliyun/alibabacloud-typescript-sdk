// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceRequestBodyNetworkConfigurationVpc extends $dara.Model {
  /**
   * @remarks
   * The ID of the security group bound to the egress direction of the user VPC. If this parameter is not specified, the platform creates an exclusive standard egress security group for the workspace in the VPC. If this parameter is specified, the system verifies that the security group exists and matches the tenant, region, and VPC of the workspace. Otherwise, InvalidParameter is returned. The ingress and egress directions are independent of each other, and you can specify the same security group ID for both directions.
   * 
   * @example
   * sg-bp1234567890
   */
  egressSecurityGroupId?: string;
  /**
   * @remarks
   * Specifies whether to enable the VPC network.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The ID of the security group bound to the ingress direction of the user VPC. If this parameter is not specified, the platform creates an exclusive standard ingress security group for the workspace, which is bound to the dedicated endpoint of the workspace when VPC ingress is enabled. If this parameter is specified, the system verifies that the security group exists and matches the tenant, region, and VPC of the workspace. Otherwise, InvalidParameter is returned. If the workspace is bound to a VPC but ingress is not enabled, you can save the ingress security group selection first, and the endpoint is allocated when ingress is enabled. The ingress and egress directions are independent of each other, and you can specify the same security group ID for both directions.
   * 
   * @example
   * sg-bp1234567890
   */
  ingressSecurityGroupId?: string;
  /**
   * @remarks
   * The list of vSwitch IDs. When the VPC network is enabled, the list must contain at least one vSwitch, and all vSwitches must belong to the VPC specified by VpcId.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The ID of the user VPC.
   * 
   * @example
   * vpc-bp1234567890
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      egressSecurityGroupId: 'egressSecurityGroupId',
      enabled: 'enabled',
      ingressSecurityGroupId: 'ingressSecurityGroupId',
      vSwitchIds: 'vSwitchIds',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressSecurityGroupId: 'string',
      enabled: 'boolean',
      ingressSecurityGroupId: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateWorkspaceRequestBodyNetworkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable private ingress access. If you enable this feature, you must associate a VPC. If this parameter is not specified, the feature is disabled by default.
   * 
   * @example
   * true
   */
  privateIngressEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to allow public egress access from the platform. If this parameter is not specified, the feature is enabled by default. This parameter only controls whether the latest versions of managed and custom agents use the public egress of the platform. It does not control fixed historical versions, model or MCP proxy egress, or the public egress of the user VPC.
   * 
   * @example
   * true
   */
  publicEgressEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to allow public ingress access. If this parameter is not specified, the feature is enabled by default. If you disable this feature, the public ingress endpoints of all agent endpoints in the workspace are closed. If you re-enable this feature, the original public ingress endpoints are restored. INNER_DIRECT and user VPC ingress endpoints are not affected. Collaboration and Element Web ingress endpoints are not controlled by this parameter. If this parameter is set to false, the workspace VPC must be enabled.
   * 
   * @example
   * true
   */
  publicIngressEnabled?: boolean;
  /**
   * @remarks
   * The network configuration of the user VPC.
   */
  vpc?: CreateWorkspaceRequestBodyNetworkConfigurationVpc;
  static names(): { [key: string]: string } {
    return {
      privateIngressEnabled: 'privateIngressEnabled',
      publicEgressEnabled: 'publicEgressEnabled',
      publicIngressEnabled: 'publicIngressEnabled',
      vpc: 'vpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      privateIngressEnabled: 'boolean',
      publicEgressEnabled: 'boolean',
      publicIngressEnabled: 'boolean',
      vpc: CreateWorkspaceRequestBodyNetworkConfigurationVpc,
    };
  }

  validate() {
    if(this.vpc && typeof (this.vpc as any).validate === 'function') {
      (this.vpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateWorkspaceRequestBody extends $dara.Model {
  /**
   * @remarks
   * If this parameter is specified, the workspace is directly bound to the specified AgentSpace, and a new one is not created. The CMS workspace to which the AgentSpace belongs is subject to the server-side reverse lookup result, and CmsWorkspace does not need to be verified in this case. When the workspace is deleted, it is only unbound, and the AgentSpace is not deleted. The specified AgentSpace must match the current account and region, and the associated CMS workspace must be obtained through reverse lookup. Otherwise, InvalidParameter is returned.
   * 
   * @example
   * my-agent-space
   */
  agentSpace?: string;
  /**
   * @remarks
   * If this parameter is specified, the workspace is bound to the specified CMS workspace, and the platform does not create a new one. When the workspace is deleted, it is only unbound, and the CMS workspace is not deleted. The specified CMS workspace must match the current account and region. Otherwise, InvalidParameter is returned.
   * 
   * @example
   * my-cms-workspace
   */
  cmsWorkspace?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * production-agents
   */
  name?: string;
  /**
   * @remarks
   * The network configuration of the workspace.
   */
  networkConfiguration?: CreateWorkspaceRequestBodyNetworkConfiguration;
  /**
   * @remarks
   * The optional JSON string for the workspace skill security scan policy. If this parameter is not specified, the existing compatibility behavior is maintained.
   * 
   * @example
   * {"enabled":false,"minBlockRiskLevel":"medium","maxSkipRatio":0.8}
   */
  scanPolicy?: string;
  /**
   * @remarks
   * The storage type of the workspace. PLATFORM indicates platform-managed storage, and PRIVATE indicates private OSS storage owned by the user.
   * 
   * @example
   * PRIVATE
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpace: 'agentSpace',
      cmsWorkspace: 'cmsWorkspace',
      name: 'name',
      networkConfiguration: 'networkConfiguration',
      scanPolicy: 'scanPolicy',
      storageType: 'storageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpace: 'string',
      cmsWorkspace: 'string',
      name: 'string',
      networkConfiguration: CreateWorkspaceRequestBodyNetworkConfiguration,
      scanPolicy: 'string',
      storageType: 'string',
    };
  }

  validate() {
    if(this.networkConfiguration && typeof (this.networkConfiguration as any).validate === 'function') {
      (this.networkConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateWorkspaceRequest extends $dara.Model {
  /**
   * @remarks
   * The request body for creating a workspace.
   */
  body?: CreateWorkspaceRequestBody;
  /**
   * @remarks
   * The client idempotency token.
   * 
   * @example
   * workspace-create-20260805-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The region ID of the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies the resource group to which the workspace belongs when you create the workspace. If this parameter is not specified, the default resource group of the account is used.
   * 
   * @example
   * rg-acfm1234567890
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
      regionId: 'regionId',
      resourceGroupId: 'resourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateWorkspaceRequestBody,
      clientToken: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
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

