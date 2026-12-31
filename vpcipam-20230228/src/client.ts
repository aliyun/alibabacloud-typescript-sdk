// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

function _readPackageVersion() {
  return require('../package.json').version;
}

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    const _endpointSource = this._endpoint;
    this._productId = "VpcIpam";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("vpcipam", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
    if (!(this as any)._attributeMap) {
      (this as any)._attributeMap = {};
    }
    if (!(this as any)._attributeMap.key) {
      (this as any)._attributeMap.key = {};
    }
    {
      let productVersion = 'u';
      try {
        const installedVersion = _readPackageVersion();
        const versionMatch = new RegExp("^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*)?(?:\\+[0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*)?$").exec(installedVersion);
        if (versionMatch && versionMatch.slice(1, 4).every(part => Number.isSafeInteger(Number(part)))) {
          productVersion = versionMatch[0].replace(/^v/, '');
        }
      } catch (_) {
      }
      (this as any)._attributeMap.key["productVersion"] = productVersion;
    }
    if (!this._endpoint) {
      (this as any)._attributeMap.key["endpointSource"] = "u";
    } else if (this._endpoint !== _endpointSource) {
      (this as any)._attributeMap.key["endpointSource"] = "l";
    } else {
      (this as any)._attributeMap.key["endpointSource"] = "p";
    }
  }


  getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: {[key: string ]: string}, endpoint: string): string {
    if (!$dara.isNull(endpoint)) {
      return endpoint;
    }

    if (!$dara.isNull(endpointMap) && !$dara.isNull(endpointMap[regionId])) {
      return endpointMap[regionId];
    }

    return OpenApiUtil.getEndpointRules(productId, regionId, endpointRule, network, suffix);
  }

  /**
   * Adds members to be managed by the IPAM trusted service.
   * 
   * @remarks
   * - Multi-account management in IPAM can only be performed by the IPAM delegated administrator of a resource directory.
   * - The IPAM delegated administrator can select an IPAM instance in only one region for multi-account management. The total number of managed member accounts cannot exceed 1,000.
   * <notice>When the managed member is of the Folder type, the number of managed member accounts is calculated based on the number of resource directory member accounts contained in the folder.</notice>
   * - The types of managed members include Folder and Account:
   *   - Folder: The IPAM delegated administrator can view the IP address usage of all resource directory member accounts under the folder in the region where IPAM takes effect.
   *   - Account: The IPAM delegated administrator can view the IP address usage of a specified resource directory account in the region where IPAM takes effect.
   * - Managed members are not allowed to share resource discovery with the IPAM delegated administrator. The IPAM delegated administrator is also not allowed to manage members that have already shared their resource discovery with the administrator.
   * - After the IPAM delegated administrator adds a managed member for the first time, the IPAM trusted service for the resource directory is enabled.
   * 
   * @param request - AddIpamMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddIpamMembersResponse
   */
  async addIpamMembersWithOptions(request: $_model.AddIpamMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddIpamMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.members)) {
      query["Members"] = request.members;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddIpamMembers",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddIpamMembersResponse>(await this.callApi(params, req, runtime), new $_model.AddIpamMembersResponse({}));
  }

  /**
   * Adds members to be managed by the IPAM trusted service.
   * 
   * @remarks
   * - Multi-account management in IPAM can only be performed by the IPAM delegated administrator of a resource directory.
   * - The IPAM delegated administrator can select an IPAM instance in only one region for multi-account management. The total number of managed member accounts cannot exceed 1,000.
   * <notice>When the managed member is of the Folder type, the number of managed member accounts is calculated based on the number of resource directory member accounts contained in the folder.</notice>
   * - The types of managed members include Folder and Account:
   *   - Folder: The IPAM delegated administrator can view the IP address usage of all resource directory member accounts under the folder in the region where IPAM takes effect.
   *   - Account: The IPAM delegated administrator can view the IP address usage of a specified resource directory account in the region where IPAM takes effect.
   * - Managed members are not allowed to share resource discovery with the IPAM delegated administrator. The IPAM delegated administrator is also not allowed to manage members that have already shared their resource discovery with the administrator.
   * - After the IPAM delegated administrator adds a managed member for the first time, the IPAM trusted service for the resource directory is enabled.
   * 
   * @param request - AddIpamMembersRequest
   * @returns AddIpamMembersResponse
   */
  async addIpamMembers(request: $_model.AddIpamMembersRequest): Promise<$_model.AddIpamMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addIpamMembersWithOptions(request, runtime);
  }

  /**
   * Provisions a CIDR block for an IPAM pool.
   * 
   * @remarks
   * - Before provisioning a CIDR block, ensure that you have created an IPAM pool. You can call **CreateIpamPool** to create a pool.
   * - If the parent pool does not have a provisioned CIDR block, you cannot provision a CIDR block for the child pool.
   * - If the parent pool has a provisioned CIDR block, you can provision a CIDR block for the child pool. The provisioned CIDR block must be a subset of the CIDR block provisioned for the parent pool.
   * - If the parent pool has a provisioned CIDR block and a CIDR allocation, the CIDR block provisioned for the child pool cannot conflict with the existing CIDR allocation.
   * - Requests to provision a CIDR block for a pool must be initiated from the IPAM hosted region.
   * - The CIDR block provisioned for an IPAM pool cannot conflict with the CIDR blocks provisioned for other pools within the same scope.
   * - The number of CIDR blocks that can be provisioned for a pool is limited. By default, a public IPv6 top-level pool supports up to 1 CIDR block, and other types of pools support up to 50 CIDR blocks.
   * 
   * @param request - AddIpamPoolCidrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddIpamPoolCidrResponse
   */
  async addIpamPoolCidrWithOptions(request: $_model.AddIpamPoolCidrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddIpamPoolCidrResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.netmaskLength)) {
      query["NetmaskLength"] = request.netmaskLength;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddIpamPoolCidr",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddIpamPoolCidrResponse>(await this.callApi(params, req, runtime), new $_model.AddIpamPoolCidrResponse({}));
  }

  /**
   * Provisions a CIDR block for an IPAM pool.
   * 
   * @remarks
   * - Before provisioning a CIDR block, ensure that you have created an IPAM pool. You can call **CreateIpamPool** to create a pool.
   * - If the parent pool does not have a provisioned CIDR block, you cannot provision a CIDR block for the child pool.
   * - If the parent pool has a provisioned CIDR block, you can provision a CIDR block for the child pool. The provisioned CIDR block must be a subset of the CIDR block provisioned for the parent pool.
   * - If the parent pool has a provisioned CIDR block and a CIDR allocation, the CIDR block provisioned for the child pool cannot conflict with the existing CIDR allocation.
   * - Requests to provision a CIDR block for a pool must be initiated from the IPAM hosted region.
   * - The CIDR block provisioned for an IPAM pool cannot conflict with the CIDR blocks provisioned for other pools within the same scope.
   * - The number of CIDR blocks that can be provisioned for a pool is limited. By default, a public IPv6 top-level pool supports up to 1 CIDR block, and other types of pools support up to 50 CIDR blocks.
   * 
   * @param request - AddIpamPoolCidrRequest
   * @returns AddIpamPoolCidrResponse
   */
  async addIpamPoolCidr(request: $_model.AddIpamPoolCidrRequest): Promise<$_model.AddIpamPoolCidrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addIpamPoolCidrWithOptions(request, runtime);
  }

  /**
   * Associates resource discovery with an IPAM instance.
   * 
   * @remarks
   * - A specified resource discovery instance and an IPAM instance can have only one association. Duplicate associations are not allowed.
   * 
   * @param request - AssociateIpamResourceDiscoveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssociateIpamResourceDiscoveryResponse
   */
  async associateIpamResourceDiscoveryWithOptions(request: $_model.AssociateIpamResourceDiscoveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssociateIpamResourceDiscoveryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssociateIpamResourceDiscovery",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssociateIpamResourceDiscoveryResponse>(await this.callApi(params, req, runtime), new $_model.AssociateIpamResourceDiscoveryResponse({}));
  }

  /**
   * Associates resource discovery with an IPAM instance.
   * 
   * @remarks
   * - A specified resource discovery instance and an IPAM instance can have only one association. Duplicate associations are not allowed.
   * 
   * @param request - AssociateIpamResourceDiscoveryRequest
   * @returns AssociateIpamResourceDiscoveryResponse
   */
  async associateIpamResourceDiscovery(request: $_model.AssociateIpamResourceDiscoveryRequest): Promise<$_model.AssociateIpamResourceDiscoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.associateIpamResourceDiscoveryWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group to which an IPAM resource belongs.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.newResourceGroupId)) {
      query["NewResourceGroupId"] = request.newResourceGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group to which an IPAM resource belongs.
   * 
   * @param request - ChangeResourceGroupRequest
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroup(request: $_model.ChangeResourceGroupRequest): Promise<$_model.ChangeResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeResourceGroupWithOptions(request, runtime);
  }

  /**
   * Creates an IPAM instance.
   * 
   * @remarks
   * ## Operation description
   * - Each Alibaba Cloud account can create only one IPAM instance in each region.
   * - Currently, IPAM supports only the allocation of IPv4 addresses.
   * - When you create an IPAM instance:
   *     - If no custom resource discovery instance exists in the current region, the system automatically creates a default resource discovery instance and associates it with the IPAM instance.
   *     - If a custom resource discovery instance already exists in the current region, the system converts it into a default resource discovery instance and associates it with the IPAM instance.
   * 
   * @param request - CreateIpamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpamResponse
   */
  async createIpamWithOptions(request: $_model.CreateIpamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamDescription)) {
      query["IpamDescription"] = request.ipamDescription;
    }

    if (!$dara.isNull(request.ipamName)) {
      query["IpamName"] = request.ipamName;
    }

    if (!$dara.isNull(request.operatingRegionList)) {
      query["OperatingRegionList"] = request.operatingRegionList;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpam",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpamResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpamResponse({}));
  }

  /**
   * Creates an IPAM instance.
   * 
   * @remarks
   * ## Operation description
   * - Each Alibaba Cloud account can create only one IPAM instance in each region.
   * - Currently, IPAM supports only the allocation of IPv4 addresses.
   * - When you create an IPAM instance:
   *     - If no custom resource discovery instance exists in the current region, the system automatically creates a default resource discovery instance and associates it with the IPAM instance.
   *     - If a custom resource discovery instance already exists in the current region, the system converts it into a default resource discovery instance and associates it with the IPAM instance.
   * 
   * @param request - CreateIpamRequest
   * @returns CreateIpamResponse
   */
  async createIpam(request: $_model.CreateIpamRequest): Promise<$_model.CreateIpamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpamWithOptions(request, runtime);
  }

  /**
   * Creates an IPAM pool.
   * 
   * @remarks
   * - By default, the maximum number of public IPv6 top-level pools for each ISP type in each region is 1.
   * 
   * @param request - CreateIpamPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpamPoolResponse
   */
  async createIpamPoolWithOptions(request: $_model.CreateIpamPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpamPoolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationDefaultCidrMask)) {
      query["AllocationDefaultCidrMask"] = request.allocationDefaultCidrMask;
    }

    if (!$dara.isNull(request.allocationMaxCidrMask)) {
      query["AllocationMaxCidrMask"] = request.allocationMaxCidrMask;
    }

    if (!$dara.isNull(request.allocationMinCidrMask)) {
      query["AllocationMinCidrMask"] = request.allocationMinCidrMask;
    }

    if (!$dara.isNull(request.autoImport)) {
      query["AutoImport"] = request.autoImport;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipamPoolDescription)) {
      query["IpamPoolDescription"] = request.ipamPoolDescription;
    }

    if (!$dara.isNull(request.ipamPoolName)) {
      query["IpamPoolName"] = request.ipamPoolName;
    }

    if (!$dara.isNull(request.ipamScopeId)) {
      query["IpamScopeId"] = request.ipamScopeId;
    }

    if (!$dara.isNull(request.ipv6Isp)) {
      query["Ipv6Isp"] = request.ipv6Isp;
    }

    if (!$dara.isNull(request.ipv6NetworkBorderGroup)) {
      query["Ipv6NetworkBorderGroup"] = request.ipv6NetworkBorderGroup;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.poolRegionId)) {
      query["PoolRegionId"] = request.poolRegionId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sourceIpamPoolId)) {
      query["SourceIpamPoolId"] = request.sourceIpamPoolId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpamPool",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpamPoolResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpamPoolResponse({}));
  }

  /**
   * Creates an IPAM pool.
   * 
   * @remarks
   * - By default, the maximum number of public IPv6 top-level pools for each ISP type in each region is 1.
   * 
   * @param request - CreateIpamPoolRequest
   * @returns CreateIpamPoolResponse
   */
  async createIpamPool(request: $_model.CreateIpamPoolRequest): Promise<$_model.CreateIpamPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpamPoolWithOptions(request, runtime);
  }

  /**
   * Creates a custom reserved CIDR block from an IPAM pool.
   * 
   * @remarks
   * - Before you create a custom reserved CIDR block, ensure that you have created an IPAM pool and added a CIDR block to the pool. You can call the **CreateIpamPool** and **AddIpamPoolCidr** operations to create an IPAM pool and add a CIDR block to the pool, respectively.
   * - When you specify the Cidr or CidrMask parameter to create a custom reserved CIDR block, the corresponding mask must fall within the range specified for the IPAM pool.
   * - If the IPAM pool has a region attribute, the request to create a custom reserved CIDR block must be initiated from the region where the pool resides.
   * - The custom reserved CIDR block to be created must not conflict with existing CIDR allocations in the IPAM pool.
   * 
   * @param request - CreateIpamPoolAllocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpamPoolAllocationResponse
   */
  async createIpamPoolAllocationWithOptions(request: $_model.CreateIpamPoolAllocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpamPoolAllocationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.cidrMask)) {
      query["CidrMask"] = request.cidrMask;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolAllocationDescription)) {
      query["IpamPoolAllocationDescription"] = request.ipamPoolAllocationDescription;
    }

    if (!$dara.isNull(request.ipamPoolAllocationName)) {
      query["IpamPoolAllocationName"] = request.ipamPoolAllocationName;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpamPoolAllocation",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpamPoolAllocationResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpamPoolAllocationResponse({}));
  }

  /**
   * Creates a custom reserved CIDR block from an IPAM pool.
   * 
   * @remarks
   * - Before you create a custom reserved CIDR block, ensure that you have created an IPAM pool and added a CIDR block to the pool. You can call the **CreateIpamPool** and **AddIpamPoolCidr** operations to create an IPAM pool and add a CIDR block to the pool, respectively.
   * - When you specify the Cidr or CidrMask parameter to create a custom reserved CIDR block, the corresponding mask must fall within the range specified for the IPAM pool.
   * - If the IPAM pool has a region attribute, the request to create a custom reserved CIDR block must be initiated from the region where the pool resides.
   * - The custom reserved CIDR block to be created must not conflict with existing CIDR allocations in the IPAM pool.
   * 
   * @param request - CreateIpamPoolAllocationRequest
   * @returns CreateIpamPoolAllocationResponse
   */
  async createIpamPoolAllocation(request: $_model.CreateIpamPoolAllocationRequest): Promise<$_model.CreateIpamPoolAllocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpamPoolAllocationWithOptions(request, runtime);
  }

  /**
   * Creates a custom resource discovery instance.
   * 
   * @remarks
   * - Each Alibaba Cloud account supports only one resource discovery instance per region.
   * - This API operation only supports creating custom resource discovery instances.
   * 
   * @param request - CreateIpamResourceDiscoveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpamResourceDiscoveryResponse
   */
  async createIpamResourceDiscoveryWithOptions(request: $_model.CreateIpamResourceDiscoveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpamResourceDiscoveryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryDescription)) {
      query["IpamResourceDiscoveryDescription"] = request.ipamResourceDiscoveryDescription;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryName)) {
      query["IpamResourceDiscoveryName"] = request.ipamResourceDiscoveryName;
    }

    if (!$dara.isNull(request.operatingRegionList)) {
      query["OperatingRegionList"] = request.operatingRegionList;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpamResourceDiscovery",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpamResourceDiscoveryResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpamResourceDiscoveryResponse({}));
  }

  /**
   * Creates a custom resource discovery instance.
   * 
   * @remarks
   * - Each Alibaba Cloud account supports only one resource discovery instance per region.
   * - This API operation only supports creating custom resource discovery instances.
   * 
   * @param request - CreateIpamResourceDiscoveryRequest
   * @returns CreateIpamResourceDiscoveryResponse
   */
  async createIpamResourceDiscovery(request: $_model.CreateIpamResourceDiscoveryRequest): Promise<$_model.CreateIpamResourceDiscoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpamResourceDiscoveryWithOptions(request, runtime);
  }

  /**
   * Creates private and public IPAM scopes to manage private and public IP addresses, respectively.
   * 
   * @param request - CreateIpamScopeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpamScopeResponse
   */
  async createIpamScopeWithOptions(request: $_model.CreateIpamScopeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpamScopeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamScopeDescription)) {
      query["IpamScopeDescription"] = request.ipamScopeDescription;
    }

    if (!$dara.isNull(request.ipamScopeName)) {
      query["IpamScopeName"] = request.ipamScopeName;
    }

    if (!$dara.isNull(request.ipamScopeType)) {
      query["IpamScopeType"] = request.ipamScopeType;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.vSwitchConflictDetection)) {
      query["VSwitchConflictDetection"] = request.vSwitchConflictDetection;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpamScope",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpamScopeResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpamScopeResponse({}));
  }

  /**
   * Creates private and public IPAM scopes to manage private and public IP addresses, respectively.
   * 
   * @param request - CreateIpamScopeRequest
   * @returns CreateIpamScopeResponse
   */
  async createIpamScope(request: $_model.CreateIpamScopeRequest): Promise<$_model.CreateIpamScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpamScopeWithOptions(request, runtime);
  }

  /**
   * Deletes an IPAM instance.
   * 
   * @remarks
   * ## Before you begin
   * - Before deleting an IPAM instance, ensure that all IPAM pools under the IPAM instance are deleted. You can call the **DeleteIpamPool** operation to delete IPAM pools.
   * - Before deleting an IPAM instance, ensure that all newly created IPAM scopes under the IPAM instance are deleted. You can call the **DeleteIpamScope** operation to delete IPAM scopes.
   * - Before deleting an IPAM instance, ensure that the default resource discovery instance under the IPAM instance is not shared.
   * - Before deleting an IPAM instance, ensure that no shared resource discovery instances are associated with the IPAM instance.
   * 
   * @param request - DeleteIpamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamResponse
   */
  async deleteIpamWithOptions(request: $_model.DeleteIpamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpam",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamResponse({}));
  }

  /**
   * Deletes an IPAM instance.
   * 
   * @remarks
   * ## Before you begin
   * - Before deleting an IPAM instance, ensure that all IPAM pools under the IPAM instance are deleted. You can call the **DeleteIpamPool** operation to delete IPAM pools.
   * - Before deleting an IPAM instance, ensure that all newly created IPAM scopes under the IPAM instance are deleted. You can call the **DeleteIpamScope** operation to delete IPAM scopes.
   * - Before deleting an IPAM instance, ensure that the default resource discovery instance under the IPAM instance is not shared.
   * - Before deleting an IPAM instance, ensure that no shared resource discovery instances are associated with the IPAM instance.
   * 
   * @param request - DeleteIpamRequest
   * @returns DeleteIpamResponse
   */
  async deleteIpam(request: $_model.DeleteIpamRequest): Promise<$_model.DeleteIpamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamWithOptions(request, runtime);
  }

  /**
   * Deletes an IPAM pool instance.
   * 
   * @remarks
   * ### Usage notes
   * - Before deleting a parent pool, ensure that all subpools under the parent pool have been deleted.
   * - You cannot delete a parent pool if an effective region is configured for the parent pool and the parent pool has allocated IP addresses.
   * - You cannot delete a subpool if an effective region is configured for the subpool and the subpool has allocated IP addresses.
   * - You cannot delete a pool if the pool is shared.
   * 
   * @param request - DeleteIpamPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamPoolResponse
   */
  async deleteIpamPoolWithOptions(request: $_model.DeleteIpamPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamPoolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpamPool",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamPoolResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamPoolResponse({}));
  }

  /**
   * Deletes an IPAM pool instance.
   * 
   * @remarks
   * ### Usage notes
   * - Before deleting a parent pool, ensure that all subpools under the parent pool have been deleted.
   * - You cannot delete a parent pool if an effective region is configured for the parent pool and the parent pool has allocated IP addresses.
   * - You cannot delete a subpool if an effective region is configured for the subpool and the subpool has allocated IP addresses.
   * - You cannot delete a pool if the pool is shared.
   * 
   * @param request - DeleteIpamPoolRequest
   * @returns DeleteIpamPoolResponse
   */
  async deleteIpamPool(request: $_model.DeleteIpamPoolRequest): Promise<$_model.DeleteIpamPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamPoolWithOptions(request, runtime);
  }

  /**
   * Releases a CIDR allocation from an IP Address Management (IPAM) address pool. Supported allocation types include virtual private cloud (VPC) and custom allocation.
   * 
   * @param request - DeleteIpamPoolAllocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamPoolAllocationResponse
   */
  async deleteIpamPoolAllocationWithOptions(request: $_model.DeleteIpamPoolAllocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamPoolAllocationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolAllocationId)) {
      query["IpamPoolAllocationId"] = request.ipamPoolAllocationId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpamPoolAllocation",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamPoolAllocationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamPoolAllocationResponse({}));
  }

  /**
   * Releases a CIDR allocation from an IP Address Management (IPAM) address pool. Supported allocation types include virtual private cloud (VPC) and custom allocation.
   * 
   * @param request - DeleteIpamPoolAllocationRequest
   * @returns DeleteIpamPoolAllocationResponse
   */
  async deleteIpamPoolAllocation(request: $_model.DeleteIpamPoolAllocationRequest): Promise<$_model.DeleteIpamPoolAllocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamPoolAllocationWithOptions(request, runtime);
  }

  /**
   * Deletes a preset CIDR block from an IPAM pool.
   * 
   * @remarks
   * - If CIDR blocks are preset in both the parent pool and the child pool, you must delete the CIDR block from the child pool before you delete the CIDR block from the parent pool.
   * - If a CIDR block is preset only in the parent pool, you can directly delete the CIDR block from the parent pool.
   * - If allocations are created under the preset CIDR block, you must delete the allocations before you delete the CIDR block.
   * - Requests to delete a preset CIDR block from an IPAM pool must be initiated from the IPAM hosted region.
   * 
   * @param request - DeleteIpamPoolCidrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamPoolCidrResponse
   */
  async deleteIpamPoolCidrWithOptions(request: $_model.DeleteIpamPoolCidrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamPoolCidrResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpamPoolCidr",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamPoolCidrResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamPoolCidrResponse({}));
  }

  /**
   * Deletes a preset CIDR block from an IPAM pool.
   * 
   * @remarks
   * - If CIDR blocks are preset in both the parent pool and the child pool, you must delete the CIDR block from the child pool before you delete the CIDR block from the parent pool.
   * - If a CIDR block is preset only in the parent pool, you can directly delete the CIDR block from the parent pool.
   * - If allocations are created under the preset CIDR block, you must delete the allocations before you delete the CIDR block.
   * - Requests to delete a preset CIDR block from an IPAM pool must be initiated from the IPAM hosted region.
   * 
   * @param request - DeleteIpamPoolCidrRequest
   * @returns DeleteIpamPoolCidrResponse
   */
  async deleteIpamPoolCidr(request: $_model.DeleteIpamPoolCidrRequest): Promise<$_model.DeleteIpamPoolCidrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamPoolCidrWithOptions(request, runtime);
  }

  /**
   * Deletes a custom resource discovery instance.
   * 
   * @remarks
   * - You cannot delete a resource discovery instance that is shared.
   * 
   * @param request - DeleteIpamResourceDiscoveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamResourceDiscoveryResponse
   */
  async deleteIpamResourceDiscoveryWithOptions(request: $_model.DeleteIpamResourceDiscoveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamResourceDiscoveryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpamResourceDiscovery",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamResourceDiscoveryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamResourceDiscoveryResponse({}));
  }

  /**
   * Deletes a custom resource discovery instance.
   * 
   * @remarks
   * - You cannot delete a resource discovery instance that is shared.
   * 
   * @param request - DeleteIpamResourceDiscoveryRequest
   * @returns DeleteIpamResourceDiscoveryResponse
   */
  async deleteIpamResourceDiscovery(request: $_model.DeleteIpamResourceDiscoveryRequest): Promise<$_model.DeleteIpamResourceDiscoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamResourceDiscoveryWithOptions(request, runtime);
  }

  /**
   * Deletes an IPAM scope.
   * 
   * @remarks
   * ### Usage notes
   * - You cannot delete the two default IPAM scopes created by the system.
   * - Before you delete a custom IPAM scope, make sure that all IPAM pools in the scope are deleted. You can call the **DeleteIpamPool** operation to delete IPAM pools.
   * 
   * @param request - DeleteIpamScopeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpamScopeResponse
   */
  async deleteIpamScopeWithOptions(request: $_model.DeleteIpamScopeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpamScopeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamScopeId)) {
      query["IpamScopeId"] = request.ipamScopeId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpamScope",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpamScopeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpamScopeResponse({}));
  }

  /**
   * Deletes an IPAM scope.
   * 
   * @remarks
   * ### Usage notes
   * - You cannot delete the two default IPAM scopes created by the system.
   * - Before you delete a custom IPAM scope, make sure that all IPAM pools in the scope are deleted. You can call the **DeleteIpamPool** operation to delete IPAM pools.
   * 
   * @param request - DeleteIpamScopeRequest
   * @returns DeleteIpamScopeResponse
   */
  async deleteIpamScope(request: $_model.DeleteIpamScopeRequest): Promise<$_model.DeleteIpamScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpamScopeWithOptions(request, runtime);
  }

  /**
   * Disassociates a resource discovery from an IP Address Manager (IPAM) instance.
   * 
   * @param request - DissociateIpamResourceDiscoveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DissociateIpamResourceDiscoveryResponse
   */
  async dissociateIpamResourceDiscoveryWithOptions(request: $_model.DissociateIpamResourceDiscoveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DissociateIpamResourceDiscoveryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DissociateIpamResourceDiscovery",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DissociateIpamResourceDiscoveryResponse>(await this.callApi(params, req, runtime), new $_model.DissociateIpamResourceDiscoveryResponse({}));
  }

  /**
   * Disassociates a resource discovery from an IP Address Manager (IPAM) instance.
   * 
   * @param request - DissociateIpamResourceDiscoveryRequest
   * @returns DissociateIpamResourceDiscoveryResponse
   */
  async dissociateIpamResourceDiscovery(request: $_model.DissociateIpamResourceDiscoveryRequest): Promise<$_model.DissociateIpamResourceDiscoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dissociateIpamResourceDiscoveryWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified IPAM pool CIDR allocation.
   * 
   * @param request - GetIpamPoolAllocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIpamPoolAllocationResponse
   */
  async getIpamPoolAllocationWithOptions(request: $_model.GetIpamPoolAllocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIpamPoolAllocationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIpamPoolAllocation",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIpamPoolAllocationResponse>(await this.callApi(params, req, runtime), new $_model.GetIpamPoolAllocationResponse({}));
  }

  /**
   * Queries the details of a specified IPAM pool CIDR allocation.
   * 
   * @param request - GetIpamPoolAllocationRequest
   * @returns GetIpamPoolAllocationResponse
   */
  async getIpamPoolAllocation(request: $_model.GetIpamPoolAllocationRequest): Promise<$_model.GetIpamPoolAllocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIpamPoolAllocationWithOptions(request, runtime);
  }

  /**
   * Retrieves an available CIDR block from an IPAM pool.
   * 
   * @param request - GetIpamPoolNextAvailableCidrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIpamPoolNextAvailableCidrResponse
   */
  async getIpamPoolNextAvailableCidrWithOptions(request: $_model.GetIpamPoolNextAvailableCidrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIpamPoolNextAvailableCidrResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIpamPoolNextAvailableCidr",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIpamPoolNextAvailableCidrResponse>(await this.callApi(params, req, runtime), new $_model.GetIpamPoolNextAvailableCidrResponse({}));
  }

  /**
   * Retrieves an available CIDR block from an IPAM pool.
   * 
   * @param request - GetIpamPoolNextAvailableCidrRequest
   * @returns GetIpamPoolNextAvailableCidrResponse
   */
  async getIpamPoolNextAvailableCidr(request: $_model.GetIpamPoolNextAvailableCidrRequest): Promise<$_model.GetIpamPoolNextAvailableCidrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIpamPoolNextAvailableCidrWithOptions(request, runtime);
  }

  /**
   * Queries the activation status of the IPAM feature.
   * 
   * @param request - GetVpcIpamServiceStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVpcIpamServiceStatusResponse
   */
  async getVpcIpamServiceStatusWithOptions(request: $_model.GetVpcIpamServiceStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVpcIpamServiceStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVpcIpamServiceStatus",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVpcIpamServiceStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetVpcIpamServiceStatusResponse({}));
  }

  /**
   * Queries the activation status of the IPAM feature.
   * 
   * @param request - GetVpcIpamServiceStatusRequest
   * @returns GetVpcIpamServiceStatusResponse
   */
  async getVpcIpamServiceStatus(request: $_model.GetVpcIpamServiceStatusRequest): Promise<$_model.GetVpcIpamServiceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVpcIpamServiceStatusWithOptions(request, runtime);
  }

  /**
   * Lists the IP addresses used by discovered resources in a VPC or vSwitch.
   * 
   * @remarks
   * Supported query combinations:
   * - `VpcId` only
   * - `VSwitchId` only
   * - `VpcId` + `VSwitchId`
   * - `VpcId` + `CidrBlock`
   * - `VSwitchId` + `CidrBlock`
   * - `VpcId` + `VSwitchId` + `CidrBlock`
   * 
   * @param request - ListIpamDiscoveredIpAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamDiscoveredIpAddressesResponse
   */
  async listIpamDiscoveredIpAddressesWithOptions(request: $_model.ListIpamDiscoveredIpAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamDiscoveredIpAddressesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamDiscoveredIpAddresses",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamDiscoveredIpAddressesResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamDiscoveredIpAddressesResponse({}));
  }

  /**
   * Lists the IP addresses used by discovered resources in a VPC or vSwitch.
   * 
   * @remarks
   * Supported query combinations:
   * - `VpcId` only
   * - `VSwitchId` only
   * - `VpcId` + `VSwitchId`
   * - `VpcId` + `CidrBlock`
   * - `VSwitchId` + `CidrBlock`
   * - `VpcId` + `VSwitchId` + `CidrBlock`
   * 
   * @param request - ListIpamDiscoveredIpAddressesRequest
   * @returns ListIpamDiscoveredIpAddressesResponse
   */
  async listIpamDiscoveredIpAddresses(request: $_model.ListIpamDiscoveredIpAddressesRequest): Promise<$_model.ListIpamDiscoveredIpAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamDiscoveredIpAddressesWithOptions(request, runtime);
  }

  /**
   * Queries the information about resources in resource discovery.
   * 
   * @param request - ListIpamDiscoveredResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamDiscoveredResourceResponse
   */
  async listIpamDiscoveredResourceWithOptions(request: $_model.ListIpamDiscoveredResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamDiscoveredResourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamDiscoveredResource",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamDiscoveredResourceResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamDiscoveredResourceResponse({}));
  }

  /**
   * Queries the information about resources in resource discovery.
   * 
   * @param request - ListIpamDiscoveredResourceRequest
   * @returns ListIpamDiscoveredResourceResponse
   */
  async listIpamDiscoveredResource(request: $_model.ListIpamDiscoveredResourceRequest): Promise<$_model.ListIpamDiscoveredResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamDiscoveredResourceWithOptions(request, runtime);
  }

  /**
   * Queries the members managed by the IPAM trusted service.
   * 
   * @param request - ListIpamMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamMembersResponse
   */
  async listIpamMembersWithOptions(request: $_model.ListIpamMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.memberIds)) {
      query["MemberIds"] = request.memberIds;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamMembers",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamMembersResponse({}));
  }

  /**
   * Queries the members managed by the IPAM trusted service.
   * 
   * @param request - ListIpamMembersRequest
   * @returns ListIpamMembersResponse
   */
  async listIpamMembers(request: $_model.ListIpamMembersRequest): Promise<$_model.ListIpamMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamMembersWithOptions(request, runtime);
  }

  /**
   * Queries the CIDR allocations of an IPAM pool.
   * 
   * @param request - ListIpamPoolAllocationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamPoolAllocationsResponse
   */
  async listIpamPoolAllocationsWithOptions(request: $_model.ListIpamPoolAllocationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamPoolAllocationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.ipamPoolAllocationIds)) {
      query["IpamPoolAllocationIds"] = request.ipamPoolAllocationIds;
    }

    if (!$dara.isNull(request.ipamPoolAllocationName)) {
      query["IpamPoolAllocationName"] = request.ipamPoolAllocationName;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamPoolAllocations",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamPoolAllocationsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamPoolAllocationsResponse({}));
  }

  /**
   * Queries the CIDR allocations of an IPAM pool.
   * 
   * @param request - ListIpamPoolAllocationsRequest
   * @returns ListIpamPoolAllocationsResponse
   */
  async listIpamPoolAllocations(request: $_model.ListIpamPoolAllocationsRequest): Promise<$_model.ListIpamPoolAllocationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamPoolAllocationsWithOptions(request, runtime);
  }

  /**
   * Queries the provisioned CIDR blocks of an IPAM pool.
   * 
   * @param request - ListIpamPoolCidrsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamPoolCidrsResponse
   */
  async listIpamPoolCidrsWithOptions(request: $_model.ListIpamPoolCidrsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamPoolCidrsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cidr)) {
      query["Cidr"] = request.cidr;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamPoolCidrs",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamPoolCidrsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamPoolCidrsResponse({}));
  }

  /**
   * Queries the provisioned CIDR blocks of an IPAM pool.
   * 
   * @param request - ListIpamPoolCidrsRequest
   * @returns ListIpamPoolCidrsResponse
   */
  async listIpamPoolCidrs(request: $_model.ListIpamPoolCidrsRequest): Promise<$_model.ListIpamPoolCidrsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamPoolCidrsWithOptions(request, runtime);
  }

  /**
   * Queries IPAM pool information.
   * 
   * @param request - ListIpamPoolsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamPoolsResponse
   */
  async listIpamPoolsWithOptions(request: $_model.ListIpamPoolsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamPoolsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipamPoolIds)) {
      query["IpamPoolIds"] = request.ipamPoolIds;
    }

    if (!$dara.isNull(request.ipamPoolName)) {
      query["IpamPoolName"] = request.ipamPoolName;
    }

    if (!$dara.isNull(request.ipamScopeId)) {
      query["IpamScopeId"] = request.ipamScopeId;
    }

    if (!$dara.isNull(request.ipv6Isp)) {
      query["Ipv6Isp"] = request.ipv6Isp;
    }

    if (!$dara.isNull(request.ipv6NetworkBorderGroup)) {
      query["Ipv6NetworkBorderGroup"] = request.ipv6NetworkBorderGroup;
    }

    if (!$dara.isNull(request.isShared)) {
      query["IsShared"] = request.isShared;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.poolRegionId)) {
      query["PoolRegionId"] = request.poolRegionId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sourceIpamPoolId)) {
      query["SourceIpamPoolId"] = request.sourceIpamPoolId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamPools",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamPoolsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamPoolsResponse({}));
  }

  /**
   * Queries IPAM pool information.
   * 
   * @param request - ListIpamPoolsRequest
   * @returns ListIpamPoolsResponse
   */
  async listIpamPools(request: $_model.ListIpamPoolsRequest): Promise<$_model.ListIpamPoolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamPoolsWithOptions(request, runtime);
  }

  /**
   * Queries resources within an IPAM scope.
   * 
   * @param request - ListIpamResourceCidrsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamResourceCidrsResponse
   */
  async listIpamResourceCidrsWithOptions(request: $_model.ListIpamResourceCidrsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamResourceCidrsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.ipamScopeId)) {
      query["IpamScopeId"] = request.ipamScopeId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamResourceCidrs",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamResourceCidrsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamResourceCidrsResponse({}));
  }

  /**
   * Queries resources within an IPAM scope.
   * 
   * @param request - ListIpamResourceCidrsRequest
   * @returns ListIpamResourceCidrsResponse
   */
  async listIpamResourceCidrs(request: $_model.ListIpamResourceCidrsRequest): Promise<$_model.ListIpamResourceCidrsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamResourceCidrsWithOptions(request, runtime);
  }

  /**
   * Queries IPAM resource discovery instances.
   * 
   * @param request - ListIpamResourceDiscoveriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamResourceDiscoveriesResponse
   */
  async listIpamResourceDiscoveriesWithOptions(request: $_model.ListIpamResourceDiscoveriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamResourceDiscoveriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamResourceDiscoveryIds)) {
      query["IpamResourceDiscoveryIds"] = request.ipamResourceDiscoveryIds;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryName)) {
      query["IpamResourceDiscoveryName"] = request.ipamResourceDiscoveryName;
    }

    if (!$dara.isNull(request.isShared)) {
      query["IsShared"] = request.isShared;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamResourceDiscoveries",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamResourceDiscoveriesResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamResourceDiscoveriesResponse({}));
  }

  /**
   * Queries IPAM resource discovery instances.
   * 
   * @param request - ListIpamResourceDiscoveriesRequest
   * @returns ListIpamResourceDiscoveriesResponse
   */
  async listIpamResourceDiscoveries(request: $_model.ListIpamResourceDiscoveriesRequest): Promise<$_model.ListIpamResourceDiscoveriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamResourceDiscoveriesWithOptions(request, runtime);
  }

  /**
   * Lists the associations between resource discoveries and IP Address Managers (IPAMs).
   * 
   * @param request - ListIpamResourceDiscoveryAssociationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamResourceDiscoveryAssociationsResponse
   */
  async listIpamResourceDiscoveryAssociationsWithOptions(request: $_model.ListIpamResourceDiscoveryAssociationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamResourceDiscoveryAssociationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamResourceDiscoveryAssociations",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamResourceDiscoveryAssociationsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamResourceDiscoveryAssociationsResponse({}));
  }

  /**
   * Lists the associations between resource discoveries and IP Address Managers (IPAMs).
   * 
   * @param request - ListIpamResourceDiscoveryAssociationsRequest
   * @returns ListIpamResourceDiscoveryAssociationsResponse
   */
  async listIpamResourceDiscoveryAssociations(request: $_model.ListIpamResourceDiscoveryAssociationsRequest): Promise<$_model.ListIpamResourceDiscoveryAssociationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamResourceDiscoveryAssociationsWithOptions(request, runtime);
  }

  /**
   * Queries the details of IPAM scopes.
   * 
   * @param request - ListIpamScopesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamScopesResponse
   */
  async listIpamScopesWithOptions(request: $_model.ListIpamScopesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamScopesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamScopeIds)) {
      query["IpamScopeIds"] = request.ipamScopeIds;
    }

    if (!$dara.isNull(request.ipamScopeName)) {
      query["IpamScopeName"] = request.ipamScopeName;
    }

    if (!$dara.isNull(request.ipamScopeType)) {
      query["IpamScopeType"] = request.ipamScopeType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpamScopes",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamScopesResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamScopesResponse({}));
  }

  /**
   * Queries the details of IPAM scopes.
   * 
   * @param request - ListIpamScopesRequest
   * @returns ListIpamScopesResponse
   */
  async listIpamScopes(request: $_model.ListIpamScopesRequest): Promise<$_model.ListIpamScopesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamScopesWithOptions(request, runtime);
  }

  /**
   * Queries IPAM instances.
   * 
   * @param request - ListIpamsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpamsResponse
   */
  async listIpamsWithOptions(request: $_model.ListIpamsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpamsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipamIds)) {
      query["IpamIds"] = request.ipamIds;
    }

    if (!$dara.isNull(request.ipamName)) {
      query["IpamName"] = request.ipamName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpams",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpamsResponse>(await this.callApi(params, req, runtime), new $_model.ListIpamsResponse({}));
  }

  /**
   * Queries IPAM instances.
   * 
   * @param request - ListIpamsRequest
   * @returns ListIpamsResponse
   */
  async listIpams(request: $_model.ListIpamsRequest): Promise<$_model.ListIpamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpamsWithOptions(request, runtime);
  }

  /**
   * Queries the tags that are associated with resources.
   * 
   * @remarks
   * ### Usage notes
   * - You must specify at least **ResourceId.N** or **Tag.N** (**Tag.N.Key** and **Tag.N.Value**) in a request to identify the resources to query.
   * - **Tag.N** is a resource tag that consists of a key-value pair. If you specify only **Tag.N.Key**, all tag values associated with the tag key are returned. An error is returned if you specify only **Tag.N.Value**.
   * - If you specify both **Tag.N** and **ResourceId.N**, the query returns only the resources that are specified by **ResourceId.N** and are associated with all the specified tag key-value pairs.
   * - If you specify multiple tag key-value pairs, the query returns only resources that are associated with all the specified key-value pairs.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries the tags that are associated with resources.
   * 
   * @remarks
   * ### Usage notes
   * - You must specify at least **ResourceId.N** or **Tag.N** (**Tag.N.Key** and **Tag.N.Value**) in a request to identify the resources to query.
   * - **Tag.N** is a resource tag that consists of a key-value pair. If you specify only **Tag.N.Key**, all tag values associated with the tag key are returned. An error is returned if you specify only **Tag.N.Value**.
   * - If you specify both **Tag.N** and **ResourceId.N**, the query returns only the resources that are specified by **ResourceId.N** and are associated with all the specified tag key-value pairs.
   * - If you specify multiple tag key-value pairs, the query returns only resources that are associated with all the specified key-value pairs.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Activates the IP Address Management (IPAM) service.
   * 
   * @param request - OpenVpcIpamServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenVpcIpamServiceResponse
   */
  async openVpcIpamServiceWithOptions(request: $_model.OpenVpcIpamServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OpenVpcIpamServiceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenVpcIpamService",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenVpcIpamServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenVpcIpamServiceResponse({}));
  }

  /**
   * Activates the IP Address Management (IPAM) service.
   * 
   * @param request - OpenVpcIpamServiceRequest
   * @returns OpenVpcIpamServiceResponse
   */
  async openVpcIpamService(request: $_model.OpenVpcIpamServiceRequest): Promise<$_model.OpenVpcIpamServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openVpcIpamServiceWithOptions(request, runtime);
  }

  /**
   * Removes members managed by the IPAM trusted service.
   * 
   * @remarks
   * - After the IPAM delegated administrator removes the last managed member, the IPAM trusted service for the resource directory is disabled.
   * 
   * @param request - RemoveIpamMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveIpamMembersResponse
   */
  async removeIpamMembersWithOptions(request: $_model.RemoveIpamMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveIpamMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.members)) {
      query["Members"] = request.members;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveIpamMembers",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveIpamMembersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveIpamMembersResponse({}));
  }

  /**
   * Removes members managed by the IPAM trusted service.
   * 
   * @remarks
   * - After the IPAM delegated administrator removes the last managed member, the IPAM trusted service for the resource directory is disabled.
   * 
   * @param request - RemoveIpamMembersRequest
   * @returns RemoveIpamMembersResponse
   */
  async removeIpamMembers(request: $_model.RemoveIpamMembersRequest): Promise<$_model.RemoveIpamMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeIpamMembersWithOptions(request, runtime);
  }

  /**
   * Adds a tag to a resource.
   * 
   * @remarks
   * ### [](#)Usage notes
   * Tags are used to classify instances. Each tag consists of a key-value pair. Before you use tags, take note of the following items:
   * *   Each tag key that is added to an instance must be unique.
   * *   You cannot create tags without adding them to instances. All tags must be added to instances.
   * *   You can add at most 20 tags to each instance. Before you add a tag to an instance, the system automatically checks the number of existing tags. An error message is returned if the maximum number of tags is reached.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Adds a tag to a resource.
   * 
   * @remarks
   * ### [](#)Usage notes
   * Tags are used to classify instances. Each tag consists of a key-value pair. Before you use tags, take note of the following items:
   * *   Each tag key that is added to an instance must be unique.
   * *   You cannot create tags without adding them to instances. All tags must be added to instances.
   * *   You can add at most 20 tags to each instance. Before you add a tag to an instance, the system automatically checks the number of existing tags. An error message is returned if the maximum number of tags is reached.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Removes a tag from a resource.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes a tag from a resource.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies an IP Address Management (IPAM) instance.
   * 
   * @remarks
   * - The managed region of an IPAM instance cannot be removed.
   * 
   * @param request - UpdateIpamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamResponse
   */
  async updateIpamWithOptions(request: $_model.UpdateIpamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addOperatingRegion)) {
      query["AddOperatingRegion"] = request.addOperatingRegion;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamDescription)) {
      query["IpamDescription"] = request.ipamDescription;
    }

    if (!$dara.isNull(request.ipamId)) {
      query["IpamId"] = request.ipamId;
    }

    if (!$dara.isNull(request.ipamName)) {
      query["IpamName"] = request.ipamName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.removeOperatingRegion)) {
      query["RemoveOperatingRegion"] = request.removeOperatingRegion;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpam",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamResponse({}));
  }

  /**
   * Modifies an IP Address Management (IPAM) instance.
   * 
   * @remarks
   * - The managed region of an IPAM instance cannot be removed.
   * 
   * @param request - UpdateIpamRequest
   * @returns UpdateIpamResponse
   */
  async updateIpam(request: $_model.UpdateIpamRequest): Promise<$_model.UpdateIpamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamWithOptions(request, runtime);
  }

  /**
   * Updates the basic information of an IPAM pool.
   * 
   * @param request - UpdateIpamPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamPoolResponse
   */
  async updateIpamPoolWithOptions(request: $_model.UpdateIpamPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamPoolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allocationDefaultCidrMask)) {
      query["AllocationDefaultCidrMask"] = request.allocationDefaultCidrMask;
    }

    if (!$dara.isNull(request.allocationMaxCidrMask)) {
      query["AllocationMaxCidrMask"] = request.allocationMaxCidrMask;
    }

    if (!$dara.isNull(request.allocationMinCidrMask)) {
      query["AllocationMinCidrMask"] = request.allocationMinCidrMask;
    }

    if (!$dara.isNull(request.autoImport)) {
      query["AutoImport"] = request.autoImport;
    }

    if (!$dara.isNull(request.clearAllocationDefaultCidrMask)) {
      query["ClearAllocationDefaultCidrMask"] = request.clearAllocationDefaultCidrMask;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolDescription)) {
      query["IpamPoolDescription"] = request.ipamPoolDescription;
    }

    if (!$dara.isNull(request.ipamPoolId)) {
      query["IpamPoolId"] = request.ipamPoolId;
    }

    if (!$dara.isNull(request.ipamPoolName)) {
      query["IpamPoolName"] = request.ipamPoolName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpamPool",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamPoolResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamPoolResponse({}));
  }

  /**
   * Updates the basic information of an IPAM pool.
   * 
   * @param request - UpdateIpamPoolRequest
   * @returns UpdateIpamPoolResponse
   */
  async updateIpamPool(request: $_model.UpdateIpamPoolRequest): Promise<$_model.UpdateIpamPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamPoolWithOptions(request, runtime);
  }

  /**
   * Updates a CIDR allocation from an IPAM address pool.
   * 
   * @param request - UpdateIpamPoolAllocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamPoolAllocationResponse
   */
  async updateIpamPoolAllocationWithOptions(request: $_model.UpdateIpamPoolAllocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamPoolAllocationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamPoolAllocationDescription)) {
      query["IpamPoolAllocationDescription"] = request.ipamPoolAllocationDescription;
    }

    if (!$dara.isNull(request.ipamPoolAllocationId)) {
      query["IpamPoolAllocationId"] = request.ipamPoolAllocationId;
    }

    if (!$dara.isNull(request.ipamPoolAllocationName)) {
      query["IpamPoolAllocationName"] = request.ipamPoolAllocationName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpamPoolAllocation",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamPoolAllocationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamPoolAllocationResponse({}));
  }

  /**
   * Updates a CIDR allocation from an IPAM address pool.
   * 
   * @param request - UpdateIpamPoolAllocationRequest
   * @returns UpdateIpamPoolAllocationResponse
   */
  async updateIpamPoolAllocation(request: $_model.UpdateIpamPoolAllocationRequest): Promise<$_model.UpdateIpamPoolAllocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamPoolAllocationWithOptions(request, runtime);
  }

  /**
   * Moves resources from the current IPAM scope to a destination IPAM scope.
   * 
   * @param request - UpdateIpamResourceCidrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamResourceCidrResponse
   */
  async updateIpamResourceCidrWithOptions(request: $_model.UpdateIpamResourceCidrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamResourceCidrResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.currentIpamScopeId)) {
      query["CurrentIpamScopeId"] = request.currentIpamScopeId;
    }

    if (!$dara.isNull(request.destinationIpamScopeId)) {
      query["DestinationIpamScopeId"] = request.destinationIpamScopeId;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resource)) {
      query["Resource"] = request.resource;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpamResourceCidr",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamResourceCidrResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamResourceCidrResponse({}));
  }

  /**
   * Moves resources from the current IPAM scope to a destination IPAM scope.
   * 
   * @param request - UpdateIpamResourceCidrRequest
   * @returns UpdateIpamResourceCidrResponse
   */
  async updateIpamResourceCidr(request: $_model.UpdateIpamResourceCidrRequest): Promise<$_model.UpdateIpamResourceCidrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamResourceCidrWithOptions(request, runtime);
  }

  /**
   * Modifies a resource discovery instance.
   * 
   * @remarks
   * - You can add or remove operating regions only for custom resource discovery instances.
   * - When you remove an operating region from a resource discovery instance, you cannot remove the managed region of the resource discovery instance.
   * 
   * @param request - UpdateIpamResourceDiscoveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamResourceDiscoveryResponse
   */
  async updateIpamResourceDiscoveryWithOptions(request: $_model.UpdateIpamResourceDiscoveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamResourceDiscoveryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addOperatingRegion)) {
      query["AddOperatingRegion"] = request.addOperatingRegion;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryDescription)) {
      query["IpamResourceDiscoveryDescription"] = request.ipamResourceDiscoveryDescription;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryId)) {
      query["IpamResourceDiscoveryId"] = request.ipamResourceDiscoveryId;
    }

    if (!$dara.isNull(request.ipamResourceDiscoveryName)) {
      query["IpamResourceDiscoveryName"] = request.ipamResourceDiscoveryName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.removeOperatingRegion)) {
      query["RemoveOperatingRegion"] = request.removeOperatingRegion;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpamResourceDiscovery",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamResourceDiscoveryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamResourceDiscoveryResponse({}));
  }

  /**
   * Modifies a resource discovery instance.
   * 
   * @remarks
   * - You can add or remove operating regions only for custom resource discovery instances.
   * - When you remove an operating region from a resource discovery instance, you cannot remove the managed region of the resource discovery instance.
   * 
   * @param request - UpdateIpamResourceDiscoveryRequest
   * @returns UpdateIpamResourceDiscoveryResponse
   */
  async updateIpamResourceDiscovery(request: $_model.UpdateIpamResourceDiscoveryRequest): Promise<$_model.UpdateIpamResourceDiscoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamResourceDiscoveryWithOptions(request, runtime);
  }

  /**
   * Updates the basic information of an IPAM scope.
   * 
   * @param request - UpdateIpamScopeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpamScopeResponse
   */
  async updateIpamScopeWithOptions(request: $_model.UpdateIpamScopeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpamScopeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipamScopeDescription)) {
      query["IpamScopeDescription"] = request.ipamScopeDescription;
    }

    if (!$dara.isNull(request.ipamScopeId)) {
      query["IpamScopeId"] = request.ipamScopeId;
    }

    if (!$dara.isNull(request.ipamScopeName)) {
      query["IpamScopeName"] = request.ipamScopeName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.vSwitchConflictDetection)) {
      query["VSwitchConflictDetection"] = request.vSwitchConflictDetection;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpamScope",
      version: "2023-02-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpamScopeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpamScopeResponse({}));
  }

  /**
   * Updates the basic information of an IPAM scope.
   * 
   * @param request - UpdateIpamScopeRequest
   * @returns UpdateIpamScopeResponse
   */
  async updateIpamScope(request: $_model.UpdateIpamScopeRequest): Promise<$_model.UpdateIpamScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpamScopeWithOptions(request, runtime);
  }

}
