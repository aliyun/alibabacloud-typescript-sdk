// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceRequestBodyNetworkConfigurationVpc extends $dara.Model {
  /**
   * @remarks
   * The ID of the security group bound to the egress direction of the user VPC. If this parameter is omitted, the platform creates an exclusive common egress security group for the workspace in the VPC. If this parameter is specified, the system verifies that the security group exists and matches the tenant, region, and VPC of the workspace. Otherwise, InvalidParameter is returned. The ingress and egress directions are independent of each other, and the same security group ID can be specified for both directions.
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
   * The ID of the security group bound to the ingress direction of the user VPC. If this parameter is omitted, the platform creates an exclusive common ingress security group for the workspace, which is bound to the dedicated endpoint of the workspace when the VPC ingress is enabled. If this parameter is specified, the system verifies that the security group exists and matches the tenant, region, and VPC of the workspace. Otherwise, InvalidParameter is returned. If the workspace is bound to a VPC but the ingress is not enabled, you can save the ingress security group selection first, and the endpoint is allocated when the ingress is enabled. The ingress and egress directions are independent of each other, and the same security group ID can be specified for both directions.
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
   * Specifies whether to enable private network ingress access. If this parameter is set to true, a VPC must be bound. If this parameter is not specified, the default value is false.
   * 
   * @example
   * true
   */
  privateIngressEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to allow public network egress access from the platform. If this parameter is not specified, the default value is true. This parameter only controls whether the latest versions of managed and custom agents use the public network egress of the platform. It does not control fixed historical versions, model or MCP proxy egress, or the public network egress of the user VPC.
   * 
   * @example
   * true
   */
  publicEgressEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to allow public network ingress access. If this parameter is not specified, the default value is true. If this parameter is set to false, the public network entrances of all agent endpoints in the workspace are closed. If this parameter is set to true again, the original public network entrances are restored. INNER_DIRECT and user VPC entrances are not affected. Collaboration and Element Web entrances are not controlled by this parameter. If this parameter is set to false, the workspace VPC must be enabled.
   * 
   * @example
   * true
   */
  publicIngressEnabled?: boolean;
  /**
   * @remarks
   * The VPC network configuration of the user.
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
   * The name of the existing AgentSpace of the user. If this parameter is specified, the workspace is directly bound to the AgentSpace without creating a new one. The CloudMonitor workspace to which the AgentSpace belongs is subject to the server-side reverse lookup result, and the CmsWorkspace parameter does not need to be verified. When the workspace is deleted, it is only unbound, and the AgentSpace is not deleted. The AgentSpace must match the current account and region, and the associated CloudMonitor workspace must be obtained through reverse lookup. Otherwise, InvalidParameter is returned.
   * 
   * @example
   * my-agent-space
   */
  agentSpace?: string;
  /**
   * @remarks
   * The name of the existing CloudMonitor workspace of the user. If this parameter is specified, the workspace is bound to the CloudMonitor workspace, and the platform does not create a new one. When the workspace is deleted, it is only unbound, and the CloudMonitor workspace is not deleted. The CloudMonitor workspace must match the current account and region. Otherwise, InvalidParameter is returned.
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
   * The optional JSON string of the workspace skill security scan policy. If this parameter is omitted, the existing compatibility behavior is maintained.
   * 
   * @example
   * {"enabled":false,"minBlockRiskLevel":"medium","maxSkipRatio":0.8}
   */
  scanPolicy?: string;
  /**
   * @remarks
   * The storage type of the workspace. PLATFORM indicates platform-managed storage, and PRIVATE indicates user-owned private Object Storage Service (OSS) storage.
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
   * The ID of the region where the workspace is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies the resource group to which the workspace belongs when it is created. If this parameter is omitted, the default resource group of the account is used.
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

