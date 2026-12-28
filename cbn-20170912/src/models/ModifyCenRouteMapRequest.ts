// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyCenRouteMapRequest extends $dara.Model {
  /**
   * @remarks
   * The match mode of the AS path list. Valid values:
   * 
   * - **Include**: fuzzy match. A route matches the condition if the AS path in the match condition overlaps with the AS path of the evaluated route. 
   * 
   * - **Complete**: exact match. A route matches the condition only if the AS path in the match condition is exactly the same as the AS path of the evaluated route.
   * 
   * @example
   * Include
   */
  asPathMatchMode?: string;
  /**
   * @remarks
   * The Cloud Enterprise Network (CEN) instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cen-7qthudw0ll6jmc****
   */
  cenId?: string;
  /**
   * @remarks
   * The ID of the region where the route map is applied.
   * 
   * You can call the [DescribeChildInstanceRegions](https://help.aliyun.com/document_detail/132080.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  cenRegionId?: string;
  /**
   * @remarks
   * The match mode of the prefix list. Valid values:
   * 
   * - **Include**: fuzzy match. A route matches the condition if the route prefix in the match condition contains the route prefix of the evaluated route.
   * 
   *  For example, if the match condition specifies 10.10.0.0/16, a route with the prefix 10.10.1.0/24 matches the condition.
   * 
   * - **Complete**: exact match. A route matches the condition only if the route prefix in the match condition is exactly the same as the route prefix of the evaluated route. 
   * 
   *  For example, if the match condition specifies 10.10.0.0/16, only a route with the prefix 10.10.0.0/16 matches the condition.
   * 
   * @example
   * Include
   */
  cidrMatchMode?: string;
  /**
   * @remarks
   * The match mode of the community. Valid values:
   * 
   * - **Include**: fuzzy match. A route matches the condition if the community in the match condition overlaps with the community of the evaluated route. 
   * 
   * - **Complete**: exact match. A route matches the condition only if the community in the match condition is exactly the same as the community of the evaluated route.
   * 
   * - **Contain**: inclusive match. A route matches the condition only if the community of the evaluated route contains all communities specified in the match condition.
   * 
   * @example
   * Include
   */
  communityMatchMode?: string;
  /**
   * @remarks
   * The action that is performed on the community of a route that meets the match conditions. Valid values:
   * 
   * - **Additive**: adds a community to the route.
   * 
   * - **Replace**: replaces the existing community of the route.
   * 
   * @example
   * Additive
   */
  communityOperateMode?: string;
  /**
   * @remarks
   * The description of the route map.
   * 
   * The description can be empty or 1 to 256 characters in length. It cannot start with `http://` or `https://`.
   * 
   * @example
   * desctest
   */
  description?: string;
  /**
   * @remarks
   * The types of the destination instances to be matched. Valid values:
   * 
   * - **VPC**: VPC
   * 
   * - **VBR**: VBR
   * 
   * - **CCN**: CCN
   * 
   * - **VPN**: IPsec-VPN connection
   * 
   *     > If an IPsec-VPN connection or SSL server is associated with a VPN gateway, and the VPN gateway is connected to a transit router through its associated VPC, this parameter does not take effect. This parameter takes effect only when an IPsec-VPN connection is directly associated with a transit router.
   * 
   * The destination instance type list takes effect only when the transmission direction of the route map is set to outbound from the regional gateway and the destination instances are deployed in the local region.
   * 
   * @example
   * ["VPC"]
   */
  destinationChildInstanceTypes?: string[];
  /**
   * @remarks
   * The prefix list to be matched.
   * 
   * The CIDR blocks in the prefix list must be in CIDR format. You can enter up to 64 CIDR blocks.
   * 
   * @example
   * ["10.10.10.0/24"]
   */
  destinationCidrBlocks?: string[];
  /**
   * @remarks
   * The IDs of the destination instances to be matched. You can enter the IDs of the following types of instances:
   * 
   * - Virtual private cloud (VPC)
   * - Virtual border router (VBR)
   * - Cloud Connect Network (CCN)
   * - Smart Access Gateway (SAG)
   * - IPsec-VPN connection
   * 
   * You can enter up to 64 instance IDs.
   * 
   * > The destination instance ID list takes effect only when the transmission direction of the route map is set to outbound from the regional gateway and the destination instances are deployed in the local region.
   * 
   * @example
   * ["vpc-avcdsg34ds****"]
   */
  destinationInstanceIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable the reverse match mode for the destination instance ID list. Valid values:
   * 
   * - **false** (default): disables the reverse match mode. A route matches the condition if its destination instance ID is in the **DestinationInstanceIds.N** list.
   * 
   * - **true**: enables the reverse match mode. A route matches the condition if its destination instance ID is not in the **DestinationInstanceIds.N** list.
   * 
   * @example
   * false
   */
  destinationInstanceIdsReverseMatch?: boolean;
  /**
   * @remarks
   * The IDs of the destination regions to be matched. You can enter up to 64 region IDs.
   */
  destinationRegionIds?: string[];
  /**
   * @remarks
   * The IDs of the destination route tables to be matched. You can enter up to 64 route table IDs.
   * 
   * > The destination route table ID list takes effect only when the transmission direction of the route map is set to outbound from the regional gateway and the destination route tables belong to network instances in the local region.
   * 
   * @example
   * ["vtb-adfg53c322v****"]
   */
  destinationRouteTableIds?: string[];
  /**
   * @remarks
   * The action that is performed when a route meets all match conditions. Valid values:
   * 
   * - **Permit**: Permits the matched route.
   * 
   * - **Deny**: Denies the matched route.
   * 
   * This parameter is required.
   * 
   * @example
   * Permit
   */
  mapResult?: string;
  /**
   * @remarks
   * The IP address family of the route to be matched. Valid values:
   * 
   * - **IPv4**: matches only IPv4 routes.
   * - **IPv6**: matches only IPv6 routes.
   * 
   * If this parameter is left empty, all types of routes are matched.
   * 
   * @example
   * IPv4
   */
  matchAddressType?: string;
  /**
   * @remarks
   * The AS path list to be matched.
   * 
   * > Only AS SEQUENCE is supported. AS SET, AS CONFED SEQUENCE, and AS CONFED SET are not supported. You can specify only a list of AS numbers. Sets and sublists are not supported.
   * 
   * @example
   * [65501]
   */
  matchAsns?: number[];
  /**
   * @remarks
   * The community set to be matched.
   * 
   * Each community must be in the `n:m` format, where `n` and `m` are integers from **1** to **65535**. Communities must comply with RFC 1997. Large communities defined in RFC 8092 are not supported.
   * 
   * You can enter up to 64 communities.
   * 
   * > Incorrect community configurations may prevent routes from being advertised to the on-premises data center.
   * 
   * @example
   * ["65501:1"]
   */
  matchCommunitySet?: string[];
  /**
   * @remarks
   * Policy priority of the next route map to be associated.
   * 
   * - You can set policy priority of the associated route map only when **MapResult** is set to **Permit**. Only permitted routes are evaluated against the next associated route map.
   * - The next route map to be associated must be applied in the same region and transmission direction as the current route map.
   * - Policy priority of the next associated route map must be lower (policy priority value must be greater) than that of the current route map.
   * 
   * @example
   * 20
   */
  nextPriority?: number;
  /**
   * @remarks
   * The community set to be operated on.
   * 
   * Each community must be in the `n:m` format, where `n` and `m` are integers from **1** to **65535**. Communities must comply with RFC 1997. Large communities defined in RFC 8092 are not supported.
   * 
   * You can enter up to 32 communities.
   * 
   * > Incorrect community configurations may prevent routes from being advertised to the on-premises data center.
   * 
   * @example
   * ["65501:1"]
   */
  operateCommunitySet?: string[];
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The priority of the route. This action is performed when a route meets the match conditions.
   * 
   * Valid values: **1** to **100**. The default value is **50**. A smaller value indicates a higher priority.
   * 
   * @example
   * 22
   */
  preference?: number;
  /**
   * @remarks
   * The AS path to be prepended when the regional gateway accepts a route or performs a publish route entry.
   * 
   * The requirements for prepending an AS path vary based on the application direction of the routing policy:
   * 
   * - When configuring an additional AS path in the inbound direction to the regional gateway, the match conditions must include the source instance ID list and source region, and the source region must be the same as the region where the routing policy is applied.
   * 
   * - When configuring an additional AS path in the outbound direction from the regional gateway, the match conditions must include the destination instance ID list.
   * 
   * This parameter indicates the operation to execute after the routing passes the match conditions.
   * 
   * @example
   * [65501]
   */
  prependAsPath?: number[];
  /**
   * @remarks
   * The policy priority. Valid values: **1** to **100**. A smaller value indicates a higher priority.
   * 
   * > The policy priority of each route map applied in the same region and transmission direction must be unique. When the system executes a route map, it starts matching conditional statements from the route map with the smallest policy priority value. Therefore, when specifying the policy priority of a route map, ensure it meets the expected matching order of statements.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  priority?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the route map.
   * 
   * This parameter is required.
   * 
   * @example
   * cenrmap-abcdedfghij****
   */
  routeMapId?: string;
  /**
   * @remarks
   * The types of the routes to be matched. Valid values:
   * 
   * - **System**: system route, which is automatically generated by the system.
   * 
   * - **Custom**: custom route, which is manually added by users.
   * 
   * - **BGP**: BGP route, which is propagated through the BGP routing protocol.
   * 
   * @example
   * ["System"]
   */
  routeTypes?: string[];
  /**
   * @remarks
   * The types of the source instances to be matched. Valid values:
   * 
   * - **VPC**: VPC
   * 
   * - **VBR**: border router instance.
   * 
   * - **CCN**: CCN
   * 
   * - **VPN**: VPN gateway instance or IPsec-VPN connection
   *     
   *     - If an IPsec-VPN connection or SSL server is attached to a VPN gateway instance, the VPC associated with the VPN gateway instance must be connected to a forward router instance, and the VPN gateway instance must run the BGP dynamic routing protocol for this parameter to take effect.
   *     - If an IPsec-VPN connection is directly attached to a forward router instance, this parameter takes effect.
   * 
   * @example
   * ["VPC"]
   */
  sourceChildInstanceTypes?: string[];
  /**
   * @remarks
   * The IDs of the source instances to be matched. You can enter the IDs of the following types of instances:
   * 
   * - Virtual private cloud (VPC)
   * - Virtual border router (VBR)
   * - Cloud Connect Network (CCN)
   * - Smart Access Gateway (SAG)
   * - IPsec-VPN connection
   * 
   * You can enter up to 64 instance IDs.
   * 
   * @example
   * ["vpc-afsfdf5435vcvc****"]
   */
  sourceInstanceIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable the reverse match mode for the source instance ID list. Valid values:
   * 
   * - **false** (default): disables the reverse match mode. A route matches the condition if its source instance ID is in the **SourceInstanceIds.N** list.
   * 
   * - **true**: enables the reverse match mode. A route matches the condition if its source instance ID is not in the **SourceInstanceIds.N** list.
   * 
   * @example
   * false
   */
  sourceInstanceIdsReverseMatch?: boolean;
  /**
   * @remarks
   * The IDs of the source regions to be matched. You can enter up to 64 region IDs.
   * 
   * You can call the [DescribeChildInstanceRegions](https://help.aliyun.com/document_detail/132080.html) operation to query region IDs.
   * 
   * @example
   * ["cn-beijing"]
   */
  sourceRegionIds?: string[];
  /**
   * @remarks
   * The IDs of the source route tables to be matched. You can enter up to 64 route table IDs.
   * 
   * @example
   * ["vtb-acdbvtbr342cd****"]
   */
  sourceRouteTableIds?: string[];
  static names(): { [key: string]: string } {
    return {
      asPathMatchMode: 'AsPathMatchMode',
      cenId: 'CenId',
      cenRegionId: 'CenRegionId',
      cidrMatchMode: 'CidrMatchMode',
      communityMatchMode: 'CommunityMatchMode',
      communityOperateMode: 'CommunityOperateMode',
      description: 'Description',
      destinationChildInstanceTypes: 'DestinationChildInstanceTypes',
      destinationCidrBlocks: 'DestinationCidrBlocks',
      destinationInstanceIds: 'DestinationInstanceIds',
      destinationInstanceIdsReverseMatch: 'DestinationInstanceIdsReverseMatch',
      destinationRegionIds: 'DestinationRegionIds',
      destinationRouteTableIds: 'DestinationRouteTableIds',
      mapResult: 'MapResult',
      matchAddressType: 'MatchAddressType',
      matchAsns: 'MatchAsns',
      matchCommunitySet: 'MatchCommunitySet',
      nextPriority: 'NextPriority',
      operateCommunitySet: 'OperateCommunitySet',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      preference: 'Preference',
      prependAsPath: 'PrependAsPath',
      priority: 'Priority',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      routeMapId: 'RouteMapId',
      routeTypes: 'RouteTypes',
      sourceChildInstanceTypes: 'SourceChildInstanceTypes',
      sourceInstanceIds: 'SourceInstanceIds',
      sourceInstanceIdsReverseMatch: 'SourceInstanceIdsReverseMatch',
      sourceRegionIds: 'SourceRegionIds',
      sourceRouteTableIds: 'SourceRouteTableIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asPathMatchMode: 'string',
      cenId: 'string',
      cenRegionId: 'string',
      cidrMatchMode: 'string',
      communityMatchMode: 'string',
      communityOperateMode: 'string',
      description: 'string',
      destinationChildInstanceTypes: { 'type': 'array', 'itemType': 'string' },
      destinationCidrBlocks: { 'type': 'array', 'itemType': 'string' },
      destinationInstanceIds: { 'type': 'array', 'itemType': 'string' },
      destinationInstanceIdsReverseMatch: 'boolean',
      destinationRegionIds: { 'type': 'array', 'itemType': 'string' },
      destinationRouteTableIds: { 'type': 'array', 'itemType': 'string' },
      mapResult: 'string',
      matchAddressType: 'string',
      matchAsns: { 'type': 'array', 'itemType': 'number' },
      matchCommunitySet: { 'type': 'array', 'itemType': 'string' },
      nextPriority: 'number',
      operateCommunitySet: { 'type': 'array', 'itemType': 'string' },
      ownerAccount: 'string',
      ownerId: 'number',
      preference: 'number',
      prependAsPath: { 'type': 'array', 'itemType': 'number' },
      priority: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      routeMapId: 'string',
      routeTypes: { 'type': 'array', 'itemType': 'string' },
      sourceChildInstanceTypes: { 'type': 'array', 'itemType': 'string' },
      sourceInstanceIds: { 'type': 'array', 'itemType': 'string' },
      sourceInstanceIdsReverseMatch: 'boolean',
      sourceRegionIds: { 'type': 'array', 'itemType': 'string' },
      sourceRouteTableIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.destinationChildInstanceTypes)) {
      $dara.Model.validateArray(this.destinationChildInstanceTypes);
    }
    if(Array.isArray(this.destinationCidrBlocks)) {
      $dara.Model.validateArray(this.destinationCidrBlocks);
    }
    if(Array.isArray(this.destinationInstanceIds)) {
      $dara.Model.validateArray(this.destinationInstanceIds);
    }
    if(Array.isArray(this.destinationRegionIds)) {
      $dara.Model.validateArray(this.destinationRegionIds);
    }
    if(Array.isArray(this.destinationRouteTableIds)) {
      $dara.Model.validateArray(this.destinationRouteTableIds);
    }
    if(Array.isArray(this.matchAsns)) {
      $dara.Model.validateArray(this.matchAsns);
    }
    if(Array.isArray(this.matchCommunitySet)) {
      $dara.Model.validateArray(this.matchCommunitySet);
    }
    if(Array.isArray(this.operateCommunitySet)) {
      $dara.Model.validateArray(this.operateCommunitySet);
    }
    if(Array.isArray(this.prependAsPath)) {
      $dara.Model.validateArray(this.prependAsPath);
    }
    if(Array.isArray(this.routeTypes)) {
      $dara.Model.validateArray(this.routeTypes);
    }
    if(Array.isArray(this.sourceChildInstanceTypes)) {
      $dara.Model.validateArray(this.sourceChildInstanceTypes);
    }
    if(Array.isArray(this.sourceInstanceIds)) {
      $dara.Model.validateArray(this.sourceInstanceIds);
    }
    if(Array.isArray(this.sourceRegionIds)) {
      $dara.Model.validateArray(this.sourceRegionIds);
    }
    if(Array.isArray(this.sourceRouteTableIds)) {
      $dara.Model.validateArray(this.sourceRouteTableIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

