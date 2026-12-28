// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "Cloudfw";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'ap-southeast-1': "cloudfw.ap-southeast-1.aliyuncs.com",
      'cn-hangzhou': "cloudfw.cn-hangzhou.aliyuncs.com",
      'ap-southeast-3': "cloudfw.ap-southeast-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("cloudfw", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates an access control backup.
   * 
   * @param request - AddAclBackupDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddAclBackupDataResponse
   */
  async addAclBackupDataWithOptions(request: $_model.AddAclBackupDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddAclBackupDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backUpTime)) {
      query["BackUpTime"] = request.backUpTime;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddAclBackupData",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddAclBackupDataResponse>(await this.callApi(params, req, runtime), new $_model.AddAclBackupDataResponse({}));
  }

  /**
   * Creates an access control backup.
   * 
   * @param request - AddAclBackupDataRequest
   * @returns AddAclBackupDataResponse
   */
  async addAclBackupData(request: $_model.AddAclBackupDataRequest): Promise<$_model.AddAclBackupDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addAclBackupDataWithOptions(request, runtime);
  }

  /**
   * Creates an address book, including IPv4 address books, ECS tag-based address books, IPv6 address books, domain name address books, and ACK address books.
   * 
   * @remarks
   * This operation is typically used to create an address book, including IPv4 address books, ECS tag-based address books, IPv6 address books, domain name address books, and ACK address books.
   * ## QPS limit
   * The QPS limit per user for this API operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param tmpReq - AddAddressBookRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddAddressBookResponse
   */
  async addAddressBookWithOptions(tmpReq: $_model.AddAddressBookRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddAddressBookResponse> {
    tmpReq.validate();
    let request = new $_model.AddAddressBookShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetMemberUids)) {
      request.assetMemberUidsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetMemberUids, "AssetMemberUids", "json");
    }

    if (!$dara.isNull(tmpReq.assetRegionResourceTypes)) {
      request.assetRegionResourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetRegionResourceTypes, "AssetRegionResourceTypes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ackClusterConnectorId)) {
      query["AckClusterConnectorId"] = request.ackClusterConnectorId;
    }

    if (!$dara.isNull(request.ackLabels)) {
      query["AckLabels"] = request.ackLabels;
    }

    if (!$dara.isNull(request.ackNamespaces)) {
      query["AckNamespaces"] = request.ackNamespaces;
    }

    if (!$dara.isNull(request.addressList)) {
      query["AddressList"] = request.addressList;
    }

    if (!$dara.isNull(request.assetMemberUidsShrink)) {
      query["AssetMemberUids"] = request.assetMemberUidsShrink;
    }

    if (!$dara.isNull(request.assetRegionResourceTypesShrink)) {
      query["AssetRegionResourceTypes"] = request.assetRegionResourceTypesShrink;
    }

    if (!$dara.isNull(request.autoAddTagEcs)) {
      query["AutoAddTagEcs"] = request.autoAddTagEcs;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.groupType)) {
      query["GroupType"] = request.groupType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.tagList)) {
      query["TagList"] = request.tagList;
    }

    if (!$dara.isNull(request.tagRelation)) {
      query["TagRelation"] = request.tagRelation;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddAddressBook",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddAddressBookResponse>(await this.callApi(params, req, runtime), new $_model.AddAddressBookResponse({}));
  }

  /**
   * Creates an address book, including IPv4 address books, ECS tag-based address books, IPv6 address books, domain name address books, and ACK address books.
   * 
   * @remarks
   * This operation is typically used to create an address book, including IPv4 address books, ECS tag-based address books, IPv6 address books, domain name address books, and ACK address books.
   * ## QPS limit
   * The QPS limit per user for this API operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - AddAddressBookRequest
   * @returns AddAddressBookResponse
   */
  async addAddressBook(request: $_model.AddAddressBookRequest): Promise<$_model.AddAddressBookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addAddressBookWithOptions(request, runtime);
  }

  /**
   * Creates an access control policy.
   * 
   * @remarks
   * You can use this operation to create a policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - AddControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddControlPolicyResponse
   */
  async addControlPolicyWithOptions(request: $_model.AddControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.AddControlPolicyResponse({}));
  }

  /**
   * Creates an access control policy.
   * 
   * @remarks
   * You can use this operation to create a policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - AddControlPolicyRequest
   * @returns AddControlPolicyResponse
   */
  async addControlPolicy(request: $_model.AddControlPolicyRequest): Promise<$_model.AddControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addControlPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a DNS firewall ACL.
   * 
   * @remarks
   * Creates a DNS firewall access control policy to allow, deny, or monitor traffic that passes through the DNS firewall.
   * ## Quotas
   * DNS firewall policies are counted independently in the DNS policy table (counted separately by IP version), but **share the same quota limit** with Internet access control policies (determined by the Cloud Firewall edition). If the number of address combinations expanded from a single policy exceeds the limit, or the total number of policies exceeds the limit, the system returns ErrorAclExtendedCountExceed (-200139).
   * > The DescribeAclCheckQuota operation returns the quota for the number of ACL policy checks, which is unrelated to firewall policy count quota. You cannot use it to predict whether the quota for this operation is sufficient. Check firewall policy count quota in the Cloud Firewall console.
   * 
   * @param request - AddDnsFirewallPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDnsFirewallPolicyResponse
   */
  async addDnsFirewallPolicyWithOptions(request: $_model.AddDnsFirewallPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDnsFirewallPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDnsFirewallPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDnsFirewallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.AddDnsFirewallPolicyResponse({}));
  }

  /**
   * Creates a DNS firewall ACL.
   * 
   * @remarks
   * Creates a DNS firewall access control policy to allow, deny, or monitor traffic that passes through the DNS firewall.
   * ## Quotas
   * DNS firewall policies are counted independently in the DNS policy table (counted separately by IP version), but **share the same quota limit** with Internet access control policies (determined by the Cloud Firewall edition). If the number of address combinations expanded from a single policy exceeds the limit, or the total number of policies exceeds the limit, the system returns ErrorAclExtendedCountExceed (-200139).
   * > The DescribeAclCheckQuota operation returns the quota for the number of ACL policy checks, which is unrelated to firewall policy count quota. You cannot use it to predict whether the quota for this operation is sufficient. Check firewall policy count quota in the Cloud Firewall console.
   * 
   * @param request - AddDnsFirewallPolicyRequest
   * @returns AddDnsFirewallPolicyResponse
   */
  async addDnsFirewallPolicy(request: $_model.AddDnsFirewallPolicyRequest): Promise<$_model.AddDnsFirewallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDnsFirewallPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a real-time domain name resolution task.
   * 
   * @remarks
   * Creates a real-time domain name resolution task for a specified domain name.
   * ## Before you begin
   * - Before calling this operation, you must activate Cloud Firewall. You can activate it on the Cloud Firewall buy page (Chinese site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl).
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. If false is returned, the current account has not purchased or activated Cloud Firewall.
   * 
   * @param request - AddDomainResolveRealtimeTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDomainResolveRealtimeTaskResponse
   */
  async addDomainResolveRealtimeTaskWithOptions(request: $_model.AddDomainResolveRealtimeTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDomainResolveRealtimeTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDomainResolveRealtimeTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDomainResolveRealtimeTaskResponse>(await this.callApi(params, req, runtime), new $_model.AddDomainResolveRealtimeTaskResponse({}));
  }

  /**
   * Creates a real-time domain name resolution task.
   * 
   * @remarks
   * Creates a real-time domain name resolution task for a specified domain name.
   * ## Before you begin
   * - Before calling this operation, you must activate Cloud Firewall. You can activate it on the Cloud Firewall buy page (Chinese site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl).
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. If false is returned, the current account has not purchased or activated Cloud Firewall.
   * 
   * @param request - AddDomainResolveRealtimeTaskRequest
   * @returns AddDomainResolveRealtimeTaskResponse
   */
  async addDomainResolveRealtimeTask(request: $_model.AddDomainResolveRealtimeTaskRequest): Promise<$_model.AddDomainResolveRealtimeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDomainResolveRealtimeTaskWithOptions(request, runtime);
  }

  /**
   * Adds member accounts to Cloud Firewall.
   * 
   * @remarks
   * Adds member accounts to Cloud Firewall.
   * ## Before you begin
   * - The caller\\"s Alibaba Cloud account must be a delegated administrator (DA) or management account (MA) of a resource directory. Otherwise, the ErrorInstanceAliuidNotDaMa (-103313) error is returned. You can call the DescribeInstanceRdAccounts operation to verify the identity of the current account.
   * - The UID of the member account to be added must belong to the same resource directory. Otherwise, the ErrorInstanceMemberNotBelongRd (-103308) error is returned.
   * ## Rate limit
   * You can call this operation up to 10 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - AddInstanceMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddInstanceMembersResponse
   */
  async addInstanceMembersWithOptions(request: $_model.AddInstanceMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddInstanceMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.members)) {
      query["Members"] = request.members;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddInstanceMembers",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddInstanceMembersResponse>(await this.callApi(params, req, runtime), new $_model.AddInstanceMembersResponse({}));
  }

  /**
   * Adds member accounts to Cloud Firewall.
   * 
   * @remarks
   * Adds member accounts to Cloud Firewall.
   * ## Before you begin
   * - The caller\\"s Alibaba Cloud account must be a delegated administrator (DA) or management account (MA) of a resource directory. Otherwise, the ErrorInstanceAliuidNotDaMa (-103313) error is returned. You can call the DescribeInstanceRdAccounts operation to verify the identity of the current account.
   * - The UID of the member account to be added must belong to the same resource directory. Otherwise, the ErrorInstanceMemberNotBelongRd (-103308) error is returned.
   * ## Rate limit
   * You can call this operation up to 10 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - AddInstanceMembersRequest
   * @returns AddInstanceMembersResponse
   */
  async addInstanceMembers(request: $_model.AddInstanceMembersRequest): Promise<$_model.AddInstanceMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addInstanceMembersWithOptions(request, runtime);
  }

  /**
   * Adds a private DNS domain name.
   * 
   * @remarks
   * This operation is typically used to retrieve the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for retrieving resolution results. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limits
   * The QPS limit per user for this operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - AddPrivateDnsDomainNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddPrivateDnsDomainNameResponse
   */
  async addPrivateDnsDomainNameWithOptions(request: $_model.AddPrivateDnsDomainNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddPrivateDnsDomainNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceId)) {
      query["AccessInstanceId"] = request.accessInstanceId;
    }

    if (!$dara.isNull(request.domainNameList)) {
      query["DomainNameList"] = request.domainNameList;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddPrivateDnsDomainName",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddPrivateDnsDomainNameResponse>(await this.callApi(params, req, runtime), new $_model.AddPrivateDnsDomainNameResponse({}));
  }

  /**
   * Adds a private DNS domain name.
   * 
   * @remarks
   * This operation is typically used to retrieve the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for retrieving resolution results. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limits
   * The QPS limit per user for this operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - AddPrivateDnsDomainNameRequest
   * @returns AddPrivateDnsDomainNameResponse
   */
  async addPrivateDnsDomainName(request: $_model.AddPrivateDnsDomainNameRequest): Promise<$_model.AddPrivateDnsDomainNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addPrivateDnsDomainNameWithOptions(request, runtime);
  }

  /**
   * Copies all firewall policies from the policy group of the source virtual private cloud (VPC) border firewalls to the policy group of the destination virtual private cloud (VPC) border firewalls.
   * 
   * @remarks
   * This API operation copies all firewall policies from a policy group of the source virtual private cloud (VPC) border firewalls to a policy group of the destination virtual private cloud (VPC) border firewalls.
   * Before performing this operation, back up your firewall policies. For more information about policy backup, see [Policy backup](https://help.aliyun.com/document_detail/170363.html).
   * After this operation is complete, the firewall policies in the policy group of the destination virtual private cloud (VPC) border firewalls are completely replaced by those in the policy group of the source virtual private cloud (VPC) border firewalls.
   * The policy groups of the source and destination virtual private cloud (VPC) border firewalls must belong to the same Alibaba Cloud account.
   * ## QPS limit
   * The queries per second (QPS) limit on this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable rate.
   * 
   * @deprecated OpenAPI BatchCopyVpcFirewallControlPolicy is deprecated
   * 
   * @param request - BatchCopyVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCopyVpcFirewallControlPolicyResponse
   */
  async batchCopyVpcFirewallControlPolicyWithOptions(request: $_model.BatchCopyVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCopyVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.sourceVpcFirewallId)) {
      query["SourceVpcFirewallId"] = request.sourceVpcFirewallId;
    }

    if (!$dara.isNull(request.targetVpcFirewallId)) {
      query["TargetVpcFirewallId"] = request.targetVpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCopyVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCopyVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.BatchCopyVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Copies all firewall policies from the policy group of the source virtual private cloud (VPC) border firewalls to the policy group of the destination virtual private cloud (VPC) border firewalls.
   * 
   * @remarks
   * This API operation copies all firewall policies from a policy group of the source virtual private cloud (VPC) border firewalls to a policy group of the destination virtual private cloud (VPC) border firewalls.
   * Before performing this operation, back up your firewall policies. For more information about policy backup, see [Policy backup](https://help.aliyun.com/document_detail/170363.html).
   * After this operation is complete, the firewall policies in the policy group of the destination virtual private cloud (VPC) border firewalls are completely replaced by those in the policy group of the source virtual private cloud (VPC) border firewalls.
   * The policy groups of the source and destination virtual private cloud (VPC) border firewalls must belong to the same Alibaba Cloud account.
   * ## QPS limit
   * The queries per second (QPS) limit on this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable rate.
   * 
   * @deprecated OpenAPI BatchCopyVpcFirewallControlPolicy is deprecated
   * 
   * @param request - BatchCopyVpcFirewallControlPolicyRequest
   * @returns BatchCopyVpcFirewallControlPolicyResponse
   */
  // Deprecated
  async batchCopyVpcFirewallControlPolicy(request: $_model.BatchCopyVpcFirewallControlPolicyRequest): Promise<$_model.BatchCopyVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCopyVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes multiple access control policies for a virtual private cloud (VPC) firewall.
   * 
   * @param request - BatchDeleteVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteVpcFirewallControlPolicyResponse
   */
  async batchDeleteVpcFirewallControlPolicyWithOptions(request: $_model.BatchDeleteVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuidList)) {
      query["AclUuidList"] = request.aclUuidList;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Deletes multiple access control policies for a virtual private cloud (VPC) firewall.
   * 
   * @param request - BatchDeleteVpcFirewallControlPolicyRequest
   * @returns BatchDeleteVpcFirewallControlPolicyResponse
   */
  async batchDeleteVpcFirewallControlPolicy(request: $_model.BatchDeleteVpcFirewallControlPolicyRequest): Promise<$_model.BatchDeleteVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchDeleteVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Clears firewall logs.
   * 
   * @param request - ClearLogStoreStorageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ClearLogStoreStorageResponse
   */
  async clearLogStoreStorageWithOptions(request: $_model.ClearLogStoreStorageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ClearLogStoreStorageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.site)) {
      query["Site"] = request.site;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ClearLogStoreStorage",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ClearLogStoreStorageResponse>(await this.callApi(params, req, runtime), new $_model.ClearLogStoreStorageResponse({}));
  }

  /**
   * Clears firewall logs.
   * 
   * @param request - ClearLogStoreStorageRequest
   * @returns ClearLogStoreStorageResponse
   */
  async clearLogStoreStorage(request: $_model.ClearLogStoreStorageRequest): Promise<$_model.ClearLogStoreStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.clearLogStoreStorageWithOptions(request, runtime);
  }

  /**
   * Creates an ACK cluster connector.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - CreateAckClusterConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAckClusterConnectorResponse
   */
  async createAckClusterConnectorWithOptions(request: $_model.CreateAckClusterConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAckClusterConnectorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.connectorName)) {
      query["ConnectorName"] = request.connectorName;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.primaryVswitchId)) {
      query["PrimaryVswitchId"] = request.primaryVswitchId;
    }

    if (!$dara.isNull(request.primaryVswitchIp)) {
      query["PrimaryVswitchIp"] = request.primaryVswitchIp;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.standbyVswitchId)) {
      query["StandbyVswitchId"] = request.standbyVswitchId;
    }

    if (!$dara.isNull(request.standbyVswitchIp)) {
      query["StandbyVswitchIp"] = request.standbyVswitchIp;
    }

    if (!$dara.isNull(request.ttl)) {
      query["Ttl"] = request.ttl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAckClusterConnector",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAckClusterConnectorResponse>(await this.callApi(params, req, runtime), new $_model.CreateAckClusterConnectorResponse({}));
  }

  /**
   * Creates an ACK cluster connector.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - CreateAckClusterConnectorRequest
   * @returns CreateAckClusterConnectorResponse
   */
  async createAckClusterConnector(request: $_model.CreateAckClusterConnectorRequest): Promise<$_model.CreateAckClusterConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAckClusterConnectorWithOptions(request, runtime);
  }

  /**
   * Creates an ACL check.
   * 
   * @param request - CreateAclCheckRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAclCheckResponse
   */
  async createAclCheckWithOptions(request: $_model.CreateAclCheckRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAclCheckResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclType)) {
      query["AclType"] = request.aclType;
    }

    if (!$dara.isNull(request.checkNames)) {
      query["CheckNames"] = request.checkNames;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAclCheck",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAclCheckResponse>(await this.callApi(params, req, runtime), new $_model.CreateAclCheckResponse({}));
  }

  /**
   * Creates an ACL check.
   * 
   * @param request - CreateAclCheckRequest
   * @returns CreateAclCheckResponse
   */
  async createAclCheck(request: $_model.CreateAclCheckRequest): Promise<$_model.CreateAclCheckResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAclCheckWithOptions(request, runtime);
  }

  /**
   * Creates custom rules in batches for a specified application template. You can create up to 100 rules at a time, and the total number of rules in the template cannot exceed 100.
   * 
   * @param tmpReq - CreateApplicationCustomRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApplicationCustomRulesResponse
   */
  async createApplicationCustomRulesWithOptions(tmpReq: $_model.CreateApplicationCustomRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApplicationCustomRulesResponse> {
    tmpReq.validate();
    let request = new $_model.CreateApplicationCustomRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rules)) {
      request.rulesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rules, "Rules", "json");
    }

    let query = { };
    if (!$dara.isNull(request.applicationTemplateId)) {
      query["ApplicationTemplateId"] = request.applicationTemplateId;
    }

    if (!$dara.isNull(request.rulesShrink)) {
      query["Rules"] = request.rulesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApplicationCustomRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApplicationCustomRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreateApplicationCustomRulesResponse({}));
  }

  /**
   * Creates custom rules in batches for a specified application template. You can create up to 100 rules at a time, and the total number of rules in the template cannot exceed 100.
   * 
   * @param request - CreateApplicationCustomRulesRequest
   * @returns CreateApplicationCustomRulesResponse
   */
  async createApplicationCustomRules(request: $_model.CreateApplicationCustomRulesRequest): Promise<$_model.CreateApplicationCustomRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createApplicationCustomRulesWithOptions(request, runtime);
  }

  /**
   * Creates an application program template. The template is at the user granularity and can be referenced by the access control policy for the Internet border, NAT, and virtual private cloud (VPC) firewalls. Before creating a template, ensure that the application program control feature is enabled and the number of templates does not exceed the quota for the instance specifications.
   * 
   * @param tmpReq - CreateApplicationTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApplicationTemplateResponse
   */
  async createApplicationTemplateWithOptions(tmpReq: $_model.CreateApplicationTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApplicationTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateApplicationTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addBuiltInApplicationCustomActions)) {
      request.addBuiltInApplicationCustomActionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addBuiltInApplicationCustomActions, "AddBuiltInApplicationCustomActions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addBuiltInApplicationCustomActionsShrink)) {
      query["AddBuiltInApplicationCustomActions"] = request.addBuiltInApplicationCustomActionsShrink;
    }

    if (!$dara.isNull(request.applicationTemplateName)) {
      query["ApplicationTemplateName"] = request.applicationTemplateName;
    }

    if (!$dara.isNull(request.builtInApplicationStatus)) {
      query["BuiltInApplicationStatus"] = request.builtInApplicationStatus;
    }

    if (!$dara.isNull(request.customRuleStatus)) {
      query["CustomRuleStatus"] = request.customRuleStatus;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.templateStatus)) {
      query["TemplateStatus"] = request.templateStatus;
    }

    if (!$dara.isNull(request.unknownAction)) {
      query["UnknownAction"] = request.unknownAction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApplicationTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApplicationTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateApplicationTemplateResponse({}));
  }

  /**
   * Creates an application program template. The template is at the user granularity and can be referenced by the access control policy for the Internet border, NAT, and virtual private cloud (VPC) firewalls. Before creating a template, ensure that the application program control feature is enabled and the number of templates does not exceed the quota for the instance specifications.
   * 
   * @param request - CreateApplicationTemplateRequest
   * @returns CreateApplicationTemplateResponse
   */
  async createApplicationTemplate(request: $_model.CreateApplicationTemplateRequest): Promise<$_model.CreateApplicationTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createApplicationTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a file download task.
   * 
   * @param request - CreateDownloadTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDownloadTaskResponse
   */
  async createDownloadTaskWithOptions(request: $_model.CreateDownloadTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDownloadTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.taskData)) {
      query["TaskData"] = request.taskData;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.timeZone)) {
      query["TimeZone"] = request.timeZone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDownloadTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDownloadTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateDownloadTaskResponse({}));
  }

  /**
   * Creates a file download task.
   * 
   * @param request - CreateDownloadTaskRequest
   * @returns CreateDownloadTaskResponse
   */
  async createDownloadTask(request: $_model.CreateDownloadTaskRequest): Promise<$_model.CreateDownloadTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDownloadTaskWithOptions(request, runtime);
  }

  /**
   * Creates an Internet asset synchronization task.
   * 
   * @param request - CreateInstanceSyncTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceSyncTaskResponse
   */
  async createInstanceSyncTaskWithOptions(request: $_model.CreateInstanceSyncTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceSyncTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceSyncTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceSyncTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceSyncTaskResponse({}));
  }

  /**
   * Creates an Internet asset synchronization task.
   * 
   * @param request - CreateInstanceSyncTaskRequest
   * @returns CreateInstanceSyncTaskResponse
   */
  async createInstanceSyncTask(request: $_model.CreateInstanceSyncTaskRequest): Promise<$_model.CreateInstanceSyncTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createInstanceSyncTaskWithOptions(request, runtime);
  }

  /**
   * Creates an IPS private IP tracing association.
   * 
   * @remarks
   * Creates an IPS private IP tracing association for an Internet NAT gateway that is protected by Cloud Firewall.
   * ## Before you begin
   * - The target NAT gateway must be managed by Cloud Firewall and asset synchronization must be completed. Asset synchronization is an asynchronous task. If you call this operation before the synchronization of a newly created NAT gateway is completed, the error code -103204 is returned.
   * - If SNAT is configured for the NAT gateway, you must enable session logs first. Otherwise, the error code -103583 is returned.
   * 
   * @param request - CreateIpsPrivateAssocRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIpsPrivateAssocResponse
   */
  async createIpsPrivateAssocWithOptions(request: $_model.CreateIpsPrivateAssocRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIpsPrivateAssocResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIpsPrivateAssoc",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIpsPrivateAssocResponse>(await this.callApi(params, req, runtime), new $_model.CreateIpsPrivateAssocResponse({}));
  }

  /**
   * Creates an IPS private IP tracing association.
   * 
   * @remarks
   * Creates an IPS private IP tracing association for an Internet NAT gateway that is protected by Cloud Firewall.
   * ## Before you begin
   * - The target NAT gateway must be managed by Cloud Firewall and asset synchronization must be completed. Asset synchronization is an asynchronous task. If you call this operation before the synchronization of a newly created NAT gateway is completed, the error code -103204 is returned.
   * - If SNAT is configured for the NAT gateway, you must enable session logs first. Otherwise, the error code -103583 is returned.
   * 
   * @param request - CreateIpsPrivateAssocRequest
   * @returns CreateIpsPrivateAssocResponse
   */
  async createIpsPrivateAssoc(request: $_model.CreateIpsPrivateAssocRequest): Promise<$_model.CreateIpsPrivateAssocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIpsPrivateAssocWithOptions(request, runtime);
  }

  /**
   * Creates an access control policy for a NAT firewall.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic that passes through a NAT firewall.
   * 
   * @param request - CreateNatFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNatFirewallControlPolicyResponse
   */
  async createNatFirewallControlPolicyWithOptions(request: $_model.CreateNatFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNatFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNatFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNatFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateNatFirewallControlPolicyResponse({}));
  }

  /**
   * Creates an access control policy for a NAT firewall.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic that passes through a NAT firewall.
   * 
   * @param request - CreateNatFirewallControlPolicyRequest
   * @returns CreateNatFirewallControlPolicyResponse
   */
  async createNatFirewallControlPolicy(request: $_model.CreateNatFirewallControlPolicyRequest): Promise<$_model.CreateNatFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNatFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a precheck for a NAT firewall.
   * 
   * @remarks
   * Creates a policy that allows, denies, or monitors traffic passing through a NAT firewall.
   * 
   * @param request - CreateNatFirewallPreCheckRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNatFirewallPreCheckResponse
   */
  async createNatFirewallPreCheckWithOptions(request: $_model.CreateNatFirewallPreCheckRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNatFirewallPreCheckResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.natGatewayId)) {
      body["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.regionNo)) {
      body["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNatFirewallPreCheck",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNatFirewallPreCheckResponse>(await this.callApi(params, req, runtime), new $_model.CreateNatFirewallPreCheckResponse({}));
  }

  /**
   * Creates a precheck for a NAT firewall.
   * 
   * @remarks
   * Creates a policy that allows, denies, or monitors traffic passing through a NAT firewall.
   * 
   * @param request - CreateNatFirewallPreCheckRequest
   * @returns CreateNatFirewallPreCheckResponse
   */
  async createNatFirewallPreCheck(request: $_model.CreateNatFirewallPreCheckRequest): Promise<$_model.CreateNatFirewallPreCheckResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNatFirewallPreCheckWithOptions(request, runtime);
  }

  /**
   * Creates a NAT firewall asset synchronization task.
   * 
   * @remarks
   * Creates a NAT firewall asset synchronization task.
   * ## Before you begin
   * - Before calling this operation, ensure that your account has purchased and activated a Cloud Firewall instance. Both subscription and pay-as-you-go billing methods are supported.
   * - You can activate Cloud Firewall on the buy page (China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl). After activation, call the DescribeUserBuyVersion operation and check the UserStatus parameter to confirm the activation status.
   * 
   * @param request - CreateNatFirewallSyncTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNatFirewallSyncTaskResponse
   */
  async createNatFirewallSyncTaskWithOptions(request: $_model.CreateNatFirewallSyncTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNatFirewallSyncTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNatFirewallSyncTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNatFirewallSyncTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateNatFirewallSyncTaskResponse({}));
  }

  /**
   * Creates a NAT firewall asset synchronization task.
   * 
   * @remarks
   * Creates a NAT firewall asset synchronization task.
   * ## Before you begin
   * - Before calling this operation, ensure that your account has purchased and activated a Cloud Firewall instance. Both subscription and pay-as-you-go billing methods are supported.
   * - You can activate Cloud Firewall on the buy page (China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl). After activation, call the DescribeUserBuyVersion operation and check the UserStatus parameter to confirm the activation status.
   * 
   * @param request - CreateNatFirewallSyncTaskRequest
   * @returns CreateNatFirewallSyncTaskResponse
   */
  async createNatFirewallSyncTask(request: $_model.CreateNatFirewallSyncTaskRequest): Promise<$_model.CreateNatFirewallSyncTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNatFirewallSyncTaskWithOptions(request, runtime);
  }

  /**
   * Creates a private DNS endpoint.
   * 
   * @remarks
   * Creates a private DNS firewall endpoint. When you call this operation, you must specify PrimaryVSwitchId. The region and zone of the primary and secondary vSwitches must support private DNS firewalls.
   * 
   * @param request - CreatePrivateDnsEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrivateDnsEndpointResponse
   */
  async createPrivateDnsEndpointWithOptions(request: $_model.CreatePrivateDnsEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrivateDnsEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceName)) {
      query["AccessInstanceName"] = request.accessInstanceName;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.primaryDns)) {
      query["PrimaryDns"] = request.primaryDns;
    }

    if (!$dara.isNull(request.primaryVSwitchId)) {
      query["PrimaryVSwitchId"] = request.primaryVSwitchId;
    }

    if (!$dara.isNull(request.primaryVSwitchIp)) {
      query["PrimaryVSwitchIp"] = request.primaryVSwitchIp;
    }

    if (!$dara.isNull(request.privateDnsType)) {
      query["PrivateDnsType"] = request.privateDnsType;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.standbyDns)) {
      query["StandbyDns"] = request.standbyDns;
    }

    if (!$dara.isNull(request.standbyVSwitchId)) {
      query["StandbyVSwitchId"] = request.standbyVSwitchId;
    }

    if (!$dara.isNull(request.standbyVSwitchIp)) {
      query["StandbyVSwitchIp"] = request.standbyVSwitchIp;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrivateDnsEndpoint",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrivateDnsEndpointResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrivateDnsEndpointResponse({}));
  }

  /**
   * Creates a private DNS endpoint.
   * 
   * @remarks
   * Creates a private DNS firewall endpoint. When you call this operation, you must specify PrimaryVSwitchId. The region and zone of the primary and secondary vSwitches must support private DNS firewalls.
   * 
   * @param request - CreatePrivateDnsEndpointRequest
   * @returns CreatePrivateDnsEndpointResponse
   */
  async createPrivateDnsEndpoint(request: $_model.CreatePrivateDnsEndpointRequest): Promise<$_model.CreatePrivateDnsEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPrivateDnsEndpointWithOptions(request, runtime);
  }

  /**
   * Creates a NAT firewall.
   * 
   * @param request - CreateSecurityProxyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityProxyResponse
   */
  async createSecurityProxyWithOptions(request: $_model.CreateSecurityProxyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityProxyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.basicDefenseEnabled)) {
      query["BasicDefenseEnabled"] = request.basicDefenseEnabled;
    }

    if (!$dara.isNull(request.firewallServiceMode)) {
      query["FirewallServiceMode"] = request.firewallServiceMode;
    }

    if (!$dara.isNull(request.firewallServiceZones)) {
      query["FirewallServiceZones"] = request.firewallServiceZones;
    }

    if (!$dara.isNull(request.firewallSwitch)) {
      query["FirewallSwitch"] = request.firewallSwitch;
    }

    if (!$dara.isNull(request.fwVswitchZoneId)) {
      query["FwVswitchZoneId"] = request.fwVswitchZoneId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.masterVSwitchCidr)) {
      query["MasterVSwitchCidr"] = request.masterVSwitchCidr;
    }

    if (!$dara.isNull(request.masterZoneId)) {
      query["MasterZoneId"] = request.masterZoneId;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.natMode)) {
      query["NatMode"] = request.natMode;
    }

    if (!$dara.isNull(request.natRouteEntryList)) {
      query["NatRouteEntryList"] = request.natRouteEntryList;
    }

    if (!$dara.isNull(request.proxyName)) {
      query["ProxyName"] = request.proxyName;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.ruleClass)) {
      query["RuleClass"] = request.ruleClass;
    }

    if (!$dara.isNull(request.runMode)) {
      query["RunMode"] = request.runMode;
    }

    if (!$dara.isNull(request.standbyVSwitchCidr)) {
      query["StandbyVSwitchCidr"] = request.standbyVSwitchCidr;
    }

    if (!$dara.isNull(request.standbyZoneId)) {
      query["StandbyZoneId"] = request.standbyZoneId;
    }

    if (!$dara.isNull(request.strictMode)) {
      query["StrictMode"] = request.strictMode;
    }

    if (!$dara.isNull(request.threatIntelEnabled)) {
      query["ThreatIntelEnabled"] = request.threatIntelEnabled;
    }

    if (!$dara.isNull(request.virtualPatchEnabled)) {
      query["VirtualPatchEnabled"] = request.virtualPatchEnabled;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vswitchAuto)) {
      query["VswitchAuto"] = request.vswitchAuto;
    }

    if (!$dara.isNull(request.vswitchCidr)) {
      query["VswitchCidr"] = request.vswitchCidr;
    }

    if (!$dara.isNull(request.vswitchId)) {
      query["VswitchId"] = request.vswitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityProxy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityProxyResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityProxyResponse({}));
  }

  /**
   * Creates a NAT firewall.
   * 
   * @param request - CreateSecurityProxyRequest
   * @returns CreateSecurityProxyResponse
   */
  async createSecurityProxy(request: $_model.CreateSecurityProxyRequest): Promise<$_model.CreateSecurityProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityProxyWithOptions(request, runtime);
  }

  /**
   * Creates an SLS log delivery task for Cloud Firewall.
   * 
   * @param request - CreateSlsLogDispatchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSlsLogDispatchResponse
   */
  async createSlsLogDispatchWithOptions(request: $_model.CreateSlsLogDispatchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSlsLogDispatchResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.slsRegionId)) {
      body["SlsRegionId"] = request.slsRegionId;
    }

    if (!$dara.isNull(request.ttl)) {
      body["Ttl"] = request.ttl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSlsLogDispatch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSlsLogDispatchResponse>(await this.callApi(params, req, runtime), new $_model.CreateSlsLogDispatchResponse({}));
  }

  /**
   * Creates an SLS log delivery task for Cloud Firewall.
   * 
   * @param request - CreateSlsLogDispatchRequest
   * @returns CreateSlsLogDispatchResponse
   */
  async createSlsLogDispatch(request: $_model.CreateSlsLogDispatchRequest): Promise<$_model.CreateSlsLogDispatchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSlsLogDispatchWithOptions(request, runtime);
  }

  /**
   * Creates a TLS inspection policy.
   * 
   * @remarks
   * For a TLS inspection policy to take effect, all the following conditions must be met:
   * 1. A TLS inspection scope is configured in the TLS inspection policy. You can call the CreateTlsInspectScope operation to create a TLS inspection scope.
   * 2. Firewall protection is enabled for the source IP addresses in the TLS inspection scope. You can call the PutEnableFwSwitch operation to enable firewall protection.
   * 3. The TLS policy is associated with a Cloud Firewall instance. You can call the CreateTlsInspectAssociation operation to create an association.
   * 4. The TLS inspection policy is enabled. You can call the UpdateTlsInspectRule operation to change the status of the TLS inspection policy.
   * Requirements for the PCA certificate used for TLS inspection:
   * - Supports the RSA encryption algorithm with a key length of 2048 or 4096 bits.
   * - Supports the ECC encryption algorithm with a key length of 256 bits.
   * - Does not support the SM2 encryption algorithm.
   * - Does not support expired certificates.
   * 
   * @param request - CreateTlsInspectRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTlsInspectRuleResponse
   */
  async createTlsInspectRuleWithOptions(request: $_model.CreateTlsInspectRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTlsInspectRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caCertId)) {
      query["CaCertId"] = request.caCertId;
    }

    if (!$dara.isNull(request.certVerifyMode)) {
      query["CertVerifyMode"] = request.certVerifyMode;
    }

    if (!$dara.isNull(request.domainMatchMode)) {
      query["DomainMatchMode"] = request.domainMatchMode;
    }

    if (!$dara.isNull(request.domains)) {
      query["Domains"] = request.domains;
    }

    if (!$dara.isNull(request.echAction)) {
      query["EchAction"] = request.echAction;
    }

    if (!$dara.isNull(request.excludeBuiltInDomains)) {
      query["ExcludeBuiltInDomains"] = request.excludeBuiltInDomains;
    }

    if (!$dara.isNull(request.handshakeFailBypassTtl)) {
      query["HandshakeFailBypassTtl"] = request.handshakeFailBypassTtl;
    }

    if (!$dara.isNull(request.handshakeFailPolicy)) {
      query["HandshakeFailPolicy"] = request.handshakeFailPolicy;
    }

    if (!$dara.isNull(request.inspectMode)) {
      query["InspectMode"] = request.inspectMode;
    }

    if (!$dara.isNull(request.sniVerifyMode)) {
      query["SniVerifyMode"] = request.sniVerifyMode;
    }

    if (!$dara.isNull(request.tlsInspectRuleDescription)) {
      query["TlsInspectRuleDescription"] = request.tlsInspectRuleDescription;
    }

    if (!$dara.isNull(request.tlsInspectRuleName)) {
      query["TlsInspectRuleName"] = request.tlsInspectRuleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTlsInspectRule",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTlsInspectRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateTlsInspectRuleResponse({}));
  }

  /**
   * Creates a TLS inspection policy.
   * 
   * @remarks
   * For a TLS inspection policy to take effect, all the following conditions must be met:
   * 1. A TLS inspection scope is configured in the TLS inspection policy. You can call the CreateTlsInspectScope operation to create a TLS inspection scope.
   * 2. Firewall protection is enabled for the source IP addresses in the TLS inspection scope. You can call the PutEnableFwSwitch operation to enable firewall protection.
   * 3. The TLS policy is associated with a Cloud Firewall instance. You can call the CreateTlsInspectAssociation operation to create an association.
   * 4. The TLS inspection policy is enabled. You can call the UpdateTlsInspectRule operation to change the status of the TLS inspection policy.
   * Requirements for the PCA certificate used for TLS inspection:
   * - Supports the RSA encryption algorithm with a key length of 2048 or 4096 bits.
   * - Supports the ECC encryption algorithm with a key length of 256 bits.
   * - Does not support the SM2 encryption algorithm.
   * - Does not support expired certificates.
   * 
   * @param request - CreateTlsInspectRuleRequest
   * @returns CreateTlsInspectRuleResponse
   */
  async createTlsInspectRule(request: $_model.CreateTlsInspectRuleRequest): Promise<$_model.CreateTlsInspectRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTlsInspectRuleWithOptions(request, runtime);
  }

  /**
   * Creates a VPC firewall for a transit router. Before you begin: (1) Purchase Cloud Firewall. (2) A CEN instance is created and an Enterprise Edition forward routing transit router is enabled. (3) The synchronization of the TR to Cloud Firewall is complete.
   * 
   * @remarks
   * Creates a virtual private cloud (VPC) firewall for an Enterprise Edition transit router (TR). Before calling this operation, you must create a CEN instance and an Enterprise Edition transit router in the CEN console, and synchronize the transit router to Cloud Firewall. Then, call this operation by using the CenId, TransitRouterId, RegionNo, and RouteMode parameters.
   * 
   * @param request - CreateTrFirewallV2Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTrFirewallV2Response
   */
  async createTrFirewallV2WithOptions(request: $_model.CreateTrFirewallV2Request, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTrFirewallV2Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.firewallAttachmentZone)) {
      query["FirewallAttachmentZone"] = request.firewallAttachmentZone;
    }

    if (!$dara.isNull(request.firewallDescription)) {
      query["FirewallDescription"] = request.firewallDescription;
    }

    if (!$dara.isNull(request.firewallName)) {
      query["FirewallName"] = request.firewallName;
    }

    if (!$dara.isNull(request.firewallServiceMode)) {
      query["FirewallServiceMode"] = request.firewallServiceMode;
    }

    if (!$dara.isNull(request.firewallServiceZones)) {
      query["FirewallServiceZones"] = request.firewallServiceZones;
    }

    if (!$dara.isNull(request.firewallSubnetCidr)) {
      query["FirewallSubnetCidr"] = request.firewallSubnetCidr;
    }

    if (!$dara.isNull(request.firewallVpcCidr)) {
      query["FirewallVpcCidr"] = request.firewallVpcCidr;
    }

    if (!$dara.isNull(request.firewallVpcId)) {
      query["FirewallVpcId"] = request.firewallVpcId;
    }

    if (!$dara.isNull(request.firewallVswitchId)) {
      query["FirewallVswitchId"] = request.firewallVswitchId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.routeMode)) {
      query["RouteMode"] = request.routeMode;
    }

    if (!$dara.isNull(request.trAttachmentMasterCidr)) {
      query["TrAttachmentMasterCidr"] = request.trAttachmentMasterCidr;
    }

    if (!$dara.isNull(request.trAttachmentMasterZone)) {
      query["TrAttachmentMasterZone"] = request.trAttachmentMasterZone;
    }

    if (!$dara.isNull(request.trAttachmentSlaveCidr)) {
      query["TrAttachmentSlaveCidr"] = request.trAttachmentSlaveCidr;
    }

    if (!$dara.isNull(request.trAttachmentSlaveZone)) {
      query["TrAttachmentSlaveZone"] = request.trAttachmentSlaveZone;
    }

    if (!$dara.isNull(request.trAttachmentZones)) {
      query["TrAttachmentZones"] = request.trAttachmentZones;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTrFirewallV2",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTrFirewallV2Response>(await this.callApi(params, req, runtime), new $_model.CreateTrFirewallV2Response({}));
  }

  /**
   * Creates a VPC firewall for a transit router. Before you begin: (1) Purchase Cloud Firewall. (2) A CEN instance is created and an Enterprise Edition forward routing transit router is enabled. (3) The synchronization of the TR to Cloud Firewall is complete.
   * 
   * @remarks
   * Creates a virtual private cloud (VPC) firewall for an Enterprise Edition transit router (TR). Before calling this operation, you must create a CEN instance and an Enterprise Edition transit router in the CEN console, and synchronize the transit router to Cloud Firewall. Then, call this operation by using the CenId, TransitRouterId, RegionNo, and RouteMode parameters.
   * 
   * @param request - CreateTrFirewallV2Request
   * @returns CreateTrFirewallV2Response
   */
  async createTrFirewallV2(request: $_model.CreateTrFirewallV2Request): Promise<$_model.CreateTrFirewallV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTrFirewallV2WithOptions(request, runtime);
  }

  /**
   * Creates a routing rule for a VPC firewall for a transit router. Prerequisites: Activate Cloud Firewall > Create a CEN instance > Create an Enterprise Edition transit router > Add the VPC to the transit router route table > Call CreateTrFirewallV2 to create a VPC firewall for a transit router.
   * 
   * @param tmpReq - CreateTrFirewallV2RoutePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTrFirewallV2RoutePolicyResponse
   */
  async createTrFirewallV2RoutePolicyWithOptions(tmpReq: $_model.CreateTrFirewallV2RoutePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTrFirewallV2RoutePolicyResponse> {
    tmpReq.validate();
    let request = new $_model.CreateTrFirewallV2RoutePolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destCandidateList)) {
      request.destCandidateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destCandidateList, "DestCandidateList", "json");
    }

    if (!$dara.isNull(tmpReq.srcCandidateList)) {
      request.srcCandidateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.srcCandidateList, "SrcCandidateList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.destCandidateListShrink)) {
      query["DestCandidateList"] = request.destCandidateListShrink;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.policyDescription)) {
      query["PolicyDescription"] = request.policyDescription;
    }

    if (!$dara.isNull(request.policyName)) {
      query["PolicyName"] = request.policyName;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.srcCandidateListShrink)) {
      query["SrcCandidateList"] = request.srcCandidateListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTrFirewallV2RoutePolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTrFirewallV2RoutePolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateTrFirewallV2RoutePolicyResponse({}));
  }

  /**
   * Creates a routing rule for a VPC firewall for a transit router. Prerequisites: Activate Cloud Firewall > Create a CEN instance > Create an Enterprise Edition transit router > Add the VPC to the transit router route table > Call CreateTrFirewallV2 to create a VPC firewall for a transit router.
   * 
   * @param request - CreateTrFirewallV2RoutePolicyRequest
   * @returns CreateTrFirewallV2RoutePolicyResponse
   */
  async createTrFirewallV2RoutePolicy(request: $_model.CreateTrFirewallV2RoutePolicyRequest): Promise<$_model.CreateTrFirewallV2RoutePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTrFirewallV2RoutePolicyWithOptions(request, runtime);
  }

  /**
   * Creates virtual private cloud (VPC) firewalls at the border to protect mutual access traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC. You do not need to create a VPC specifically for this.
   * 
   * @remarks
   * This operation is typically used to create virtual private cloud (VPC) firewalls at the border for VPC-connected instances in a CEN. The virtual private cloud (VPC) firewalls protect mutual access traffic between network instances (including VPCs, VBRs, and CCNs) in the CEN and a specified VPC. It does not protect mutual access traffic between VBRs, between CCNs, or between a VBR and a CCN. Prerequisites: (1) Invoke the CreateCen operation to create a CEN. (2) Create a VPC (at least two VPCs are required). (3) Invoke the AttachCenChildInstance operation to associate the VPCs with the CEN. (4) The CEN has no conflicting route maps or transit router (TR) routing. For more information, see [Limits on virtual private cloud (VPC) firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you exceed the limit, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - CreateVpcFirewallCenConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallCenConfigureResponse
   */
  async createVpcFirewallCenConfigureWithOptions(request: $_model.CreateVpcFirewallCenConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallCenConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.firewallSwitch)) {
      query["FirewallSwitch"] = request.firewallSwitch;
    }

    if (!$dara.isNull(request.firewallVSwitchCidrBlock)) {
      query["FirewallVSwitchCidrBlock"] = request.firewallVSwitchCidrBlock;
    }

    if (!$dara.isNull(request.firewallVSwitchZoneId)) {
      query["FirewallVSwitchZoneId"] = request.firewallVSwitchZoneId;
    }

    if (!$dara.isNull(request.firewallVpcCidrBlock)) {
      query["FirewallVpcCidrBlock"] = request.firewallVpcCidrBlock;
    }

    if (!$dara.isNull(request.firewallVpcStandbyZoneId)) {
      query["FirewallVpcStandbyZoneId"] = request.firewallVpcStandbyZoneId;
    }

    if (!$dara.isNull(request.firewallVpcZoneId)) {
      query["FirewallVpcZoneId"] = request.firewallVpcZoneId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.networkInstanceId)) {
      query["NetworkInstanceId"] = request.networkInstanceId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    if (!$dara.isNull(request.vpcRegion)) {
      query["VpcRegion"] = request.vpcRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallCenConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallCenConfigureResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallCenConfigureResponse({}));
  }

  /**
   * Creates virtual private cloud (VPC) firewalls at the border to protect mutual access traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC. You do not need to create a VPC specifically for this.
   * 
   * @remarks
   * This operation is typically used to create virtual private cloud (VPC) firewalls at the border for VPC-connected instances in a CEN. The virtual private cloud (VPC) firewalls protect mutual access traffic between network instances (including VPCs, VBRs, and CCNs) in the CEN and a specified VPC. It does not protect mutual access traffic between VBRs, between CCNs, or between a VBR and a CCN. Prerequisites: (1) Invoke the CreateCen operation to create a CEN. (2) Create a VPC (at least two VPCs are required). (3) Invoke the AttachCenChildInstance operation to associate the VPCs with the CEN. (4) The CEN has no conflicting route maps or transit router (TR) routing. For more information, see [Limits on virtual private cloud (VPC) firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you exceed the limit, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - CreateVpcFirewallCenConfigureRequest
   * @returns CreateVpcFirewallCenConfigureResponse
   */
  async createVpcFirewallCenConfigure(request: $_model.CreateVpcFirewallCenConfigureRequest): Promise<$_model.CreateVpcFirewallCenConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallCenConfigureWithOptions(request, runtime);
  }

  /**
   * Creates a manual configuration to create a VPC firewall.
   * 
   * @remarks
   * This operation is typically used to create a VPC firewall for VPC-connected instances in a Cloud Enterprise Network (CEN). The VPC firewall protects the traffic between network instances in the CEN and the specified VPC. The network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Networks (CCNs). The VPC firewall does not protect the traffic between VBRs, between CCNs, or between a VBR and a CCN. For more information, see [Limits on VPC firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @deprecated OpenAPI CreateVpcFirewallCenManualConfigure is deprecated
   * 
   * @param request - CreateVpcFirewallCenManualConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallCenManualConfigureResponse
   */
  async createVpcFirewallCenManualConfigureWithOptions(request: $_model.CreateVpcFirewallCenManualConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallCenManualConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallCenManualConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallCenManualConfigureResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallCenManualConfigureResponse({}));
  }

  /**
   * Creates a manual configuration to create a VPC firewall.
   * 
   * @remarks
   * This operation is typically used to create a VPC firewall for VPC-connected instances in a Cloud Enterprise Network (CEN). The VPC firewall protects the traffic between network instances in the CEN and the specified VPC. The network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Networks (CCNs). The VPC firewall does not protect the traffic between VBRs, between CCNs, or between a VBR and a CCN. For more information, see [Limits on VPC firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @deprecated OpenAPI CreateVpcFirewallCenManualConfigure is deprecated
   * 
   * @param request - CreateVpcFirewallCenManualConfigureRequest
   * @returns CreateVpcFirewallCenManualConfigureResponse
   */
  // Deprecated
  async createVpcFirewallCenManualConfigure(request: $_model.CreateVpcFirewallCenManualConfigureRequest): Promise<$_model.CreateVpcFirewallCenManualConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallCenManualConfigureWithOptions(request, runtime);
  }

  /**
   * Creates a virtual private cloud (VPC) firewall that protects traffic between two VPCs connected through Express Connect.
   * 
   * @remarks
   * This operation is used to create a VPC firewall. This virtual private cloud (VPC) firewall protects traffic between two VPCs connected through Express Connect. This VPC firewall does not support protection for cross-region traffic, cross-account traffic, or traffic between a VPC and a virtual border router (VBR). For more information, see [VPC firewall limits](https://help.aliyun.com/document_detail/172295.html).
   * ### Rate limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API invocations are throttled, which may affect your business. Manage your invocations appropriately.
   * 
   * @param request - CreateVpcFirewallConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallConfigureResponse
   */
  async createVpcFirewallConfigureWithOptions(request: $_model.CreateVpcFirewallConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallSwitch)) {
      query["FirewallSwitch"] = request.firewallSwitch;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.localVpcCidrTableList)) {
      query["LocalVpcCidrTableList"] = request.localVpcCidrTableList;
    }

    if (!$dara.isNull(request.localVpcId)) {
      query["LocalVpcId"] = request.localVpcId;
    }

    if (!$dara.isNull(request.localVpcRegion)) {
      query["LocalVpcRegion"] = request.localVpcRegion;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.peerVpcCidrTableList)) {
      query["PeerVpcCidrTableList"] = request.peerVpcCidrTableList;
    }

    if (!$dara.isNull(request.peerVpcId)) {
      query["PeerVpcId"] = request.peerVpcId;
    }

    if (!$dara.isNull(request.peerVpcRegion)) {
      query["PeerVpcRegion"] = request.peerVpcRegion;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallConfigureResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallConfigureResponse({}));
  }

  /**
   * Creates a virtual private cloud (VPC) firewall that protects traffic between two VPCs connected through Express Connect.
   * 
   * @remarks
   * This operation is used to create a VPC firewall. This virtual private cloud (VPC) firewall protects traffic between two VPCs connected through Express Connect. This VPC firewall does not support protection for cross-region traffic, cross-account traffic, or traffic between a VPC and a virtual border router (VBR). For more information, see [VPC firewall limits](https://help.aliyun.com/document_detail/172295.html).
   * ### Rate limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API invocations are throttled, which may affect your business. Manage your invocations appropriately.
   * 
   * @param request - CreateVpcFirewallConfigureRequest
   * @returns CreateVpcFirewallConfigureResponse
   */
  async createVpcFirewallConfigure(request: $_model.CreateVpcFirewallConfigureRequest): Promise<$_model.CreateVpcFirewallConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallConfigureWithOptions(request, runtime);
  }

  /**
   * Adds an access control policy to a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is used to add an access control policy to a specified virtual private cloud (VPC) firewall policy group. Different access control policies are used when a VPC firewall protects traffic between two VPCs connected through a Cloud Enterprise Network (CEN) instance or traffic between two VPCs connected through an Express Connect circuit.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls exceeds the limit, throttling is triggered, which may affect your business. Invoke this operation as appropriate.
   * 
   * @param request - CreateVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallControlPolicyResponse
   */
  async createVpcFirewallControlPolicyWithOptions(request: $_model.CreateVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Adds an access control policy to a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is used to add an access control policy to a specified virtual private cloud (VPC) firewall policy group. Different access control policies are used when a VPC firewall protects traffic between two VPCs connected through a Cloud Enterprise Network (CEN) instance or traffic between two VPCs connected through an Express Connect circuit.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls exceeds the limit, throttling is triggered, which may affect your business. Invoke this operation as appropriate.
   * 
   * @param request - CreateVpcFirewallControlPolicyRequest
   * @returns CreateVpcFirewallControlPolicyResponse
   */
  async createVpcFirewallControlPolicy(request: $_model.CreateVpcFirewallControlPolicyRequest): Promise<$_model.CreateVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a prerequisite task for enabling a VPC firewall.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic passing through a NAT firewall.
   * 
   * @param request - CreateVpcFirewallPrecheckRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallPrecheckResponse
   */
  async createVpcFirewallPrecheckWithOptions(request: $_model.CreateVpcFirewallPrecheckRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallPrecheckResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.networkInstanceType)) {
      query["NetworkInstanceType"] = request.networkInstanceType;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallPrecheck",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallPrecheckResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallPrecheckResponse({}));
  }

  /**
   * Creates a prerequisite task for enabling a VPC firewall.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic passing through a NAT firewall.
   * 
   * @param request - CreateVpcFirewallPrecheckRequest
   * @returns CreateVpcFirewallPrecheckResponse
   */
  async createVpcFirewallPrecheck(request: $_model.CreateVpcFirewallPrecheckRequest): Promise<$_model.CreateVpcFirewallPrecheckResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallPrecheckWithOptions(request, runtime);
  }

  /**
   * Creates a VPC firewall asset synchronization task.
   * 
   * @remarks
   * This operation is typically used to create a VPC firewall. The VPC firewall protects traffic between two VPCs that are connected by using Express Connect. The VPC firewall does not support protecting cross-region or cross-account traffic between VPCs, or traffic between a VPC and a virtual border router (VBR). For more information, see [Limits on VPC firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ### QPS limit
   * The QPS limit on this operation is 10 queries per second per account. API calls that exceed this limit are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - CreateVpcFirewallTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVpcFirewallTaskResponse
   */
  async createVpcFirewallTaskWithOptions(request: $_model.CreateVpcFirewallTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVpcFirewallTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.taskAction)) {
      query["TaskAction"] = request.taskAction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVpcFirewallTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVpcFirewallTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVpcFirewallTaskResponse({}));
  }

  /**
   * Creates a VPC firewall asset synchronization task.
   * 
   * @remarks
   * This operation is typically used to create a VPC firewall. The VPC firewall protects traffic between two VPCs that are connected by using Express Connect. The VPC firewall does not support protecting cross-region or cross-account traffic between VPCs, or traffic between a VPC and a virtual border router (VBR). For more information, see [Limits on VPC firewalls](https://help.aliyun.com/document_detail/172295.html).
   * ### QPS limit
   * The QPS limit on this operation is 10 queries per second per account. API calls that exceed this limit are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - CreateVpcFirewallTaskRequest
   * @returns CreateVpcFirewallTaskResponse
   */
  async createVpcFirewallTask(request: $_model.CreateVpcFirewallTaskRequest): Promise<$_model.CreateVpcFirewallTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVpcFirewallTaskWithOptions(request, runtime);
  }

  /**
   * Creates web filtering rules in batches under a specified web filtering template. A maximum of 100 rules can be created at a time, and the total number of rules in the template after creation must not exceed 100.
   * 
   * @param tmpReq - CreateWebFilterRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWebFilterRulesResponse
   */
  async createWebFilterRulesWithOptions(tmpReq: $_model.CreateWebFilterRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWebFilterRulesResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWebFilterRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rules)) {
      request.rulesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rules, "Rules", "json");
    }

    let query = { };
    if (!$dara.isNull(request.rulesShrink)) {
      query["Rules"] = request.rulesShrink;
    }

    if (!$dara.isNull(request.webFilterTemplateId)) {
      query["WebFilterTemplateId"] = request.webFilterTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWebFilterRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWebFilterRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreateWebFilterRulesResponse({}));
  }

  /**
   * Creates web filtering rules in batches under a specified web filtering template. A maximum of 100 rules can be created at a time, and the total number of rules in the template after creation must not exceed 100.
   * 
   * @param request - CreateWebFilterRulesRequest
   * @returns CreateWebFilterRulesResponse
   */
  async createWebFilterRules(request: $_model.CreateWebFilterRulesRequest): Promise<$_model.CreateWebFilterRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWebFilterRulesWithOptions(request, runtime);
  }

  /**
   * Creates a web filtering template. The template is at the user granularity and can be referenced by access control policies of Internet, NAT, and virtual private cloud (VPC) firewalls. Web filtering rules can be added to the template. Before creating a template, ensure that the web filtering feature is enabled and the number of templates does not exceed the instance quota.
   * 
   * @param request - CreateWebFilterTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWebFilterTemplateResponse
   */
  async createWebFilterTemplateWithOptions(request: $_model.CreateWebFilterTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWebFilterTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWebFilterTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWebFilterTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateWebFilterTemplateResponse({}));
  }

  /**
   * Creates a web filtering template. The template is at the user granularity and can be referenced by access control policies of Internet, NAT, and virtual private cloud (VPC) firewalls. Web filtering rules can be added to the template. Before creating a template, ensure that the web filtering feature is enabled and the number of templates does not exceed the instance quota.
   * 
   * @param request - CreateWebFilterTemplateRequest
   * @returns CreateWebFilterTemplateResponse
   */
  async createWebFilterTemplate(request: $_model.CreateWebFilterTemplateRequest): Promise<$_model.CreateWebFilterTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWebFilterTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes an ACK cluster connector.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DeleteAckClusterConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAckClusterConnectorResponse
   */
  async deleteAckClusterConnectorWithOptions(request: $_model.DeleteAckClusterConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAckClusterConnectorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAckClusterConnector",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAckClusterConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAckClusterConnectorResponse({}));
  }

  /**
   * Deletes an ACK cluster connector.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DeleteAckClusterConnectorRequest
   * @returns DeleteAckClusterConnectorResponse
   */
  async deleteAckClusterConnector(request: $_model.DeleteAckClusterConnectorRequest): Promise<$_model.DeleteAckClusterConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAckClusterConnectorWithOptions(request, runtime);
  }

  /**
   * Deletes an ACL backup.
   * 
   * @remarks
   * This operation is typically used to delete address books in access control.
   * ## Rate limits
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DeleteAclBackupDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAclBackupDataResponse
   */
  async deleteAclBackupDataWithOptions(request: $_model.DeleteAclBackupDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAclBackupDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backUpTime)) {
      query["BackUpTime"] = request.backUpTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAclBackupData",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAclBackupDataResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAclBackupDataResponse({}));
  }

  /**
   * Deletes an ACL backup.
   * 
   * @remarks
   * This operation is typically used to delete address books in access control.
   * ## Rate limits
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DeleteAclBackupDataRequest
   * @returns DeleteAclBackupDataResponse
   */
  async deleteAclBackupData(request: $_model.DeleteAclBackupDataRequest): Promise<$_model.DeleteAclBackupDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAclBackupDataWithOptions(request, runtime);
  }

  /**
   * Deletes an address book.
   * 
   * @remarks
   * This operation is used to delete an address book from access control.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DeleteAddressBookRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAddressBookResponse
   */
  async deleteAddressBookWithOptions(request: $_model.DeleteAddressBookRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAddressBookResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupUuid)) {
      query["GroupUuid"] = request.groupUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAddressBook",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAddressBookResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAddressBookResponse({}));
  }

  /**
   * Deletes an address book.
   * 
   * @remarks
   * This operation is used to delete an address book from access control.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DeleteAddressBookRequest
   * @returns DeleteAddressBookResponse
   */
  async deleteAddressBook(request: $_model.DeleteAddressBookRequest): Promise<$_model.DeleteAddressBookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAddressBookWithOptions(request, runtime);
  }

  /**
   * Deletes custom application rules in batches. You can delete up to 100 rules in a single request. This operation is idempotent. If none of the specified rule IDs exist, the operation still returns a success response.
   * 
   * @param tmpReq - DeleteApplicationCustomRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApplicationCustomRulesResponse
   */
  async deleteApplicationCustomRulesWithOptions(tmpReq: $_model.DeleteApplicationCustomRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApplicationCustomRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteApplicationCustomRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applicationCustomRuleIds)) {
      request.applicationCustomRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applicationCustomRuleIds, "ApplicationCustomRuleIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.applicationCustomRuleIdsShrink)) {
      query["ApplicationCustomRuleIds"] = request.applicationCustomRuleIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApplicationCustomRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApplicationCustomRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApplicationCustomRulesResponse({}));
  }

  /**
   * Deletes custom application rules in batches. You can delete up to 100 rules in a single request. This operation is idempotent. If none of the specified rule IDs exist, the operation still returns a success response.
   * 
   * @param request - DeleteApplicationCustomRulesRequest
   * @returns DeleteApplicationCustomRulesResponse
   */
  async deleteApplicationCustomRules(request: $_model.DeleteApplicationCustomRulesRequest): Promise<$_model.DeleteApplicationCustomRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteApplicationCustomRulesWithOptions(request, runtime);
  }

  /**
   * Deletes an application program template. You cannot delete a template if it contains custom application program rules or is referenced by an access control policy.
   * 
   * @param request - DeleteApplicationTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApplicationTemplateResponse
   */
  async deleteApplicationTemplateWithOptions(request: $_model.DeleteApplicationTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApplicationTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationTemplateId)) {
      query["ApplicationTemplateId"] = request.applicationTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApplicationTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApplicationTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApplicationTemplateResponse({}));
  }

  /**
   * Deletes an application program template. You cannot delete a template if it contains custom application program rules or is referenced by an access control policy.
   * 
   * @param request - DeleteApplicationTemplateRequest
   * @returns DeleteApplicationTemplateResponse
   */
  async deleteApplicationTemplate(request: $_model.DeleteApplicationTemplateRequest): Promise<$_model.DeleteApplicationTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteApplicationTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes an access control policy.
   * 
   * @remarks
   * This operation is typically used to delete an access control policy whose traffic direction is inbound or outbound.
   * ## QPS limit
   * The QPS limit for a single user is 10 requests per second. If the limit is exceeded, API requests are throttled, which may affect your business. Invoke this operation at a reasonable rate.
   * 
   * @param request - DeleteControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteControlPolicyResponse
   */
  async deleteControlPolicyWithOptions(request: $_model.DeleteControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteControlPolicyResponse({}));
  }

  /**
   * Deletes an access control policy.
   * 
   * @remarks
   * This operation is typically used to delete an access control policy whose traffic direction is inbound or outbound.
   * ## QPS limit
   * The QPS limit for a single user is 10 requests per second. If the limit is exceeded, API requests are throttled, which may affect your business. Invoke this operation at a reasonable rate.
   * 
   * @param request - DeleteControlPolicyRequest
   * @returns DeleteControlPolicyResponse
   */
  async deleteControlPolicy(request: $_model.DeleteControlPolicyRequest): Promise<$_model.DeleteControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteControlPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes an access control policy template.
   * 
   * @param request - DeleteControlPolicyTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteControlPolicyTemplateResponse
   */
  async deleteControlPolicyTemplateWithOptions(request: $_model.DeleteControlPolicyTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteControlPolicyTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteControlPolicyTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteControlPolicyTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteControlPolicyTemplateResponse({}));
  }

  /**
   * Deletes an access control policy template.
   * 
   * @param request - DeleteControlPolicyTemplateRequest
   * @returns DeleteControlPolicyTemplateResponse
   */
  async deleteControlPolicyTemplate(request: $_model.DeleteControlPolicyTemplateRequest): Promise<$_model.DeleteControlPolicyTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteControlPolicyTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a DNS firewall rule.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic that passes through a NAT firewall.
   * 
   * @param request - DeleteDnsFirewallPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDnsFirewallPolicyResponse
   */
  async deleteDnsFirewallPolicyWithOptions(request: $_model.DeleteDnsFirewallPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDnsFirewallPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDnsFirewallPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDnsFirewallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDnsFirewallPolicyResponse({}));
  }

  /**
   * Deletes a DNS firewall rule.
   * 
   * @remarks
   * Creates a policy to allow, deny, or monitor traffic that passes through a NAT firewall.
   * 
   * @param request - DeleteDnsFirewallPolicyRequest
   * @returns DeleteDnsFirewallPolicyResponse
   */
  async deleteDnsFirewallPolicy(request: $_model.DeleteDnsFirewallPolicyRequest): Promise<$_model.DeleteDnsFirewallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDnsFirewallPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes a file download task.
   * 
   * @remarks
   * Calling this operation immediately deletes the file download task and the downloaded file.
   * >Danger: The delete operation deletes the corresponding task and file. **The file can no longer be downloaded by using the existing download link. This operation is irreversible. Proceed with caution.**.
   * 
   * @param request - DeleteDownloadTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDownloadTaskResponse
   */
  async deleteDownloadTaskWithOptions(request: $_model.DeleteDownloadTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDownloadTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDownloadTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDownloadTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDownloadTaskResponse({}));
  }

  /**
   * Deletes a file download task.
   * 
   * @remarks
   * Calling this operation immediately deletes the file download task and the downloaded file.
   * >Danger: The delete operation deletes the corresponding task and file. **The file can no longer be downloaded by using the existing download link. This operation is irreversible. Proceed with caution.**.
   * 
   * @param request - DeleteDownloadTaskRequest
   * @returns DeleteDownloadTaskResponse
   */
  async deleteDownloadTask(request: $_model.DeleteDownloadTaskRequest): Promise<$_model.DeleteDownloadTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDownloadTaskWithOptions(request, runtime);
  }

  /**
   * Deletes a routing policy for a VPC firewall for a transit router.
   * 
   * @param request - DeleteFirewallV2RoutePoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFirewallV2RoutePoliciesResponse
   */
  async deleteFirewallV2RoutePoliciesWithOptions(request: $_model.DeleteFirewallV2RoutePoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFirewallV2RoutePoliciesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicyId)) {
      query["TrFirewallRoutePolicyId"] = request.trFirewallRoutePolicyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFirewallV2RoutePolicies",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFirewallV2RoutePoliciesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFirewallV2RoutePoliciesResponse({}));
  }

  /**
   * Deletes a routing policy for a VPC firewall for a transit router.
   * 
   * @param request - DeleteFirewallV2RoutePoliciesRequest
   * @returns DeleteFirewallV2RoutePoliciesResponse
   */
  async deleteFirewallV2RoutePolicies(request: $_model.DeleteFirewallV2RoutePoliciesRequest): Promise<$_model.DeleteFirewallV2RoutePoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteFirewallV2RoutePoliciesWithOptions(request, runtime);
  }

  /**
   * Deletes Cloud Firewall member accounts.
   * 
   * @remarks
   * You can call the DeleteInstanceMembers operation to delete up to 20 Cloud Firewall member accounts at a time. Separate multiple member account UIDs with commas (,). After a member account is deleted, Cloud Firewall cannot access the cloud resources of the deleted member account. Proceed with caution. Before deleting member accounts, call the [DescribeInstanceMembers](https://help.aliyun.com/document_detail/271704.html) operation to obtain the information about Cloud Firewall member accounts.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DeleteInstanceMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceMembersResponse
   */
  async deleteInstanceMembersWithOptions(request: $_model.DeleteInstanceMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.memberUids)) {
      query["MemberUids"] = request.memberUids;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstanceMembers",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceMembersResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceMembersResponse({}));
  }

  /**
   * Deletes Cloud Firewall member accounts.
   * 
   * @remarks
   * You can call the DeleteInstanceMembers operation to delete up to 20 Cloud Firewall member accounts at a time. Separate multiple member account UIDs with commas (,). After a member account is deleted, Cloud Firewall cannot access the cloud resources of the deleted member account. Proceed with caution. Before deleting member accounts, call the [DescribeInstanceMembers](https://help.aliyun.com/document_detail/271704.html) operation to obtain the information about Cloud Firewall member accounts.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DeleteInstanceMembersRequest
   * @returns DeleteInstanceMembersResponse
   */
  async deleteInstanceMembers(request: $_model.DeleteInstanceMembersRequest): Promise<$_model.DeleteInstanceMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInstanceMembersWithOptions(request, runtime);
  }

  /**
   * Creates IPS private network association information.
   * 
   * @param request - DeleteIpsPrivateAssocRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpsPrivateAssocResponse
   */
  async deleteIpsPrivateAssocWithOptions(request: $_model.DeleteIpsPrivateAssocRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpsPrivateAssocResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpsPrivateAssoc",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpsPrivateAssocResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpsPrivateAssocResponse({}));
  }

  /**
   * Creates IPS private network association information.
   * 
   * @param request - DeleteIpsPrivateAssocRequest
   * @returns DeleteIpsPrivateAssocResponse
   */
  async deleteIpsPrivateAssoc(request: $_model.DeleteIpsPrivateAssocRequest): Promise<$_model.DeleteIpsPrivateAssocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpsPrivateAssocWithOptions(request, runtime);
  }

  /**
   * Deletes a NAT firewall access control policy.
   * 
   * @remarks
   * This operation is used to delete an access control policy for outbound traffic of a NAT firewall.
   * 
   * @param request - DeleteNatFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNatFirewallControlPolicyResponse
   */
  async deleteNatFirewallControlPolicyWithOptions(request: $_model.DeleteNatFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNatFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNatFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNatFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNatFirewallControlPolicyResponse({}));
  }

  /**
   * Deletes a NAT firewall access control policy.
   * 
   * @remarks
   * This operation is used to delete an access control policy for outbound traffic of a NAT firewall.
   * 
   * @param request - DeleteNatFirewallControlPolicyRequest
   * @returns DeleteNatFirewallControlPolicyResponse
   */
  async deleteNatFirewallControlPolicy(request: $_model.DeleteNatFirewallControlPolicyRequest): Promise<$_model.DeleteNatFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNatFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes a batch of NAT firewall policies.
   * 
   * @param request - DeleteNatFirewallControlPolicyBatchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNatFirewallControlPolicyBatchResponse
   */
  async deleteNatFirewallControlPolicyBatchWithOptions(request: $_model.DeleteNatFirewallControlPolicyBatchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNatFirewallControlPolicyBatchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuidList)) {
      query["AclUuidList"] = request.aclUuidList;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNatFirewallControlPolicyBatch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNatFirewallControlPolicyBatchResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNatFirewallControlPolicyBatchResponse({}));
  }

  /**
   * Deletes a batch of NAT firewall policies.
   * 
   * @param request - DeleteNatFirewallControlPolicyBatchRequest
   * @returns DeleteNatFirewallControlPolicyBatchResponse
   */
  async deleteNatFirewallControlPolicyBatch(request: $_model.DeleteNatFirewallControlPolicyBatchRequest): Promise<$_model.DeleteNatFirewallControlPolicyBatchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNatFirewallControlPolicyBatchWithOptions(request, runtime);
  }

  /**
   * Clears private DNS domain names.
   * 
   * @remarks
   * This API operation is typically used to retrieve the DNS resolution results of a domain name. Currently, resolution results can only be retrieved from Alibaba Cloud DNS. To retrieve the resolution results, the domain name to be queried must use Alibaba Cloud DNS.
   * ## QPS limits
   * The QPS limit per user for this API operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DeletePrivateDnsAllDomainNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateDnsAllDomainNameResponse
   */
  async deletePrivateDnsAllDomainNameWithOptions(request: $_model.DeletePrivateDnsAllDomainNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateDnsAllDomainNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceId)) {
      query["AccessInstanceId"] = request.accessInstanceId;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateDnsAllDomainName",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateDnsAllDomainNameResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateDnsAllDomainNameResponse({}));
  }

  /**
   * Clears private DNS domain names.
   * 
   * @remarks
   * This API operation is typically used to retrieve the DNS resolution results of a domain name. Currently, resolution results can only be retrieved from Alibaba Cloud DNS. To retrieve the resolution results, the domain name to be queried must use Alibaba Cloud DNS.
   * ## QPS limits
   * The QPS limit per user for this API operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DeletePrivateDnsAllDomainNameRequest
   * @returns DeletePrivateDnsAllDomainNameResponse
   */
  async deletePrivateDnsAllDomainName(request: $_model.DeletePrivateDnsAllDomainNameRequest): Promise<$_model.DeletePrivateDnsAllDomainNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateDnsAllDomainNameWithOptions(request, runtime);
  }

  /**
   * Deletes a private DNS domain name.
   * 
   * @remarks
   * Deletes a domain name that requires private DNS resolution.
   * 
   * @param request - DeletePrivateDnsDomainNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateDnsDomainNameResponse
   */
  async deletePrivateDnsDomainNameWithOptions(request: $_model.DeletePrivateDnsDomainNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateDnsDomainNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceId)) {
      query["AccessInstanceId"] = request.accessInstanceId;
    }

    if (!$dara.isNull(request.domainNameList)) {
      query["DomainNameList"] = request.domainNameList;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateDnsDomainName",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateDnsDomainNameResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateDnsDomainNameResponse({}));
  }

  /**
   * Deletes a private DNS domain name.
   * 
   * @remarks
   * Deletes a domain name that requires private DNS resolution.
   * 
   * @param request - DeletePrivateDnsDomainNameRequest
   * @returns DeletePrivateDnsDomainNameResponse
   */
  async deletePrivateDnsDomainName(request: $_model.DeletePrivateDnsDomainNameRequest): Promise<$_model.DeletePrivateDnsDomainNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateDnsDomainNameWithOptions(request, runtime);
  }

  /**
   * Deletes a private DNS endpoint.
   * 
   * @remarks
   * Deletes a specified private DNS endpoint.
   * Specify the private DNS endpoint to delete by using AccessInstanceId and the region where the endpoint resides by using RegionNo.
   * 
   * @param request - DeletePrivateDnsEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateDnsEndpointResponse
   */
  async deletePrivateDnsEndpointWithOptions(request: $_model.DeletePrivateDnsEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateDnsEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceId)) {
      query["AccessInstanceId"] = request.accessInstanceId;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateDnsEndpoint",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateDnsEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateDnsEndpointResponse({}));
  }

  /**
   * Deletes a private DNS endpoint.
   * 
   * @remarks
   * Deletes a specified private DNS endpoint.
   * Specify the private DNS endpoint to delete by using AccessInstanceId and the region where the endpoint resides by using RegionNo.
   * 
   * @param request - DeletePrivateDnsEndpointRequest
   * @returns DeletePrivateDnsEndpointResponse
   */
  async deletePrivateDnsEndpoint(request: $_model.DeletePrivateDnsEndpointRequest): Promise<$_model.DeletePrivateDnsEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateDnsEndpointWithOptions(request, runtime);
  }

  /**
   * Deletes a NAT firewall.
   * 
   * @remarks
   * ## Before you begin
   * - Before you call this API, make sure that your account has purchased Cloud Firewall. If you call this API without purchasing Cloud Firewall, error code `202` and error message `not buy user` are returned.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the purchase status. The `UserStatus` field in the response indicates whether the Cloud Firewall service is valid. A value of `false` indicates that the service is not activated or has expired.
   * - Activate Cloud Firewall:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * 
   * @param request - DeleteSecurityProxyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityProxyResponse
   */
  async deleteSecurityProxyWithOptions(request: $_model.DeleteSecurityProxyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityProxyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityProxy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityProxyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityProxyResponse({}));
  }

  /**
   * Deletes a NAT firewall.
   * 
   * @remarks
   * ## Before you begin
   * - Before you call this API, make sure that your account has purchased Cloud Firewall. If you call this API without purchasing Cloud Firewall, error code `202` and error message `not buy user` are returned.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the purchase status. The `UserStatus` field in the response indicates whether the Cloud Firewall service is valid. A value of `false` indicates that the service is not activated or has expired.
   * - Activate Cloud Firewall:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * 
   * @param request - DeleteSecurityProxyRequest
   * @returns DeleteSecurityProxyResponse
   */
  async deleteSecurityProxy(request: $_model.DeleteSecurityProxyRequest): Promise<$_model.DeleteSecurityProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityProxyWithOptions(request, runtime);
  }

  /**
   * Deletes a TLS inspection policy.
   * 
   * @remarks
   * - If this TLS inspection policy is associated with a firewall instance, you must dissociate it before you can delete the policy. You can call the DeleteTlsInspectAssociation operation to dissociate it.
   * - Deleting a TLS inspection policy also deletes the TLS inspection scopes under this policy.
   * 
   * @param request - DeleteTlsInspectRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTlsInspectRuleResponse
   */
  async deleteTlsInspectRuleWithOptions(request: $_model.DeleteTlsInspectRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTlsInspectRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.tlsInspectRuleId)) {
      query["TlsInspectRuleId"] = request.tlsInspectRuleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTlsInspectRule",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTlsInspectRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTlsInspectRuleResponse({}));
  }

  /**
   * Deletes a TLS inspection policy.
   * 
   * @remarks
   * - If this TLS inspection policy is associated with a firewall instance, you must dissociate it before you can delete the policy. You can call the DeleteTlsInspectAssociation operation to dissociate it.
   * - Deleting a TLS inspection policy also deletes the TLS inspection scopes under this policy.
   * 
   * @param request - DeleteTlsInspectRuleRequest
   * @returns DeleteTlsInspectRuleResponse
   */
  async deleteTlsInspectRule(request: $_model.DeleteTlsInspectRuleRequest): Promise<$_model.DeleteTlsInspectRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTlsInspectRuleWithOptions(request, runtime);
  }

  /**
   * Deletes a VPC firewall for a transit router.
   * 
   * @param request - DeleteTrFirewallV2Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTrFirewallV2Response
   */
  async deleteTrFirewallV2WithOptions(request: $_model.DeleteTrFirewallV2Request, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTrFirewallV2Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTrFirewallV2",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTrFirewallV2Response>(await this.callApi(params, req, runtime), new $_model.DeleteTrFirewallV2Response({}));
  }

  /**
   * Deletes a VPC firewall for a transit router.
   * 
   * @param request - DeleteTrFirewallV2Request
   * @returns DeleteTrFirewallV2Response
   */
  async deleteTrFirewallV2(request: $_model.DeleteTrFirewallV2Request): Promise<$_model.DeleteTrFirewallV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTrFirewallV2WithOptions(request, runtime);
  }

  /**
   * Deletes VPC border firewalls that protect mutual access traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation deletes VPC border firewalls. The VPC border firewalls protect mutual access traffic between network instances in a CEN and a specified VPC. Network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Networks (CCNs).
   * Before you invoke this operation, make sure that you have invoked the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation to create VPC border firewalls.
   * ## Rate limit
   * You can invoke this operation up to 10 times per second per account. If the number of invocations per second exceeds the limit, throttling is triggered, which may affect your business. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DeleteVpcFirewallCenConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVpcFirewallCenConfigureResponse
   */
  async deleteVpcFirewallCenConfigureWithOptions(request: $_model.DeleteVpcFirewallCenConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVpcFirewallCenConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallIdList)) {
      query["VpcFirewallIdList"] = request.vpcFirewallIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVpcFirewallCenConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVpcFirewallCenConfigureResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVpcFirewallCenConfigureResponse({}));
  }

  /**
   * Deletes VPC border firewalls that protect mutual access traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation deletes VPC border firewalls. The VPC border firewalls protect mutual access traffic between network instances in a CEN and a specified VPC. Network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Networks (CCNs).
   * Before you invoke this operation, make sure that you have invoked the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation to create VPC border firewalls.
   * ## Rate limit
   * You can invoke this operation up to 10 times per second per account. If the number of invocations per second exceeds the limit, throttling is triggered, which may affect your business. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DeleteVpcFirewallCenConfigureRequest
   * @returns DeleteVpcFirewallCenConfigureResponse
   */
  async deleteVpcFirewallCenConfigure(request: $_model.DeleteVpcFirewallCenConfigureRequest): Promise<$_model.DeleteVpcFirewallCenConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVpcFirewallCenConfigureWithOptions(request, runtime);
  }

  /**
   * Deletes virtual private cloud (VPC) firewalls at the border that protect traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation is generally used to delete virtual private cloud (VPC) firewalls at the border. The virtual private cloud (VPC) firewalls protect traffic between two VPCs connected over Express Connect.
   * Before you invoke this operation, you must invoke the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create virtual private cloud (VPC) firewalls.
   * This operation is asynchronous. After you successfully invoke this operation, the status changes to deleting. You must perform polling on the DescribeVpcFirewallList operation until the target VpcFirewallId disappears. The virtual private cloud (VPC) firewalls to be deleted must be in the opened or closed state. Firewalls in states such as notconfigured or deleting cannot be deleted, and an ErrorFirewallStatus fault is returned.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per account. Exceeding this limit triggers throttling, which may affect your business. Plan your API invocations accordingly.
   * 
   * @param request - DeleteVpcFirewallConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVpcFirewallConfigureResponse
   */
  async deleteVpcFirewallConfigureWithOptions(request: $_model.DeleteVpcFirewallConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVpcFirewallConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallIdList)) {
      query["VpcFirewallIdList"] = request.vpcFirewallIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVpcFirewallConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVpcFirewallConfigureResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVpcFirewallConfigureResponse({}));
  }

  /**
   * Deletes virtual private cloud (VPC) firewalls at the border that protect traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation is generally used to delete virtual private cloud (VPC) firewalls at the border. The virtual private cloud (VPC) firewalls protect traffic between two VPCs connected over Express Connect.
   * Before you invoke this operation, you must invoke the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create virtual private cloud (VPC) firewalls.
   * This operation is asynchronous. After you successfully invoke this operation, the status changes to deleting. You must perform polling on the DescribeVpcFirewallList operation until the target VpcFirewallId disappears. The virtual private cloud (VPC) firewalls to be deleted must be in the opened or closed state. Firewalls in states such as notconfigured or deleting cannot be deleted, and an ErrorFirewallStatus fault is returned.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per account. Exceeding this limit triggers throttling, which may affect your business. Plan your API invocations accordingly.
   * 
   * @param request - DeleteVpcFirewallConfigureRequest
   * @returns DeleteVpcFirewallConfigureResponse
   */
  async deleteVpcFirewallConfigure(request: $_model.DeleteVpcFirewallConfigureRequest): Promise<$_model.DeleteVpcFirewallConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVpcFirewallConfigureWithOptions(request, runtime);
  }

  /**
   * Deletes the access control policy of a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to delete the access control policy of a specified VPC firewall policy group. VPC firewall instances that protect Cloud Enterprise Network (CEN) instances and VPC firewall instances that protect Express Connect circuits use a different access control policy.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DeleteVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVpcFirewallControlPolicyResponse
   */
  async deleteVpcFirewallControlPolicyWithOptions(request: $_model.DeleteVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Deletes the access control policy of a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to delete the access control policy of a specified VPC firewall policy group. VPC firewall instances that protect Cloud Enterprise Network (CEN) instances and VPC firewall instances that protect Express Connect circuits use a different access control policy.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DeleteVpcFirewallControlPolicyRequest
   * @returns DeleteVpcFirewallControlPolicyResponse
   */
  async deleteVpcFirewallControlPolicy(request: $_model.DeleteVpcFirewallControlPolicyRequest): Promise<$_model.DeleteVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes web filtering rules in batches. A maximum of 100 rules can be deleted in a single request. This operation is idempotent and returns a success response even if none of the specified rule IDs exist.
   * 
   * @param tmpReq - DeleteWebFilterRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWebFilterRulesResponse
   */
  async deleteWebFilterRulesWithOptions(tmpReq: $_model.DeleteWebFilterRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWebFilterRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteWebFilterRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.webFilterRuleIds)) {
      request.webFilterRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.webFilterRuleIds, "WebFilterRuleIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.webFilterRuleIdsShrink)) {
      query["WebFilterRuleIds"] = request.webFilterRuleIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWebFilterRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWebFilterRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWebFilterRulesResponse({}));
  }

  /**
   * Deletes web filtering rules in batches. A maximum of 100 rules can be deleted in a single request. This operation is idempotent and returns a success response even if none of the specified rule IDs exist.
   * 
   * @param request - DeleteWebFilterRulesRequest
   * @returns DeleteWebFilterRulesResponse
   */
  async deleteWebFilterRules(request: $_model.DeleteWebFilterRulesRequest): Promise<$_model.DeleteWebFilterRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWebFilterRulesWithOptions(request, runtime);
  }

  /**
   * Deletes a web filtering template. Deleting a template also deletes all web filtering rules within the template. A template cannot be deleted if it is referenced by an access control policy.
   * 
   * @param request - DeleteWebFilterTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWebFilterTemplateResponse
   */
  async deleteWebFilterTemplateWithOptions(request: $_model.DeleteWebFilterTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWebFilterTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.webFilterTemplateId)) {
      query["WebFilterTemplateId"] = request.webFilterTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWebFilterTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWebFilterTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWebFilterTemplateResponse({}));
  }

  /**
   * Deletes a web filtering template. Deleting a template also deletes all web filtering rules within the template. A template cannot be deleted if it is referenced by an access control policy.
   * 
   * @param request - DeleteWebFilterTemplateRequest
   * @returns DeleteWebFilterTemplateResponse
   */
  async deleteWebFilterTemplate(request: $_model.DeleteWebFilterTemplateRequest): Promise<$_model.DeleteWebFilterTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWebFilterTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the trend chart for Internet access control blocks.
   * 
   * @param request - DescribeACLProtectTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeACLProtectTrendResponse
   */
  async describeACLProtectTrendWithOptions(request: $_model.DescribeACLProtectTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeACLProtectTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeACLProtectTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeACLProtectTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeACLProtectTrendResponse({}));
  }

  /**
   * Queries the trend chart for Internet access control blocks.
   * 
   * @param request - DescribeACLProtectTrendRequest
   * @returns DescribeACLProtectTrendResponse
   */
  async describeACLProtectTrend(request: $_model.DescribeACLProtectTrendRequest): Promise<$_model.DescribeACLProtectTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeACLProtectTrendWithOptions(request, runtime);
  }

  /**
   * Queries the enabling status of AI-based network traffic analysis.
   * 
   * @remarks
   * The statistical scope covers the current Cloud Firewall instance of the user, including all data since the purchase date.
   * ## Before you begin
   * - Before you call this operation, the account must have purchased Purchase Cloud Firewall instance. If no instance is purchased, the operation returns the error code `202`.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the purchase status. The `UserStatus` field in the response indicates whether the Cloud Firewall instance is valid. A value of `false` indicates that the instance is invalid or not activated.
   * - Purchase Purchase Cloud Firewall instance:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAITrafficAnalysisStatusResponse
   */
  async describeAITrafficAnalysisStatusWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAITrafficAnalysisStatusResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAITrafficAnalysisStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAITrafficAnalysisStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAITrafficAnalysisStatusResponse({}));
  }

  /**
   * Queries the enabling status of AI-based network traffic analysis.
   * 
   * @remarks
   * The statistical scope covers the current Cloud Firewall instance of the user, including all data since the purchase date.
   * ## Before you begin
   * - Before you call this operation, the account must have purchased Purchase Cloud Firewall instance. If no instance is purchased, the operation returns the error code `202`.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the purchase status. The `UserStatus` field in the response indicates whether the Cloud Firewall instance is valid. A value of `false` indicates that the instance is invalid or not activated.
   * - Purchase Purchase Cloud Firewall instance:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * @returns DescribeAITrafficAnalysisStatusResponse
   */
  async describeAITrafficAnalysisStatus(): Promise<$_model.DescribeAITrafficAnalysisStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAITrafficAnalysisStatusWithOptions(runtime);
  }

  /**
   * Queries the regions for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceRegionListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccessInstanceRegionListResponse
   */
  async describeAccessInstanceRegionListWithOptions(request: $_model.DescribeAccessInstanceRegionListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccessInstanceRegionListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccessInstanceRegionList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccessInstanceRegionListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccessInstanceRegionListResponse({}));
  }

  /**
   * Queries the regions for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceRegionListRequest
   * @returns DescribeAccessInstanceRegionListResponse
   */
  async describeAccessInstanceRegionList(request: $_model.DescribeAccessInstanceRegionListRequest): Promise<$_model.DescribeAccessInstanceRegionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccessInstanceRegionListWithOptions(request, runtime);
  }

  /**
   * Queries the progress of a synchronization node task.
   * 
   * @param request - DescribeAccessInstanceTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccessInstanceTaskResponse
   */
  async describeAccessInstanceTaskWithOptions(request: $_model.DescribeAccessInstanceTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccessInstanceTaskResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccessInstanceTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccessInstanceTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccessInstanceTaskResponse({}));
  }

  /**
   * Queries the progress of a synchronization node task.
   * 
   * @param request - DescribeAccessInstanceTaskRequest
   * @returns DescribeAccessInstanceTaskResponse
   */
  async describeAccessInstanceTask(request: $_model.DescribeAccessInstanceTaskRequest): Promise<$_model.DescribeAccessInstanceTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccessInstanceTaskWithOptions(request, runtime);
  }

  /**
   * Queries the vSwitches for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceVSwitchListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccessInstanceVSwitchListResponse
   */
  async describeAccessInstanceVSwitchListWithOptions(request: $_model.DescribeAccessInstanceVSwitchListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccessInstanceVSwitchListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccessInstanceVSwitchList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccessInstanceVSwitchListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccessInstanceVSwitchListResponse({}));
  }

  /**
   * Queries the vSwitches for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceVSwitchListRequest
   * @returns DescribeAccessInstanceVSwitchListResponse
   */
  async describeAccessInstanceVSwitchList(request: $_model.DescribeAccessInstanceVSwitchListRequest): Promise<$_model.DescribeAccessInstanceVSwitchListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccessInstanceVSwitchListWithOptions(request, runtime);
  }

  /**
   * Queries the list of VPCs for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceVpcListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccessInstanceVpcListResponse
   */
  async describeAccessInstanceVpcListWithOptions(request: $_model.DescribeAccessInstanceVpcListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccessInstanceVpcListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccessInstanceVpcList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccessInstanceVpcListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccessInstanceVpcListResponse({}));
  }

  /**
   * Queries the list of VPCs for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceVpcListRequest
   * @returns DescribeAccessInstanceVpcListResponse
   */
  async describeAccessInstanceVpcList(request: $_model.DescribeAccessInstanceVpcListRequest): Promise<$_model.DescribeAccessInstanceVpcListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccessInstanceVpcListWithOptions(request, runtime);
  }

  /**
   * Queries the list of zones available for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceZoneListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccessInstanceZoneListResponse
   */
  async describeAccessInstanceZoneListWithOptions(request: $_model.DescribeAccessInstanceZoneListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccessInstanceZoneListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccessInstanceZoneList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccessInstanceZoneListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccessInstanceZoneListResponse({}));
  }

  /**
   * Queries the list of zones available for synchronization nodes.
   * 
   * @param request - DescribeAccessInstanceZoneListRequest
   * @returns DescribeAccessInstanceZoneListResponse
   */
  async describeAccessInstanceZoneList(request: $_model.DescribeAccessInstanceZoneListRequest): Promise<$_model.DescribeAccessInstanceZoneListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccessInstanceZoneListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified ACK cluster connector.
   * 
   * @param request - DescribeAckClusterConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAckClusterConnectorResponse
   */
  async describeAckClusterConnectorWithOptions(request: $_model.DescribeAckClusterConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAckClusterConnectorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAckClusterConnector",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAckClusterConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAckClusterConnectorResponse({}));
  }

  /**
   * Queries the details of a specified ACK cluster connector.
   * 
   * @param request - DescribeAckClusterConnectorRequest
   * @returns DescribeAckClusterConnectorResponse
   */
  async describeAckClusterConnector(request: $_model.DescribeAckClusterConnectorRequest): Promise<$_model.DescribeAckClusterConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAckClusterConnectorWithOptions(request, runtime);
  }

  /**
   * Lists the ACK cluster connectors.
   * 
   * @remarks
   * ## QPS limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If you exceed the limit, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAckClusterConnectorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAckClusterConnectorsResponse
   */
  async describeAckClusterConnectorsWithOptions(request: $_model.DescribeAckClusterConnectorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAckClusterConnectorsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.connectorName)) {
      query["ConnectorName"] = request.connectorName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAckClusterConnectors",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAckClusterConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAckClusterConnectorsResponse({}));
  }

  /**
   * Lists the ACK cluster connectors.
   * 
   * @remarks
   * ## QPS limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If you exceed the limit, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAckClusterConnectorsRequest
   * @returns DescribeAckClusterConnectorsResponse
   */
  async describeAckClusterConnectors(request: $_model.DescribeAckClusterConnectorsRequest): Promise<$_model.DescribeAckClusterConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAckClusterConnectorsWithOptions(request, runtime);
  }

  /**
   * Queries the namespaces of an Alibaba Cloud Container Service for Kubernetes (ACK) cluster.
   * 
   * @param request - DescribeAckClusterNamespacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAckClusterNamespacesResponse
   */
  async describeAckClusterNamespacesWithOptions(request: $_model.DescribeAckClusterNamespacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAckClusterNamespacesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAckClusterNamespaces",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAckClusterNamespacesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAckClusterNamespacesResponse({}));
  }

  /**
   * Queries the namespaces of an Alibaba Cloud Container Service for Kubernetes (ACK) cluster.
   * 
   * @param request - DescribeAckClusterNamespacesRequest
   * @returns DescribeAckClusterNamespacesResponse
   */
  async describeAckClusterNamespaces(request: $_model.DescribeAckClusterNamespacesRequest): Promise<$_model.DescribeAckClusterNamespacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAckClusterNamespacesWithOptions(request, runtime);
  }

  /**
   * Queries the tags of an Alibaba Cloud Container Service for Kubernetes (ACK) cluster.
   * 
   * @param request - DescribeAckClusterPodLabelsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAckClusterPodLabelsResponse
   */
  async describeAckClusterPodLabelsWithOptions(request: $_model.DescribeAckClusterPodLabelsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAckClusterPodLabelsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAckClusterPodLabels",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAckClusterPodLabelsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAckClusterPodLabelsResponse({}));
  }

  /**
   * Queries the tags of an Alibaba Cloud Container Service for Kubernetes (ACK) cluster.
   * 
   * @param request - DescribeAckClusterPodLabelsRequest
   * @returns DescribeAckClusterPodLabelsResponse
   */
  async describeAckClusterPodLabels(request: $_model.DescribeAckClusterPodLabelsRequest): Promise<$_model.DescribeAckClusterPodLabelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAckClusterPodLabelsWithOptions(request, runtime);
  }

  /**
   * Queries a list of Alibaba Cloud Container Service for Kubernetes (ACK) clusters that meet specified conditions, such as cluster type and specifications.
   * 
   * @param request - DescribeAckClustersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAckClustersResponse
   */
  async describeAckClustersWithOptions(request: $_model.DescribeAckClustersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAckClustersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.clusterName)) {
      query["ClusterName"] = request.clusterName;
    }

    if (!$dara.isNull(request.clusterSpec)) {
      query["ClusterSpec"] = request.clusterSpec;
    }

    if (!$dara.isNull(request.connectorStatus)) {
      query["ConnectorStatus"] = request.connectorStatus;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAckClusters",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAckClustersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAckClustersResponse({}));
  }

  /**
   * Queries a list of Alibaba Cloud Container Service for Kubernetes (ACK) clusters that meet specified conditions, such as cluster type and specifications.
   * 
   * @param request - DescribeAckClustersRequest
   * @returns DescribeAckClustersResponse
   */
  async describeAckClusters(request: $_model.DescribeAckClustersRequest): Promise<$_model.DescribeAckClustersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAckClustersWithOptions(request, runtime);
  }

  /**
   * Lists access control applications.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclAppsResponse
   */
  async describeAclAppsWithOptions(request: $_model.DescribeAclAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclAppsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclApps",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclAppsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclAppsResponse({}));
  }

  /**
   * Lists access control applications.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclAppsRequest
   * @returns DescribeAclAppsResponse
   */
  async describeAclApps(request: $_model.DescribeAclAppsRequest): Promise<$_model.DescribeAclAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclAppsWithOptions(request, runtime);
  }

  /**
   * Queries the access control backup list.
   * 
   * @param request - DescribeAclBackupListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclBackupListResponse
   */
  async describeAclBackupListWithOptions(request: $_model.DescribeAclBackupListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclBackupListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclBackupList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclBackupListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclBackupListResponse({}));
  }

  /**
   * Queries the access control backup list.
   * 
   * @param request - DescribeAclBackupListRequest
   * @returns DescribeAclBackupListResponse
   */
  async describeAclBackupList(request: $_model.DescribeAclBackupListRequest): Promise<$_model.DescribeAclBackupListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclBackupListWithOptions(request, runtime);
  }

  /**
   * Queries the details of an ACL check.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeAclCheckRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclCheckResponse
   */
  async describeAclCheckWithOptions(request: $_model.DescribeAclCheckRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclCheckResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclCheck",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclCheckResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclCheckResponse({}));
  }

  /**
   * Queries the details of an ACL check.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeAclCheckRequest
   * @returns DescribeAclCheckResponse
   */
  async describeAclCheck(request: $_model.DescribeAclCheckRequest): Promise<$_model.DescribeAclCheckResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclCheckWithOptions(request, runtime);
  }

  /**
   * Queries the ACL check quota.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Plan your API calls accordingly.
   * 
   * @param request - DescribeAclCheckQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclCheckQuotaResponse
   */
  async describeAclCheckQuotaWithOptions(request: $_model.DescribeAclCheckQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclCheckQuotaResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclCheckQuota",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclCheckQuotaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclCheckQuotaResponse({}));
  }

  /**
   * Queries the ACL check quota.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Plan your API calls accordingly.
   * 
   * @param request - DescribeAclCheckQuotaRequest
   * @returns DescribeAclCheckQuotaResponse
   */
  async describeAclCheckQuota(request: $_model.DescribeAclCheckQuotaRequest): Promise<$_model.DescribeAclCheckQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclCheckQuotaWithOptions(request, runtime);
  }

  /**
   * Queries ACL check lists in batches.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclChecksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclChecksResponse
   */
  async describeAclChecksWithOptions(request: $_model.DescribeAclChecksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclChecksResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclChecks",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclChecksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclChecksResponse({}));
  }

  /**
   * Queries ACL check lists in batches.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit per user for this API operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclChecksRequest
   * @returns DescribeAclChecksResponse
   */
  async describeAclChecks(request: $_model.DescribeAclChecksRequest): Promise<$_model.DescribeAclChecksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclChecksWithOptions(request, runtime);
  }

  /**
   * Retrieves the total number of ACL configurations.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. Exceeding this limit triggers throttling, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclRuleCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclRuleCountResponse
   */
  async describeAclRuleCountWithOptions(request: $_model.DescribeAclRuleCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclRuleCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclRuleCount",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclRuleCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclRuleCountResponse({}));
  }

  /**
   * Retrieves the total number of ACL configurations.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 queries per second (QPS) per user. Exceeding this limit triggers throttling, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeAclRuleCountRequest
   * @returns DescribeAclRuleCountResponse
   */
  async describeAclRuleCount(request: $_model.DescribeAclRuleCountRequest): Promise<$_model.DescribeAclRuleCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclRuleCountWithOptions(request, runtime);
  }

  /**
   * Retrieves the ACL whitelist.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeAclWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAclWhitelistResponse
   */
  async describeAclWhitelistWithOptions(request: $_model.DescribeAclWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAclWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAclWhitelist",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAclWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAclWhitelistResponse({}));
  }

  /**
   * Retrieves the ACL whitelist.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeAclWhitelistRequest
   * @returns DescribeAclWhitelistResponse
   */
  async describeAclWhitelist(request: $_model.DescribeAclWhitelistRequest): Promise<$_model.DescribeAclWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAclWhitelistWithOptions(request, runtime);
  }

  /**
   * Queries address books in batches.
   * 
   * @remarks
   * This operation is generally used to query the details of access control policy address books.
   * ## QPS limits
   * The QPS limit per user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke APIs at a reasonable rate.
   * 
   * @param tmpReq - DescribeAddressBookRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAddressBookResponse
   */
  async describeAddressBookWithOptions(tmpReq: $_model.DescribeAddressBookRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAddressBookResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeAddressBookShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetMemberUids)) {
      request.assetMemberUidsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetMemberUids, "AssetMemberUids", "json");
    }

    let query = { };
    if (!$dara.isNull(request.assetMemberUidsShrink)) {
      query["AssetMemberUids"] = request.assetMemberUidsShrink;
    }

    if (!$dara.isNull(request.containPort)) {
      query["ContainPort"] = request.containPort;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.groupType)) {
      query["GroupType"] = request.groupType;
    }

    if (!$dara.isNull(request.groupUuid)) {
      query["GroupUuid"] = request.groupUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAddressBook",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAddressBookResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAddressBookResponse({}));
  }

  /**
   * Queries address books in batches.
   * 
   * @remarks
   * This operation is generally used to query the details of access control policy address books.
   * ## QPS limits
   * The QPS limit per user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke APIs at a reasonable rate.
   * 
   * @param request - DescribeAddressBookRequest
   * @returns DescribeAddressBookResponse
   */
  async describeAddressBook(request: $_model.DescribeAddressBookRequest): Promise<$_model.DescribeAddressBookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAddressBookWithOptions(request, runtime);
  }

  /**
   * Queries the number of applications in the built-in application signature library, grouped by application category, risk level, and technology type. The statistics apply to the global built-in application library and are not limited by Alibaba Cloud accounts or time ranges.
   * 
   * @param request - DescribeApplicationStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeApplicationStatisticsResponse
   */
  async describeApplicationStatisticsWithOptions(request: $_model.DescribeApplicationStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeApplicationStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeApplicationStatistics",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeApplicationStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeApplicationStatisticsResponse({}));
  }

  /**
   * Queries the number of applications in the built-in application signature library, grouped by application category, risk level, and technology type. The statistics apply to the global built-in application library and are not limited by Alibaba Cloud accounts or time ranges.
   * 
   * @param request - DescribeApplicationStatisticsRequest
   * @returns DescribeApplicationStatisticsResponse
   */
  async describeApplicationStatistics(request: $_model.DescribeApplicationStatisticsRequest): Promise<$_model.DescribeApplicationStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeApplicationStatisticsWithOptions(request, runtime);
  }

  /**
   * Queries information about assets protected by Cloud Firewall.
   * 
   * @remarks
   * This API is generally used to query information about assets protected by Cloud Firewall with pagination.
   * ## QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Please make calls appropriately.
   * 
   * @param request - DescribeAssetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAssetListResponse
   */
  async describeAssetListWithOptions(request: $_model.DescribeAssetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAssetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.newResourceTag)) {
      query["NewResourceTag"] = request.newResourceTag;
    }

    if (!$dara.isNull(request.outStatistic)) {
      query["OutStatistic"] = request.outStatistic;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.searchItem)) {
      query["SearchItem"] = request.searchItem;
    }

    if (!$dara.isNull(request.sensitiveStatus)) {
      query["SensitiveStatus"] = request.sensitiveStatus;
    }

    if (!$dara.isNull(request.sgStatus)) {
      query["SgStatus"] = request.sgStatus;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.userType)) {
      query["UserType"] = request.userType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAssetList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAssetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAssetListResponse({}));
  }

  /**
   * Queries information about assets protected by Cloud Firewall.
   * 
   * @remarks
   * This API is generally used to query information about assets protected by Cloud Firewall with pagination.
   * ## QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Please make calls appropriately.
   * 
   * @param request - DescribeAssetListRequest
   * @returns DescribeAssetListResponse
   */
  async describeAssetList(request: $_model.DescribeAssetListRequest): Promise<$_model.DescribeAssetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAssetListWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of asset risk levels.
   * 
   * @param request - DescribeAssetRiskListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAssetRiskListResponse
   */
  async describeAssetRiskListWithOptions(request: $_model.DescribeAssetRiskListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAssetRiskListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipAddrList)) {
      query["IpAddrList"] = request.ipAddrList;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAssetRiskList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAssetRiskListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAssetRiskListResponse({}));
  }

  /**
   * Retrieves the list of asset risk levels.
   * 
   * @param request - DescribeAssetRiskListRequest
   * @returns DescribeAssetRiskListResponse
   */
  async describeAssetRiskList(request: $_model.DescribeAssetRiskListRequest): Promise<$_model.DescribeAssetRiskListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAssetRiskListWithOptions(request, runtime);
  }

  /**
   * Queries the statistics information of assets protected by Cloud Firewall.
   * 
   * @param request - DescribeAssetStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAssetStatisticResponse
   */
  async describeAssetStatisticWithOptions(request: $_model.DescribeAssetStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAssetStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAssetStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAssetStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAssetStatisticResponse({}));
  }

  /**
   * Queries the statistics information of assets protected by Cloud Firewall.
   * 
   * @param request - DescribeAssetStatisticRequest
   * @returns DescribeAssetStatisticResponse
   */
  async describeAssetStatistic(request: $_model.DescribeAssetStatisticRequest): Promise<$_model.DescribeAssetStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAssetStatisticWithOptions(request, runtime);
  }

  /**
   * Queries the attack categories.
   * 
   * @remarks
   * This operation is typically used to perform paging queries on the information about assets protected by Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - DescribeAttackAppCategoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAttackAppCategoryResponse
   */
  async describeAttackAppCategoryWithOptions(request: $_model.DescribeAttackAppCategoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAttackAppCategoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAttackAppCategory",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAttackAppCategoryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAttackAppCategoryResponse({}));
  }

  /**
   * Queries the attack categories.
   * 
   * @remarks
   * This operation is typically used to perform paging queries on the information about assets protected by Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - DescribeAttackAppCategoryRequest
   * @returns DescribeAttackAppCategoryResponse
   */
  async describeAttackAppCategory(request: $_model.DescribeAttackAppCategoryRequest): Promise<$_model.DescribeAttackAppCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAttackAppCategoryWithOptions(request, runtime);
  }

  /**
   * Queries the log delivery status.
   * 
   * @param request - DescribeBatchSlsDispatchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBatchSlsDispatchStatusResponse
   */
  async describeBatchSlsDispatchStatusWithOptions(request: $_model.DescribeBatchSlsDispatchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBatchSlsDispatchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBatchSlsDispatchStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBatchSlsDispatchStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBatchSlsDispatchStatusResponse({}));
  }

  /**
   * Queries the log delivery status.
   * 
   * @param request - DescribeBatchSlsDispatchStatusRequest
   * @returns DescribeBatchSlsDispatchStatusResponse
   */
  async describeBatchSlsDispatchStatus(request: $_model.DescribeBatchSlsDispatchStatusRequest): Promise<$_model.DescribeBatchSlsDispatchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBatchSlsDispatchStatusWithOptions(request, runtime);
  }

  /**
   * Queries the firewall risk levels.
   * 
   * @deprecated OpenAPI DescribeCfwRiskLevelSummary is deprecated
   * 
   * @param request - DescribeCfwRiskLevelSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCfwRiskLevelSummaryResponse
   */
  async describeCfwRiskLevelSummaryWithOptions(request: $_model.DescribeCfwRiskLevelSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCfwRiskLevelSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCfwRiskLevelSummary",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCfwRiskLevelSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCfwRiskLevelSummaryResponse({}));
  }

  /**
   * Queries the firewall risk levels.
   * 
   * @deprecated OpenAPI DescribeCfwRiskLevelSummary is deprecated
   * 
   * @param request - DescribeCfwRiskLevelSummaryRequest
   * @returns DescribeCfwRiskLevelSummaryResponse
   */
  // Deprecated
  async describeCfwRiskLevelSummary(request: $_model.DescribeCfwRiskLevelSummaryRequest): Promise<$_model.DescribeCfwRiskLevelSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCfwRiskLevelSummaryWithOptions(request, runtime);
  }

  /**
   * Retrieves the authorization information for clearing.
   * 
   * @remarks
   * ### QPS limits
   * The QPS limit per user for this API operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable rate.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClearAuthInfoResponse
   */
  async describeClearAuthInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClearAuthInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClearAuthInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClearAuthInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClearAuthInfoResponse({}));
  }

  /**
   * Retrieves the authorization information for clearing.
   * 
   * @remarks
   * ### QPS limits
   * The QPS limit per user for this API operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable rate.
   * @returns DescribeClearAuthInfoResponse
   */
  async describeClearAuthInfo(): Promise<$_model.DescribeClearAuthInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClearAuthInfoWithOptions(runtime);
  }

  /**
   * Queries the list of outbound IP addresses for outbound connections.
   * 
   * @param request - DescribeConfiguredDestinationIPRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeConfiguredDestinationIPResponse
   */
  async describeConfiguredDestinationIPWithOptions(request: $_model.DescribeConfiguredDestinationIPRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeConfiguredDestinationIPResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.destinationIP)) {
      query["DestinationIP"] = request.destinationIP;
    }

    if (!$dara.isNull(request.destinationISP)) {
      query["DestinationISP"] = request.destinationISP;
    }

    if (!$dara.isNull(request.destinationRegion)) {
      query["DestinationRegion"] = request.destinationRegion;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeConfiguredDestinationIP",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeConfiguredDestinationIPResponse>(await this.callApi(params, req, runtime), new $_model.DescribeConfiguredDestinationIPResponse({}));
  }

  /**
   * Queries the list of outbound IP addresses for outbound connections.
   * 
   * @param request - DescribeConfiguredDestinationIPRequest
   * @returns DescribeConfiguredDestinationIPResponse
   */
  async describeConfiguredDestinationIP(request: $_model.DescribeConfiguredDestinationIPRequest): Promise<$_model.DescribeConfiguredDestinationIPResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeConfiguredDestinationIPWithOptions(request, runtime);
  }

  /**
   * Queries the list of outbound domains.
   * 
   * @param request - DescribeConfiguredDomainNamesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeConfiguredDomainNamesResponse
   */
  async describeConfiguredDomainNamesWithOptions(request: $_model.DescribeConfiguredDomainNamesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeConfiguredDomainNamesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeConfiguredDomainNames",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeConfiguredDomainNamesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeConfiguredDomainNamesResponse({}));
  }

  /**
   * Queries the list of outbound domains.
   * 
   * @param request - DescribeConfiguredDomainNamesRequest
   * @returns DescribeConfiguredDomainNamesResponse
   */
  async describeConfiguredDomainNames(request: $_model.DescribeConfiguredDomainNamesRequest): Promise<$_model.DescribeConfiguredDomainNamesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeConfiguredDomainNamesWithOptions(request, runtime);
  }

  /**
   * Queries all access control policy information.
   * 
   * @remarks
   * This operation is generally used for paging and paged query of access control policy information.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you invoke the API and exceed the limit, API calls are throttled, which may affect your business. Invoke the operation at a reasonable frequency.
   * 
   * @param request - DescribeControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeControlPolicyResponse
   */
  async describeControlPolicyWithOptions(request: $_model.DescribeControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeControlPolicyResponse({}));
  }

  /**
   * Queries all access control policy information.
   * 
   * @remarks
   * This operation is generally used for paging and paged query of access control policy information.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you invoke the API and exceed the limit, API calls are throttled, which may affect your business. Invoke the operation at a reasonable frequency.
   * 
   * @param request - DescribeControlPolicyRequest
   * @returns DescribeControlPolicyResponse
   */
  async describeControlPolicy(request: $_model.DescribeControlPolicyRequest): Promise<$_model.DescribeControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeControlPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the domain name parse results of the access control policy.
   * 
   * @param request - DescribeControlPolicyDomainResolveRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeControlPolicyDomainResolveResponse
   */
  async describeControlPolicyDomainResolveWithOptions(request: $_model.DescribeControlPolicyDomainResolveRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeControlPolicyDomainResolveResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeControlPolicyDomainResolve",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeControlPolicyDomainResolveResponse>(await this.callApi(params, req, runtime), new $_model.DescribeControlPolicyDomainResolveResponse({}));
  }

  /**
   * Queries the domain name parse results of the access control policy.
   * 
   * @param request - DescribeControlPolicyDomainResolveRequest
   * @returns DescribeControlPolicyDomainResolveResponse
   */
  async describeControlPolicyDomainResolve(request: $_model.DescribeControlPolicyDomainResolveRequest): Promise<$_model.DescribeControlPolicyDomainResolveResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeControlPolicyDomainResolveWithOptions(request, runtime);
  }

  /**
   * Retrieves the created NAT firewalls.
   * 
   * @param request - DescribeCreatedNatFirewallRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCreatedNatFirewallResponse
   */
  async describeCreatedNatFirewallWithOptions(request: $_model.DescribeCreatedNatFirewallRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCreatedNatFirewallResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCreatedNatFirewall",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCreatedNatFirewallResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCreatedNatFirewallResponse({}));
  }

  /**
   * Retrieves the created NAT firewalls.
   * 
   * @param request - DescribeCreatedNatFirewallRequest
   * @returns DescribeCreatedNatFirewallResponse
   */
  async describeCreatedNatFirewall(request: $_model.DescribeCreatedNatFirewallRequest): Promise<$_model.DescribeCreatedNatFirewallResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCreatedNatFirewallWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of member accounts.
   * 
   * @remarks
   * This operation is generally used to query information about Cloud Firewall member accounts.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this operation at a reasonable rate.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCtrlInstanceMemberAccountsResponse
   */
  async describeCtrlInstanceMemberAccountsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCtrlInstanceMemberAccountsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCtrlInstanceMemberAccounts",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCtrlInstanceMemberAccountsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCtrlInstanceMemberAccountsResponse({}));
  }

  /**
   * Retrieves a list of member accounts.
   * 
   * @remarks
   * This operation is generally used to query information about Cloud Firewall member accounts.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this operation at a reasonable rate.
   * @returns DescribeCtrlInstanceMemberAccountsResponse
   */
  async describeCtrlInstanceMemberAccounts(): Promise<$_model.DescribeCtrlInstanceMemberAccountsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCtrlInstanceMemberAccountsWithOptions(runtime);
  }

  /**
   * Queries the Internet IPS protection feature.
   * 
   * @param request - DescribeDefaultIPSConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDefaultIPSConfigResponse
   */
  async describeDefaultIPSConfigWithOptions(request: $_model.DescribeDefaultIPSConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDefaultIPSConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDefaultIPSConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDefaultIPSConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDefaultIPSConfigResponse({}));
  }

  /**
   * Queries the Internet IPS protection feature.
   * 
   * @param request - DescribeDefaultIPSConfigRequest
   * @returns DescribeDefaultIPSConfigResponse
   */
  async describeDefaultIPSConfig(request: $_model.DescribeDefaultIPSConfigRequest): Promise<$_model.DescribeDefaultIPSConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDefaultIPSConfigWithOptions(request, runtime);
  }

  /**
   * Queries the DNS firewall ACL list.
   * 
   * @param request - DescribeDnsFirewallPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDnsFirewallPolicyResponse
   */
  async describeDnsFirewallPolicyWithOptions(request: $_model.DescribeDnsFirewallPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDnsFirewallPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDnsFirewallPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDnsFirewallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDnsFirewallPolicyResponse({}));
  }

  /**
   * Queries the DNS firewall ACL list.
   * 
   * @param request - DescribeDnsFirewallPolicyRequest
   * @returns DescribeDnsFirewallPolicyResponse
   */
  async describeDnsFirewallPolicy(request: $_model.DescribeDnsFirewallPolicyRequest): Promise<$_model.DescribeDnsFirewallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDnsFirewallPolicyWithOptions(request, runtime);
  }

  /**
   * Retrieves the DNS resolution results for a domain name.
   * 
   * @remarks
   * This operation is generally used to retrieve the DNS resolution results for a domain name. Currently, only resolution results from Alibaba Cloud DNS are supported. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limits
   * The QPS limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribeDomainResolve is deprecated
   * 
   * @param request - DescribeDomainResolveRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainResolveResponse
   */
  async describeDomainResolveWithOptions(request: $_model.DescribeDomainResolveRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainResolveResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainResolve",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainResolveResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainResolveResponse({}));
  }

  /**
   * Retrieves the DNS resolution results for a domain name.
   * 
   * @remarks
   * This operation is generally used to retrieve the DNS resolution results for a domain name. Currently, only resolution results from Alibaba Cloud DNS are supported. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limits
   * The QPS limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribeDomainResolve is deprecated
   * 
   * @param request - DescribeDomainResolveRequest
   * @returns DescribeDomainResolveResponse
   */
  // Deprecated
  async describeDomainResolve(request: $_model.DescribeDomainResolveRequest): Promise<$_model.DescribeDomainResolveResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainResolveWithOptions(request, runtime);
  }

  /**
   * Queries file download tasks, including task information and download URLs.
   * 
   * @param request - DescribeDownloadTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDownloadTaskResponse
   */
  async describeDownloadTaskWithOptions(request: $_model.DescribeDownloadTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDownloadTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDownloadTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDownloadTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDownloadTaskResponse({}));
  }

  /**
   * Queries file download tasks, including task information and download URLs.
   * 
   * @param request - DescribeDownloadTaskRequest
   * @returns DescribeDownloadTaskResponse
   */
  async describeDownloadTask(request: $_model.DescribeDownloadTaskRequest): Promise<$_model.DescribeDownloadTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDownloadTaskWithOptions(request, runtime);
  }

  /**
   * Queries download task types. This corresponds to the TaskType field in download task-related API operations.
   * 
   * @param request - DescribeDownloadTaskTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDownloadTaskTypeResponse
   */
  async describeDownloadTaskTypeWithOptions(request: $_model.DescribeDownloadTaskTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDownloadTaskTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDownloadTaskType",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDownloadTaskTypeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDownloadTaskTypeResponse({}));
  }

  /**
   * Queries download task types. This corresponds to the TaskType field in download task-related API operations.
   * 
   * @param request - DescribeDownloadTaskTypeRequest
   * @returns DescribeDownloadTaskTypeResponse
   */
  async describeDownloadTaskType(request: $_model.DescribeDownloadTaskTypeRequest): Promise<$_model.DescribeDownloadTaskTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDownloadTaskTypeWithOptions(request, runtime);
  }

  /**
   * Queries the event logs of Cloud Firewall.
   * 
   * @remarks
   * Queries the event logs of Cloud Firewall. This operation supports five types of logs: application access control (app_ctl), web filtering (web_filter), TLS inspection (tls), intrusion prevention (ips), and threat intelligence (threat_intelligence). You can filter logs by time range, source IP address, destination IP address, URL, action, rule result, and attack type. The logs are returned through paging. StartTime and EndTime are UNIX timestamps in seconds. The time span for a single query cannot exceed 8 days. If FirewallType is not specified, the Internet firewall (InternetFirewall) is queried by default. To query VPC firewalls, set this parameter to VpcFirewall.
   * ## QPS limit
   * The QPS limit per user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DescribeEventLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventLogResponse
   */
  async describeEventLogWithOptions(request: $_model.DescribeEventLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.handleRes)) {
      query["HandleRes"] = request.handleRes;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logType)) {
      query["LogType"] = request.logType;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleResult)) {
      query["RuleResult"] = request.ruleResult;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.sslHandshakeRes)) {
      query["SslHandshakeRes"] = request.sslHandshakeRes;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEventLog",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventLogResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventLogResponse({}));
  }

  /**
   * Queries the event logs of Cloud Firewall.
   * 
   * @remarks
   * Queries the event logs of Cloud Firewall. This operation supports five types of logs: application access control (app_ctl), web filtering (web_filter), TLS inspection (tls), intrusion prevention (ips), and threat intelligence (threat_intelligence). You can filter logs by time range, source IP address, destination IP address, URL, action, rule result, and attack type. The logs are returned through paging. StartTime and EndTime are UNIX timestamps in seconds. The time span for a single query cannot exceed 8 days. If FirewallType is not specified, the Internet firewall (InternetFirewall) is queried by default. To query VPC firewalls, set this parameter to VpcFirewall.
   * ## QPS limit
   * The QPS limit per user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DescribeEventLogRequest
   * @returns DescribeEventLogResponse
   */
  async describeEventLog(request: $_model.DescribeEventLogRequest): Promise<$_model.DescribeEventLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventLogWithOptions(request, runtime);
  }

  /**
   * Retrieves firewall DROP statistics.
   * 
   * @remarks
   * ### Rate limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribeFirewallDropStatistics is deprecated
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallDropStatisticsResponse
   */
  // Deprecated
  async describeFirewallDropStatisticsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallDropStatisticsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallDropStatistics",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallDropStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallDropStatisticsResponse({}));
  }

  /**
   * Retrieves firewall DROP statistics.
   * 
   * @remarks
   * ### Rate limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribeFirewallDropStatistics is deprecated
   * @returns DescribeFirewallDropStatisticsResponse
   */
  // Deprecated
  async describeFirewallDropStatistics(): Promise<$_model.DescribeFirewallDropStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallDropStatisticsWithOptions(runtime);
  }

  /**
   * Retrieves the overall firewall blocking trends, including Internet, VPC, and NAT traffic.
   * 
   * @param request - DescribeFirewallDropTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallDropTrendResponse
   */
  async describeFirewallDropTrendWithOptions(request: $_model.DescribeFirewallDropTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallDropTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallDropTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallDropTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallDropTrendResponse({}));
  }

  /**
   * Retrieves the overall firewall blocking trends, including Internet, VPC, and NAT traffic.
   * 
   * @param request - DescribeFirewallDropTrendRequest
   * @returns DescribeFirewallDropTrendResponse
   */
  async describeFirewallDropTrend(request: $_model.DescribeFirewallDropTrendRequest): Promise<$_model.DescribeFirewallDropTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallDropTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves a firewall task.
   * 
   * @remarks
   * ### QPS limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeFirewallTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallTaskResponse
   */
  async describeFirewallTaskWithOptions(request: $_model.DescribeFirewallTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.childInstanceId)) {
      query["ChildInstanceId"] = request.childInstanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallTask",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallTaskResponse({}));
  }

  /**
   * Retrieves a firewall task.
   * 
   * @remarks
   * ### QPS limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeFirewallTaskRequest
   * @returns DescribeFirewallTaskResponse
   */
  async describeFirewallTask(request: $_model.DescribeFirewallTaskRequest): Promise<$_model.DescribeFirewallTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallTaskWithOptions(request, runtime);
  }

  /**
   * Queries the traffic trends of the firewall.
   * 
   * @param request - DescribeFirewallTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallTrafficTrendResponse
   */
  async describeFirewallTrafficTrendWithOptions(request: $_model.DescribeFirewallTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallTrafficTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallTrafficTrendResponse({}));
  }

  /**
   * Queries the traffic trends of the firewall.
   * 
   * @param request - DescribeFirewallTrafficTrendRequest
   * @returns DescribeFirewallTrafficTrendResponse
   */
  async describeFirewallTrafficTrend(request: $_model.DescribeFirewallTrafficTrendRequest): Promise<$_model.DescribeFirewallTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the vSwitches created by the firewall.
   * 
   * @remarks
   * ### Rate limit
   * The rate limit for this operation is 10 calls per second per user. If you exceed this limit, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeFirewallVSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallVSwitchResponse
   */
  async describeFirewallVSwitchWithOptions(request: $_model.DescribeFirewallVSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallVSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vswitchId)) {
      query["VswitchId"] = request.vswitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallVSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallVSwitchResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallVSwitchResponse({}));
  }

  /**
   * Retrieves the vSwitches created by the firewall.
   * 
   * @remarks
   * ### Rate limit
   * The rate limit for this operation is 10 calls per second per user. If you exceed this limit, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeFirewallVSwitchRequest
   * @returns DescribeFirewallVSwitchResponse
   */
  async describeFirewallVSwitch(request: $_model.DescribeFirewallVSwitchRequest): Promise<$_model.DescribeFirewallVSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallVSwitchWithOptions(request, runtime);
  }

  /**
   * Queries firewall vSwitch resources.
   * 
   * @param request - DescribeFirewallVswitchResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFirewallVswitchResourcesResponse
   */
  async describeFirewallVswitchResourcesWithOptions(request: $_model.DescribeFirewallVswitchResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFirewallVswitchResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFirewallVswitchResources",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFirewallVswitchResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFirewallVswitchResourcesResponse({}));
  }

  /**
   * Queries firewall vSwitch resources.
   * 
   * @param request - DescribeFirewallVswitchResourcesRequest
   * @returns DescribeFirewallVswitchResourcesResponse
   */
  async describeFirewallVswitchResources(request: $_model.DescribeFirewallVswitchResourcesRequest): Promise<$_model.DescribeFirewallVswitchResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFirewallVswitchResourcesWithOptions(request, runtime);
  }

  /**
   * Queries IPS rules.
   * 
   * @param request - DescribeIPSRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIPSRulesResponse
   */
  async describeIPSRulesWithOptions(request: $_model.DescribeIPSRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIPSRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.attackAppCategory)) {
      query["AttackAppCategory"] = request.attackAppCategory;
    }

    if (!$dara.isNull(request.attackApps)) {
      query["AttackApps"] = request.attackApps;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.cve)) {
      query["Cve"] = request.cve;
    }

    if (!$dara.isNull(request.defaultAction)) {
      query["DefaultAction"] = request.defaultAction;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.queryModify)) {
      query["QueryModify"] = request.queryModify;
    }

    if (!$dara.isNull(request.ruleAction)) {
      query["RuleAction"] = request.ruleAction;
    }

    if (!$dara.isNull(request.ruleClass)) {
      query["RuleClass"] = request.ruleClass;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleLevel)) {
      query["RuleLevel"] = request.ruleLevel;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.ruleType)) {
      query["RuleType"] = request.ruleType;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIPSRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIPSRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIPSRulesResponse({}));
  }

  /**
   * Queries IPS rules.
   * 
   * @param request - DescribeIPSRulesRequest
   * @returns DescribeIPSRulesResponse
   */
  async describeIPSRules(request: $_model.DescribeIPSRulesRequest): Promise<$_model.DescribeIPSRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeIPSRulesWithOptions(request, runtime);
  }

  /**
   * Retrieves information about the member accounts of Cloud Firewall.
   * 
   * @remarks
   * You can call this operation to query information about the member accounts of Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 calls per second per user. If you exceed the limit, API calls are throttled. This may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeInstanceMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceMembersResponse
   */
  async describeInstanceMembersWithOptions(request: $_model.DescribeInstanceMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.memberDesc)) {
      query["MemberDesc"] = request.memberDesc;
    }

    if (!$dara.isNull(request.memberDisplayName)) {
      query["MemberDisplayName"] = request.memberDisplayName;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceMembers",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceMembersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceMembersResponse({}));
  }

  /**
   * Retrieves information about the member accounts of Cloud Firewall.
   * 
   * @remarks
   * You can call this operation to query information about the member accounts of Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 calls per second per user. If you exceed the limit, API calls are throttled. This may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeInstanceMembersRequest
   * @returns DescribeInstanceMembersResponse
   */
  async describeInstanceMembers(request: $_model.DescribeInstanceMembersRequest): Promise<$_model.DescribeInstanceMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceMembersWithOptions(request, runtime);
  }

  /**
   * Retrieves the account in a resource directory for the instance.
   * 
   * @param request - DescribeInstanceRdAccountsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceRdAccountsResponse
   */
  async describeInstanceRdAccountsWithOptions(request: $_model.DescribeInstanceRdAccountsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceRdAccountsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberDesc)) {
      query["MemberDesc"] = request.memberDesc;
    }

    if (!$dara.isNull(request.memberDisplayName)) {
      query["MemberDisplayName"] = request.memberDisplayName;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceRdAccounts",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceRdAccountsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceRdAccountsResponse({}));
  }

  /**
   * Retrieves the account in a resource directory for the instance.
   * 
   * @param request - DescribeInstanceRdAccountsRequest
   * @returns DescribeInstanceRdAccountsResponse
   */
  async describeInstanceRdAccounts(request: $_model.DescribeInstanceRdAccountsRequest): Promise<$_model.DescribeInstanceRdAccountsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceRdAccountsWithOptions(request, runtime);
  }

  /**
   * Queries the risk levels of instances.
   * 
   * @param request - DescribeInstanceRiskLevelsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceRiskLevelsResponse
   */
  async describeInstanceRiskLevelsWithOptions(request: $_model.DescribeInstanceRiskLevelsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceRiskLevelsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instances)) {
      query["Instances"] = request.instances;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceRiskLevels",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceRiskLevelsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceRiskLevelsResponse({}));
  }

  /**
   * Queries the risk levels of instances.
   * 
   * @param request - DescribeInstanceRiskLevelsRequest
   * @returns DescribeInstanceRiskLevelsResponse
   */
  async describeInstanceRiskLevels(request: $_model.DescribeInstanceRiskLevelsRequest): Promise<$_model.DescribeInstanceRiskLevelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceRiskLevelsWithOptions(request, runtime);
  }

  /**
   * Queries the Internet defense trends.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10. If you exceed the limit, API calls are throttled, which may affect your business. Call the API operation at a reasonable frequency.
   * 
   * @param request - DescribeInternetDropTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetDropTrafficTrendResponse
   */
  async describeInternetDropTrafficTrendWithOptions(request: $_model.DescribeInternetDropTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetDropTrafficTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetDropTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetDropTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetDropTrafficTrendResponse({}));
  }

  /**
   * Queries the Internet defense trends.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10. If you exceed the limit, API calls are throttled, which may affect your business. Call the API operation at a reasonable frequency.
   * 
   * @param request - DescribeInternetDropTrafficTrendRequest
   * @returns DescribeInternetDropTrafficTrendResponse
   */
  async describeInternetDropTrafficTrend(request: $_model.DescribeInternetDropTrafficTrendRequest): Promise<$_model.DescribeInternetDropTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetDropTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of Internet exposure.
   * 
   * @param request - DescribeInternetOpenDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetOpenDetailResponse
   */
  async describeInternetOpenDetailWithOptions(request: $_model.DescribeInternetOpenDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetOpenDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsInstanceId)) {
      query["AssetsInstanceId"] = request.assetsInstanceId;
    }

    if (!$dara.isNull(request.assetsInstanceName)) {
      query["AssetsInstanceName"] = request.assetsInstanceName;
    }

    if (!$dara.isNull(request.assetsType)) {
      query["AssetsType"] = request.assetsType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.publicIp)) {
      query["PublicIp"] = request.publicIp;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceNameFuzzy)) {
      query["ServiceNameFuzzy"] = request.serviceNameFuzzy;
    }

    if (!$dara.isNull(request.sortList)) {
      query["SortList"] = request.sortList;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.suggestLevel)) {
      query["SuggestLevel"] = request.suggestLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetOpenDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetOpenDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetOpenDetailResponse({}));
  }

  /**
   * Retrieves the details of Internet exposure.
   * 
   * @param request - DescribeInternetOpenDetailRequest
   * @returns DescribeInternetOpenDetailResponse
   */
  async describeInternetOpenDetail(request: $_model.DescribeInternetOpenDetailRequest): Promise<$_model.DescribeInternetOpenDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetOpenDetailWithOptions(request, runtime);
  }

  /**
   * Queries the details of Cloud Firewall access control policy groups.
   * 
   * @param request - DescribeInternetOpenIpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetOpenIpResponse
   */
  async describeInternetOpenIpWithOptions(request: $_model.DescribeInternetOpenIpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetOpenIpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsInstanceId)) {
      query["AssetsInstanceId"] = request.assetsInstanceId;
    }

    if (!$dara.isNull(request.assetsInstanceName)) {
      query["AssetsInstanceName"] = request.assetsInstanceName;
    }

    if (!$dara.isNull(request.assetsType)) {
      query["AssetsType"] = request.assetsType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.publicIp)) {
      query["PublicIp"] = request.publicIp;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetOpenIp",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetOpenIpResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetOpenIpResponse({}));
  }

  /**
   * Queries the details of Cloud Firewall access control policy groups.
   * 
   * @param request - DescribeInternetOpenIpRequest
   * @returns DescribeInternetOpenIpResponse
   */
  async describeInternetOpenIp(request: $_model.DescribeInternetOpenIpRequest): Promise<$_model.DescribeInternetOpenIpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetOpenIpWithOptions(request, runtime);
  }

  /**
   * Queries open ports on the Internet.
   * 
   * @remarks
   * ## Rate limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeInternetOpenPortRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetOpenPortResponse
   */
  async describeInternetOpenPortWithOptions(request: $_model.DescribeInternetOpenPortRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetOpenPortResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceNameFuzzy)) {
      query["ServiceNameFuzzy"] = request.serviceNameFuzzy;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.suggestLevel)) {
      query["SuggestLevel"] = request.suggestLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetOpenPort",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetOpenPortResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetOpenPortResponse({}));
  }

  /**
   * Queries open ports on the Internet.
   * 
   * @remarks
   * ## Rate limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeInternetOpenPortRequest
   * @returns DescribeInternetOpenPortResponse
   */
  async describeInternetOpenPort(request: $_model.DescribeInternetOpenPortRequest): Promise<$_model.DescribeInternetOpenPortResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetOpenPortWithOptions(request, runtime);
  }

  /**
   * Queries Internet-facing open services.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeInternetOpenServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetOpenServiceResponse
   */
  async describeInternetOpenServiceWithOptions(request: $_model.DescribeInternetOpenServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetOpenServiceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceNameFuzzy)) {
      query["ServiceNameFuzzy"] = request.serviceNameFuzzy;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.suggestLevel)) {
      query["SuggestLevel"] = request.suggestLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetOpenService",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetOpenServiceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetOpenServiceResponse({}));
  }

  /**
   * Queries Internet-facing open services.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeInternetOpenServiceRequest
   * @returns DescribeInternetOpenServiceResponse
   */
  async describeInternetOpenService(request: $_model.DescribeInternetOpenServiceRequest): Promise<$_model.DescribeInternetOpenServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetOpenServiceWithOptions(request, runtime);
  }

  /**
   * Retrieves Internet exposure statistics.
   * 
   * @param request - DescribeInternetOpenStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetOpenStatisticResponse
   */
  async describeInternetOpenStatisticWithOptions(request: $_model.DescribeInternetOpenStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetOpenStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetOpenStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetOpenStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetOpenStatisticResponse({}));
  }

  /**
   * Retrieves Internet exposure statistics.
   * 
   * @param request - DescribeInternetOpenStatisticRequest
   * @returns DescribeInternetOpenStatisticResponse
   */
  async describeInternetOpenStatistic(request: $_model.DescribeInternetOpenStatisticRequest): Promise<$_model.DescribeInternetOpenStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetOpenStatisticWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of Internet service names.
   * 
   * @param request - DescribeInternetServiceNameListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetServiceNameListResponse
   */
  async describeInternetServiceNameListWithOptions(request: $_model.DescribeInternetServiceNameListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetServiceNameListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetServiceNameList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetServiceNameListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetServiceNameListResponse({}));
  }

  /**
   * Retrieves the list of Internet service names.
   * 
   * @param request - DescribeInternetServiceNameListRequest
   * @returns DescribeInternetServiceNameListResponse
   */
  async describeInternetServiceNameList(request: $_model.DescribeInternetServiceNameListRequest): Promise<$_model.DescribeInternetServiceNameListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetServiceNameListWithOptions(request, runtime);
  }

  /**
   * Retrieves Internet-facing SLB instances.
   * 
   * @param request - DescribeInternetSlbRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetSlbResponse
   */
  async describeInternetSlbWithOptions(request: $_model.DescribeInternetSlbRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetSlbResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.publicIp)) {
      query["PublicIp"] = request.publicIp;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetSlb",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetSlbResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetSlbResponse({}));
  }

  /**
   * Retrieves Internet-facing SLB instances.
   * 
   * @param request - DescribeInternetSlbRequest
   * @returns DescribeInternetSlbResponse
   */
  async describeInternetSlb(request: $_model.DescribeInternetSlbRequest): Promise<$_model.DescribeInternetSlbResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetSlbWithOptions(request, runtime);
  }

  /**
   * Queries the top Internet traffic by time.
   * 
   * @param request - DescribeInternetTimeTopRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetTimeTopResponse
   */
  async describeInternetTimeTopWithOptions(request: $_model.DescribeInternetTimeTopRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetTimeTopResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IPType)) {
      query["IPType"] = request.IPType;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.limit)) {
      query["Limit"] = request.limit;
    }

    if (!$dara.isNull(request.natIP)) {
      query["NatIP"] = request.natIP;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.trafficTime)) {
      query["TrafficTime"] = request.trafficTime;
    }

    if (!$dara.isNull(request.trafficType)) {
      query["TrafficType"] = request.trafficType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetTimeTop",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetTimeTopResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetTimeTopResponse({}));
  }

  /**
   * Queries the top Internet traffic by time.
   * 
   * @param request - DescribeInternetTimeTopRequest
   * @returns DescribeInternetTimeTopResponse
   */
  async describeInternetTimeTop(request: $_model.DescribeInternetTimeTopRequest): Promise<$_model.DescribeInternetTimeTopResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetTimeTopWithOptions(request, runtime);
  }

  /**
   * Queries the top trend chart for Internet traffic.
   * 
   * @remarks
   * Queries the top trend data for Internet traffic.
   * **Before you begin**: Ensure that Cloud Firewall is activated for your account before you call this operation. You can call DescribeUserBuyVersion to query the activation status. If the returned UserStatus is true (valid), Cloud Firewall is activated. If UserStatus is false (invalid) or InstanceStatus is free (no valid instance), Cloud Firewall is not activated for the account or the instance has expired. Activate Cloud Firewall before you call this operation.
   * 
   * @param request - DescribeInternetTrafficTopRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetTrafficTopResponse
   */
  async describeInternetTrafficTopWithOptions(request: $_model.DescribeInternetTrafficTopRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetTrafficTopResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataType)) {
      query["DataType"] = request.dataType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.limit)) {
      query["Limit"] = request.limit;
    }

    if (!$dara.isNull(request.ruleResult)) {
      query["RuleResult"] = request.ruleResult;
    }

    if (!$dara.isNull(request.ruleSource)) {
      query["RuleSource"] = request.ruleSource;
    }

    if (!$dara.isNull(request.showCountryName)) {
      query["ShowCountryName"] = request.showCountryName;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetTrafficTop",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetTrafficTopResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetTrafficTopResponse({}));
  }

  /**
   * Queries the top trend chart for Internet traffic.
   * 
   * @remarks
   * Queries the top trend data for Internet traffic.
   * **Before you begin**: Ensure that Cloud Firewall is activated for your account before you call this operation. You can call DescribeUserBuyVersion to query the activation status. If the returned UserStatus is true (valid), Cloud Firewall is activated. If UserStatus is false (invalid) or InstanceStatus is free (no valid instance), Cloud Firewall is not activated for the account or the instance has expired. Activate Cloud Firewall before you call this operation.
   * 
   * @param request - DescribeInternetTrafficTopRequest
   * @returns DescribeInternetTrafficTopResponse
   */
  async describeInternetTrafficTop(request: $_model.DescribeInternetTrafficTopRequest): Promise<$_model.DescribeInternetTrafficTopResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetTrafficTopWithOptions(request, runtime);
  }

  /**
   * Retrieves Internet traffic trends.
   * 
   * @param request - DescribeInternetTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInternetTrafficTrendResponse
   */
  async describeInternetTrafficTrendWithOptions(request: $_model.DescribeInternetTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInternetTrafficTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.srcPrivateIP)) {
      query["SrcPrivateIP"] = request.srcPrivateIP;
    }

    if (!$dara.isNull(request.srcPublicIP)) {
      query["SrcPublicIP"] = request.srcPublicIP;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.trafficType)) {
      query["TrafficType"] = request.trafficType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInternetTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInternetTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInternetTrafficTrendResponse({}));
  }

  /**
   * Retrieves Internet traffic trends.
   * 
   * @param request - DescribeInternetTrafficTrendRequest
   * @returns DescribeInternetTrafficTrendResponse
   */
  async describeInternetTrafficTrend(request: $_model.DescribeInternetTrafficTrendRequest): Promise<$_model.DescribeInternetTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInternetTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Queries ECS vulnerability trends.
   * 
   * @param request - DescribeInvadeEcsTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEcsTrendResponse
   */
  async describeInvadeEcsTrendWithOptions(request: $_model.DescribeInvadeEcsTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEcsTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEcsTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEcsTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEcsTrendResponse({}));
  }

  /**
   * Queries ECS vulnerability trends.
   * 
   * @param request - DescribeInvadeEcsTrendRequest
   * @returns DescribeInvadeEcsTrendResponse
   */
  async describeInvadeEcsTrend(request: $_model.DescribeInvadeEcsTrendRequest): Promise<$_model.DescribeInvadeEcsTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEcsTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a compromise awareness event.
   * 
   * @param request - DescribeInvadeEventDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEventDetailResponse
   */
  async describeInvadeEventDetailWithOptions(request: $_model.DescribeInvadeEventDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEventDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsInstanceId)) {
      query["AssetsInstanceId"] = request.assetsInstanceId;
    }

    if (!$dara.isNull(request.eventUuid)) {
      query["EventUuid"] = request.eventUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEventDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEventDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEventDetailResponse({}));
  }

  /**
   * Retrieves the details of a compromise awareness event.
   * 
   * @param request - DescribeInvadeEventDetailRequest
   * @returns DescribeInvadeEventDetailResponse
   */
  async describeInvadeEventDetail(request: $_model.DescribeInvadeEventDetailRequest): Promise<$_model.DescribeInvadeEventDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEventDetailWithOptions(request, runtime);
  }

  /**
   * Queries the information about breach awareness events in Cloud Firewall.
   * 
   * @param request - DescribeInvadeEventListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEventListResponse
   */
  async describeInvadeEventListWithOptions(request: $_model.DescribeInvadeEventListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEventListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsIP)) {
      query["AssetsIP"] = request.assetsIP;
    }

    if (!$dara.isNull(request.assetsInstanceId)) {
      query["AssetsInstanceId"] = request.assetsInstanceId;
    }

    if (!$dara.isNull(request.assetsInstanceName)) {
      query["AssetsInstanceName"] = request.assetsInstanceName;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventKey)) {
      query["EventKey"] = request.eventKey;
    }

    if (!$dara.isNull(request.eventName)) {
      query["EventName"] = request.eventName;
    }

    if (!$dara.isNull(request.eventUuid)) {
      query["EventUuid"] = request.eventUuid;
    }

    if (!$dara.isNull(request.isIgnore)) {
      query["IsIgnore"] = request.isIgnore;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.processStatusList)) {
      query["ProcessStatusList"] = request.processStatusList;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEventList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEventListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEventListResponse({}));
  }

  /**
   * Queries the information about breach awareness events in Cloud Firewall.
   * 
   * @param request - DescribeInvadeEventListRequest
   * @returns DescribeInvadeEventListResponse
   */
  async describeInvadeEventList(request: $_model.DescribeInvadeEventListRequest): Promise<$_model.DescribeInvadeEventListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEventListWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of vulnerability names.
   * 
   * @param request - DescribeInvadeEventNameListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEventNameListResponse
   */
  async describeInvadeEventNameListWithOptions(request: $_model.DescribeInvadeEventNameListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEventNameListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEventNameList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEventNameListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEventNameListResponse({}));
  }

  /**
   * Retrieves a list of vulnerability names.
   * 
   * @param request - DescribeInvadeEventNameListRequest
   * @returns DescribeInvadeEventNameListResponse
   */
  async describeInvadeEventNameList(request: $_model.DescribeInvadeEventNameListRequest): Promise<$_model.DescribeInvadeEventNameListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEventNameListWithOptions(request, runtime);
  }

  /**
   * Retrieves the original payload of a vulnerability event.
   * 
   * @remarks
   * Queries the original packet payload of a specified intrusion event. You can locate a single event by using the event UUID (EventUuid) or filter events by public IP address, private IP address, asset instance ID, and time range. StartTime and EndTime are required and must be UNIX timestamps in seconds. The response includes the original payload, the payload length (PayloadLen), and the start and end positions of the matched content in the highlight interval (HighlightStart and HighlightEnd) to help restore alert details.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeInvadeEventPayloadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEventPayloadResponse
   */
  async describeInvadeEventPayloadWithOptions(request: $_model.DescribeInvadeEventPayloadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEventPayloadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsInstanceId)) {
      query["AssetsInstanceId"] = request.assetsInstanceId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventUuid)) {
      query["EventUuid"] = request.eventUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEventPayload",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEventPayloadResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEventPayloadResponse({}));
  }

  /**
   * Retrieves the original payload of a vulnerability event.
   * 
   * @remarks
   * Queries the original packet payload of a specified intrusion event. You can locate a single event by using the event UUID (EventUuid) or filter events by public IP address, private IP address, asset instance ID, and time range. StartTime and EndTime are required and must be UNIX timestamps in seconds. The response includes the original payload, the payload length (PayloadLen), and the start and end positions of the matched content in the highlight interval (HighlightStart and HighlightEnd) to help restore alert details.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeInvadeEventPayloadRequest
   * @returns DescribeInvadeEventPayloadResponse
   */
  async describeInvadeEventPayload(request: $_model.DescribeInvadeEventPayloadRequest): Promise<$_model.DescribeInvadeEventPayloadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEventPayloadWithOptions(request, runtime);
  }

  /**
   * Retrieves vulnerability event statistics.
   * 
   * @param request - DescribeInvadeEventStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInvadeEventStatisticResponse
   */
  async describeInvadeEventStatisticWithOptions(request: $_model.DescribeInvadeEventStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInvadeEventStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInvadeEventStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInvadeEventStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInvadeEventStatisticResponse({}));
  }

  /**
   * Retrieves vulnerability event statistics.
   * 
   * @param request - DescribeInvadeEventStatisticRequest
   * @returns DescribeInvadeEventStatisticResponse
   */
  async describeInvadeEventStatistic(request: $_model.DescribeInvadeEventStatisticRequest): Promise<$_model.DescribeInvadeEventStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInvadeEventStatisticWithOptions(request, runtime);
  }

  /**
   * Queries the IPS private IP tracing list.
   * 
   * @remarks
   * This operation is generally used to perform paged queries on the information about assets protected by Cloud Firewall.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DescribeIpsPrivateAssocRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIpsPrivateAssocResponse
   */
  async describeIpsPrivateAssocWithOptions(request: $_model.DescribeIpsPrivateAssocRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIpsPrivateAssocResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.publicIp)) {
      query["PublicIp"] = request.publicIp;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIpsPrivateAssoc",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIpsPrivateAssocResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIpsPrivateAssocResponse({}));
  }

  /**
   * Queries the IPS private IP tracing list.
   * 
   * @remarks
   * This operation is generally used to perform paged queries on the information about assets protected by Cloud Firewall.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DescribeIpsPrivateAssocRequest
   * @returns DescribeIpsPrivateAssocResponse
   */
  async describeIpsPrivateAssoc(request: $_model.DescribeIpsPrivateAssocRequest): Promise<$_model.DescribeIpsPrivateAssocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeIpsPrivateAssocWithOptions(request, runtime);
  }

  /**
   * Queries the ISP information.
   * 
   * @param request - DescribeIspInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIspInfoResponse
   */
  async describeIspInfoWithOptions(request: $_model.DescribeIspInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIspInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIspInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIspInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIspInfoResponse({}));
  }

  /**
   * Queries the ISP information.
   * 
   * @param request - DescribeIspInfoRequest
   * @returns DescribeIspInfoResponse
   */
  async describeIspInfo(request: $_model.DescribeIspInfoRequest): Promise<$_model.DescribeIspInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeIspInfoWithOptions(request, runtime);
  }

  /**
   * Queries geolocation information.
   * 
   * @param request - DescribeLocationInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLocationInfoResponse
   */
  async describeLocationInfoWithOptions(request: $_model.DescribeLocationInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLocationInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLocationInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLocationInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLocationInfoResponse({}));
  }

  /**
   * Queries geolocation information.
   * 
   * @param request - DescribeLocationInfoRequest
   * @returns DescribeLocationInfoResponse
   */
  async describeLocationInfo(request: $_model.DescribeLocationInfoRequest): Promise<$_model.DescribeLocationInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLocationInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves Simple Log Service information.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLogStoreInfoResponse
   */
  async describeLogStoreInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLogStoreInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLogStoreInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLogStoreInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLogStoreInfoResponse({}));
  }

  /**
   * Retrieves Simple Log Service information.
   * @returns DescribeLogStoreInfoResponse
   */
  async describeLogStoreInfo(): Promise<$_model.DescribeLogStoreInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLogStoreInfoWithOptions(runtime);
  }

  /**
   * Queries member information.
   * 
   * @param request - DescribeMemberInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMemberInfoResponse
   */
  async describeMemberInfoWithOptions(request: $_model.DescribeMemberInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMemberInfoResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMemberInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMemberInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMemberInfoResponse({}));
  }

  /**
   * Queries member information.
   * 
   * @param request - DescribeMemberInfoRequest
   * @returns DescribeMemberInfoResponse
   */
  async describeMemberInfo(request: $_model.DescribeMemberInfoRequest): Promise<$_model.DescribeMemberInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMemberInfoWithOptions(request, runtime);
  }

  /**
   * Queries the pagination status of NAT firewalls.
   * 
   * @param request - DescribeNatAclPageStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatAclPageStatusResponse
   */
  async describeNatAclPageStatusWithOptions(request: $_model.DescribeNatAclPageStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatAclPageStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatAclPageStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatAclPageStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatAclPageStatusResponse({}));
  }

  /**
   * Queries the pagination status of NAT firewalls.
   * 
   * @param request - DescribeNatAclPageStatusRequest
   * @returns DescribeNatAclPageStatusResponse
   */
  async describeNatAclPageStatus(request: $_model.DescribeNatAclPageStatusRequest): Promise<$_model.DescribeNatAclPageStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatAclPageStatusWithOptions(request, runtime);
  }

  /**
   * Queries the access control policy groups for NAT firewalls.
   * 
   * @param request - DescribeNatFirewallAclGroupListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallAclGroupListResponse
   */
  async describeNatFirewallAclGroupListWithOptions(request: $_model.DescribeNatFirewallAclGroupListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallAclGroupListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallAclGroupList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallAclGroupListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallAclGroupListResponse({}));
  }

  /**
   * Queries the access control policy groups for NAT firewalls.
   * 
   * @param request - DescribeNatFirewallAclGroupListRequest
   * @returns DescribeNatFirewallAclGroupListResponse
   */
  async describeNatFirewallAclGroupList(request: $_model.DescribeNatFirewallAclGroupListRequest): Promise<$_model.DescribeNatFirewallAclGroupListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallAclGroupListWithOptions(request, runtime);
  }

  /**
   * Queries the access control policies for NAT firewalls.
   * 
   * @remarks
   * This operation queries access control policies for NAT firewalls and returns the results in a paginated list.
   * 
   * @param request - DescribeNatFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallControlPolicyResponse
   */
  async describeNatFirewallControlPolicyWithOptions(request: $_model.DescribeNatFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallControlPolicyResponse({}));
  }

  /**
   * Queries the access control policies for NAT firewalls.
   * 
   * @remarks
   * This operation queries access control policies for NAT firewalls and returns the results in a paginated list.
   * 
   * @param request - DescribeNatFirewallControlPolicyRequest
   * @returns DescribeNatFirewallControlPolicyResponse
   */
  async describeNatFirewallControlPolicy(request: $_model.DescribeNatFirewallControlPolicyRequest): Promise<$_model.DescribeNatFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the NAT firewall interception trend on the overview page.
   * 
   * @param request - DescribeNatFirewallDropTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallDropTrafficTrendResponse
   */
  async describeNatFirewallDropTrafficTrendWithOptions(request: $_model.DescribeNatFirewallDropTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallDropTrafficTrendResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallDropTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallDropTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallDropTrafficTrendResponse({}));
  }

  /**
   * Queries the NAT firewall interception trend on the overview page.
   * 
   * @param request - DescribeNatFirewallDropTrafficTrendRequest
   * @returns DescribeNatFirewallDropTrafficTrendResponse
   */
  async describeNatFirewallDropTrafficTrend(request: $_model.DescribeNatFirewallDropTrafficTrendRequest): Promise<$_model.DescribeNatFirewallDropTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallDropTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Queries the details of NAT firewalls.
   * 
   * @param request - DescribeNatFirewallListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallListResponse
   */
  async describeNatFirewallListWithOptions(request: $_model.DescribeNatFirewallListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.proxyName)) {
      query["ProxyName"] = request.proxyName;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallListResponse({}));
  }

  /**
   * Queries the details of NAT firewalls.
   * 
   * @param request - DescribeNatFirewallListRequest
   * @returns DescribeNatFirewallListResponse
   */
  async describeNatFirewallList(request: $_model.DescribeNatFirewallListRequest): Promise<$_model.DescribeNatFirewallListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallListWithOptions(request, runtime);
  }

  /**
   * Queries the effective policy priority range for an access control policy of a NAT firewall.
   * 
   * @remarks
   * This operation is typically used to query the effective policy priority range for an access control policy that manages outbound traffic of a NAT firewall.
   * 
   * @param request - DescribeNatFirewallPolicyPriorUsedRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallPolicyPriorUsedResponse
   */
  async describeNatFirewallPolicyPriorUsedWithOptions(request: $_model.DescribeNatFirewallPolicyPriorUsedRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallPolicyPriorUsedResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallPolicyPriorUsed",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallPolicyPriorUsedResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallPolicyPriorUsedResponse({}));
  }

  /**
   * Queries the effective policy priority range for an access control policy of a NAT firewall.
   * 
   * @remarks
   * This operation is typically used to query the effective policy priority range for an access control policy that manages outbound traffic of a NAT firewall.
   * 
   * @param request - DescribeNatFirewallPolicyPriorUsedRequest
   * @returns DescribeNatFirewallPolicyPriorUsedResponse
   */
  async describeNatFirewallPolicyPriorUsed(request: $_model.DescribeNatFirewallPolicyPriorUsedRequest): Promise<$_model.DescribeNatFirewallPolicyPriorUsedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallPolicyPriorUsedWithOptions(request, runtime);
  }

  /**
   * Queries the precheck results of a NAT firewall.
   * 
   * @param request - DescribeNatFirewallPrecheckDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallPrecheckDetailResponse
   */
  async describeNatFirewallPrecheckDetailWithOptions(request: $_model.DescribeNatFirewallPrecheckDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallPrecheckDetailResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallPrecheckDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallPrecheckDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallPrecheckDetailResponse({}));
  }

  /**
   * Queries the precheck results of a NAT firewall.
   * 
   * @param request - DescribeNatFirewallPrecheckDetailRequest
   * @returns DescribeNatFirewallPrecheckDetailResponse
   */
  async describeNatFirewallPrecheckDetail(request: $_model.DescribeNatFirewallPrecheckDetailRequest): Promise<$_model.DescribeNatFirewallPrecheckDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallPrecheckDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves the NAT firewall quota.
   * 
   * @param request - DescribeNatFirewallQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallQuotaResponse
   */
  async describeNatFirewallQuotaWithOptions(request: $_model.DescribeNatFirewallQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallQuota",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallQuotaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallQuotaResponse({}));
  }

  /**
   * Retrieves the NAT firewall quota.
   * 
   * @param request - DescribeNatFirewallQuotaRequest
   * @returns DescribeNatFirewallQuotaResponse
   */
  async describeNatFirewallQuota(request: $_model.DescribeNatFirewallQuotaRequest): Promise<$_model.DescribeNatFirewallQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallQuotaWithOptions(request, runtime);
  }

  /**
   * Queries the top traffic of a NAT firewall at a specific point in time.
   * 
   * @param request - DescribeNatFirewallTimeTopRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallTimeTopResponse
   */
  async describeNatFirewallTimeTopWithOptions(request: $_model.DescribeNatFirewallTimeTopRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallTimeTopResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallTimeTop",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallTimeTopResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallTimeTopResponse({}));
  }

  /**
   * Queries the top traffic of a NAT firewall at a specific point in time.
   * 
   * @param request - DescribeNatFirewallTimeTopRequest
   * @returns DescribeNatFirewallTimeTopResponse
   */
  async describeNatFirewallTimeTop(request: $_model.DescribeNatFirewallTimeTopRequest): Promise<$_model.DescribeNatFirewallTimeTopResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallTimeTopWithOptions(request, runtime);
  }

  /**
   * Queries the NAT traffic trends on the overview page.
   * 
   * @param request - DescribeNatFirewallTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNatFirewallTrafficTrendResponse
   */
  async describeNatFirewallTrafficTrendWithOptions(request: $_model.DescribeNatFirewallTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNatFirewallTrafficTrendResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNatFirewallTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNatFirewallTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNatFirewallTrafficTrendResponse({}));
  }

  /**
   * Queries the NAT traffic trends on the overview page.
   * 
   * @param request - DescribeNatFirewallTrafficTrendRequest
   * @returns DescribeNatFirewallTrafficTrendResponse
   */
  async describeNatFirewallTrafficTrend(request: $_model.DescribeNatFirewallTrafficTrendRequest): Promise<$_model.DescribeNatFirewallTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNatFirewallTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Queries a list of network instances.
   * 
   * @param request - DescribeNetworkInstanceListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkInstanceListResponse
   */
  async describeNetworkInstanceListWithOptions(request: $_model.DescribeNetworkInstanceListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkInstanceListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.connectType)) {
      query["ConnectType"] = request.connectType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkInstanceList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkInstanceListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkInstanceListResponse({}));
  }

  /**
   * Queries a list of network instances.
   * 
   * @param request - DescribeNetworkInstanceListRequest
   * @returns DescribeNetworkInstanceListResponse
   */
  async describeNetworkInstanceList(request: $_model.DescribeNetworkInstanceListRequest): Promise<$_model.DescribeNetworkInstanceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkInstanceListWithOptions(request, runtime);
  }

  /**
   * Queries the relationships between network instances.
   * 
   * @param request - DescribeNetworkInstanceRelationListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkInstanceRelationListResponse
   */
  async describeNetworkInstanceRelationListWithOptions(request: $_model.DescribeNetworkInstanceRelationListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkInstanceRelationListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectType)) {
      query["ConnectType"] = request.connectType;
    }

    if (!$dara.isNull(request.firewallConfigureStatus)) {
      query["FirewallConfigureStatus"] = request.firewallConfigureStatus;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.networkInstanceId)) {
      query["NetworkInstanceId"] = request.networkInstanceId;
    }

    if (!$dara.isNull(request.peerNetworkInstanceId)) {
      query["PeerNetworkInstanceId"] = request.peerNetworkInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkInstanceRelationList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkInstanceRelationListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkInstanceRelationListResponse({}));
  }

  /**
   * Queries the relationships between network instances.
   * 
   * @param request - DescribeNetworkInstanceRelationListRequest
   * @returns DescribeNetworkInstanceRelationListResponse
   */
  async describeNetworkInstanceRelationList(request: $_model.DescribeNetworkInstanceRelationListRequest): Promise<$_model.DescribeNetworkInstanceRelationListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkInstanceRelationListWithOptions(request, runtime);
  }

  /**
   * Queries the ratio of the top network traffic.
   * 
   * @param request - DescribeNetworkTrafficTopRatioRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkTrafficTopRatioResponse
   */
  async describeNetworkTrafficTopRatioWithOptions(request: $_model.DescribeNetworkTrafficTopRatioRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkTrafficTopRatioResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.assetIP)) {
      query["AssetIP"] = request.assetIP;
    }

    if (!$dara.isNull(request.assetRegion)) {
      query["AssetRegion"] = request.assetRegion;
    }

    if (!$dara.isNull(request.dataType)) {
      query["DataType"] = request.dataType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.dstPort)) {
      query["DstPort"] = request.dstPort;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ipProperty)) {
      query["IpProperty"] = request.ipProperty;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.location)) {
      query["Location"] = request.location;
    }

    if (!$dara.isNull(request.ruleResult)) {
      query["RuleResult"] = request.ruleResult;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkTrafficTopRatio",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkTrafficTopRatioResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkTrafficTopRatioResponse({}));
  }

  /**
   * Queries the ratio of the top network traffic.
   * 
   * @param request - DescribeNetworkTrafficTopRatioRequest
   * @returns DescribeNetworkTrafficTopRatioResponse
   */
  async describeNetworkTrafficTopRatio(request: $_model.DescribeNetworkTrafficTopRatioRequest): Promise<$_model.DescribeNetworkTrafficTopRatioResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkTrafficTopRatioWithOptions(request, runtime);
  }

  /**
   * Retrieves the statistics of access sources for open IP addresses. Before calling this operation, you must purchase and activate Cloud Firewall. You can check the activation status by using the UserStatus parameter returned by DescribeUserBuyVersion. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOpenIpAccessSrcStatRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenIpAccessSrcStatResponse
   */
  async describeOpenIpAccessSrcStatWithOptions(request: $_model.DescribeOpenIpAccessSrcStatRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenIpAccessSrcStatResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIp)) {
      query["DstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenIpAccessSrcStat",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenIpAccessSrcStatResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenIpAccessSrcStatResponse({}));
  }

  /**
   * Retrieves the statistics of access sources for open IP addresses. Before calling this operation, you must purchase and activate Cloud Firewall. You can check the activation status by using the UserStatus parameter returned by DescribeUserBuyVersion. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOpenIpAccessSrcStatRequest
   * @returns DescribeOpenIpAccessSrcStatResponse
   */
  async describeOpenIpAccessSrcStat(request: $_model.DescribeOpenIpAccessSrcStatRequest): Promise<$_model.DescribeOpenIpAccessSrcStatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenIpAccessSrcStatWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of outbound assets.
   * 
   * @param request - DescribeOutgoingAssetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingAssetListResponse
   */
  async describeOutgoingAssetListWithOptions(request: $_model.DescribeOutgoingAssetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingAssetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetsRegion)) {
      query["AssetsRegion"] = request.assetsRegion;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.IPType)) {
      query["IPType"] = request.IPType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.natGatewayName)) {
      query["NatGatewayName"] = request.natGatewayName;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.securityRisk)) {
      query["SecurityRisk"] = request.securityRisk;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingAssetList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingAssetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingAssetListResponse({}));
  }

  /**
   * Retrieves the list of outbound assets.
   * 
   * @param request - DescribeOutgoingAssetListRequest
   * @returns DescribeOutgoingAssetListResponse
   */
  async describeOutgoingAssetList(request: $_model.DescribeOutgoingAssetListRequest): Promise<$_model.DescribeOutgoingAssetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingAssetListWithOptions(request, runtime);
  }

  /**
   * Queries outbound destinations.
   * 
   * @param request - DescribeOutgoingDestinationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDestinationResponse
   */
  async describeOutgoingDestinationWithOptions(request: $_model.DescribeOutgoingDestinationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDestinationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclCoverage)) {
      query["AclCoverage"] = request.aclCoverage;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.isAITraffic)) {
      query["IsAITraffic"] = request.isAITraffic;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.securitySuggest)) {
      query["SecuritySuggest"] = request.securitySuggest;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDestination",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDestinationResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDestinationResponse({}));
  }

  /**
   * Queries outbound destinations.
   * 
   * @param request - DescribeOutgoingDestinationRequest
   * @returns DescribeOutgoingDestinationResponse
   */
  async describeOutgoingDestination(request: $_model.DescribeOutgoingDestinationRequest): Promise<$_model.DescribeOutgoingDestinationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDestinationWithOptions(request, runtime);
  }

  /**
   * Queries the destination categories of outbound connections.
   * 
   * @param request - DescribeOutgoingDestinationCategoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDestinationCategoryResponse
   */
  async describeOutgoingDestinationCategoryWithOptions(request: $_model.DescribeOutgoingDestinationCategoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDestinationCategoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.dstType)) {
      query["DstType"] = request.dstType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.typeId)) {
      query["TypeId"] = request.typeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDestinationCategory",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDestinationCategoryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDestinationCategoryResponse({}));
  }

  /**
   * Queries the destination categories of outbound connections.
   * 
   * @param request - DescribeOutgoingDestinationCategoryRequest
   * @returns DescribeOutgoingDestinationCategoryResponse
   */
  async describeOutgoingDestinationCategory(request: $_model.DescribeOutgoingDestinationCategoryRequest): Promise<$_model.DescribeOutgoingDestinationCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDestinationCategoryWithOptions(request, runtime);
  }

  /**
   * Queries the destination IP addresses of outbound connections.
   * 
   * @remarks
   * This operation queries the destination IP addresses of outbound connections.
   * ## Before you begin
   * - Make sure that Cloud Firewall is activated for your account. Both subscription and pay-as-you-go editions are supported.
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOutgoingDestinationIPRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDestinationIPResponse
   */
  async describeOutgoingDestinationIPWithOptions(request: $_model.DescribeOutgoingDestinationIPRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDestinationIPResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagIdNew)) {
      query["TagIdNew"] = request.tagIdNew;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDestinationIP",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDestinationIPResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDestinationIPResponse({}));
  }

  /**
   * Queries the destination IP addresses of outbound connections.
   * 
   * @remarks
   * This operation queries the destination IP addresses of outbound connections.
   * ## Before you begin
   * - Make sure that Cloud Firewall is activated for your account. Both subscription and pay-as-you-go editions are supported.
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOutgoingDestinationIPRequest
   * @returns DescribeOutgoingDestinationIPResponse
   */
  async describeOutgoingDestinationIP(request: $_model.DescribeOutgoingDestinationIPRequest): Promise<$_model.DescribeOutgoingDestinationIPResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDestinationIPWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of outbound destination IP addresses.
   * 
   * @param request - DescribeOutgoingDestinationIPDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDestinationIPDetailResponse
   */
  async describeOutgoingDestinationIPDetailWithOptions(request: $_model.DescribeOutgoingDestinationIPDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDestinationIPDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclCoverage)) {
      query["AclCoverage"] = request.aclCoverage;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IPType)) {
      query["IPType"] = request.IPType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDestinationIPDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDestinationIPDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDestinationIPDetailResponse({}));
  }

  /**
   * Retrieves the details of outbound destination IP addresses.
   * 
   * @param request - DescribeOutgoingDestinationIPDetailRequest
   * @returns DescribeOutgoingDestinationIPDetailResponse
   */
  async describeOutgoingDestinationIPDetail(request: $_model.DescribeOutgoingDestinationIPDetailRequest): Promise<$_model.DescribeOutgoingDestinationIPDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDestinationIPDetailWithOptions(request, runtime);
  }

  /**
   * Queries the domain name information for outbound connections.
   * 
   * @param request - DescribeOutgoingDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDomainResponse
   */
  async describeOutgoingDomainWithOptions(request: $_model.DescribeOutgoingDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dataType)) {
      query["DataType"] = request.dataType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.isAITraffic)) {
      query["IsAITraffic"] = request.isAITraffic;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagIdNew)) {
      query["TagIdNew"] = request.tagIdNew;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDomain",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDomainResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDomainResponse({}));
  }

  /**
   * Queries the domain name information for outbound connections.
   * 
   * @param request - DescribeOutgoingDomainRequest
   * @returns DescribeOutgoingDomainResponse
   */
  async describeOutgoingDomain(request: $_model.DescribeOutgoingDomainRequest): Promise<$_model.DescribeOutgoingDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDomainWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an outbound domain.
   * 
   * @param request - DescribeOutgoingDomainDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingDomainDetailResponse
   */
  async describeOutgoingDomainDetailWithOptions(request: $_model.DescribeOutgoingDomainDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingDomainDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclCoverage)) {
      query["AclCoverage"] = request.aclCoverage;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.domainList)) {
      query["DomainList"] = request.domainList;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IPType)) {
      query["IPType"] = request.IPType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingDomainDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingDomainDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingDomainDetailResponse({}));
  }

  /**
   * Retrieves the details of an outbound domain.
   * 
   * @param request - DescribeOutgoingDomainDetailRequest
   * @returns DescribeOutgoingDomainDetailResponse
   */
  async describeOutgoingDomainDetail(request: $_model.DescribeOutgoingDomainDetailRequest): Promise<$_model.DescribeOutgoingDomainDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingDomainDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves the number of intrusion prevention risks. Before you call this operation, activate Cloud Firewall. You can check the activation status by using the UserStatus parameter returned by DescribeUserBuyVersion. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOutgoingRiskDomainAndIpCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingRiskDomainAndIpCountResponse
   */
  async describeOutgoingRiskDomainAndIpCountWithOptions(request: $_model.DescribeOutgoingRiskDomainAndIpCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingRiskDomainAndIpCountResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingRiskDomainAndIpCount",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingRiskDomainAndIpCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingRiskDomainAndIpCountResponse({}));
  }

  /**
   * Retrieves the number of intrusion prevention risks. Before you call this operation, activate Cloud Firewall. You can check the activation status by using the UserStatus parameter returned by DescribeUserBuyVersion. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - DescribeOutgoingRiskDomainAndIpCountRequest
   * @returns DescribeOutgoingRiskDomainAndIpCountResponse
   */
  async describeOutgoingRiskDomainAndIpCount(request: $_model.DescribeOutgoingRiskDomainAndIpCountRequest): Promise<$_model.DescribeOutgoingRiskDomainAndIpCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingRiskDomainAndIpCountWithOptions(request, runtime);
  }

  /**
   * Queries the trend of outbound connection risks.
   * 
   * @remarks
   * This operation queries the trend of outbound connection risks.
   * ## Before you begin
   * - Ensure that Cloud Firewall is activated before you call this operation.
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. If false is returned, the service is not activated.
   * 
   * @param request - DescribeOutgoingRiskTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingRiskTrendResponse
   */
  async describeOutgoingRiskTrendWithOptions(request: $_model.DescribeOutgoingRiskTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingRiskTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingRiskTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingRiskTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingRiskTrendResponse({}));
  }

  /**
   * Queries the trend of outbound connection risks.
   * 
   * @remarks
   * This operation queries the trend of outbound connection risks.
   * ## Before you begin
   * - Ensure that Cloud Firewall is activated before you call this operation.
   * - You can call the DescribeUserBuyVersion operation to query the UserStatus parameter. If false is returned, the service is not activated.
   * 
   * @param request - DescribeOutgoingRiskTrendRequest
   * @returns DescribeOutgoingRiskTrendResponse
   */
  async describeOutgoingRiskTrend(request: $_model.DescribeOutgoingRiskTrendRequest): Promise<$_model.DescribeOutgoingRiskTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingRiskTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves outbound connection statistics.
   * 
   * @param request - DescribeOutgoingStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingStatisticResponse
   */
  async describeOutgoingStatisticWithOptions(request: $_model.DescribeOutgoingStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingStatisticResponse({}));
  }

  /**
   * Retrieves outbound connection statistics.
   * 
   * @param request - DescribeOutgoingStatisticRequest
   * @returns DescribeOutgoingStatisticResponse
   */
  async describeOutgoingStatistic(request: $_model.DescribeOutgoingStatisticRequest): Promise<$_model.DescribeOutgoingStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingStatisticWithOptions(request, runtime);
  }

  /**
   * Queries outbound connection tags.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. If you exceed the limit, API calls are throttled, which may affect your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - DescribeOutgoingTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOutgoingTagResponse
   */
  async describeOutgoingTagWithOptions(request: $_model.DescribeOutgoingTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOutgoingTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dstType)) {
      query["DstType"] = request.dstType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOutgoingTag",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOutgoingTagResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOutgoingTagResponse({}));
  }

  /**
   * Queries outbound connection tags.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. If you exceed the limit, API calls are throttled, which may affect your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - DescribeOutgoingTagRequest
   * @returns DescribeOutgoingTagResponse
   */
  async describeOutgoingTag(request: $_model.DescribeOutgoingTagRequest): Promise<$_model.DescribeOutgoingTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOutgoingTagWithOptions(request, runtime);
  }

  /**
   * Queries the FAQ for a page.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribePageDocuments is deprecated
   * 
   * @param request - DescribePageDocumentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePageDocumentsResponse
   */
  async describePageDocumentsWithOptions(request: $_model.DescribePageDocumentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePageDocumentsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageName)) {
      query["PageName"] = request.pageName;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.tabName)) {
      query["TabName"] = request.tabName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePageDocuments",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePageDocumentsResponse>(await this.callApi(params, req, runtime), new $_model.DescribePageDocumentsResponse({}));
  }

  /**
   * Queries the FAQ for a page.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI DescribePageDocuments is deprecated
   * 
   * @param request - DescribePageDocumentsRequest
   * @returns DescribePageDocumentsResponse
   */
  // Deprecated
  async describePageDocuments(request: $_model.DescribePageDocumentsRequest): Promise<$_model.DescribePageDocumentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePageDocumentsWithOptions(request, runtime);
  }

  /**
   * Queries the enabling status of the strict mode for access control policies.
   * 
   * @remarks
   * This operation is generally used to query the enabling status of the strict mode for access control policies.
   * ## Before you begin
   * - Before you call this operation, you must purchase and activate Cloud Firewall. You can activate it on the Cloud Firewall buy page (China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl).
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - DescribePolicyAdvancedConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePolicyAdvancedConfigResponse
   */
  async describePolicyAdvancedConfigWithOptions(request: $_model.DescribePolicyAdvancedConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePolicyAdvancedConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePolicyAdvancedConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePolicyAdvancedConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribePolicyAdvancedConfigResponse({}));
  }

  /**
   * Queries the enabling status of the strict mode for access control policies.
   * 
   * @remarks
   * This operation is generally used to query the enabling status of the strict mode for access control policies.
   * ## Before you begin
   * - Before you call this operation, you must purchase and activate Cloud Firewall. You can activate it on the Cloud Firewall buy page (China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn; International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl).
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - DescribePolicyAdvancedConfigRequest
   * @returns DescribePolicyAdvancedConfigResponse
   */
  async describePolicyAdvancedConfig(request: $_model.DescribePolicyAdvancedConfigRequest): Promise<$_model.DescribePolicyAdvancedConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePolicyAdvancedConfigWithOptions(request, runtime);
  }

  /**
   * Queries the effective priority range of access control policies.
   * 
   * @remarks
   * This operation queries the effective priority range of access control policies for inbound and outbound traffic.
   * ## QPS limit
   * The QPS limit for this operation is 10 requests per second per user. Calls that exceed this limit are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribePolicyPriorUsedRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePolicyPriorUsedResponse
   */
  async describePolicyPriorUsedWithOptions(request: $_model.DescribePolicyPriorUsedRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePolicyPriorUsedResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePolicyPriorUsed",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePolicyPriorUsedResponse>(await this.callApi(params, req, runtime), new $_model.DescribePolicyPriorUsedResponse({}));
  }

  /**
   * Queries the effective priority range of access control policies.
   * 
   * @remarks
   * This operation queries the effective priority range of access control policies for inbound and outbound traffic.
   * ## QPS limit
   * The QPS limit for this operation is 10 requests per second per user. Calls that exceed this limit are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribePolicyPriorUsedRequest
   * @returns DescribePolicyPriorUsedResponse
   */
  async describePolicyPriorUsed(request: $_model.DescribePolicyPriorUsedRequest): Promise<$_model.DescribePolicyPriorUsedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePolicyPriorUsedWithOptions(request, runtime);
  }

  /**
   * Queries pay-as-you-go 2.0 bills.
   * 
   * @remarks
   * For pay-as-you-go users, the billing details are accurate to the specific resource instance level. For subscription users, only overall queries are supported.
   * 
   * @param request - DescribePostpayBillRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayBillResponse
   */
  async describePostpayBillWithOptions(request: $_model.DescribePostpayBillRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayBillResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayBill",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayBillResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayBillResponse({}));
  }

  /**
   * Queries pay-as-you-go 2.0 bills.
   * 
   * @remarks
   * For pay-as-you-go users, the billing details are accurate to the specific resource instance level. For subscription users, only overall queries are supported.
   * 
   * @param request - DescribePostpayBillRequest
   * @returns DescribePostpayBillResponse
   */
  async describePostpayBill(request: $_model.DescribePostpayBillRequest): Promise<$_model.DescribePostpayBillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayBillWithOptions(request, runtime);
  }

  /**
   * Queries the protection status of the pay-as-you-go edition.
   * 
   * @param request - DescribePostpayEnabledProtectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayEnabledProtectionResponse
   */
  async describePostpayEnabledProtectionWithOptions(request: $_model.DescribePostpayEnabledProtectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayEnabledProtectionResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayEnabledProtection",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayEnabledProtectionResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayEnabledProtectionResponse({}));
  }

  /**
   * Queries the protection status of the pay-as-you-go edition.
   * 
   * @param request - DescribePostpayEnabledProtectionRequest
   * @returns DescribePostpayEnabledProtectionResponse
   */
  async describePostpayEnabledProtection(request: $_model.DescribePostpayEnabledProtectionRequest): Promise<$_model.DescribePostpayEnabledProtectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayEnabledProtectionWithOptions(request, runtime);
  }

  /**
   * Queries the details of pay-as-you-go billing traffic.
   * 
   * @remarks
   * For pay-as-you-go users, the details are accurate to the specific resource instance level. For subscription users, only overall queries are supported.
   * 
   * @param request - DescribePostpayTrafficDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayTrafficDetailResponse
   */
  async describePostpayTrafficDetailWithOptions(request: $_model.DescribePostpayTrafficDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayTrafficDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.searchItem)) {
      query["SearchItem"] = request.searchItem;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.trafficType)) {
      query["TrafficType"] = request.trafficType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayTrafficDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayTrafficDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayTrafficDetailResponse({}));
  }

  /**
   * Queries the details of pay-as-you-go billing traffic.
   * 
   * @remarks
   * For pay-as-you-go users, the details are accurate to the specific resource instance level. For subscription users, only overall queries are supported.
   * 
   * @param request - DescribePostpayTrafficDetailRequest
   * @returns DescribePostpayTrafficDetailResponse
   */
  async describePostpayTrafficDetail(request: $_model.DescribePostpayTrafficDetailRequest): Promise<$_model.DescribePostpayTrafficDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayTrafficDetailWithOptions(request, runtime);
  }

  /**
   * Queries the total pay-as-you-go traffic for all border firewalls.
   * 
   * @remarks
   * The statistics are for the current Cloud Firewall instance and include all data from the date of purchase.
   * 
   * @param request - DescribePostpayTrafficTotalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayTrafficTotalResponse
   */
  async describePostpayTrafficTotalWithOptions(request: $_model.DescribePostpayTrafficTotalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayTrafficTotalResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayTrafficTotal",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayTrafficTotalResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayTrafficTotalResponse({}));
  }

  /**
   * Queries the total pay-as-you-go traffic for all border firewalls.
   * 
   * @remarks
   * The statistics are for the current Cloud Firewall instance and include all data from the date of purchase.
   * 
   * @param request - DescribePostpayTrafficTotalRequest
   * @returns DescribePostpayTrafficTotalResponse
   */
  async describePostpayTrafficTotal(request: $_model.DescribePostpayTrafficTotalRequest): Promise<$_model.DescribePostpayTrafficTotalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayTrafficTotalWithOptions(request, runtime);
  }

  /**
   * Queries the status of the Internet Border switch module for pay-as-you-go users.
   * 
   * @param request - DescribePostpayUserInternetStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayUserInternetStatusResponse
   */
  async describePostpayUserInternetStatusWithOptions(request: $_model.DescribePostpayUserInternetStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayUserInternetStatusResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayUserInternetStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayUserInternetStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayUserInternetStatusResponse({}));
  }

  /**
   * Queries the status of the Internet Border switch module for pay-as-you-go users.
   * 
   * @param request - DescribePostpayUserInternetStatusRequest
   * @returns DescribePostpayUserInternetStatusResponse
   */
  async describePostpayUserInternetStatus(request: $_model.DescribePostpayUserInternetStatusRequest): Promise<$_model.DescribePostpayUserInternetStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayUserInternetStatusWithOptions(request, runtime);
  }

  /**
   * Queries the NAT border firewall status for a pay-as-you-go Cloud Firewall.
   * 
   * @param request - DescribePostpayUserNatStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayUserNatStatusResponse
   */
  async describePostpayUserNatStatusWithOptions(request: $_model.DescribePostpayUserNatStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayUserNatStatusResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayUserNatStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayUserNatStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayUserNatStatusResponse({}));
  }

  /**
   * Queries the NAT border firewall status for a pay-as-you-go Cloud Firewall.
   * 
   * @param request - DescribePostpayUserNatStatusRequest
   * @returns DescribePostpayUserNatStatusResponse
   */
  async describePostpayUserNatStatus(request: $_model.DescribePostpayUserNatStatusRequest): Promise<$_model.DescribePostpayUserNatStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayUserNatStatusWithOptions(request, runtime);
  }

  /**
   * Queries the status of the VPC firewall switch module for pay-as-you-go users.
   * 
   * @param request - DescribePostpayUserVpcStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePostpayUserVpcStatusResponse
   */
  async describePostpayUserVpcStatusWithOptions(request: $_model.DescribePostpayUserVpcStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePostpayUserVpcStatusResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePostpayUserVpcStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePostpayUserVpcStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribePostpayUserVpcStatusResponse({}));
  }

  /**
   * Queries the status of the VPC firewall switch module for pay-as-you-go users.
   * 
   * @param request - DescribePostpayUserVpcStatusRequest
   * @returns DescribePostpayUserVpcStatusResponse
   */
  async describePostpayUserVpcStatus(request: $_model.DescribePostpayUserVpcStatusRequest): Promise<$_model.DescribePostpayUserVpcStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePostpayUserVpcStatusWithOptions(request, runtime);
  }

  /**
   * Queries prefix lists.
   * 
   * @param request - DescribePrefixListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrefixListsResponse
   */
  async describePrefixListsWithOptions(request: $_model.DescribePrefixListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrefixListsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrefixLists",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrefixListsResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrefixListsResponse({}));
  }

  /**
   * Queries prefix lists.
   * 
   * @param request - DescribePrefixListsRequest
   * @returns DescribePrefixListsResponse
   */
  async describePrefixLists(request: $_model.DescribePrefixListsRequest): Promise<$_model.DescribePrefixListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrefixListsWithOptions(request, runtime);
  }

  /**
   * Queries the overview of subscription 2.0 bills.
   * 
   * @remarks
   * The statistical scope covers the current Cloud Firewall instances of the user and includes all data since the purchase date.
   * 
   * @param request - DescribePrepayBillTotalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrepayBillTotalResponse
   */
  async describePrepayBillTotalWithOptions(request: $_model.DescribePrepayBillTotalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrepayBillTotalResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.billType)) {
      query["BillType"] = request.billType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrepayBillTotal",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrepayBillTotalResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrepayBillTotalResponse({}));
  }

  /**
   * Queries the overview of subscription 2.0 bills.
   * 
   * @remarks
   * The statistical scope covers the current Cloud Firewall instances of the user and includes all data since the purchase date.
   * 
   * @param request - DescribePrepayBillTotalRequest
   * @returns DescribePrepayBillTotalResponse
   */
  async describePrepayBillTotal(request: $_model.DescribePrepayBillTotalRequest): Promise<$_model.DescribePrepayBillTotalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrepayBillTotalWithOptions(request, runtime);
  }

  /**
   * Queries the list of private DNS domain names.
   * 
   * @remarks
   * Queries the list of domain names that require resolution by using private DNS endpoints.
   * 
   * @param request - DescribePrivateDnsDomainNameListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrivateDnsDomainNameListResponse
   */
  async describePrivateDnsDomainNameListWithOptions(request: $_model.DescribePrivateDnsDomainNameListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrivateDnsDomainNameListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrivateDnsDomainNameList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrivateDnsDomainNameListResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrivateDnsDomainNameListResponse({}));
  }

  /**
   * Queries the list of private DNS domain names.
   * 
   * @remarks
   * Queries the list of domain names that require resolution by using private DNS endpoints.
   * 
   * @param request - DescribePrivateDnsDomainNameListRequest
   * @returns DescribePrivateDnsDomainNameListResponse
   */
  async describePrivateDnsDomainNameList(request: $_model.DescribePrivateDnsDomainNameListRequest): Promise<$_model.DescribePrivateDnsDomainNameListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrivateDnsDomainNameListWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a private DNS endpoint.
   * 
   * @remarks
   * This operation queries the details of a private DNS endpoint.
   * 
   * @param request - DescribePrivateDnsEndpointDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrivateDnsEndpointDetailResponse
   */
  async describePrivateDnsEndpointDetailWithOptions(request: $_model.DescribePrivateDnsEndpointDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrivateDnsEndpointDetailResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrivateDnsEndpointDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrivateDnsEndpointDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrivateDnsEndpointDetailResponse({}));
  }

  /**
   * Retrieves the details of a private DNS endpoint.
   * 
   * @remarks
   * This operation queries the details of a private DNS endpoint.
   * 
   * @param request - DescribePrivateDnsEndpointDetailRequest
   * @returns DescribePrivateDnsEndpointDetailResponse
   */
  async describePrivateDnsEndpointDetail(request: $_model.DescribePrivateDnsEndpointDetailRequest): Promise<$_model.DescribePrivateDnsEndpointDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrivateDnsEndpointDetailWithOptions(request, runtime);
  }

  /**
   * Queries a list of private DNS endpoints.
   * 
   * @param request - DescribePrivateDnsEndpointListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrivateDnsEndpointListResponse
   */
  async describePrivateDnsEndpointListWithOptions(request: $_model.DescribePrivateDnsEndpointListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrivateDnsEndpointListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrivateDnsEndpointList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrivateDnsEndpointListResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrivateDnsEndpointListResponse({}));
  }

  /**
   * Queries a list of private DNS endpoints.
   * 
   * @param request - DescribePrivateDnsEndpointListRequest
   * @returns DescribePrivateDnsEndpointListResponse
   */
  async describePrivateDnsEndpointList(request: $_model.DescribePrivateDnsEndpointListRequest): Promise<$_model.DescribePrivateDnsEndpointListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrivateDnsEndpointListWithOptions(request, runtime);
  }

  /**
   * Returns statistics about private DNS.
   * 
   * @param request - DescribePrivateDnsStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePrivateDnsStatisticsResponse
   */
  async describePrivateDnsStatisticsWithOptions(request: $_model.DescribePrivateDnsStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePrivateDnsStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainNameCreatedEndTime)) {
      query["DomainNameCreatedEndTime"] = request.domainNameCreatedEndTime;
    }

    if (!$dara.isNull(request.domainNameCreatedStartTime)) {
      query["DomainNameCreatedStartTime"] = request.domainNameCreatedStartTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePrivateDnsStatistics",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePrivateDnsStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.DescribePrivateDnsStatisticsResponse({}));
  }

  /**
   * Returns statistics about private DNS.
   * 
   * @param request - DescribePrivateDnsStatisticsRequest
   * @returns DescribePrivateDnsStatisticsResponse
   */
  async describePrivateDnsStatistics(request: $_model.DescribePrivateDnsStatisticsRequest): Promise<$_model.DescribePrivateDnsStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePrivateDnsStatisticsWithOptions(request, runtime);
  }

  /**
   * Retrieves region information.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeRegionInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionInfoResponse
   */
  async describeRegionInfoWithOptions(request: $_model.DescribeRegionInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegionInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionInfoResponse({}));
  }

  /**
   * Retrieves region information.
   * 
   * @remarks
   * ## QPS limits
   * The QPS limit per user for this API operation is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - DescribeRegionInfoRequest
   * @returns DescribeRegionInfoResponse
   */
  async describeRegionInfo(request: $_model.DescribeRegionInfoRequest): Promise<$_model.DescribeRegionInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionInfoWithOptions(request, runtime);
  }

  /**
   * Queries the traffic redirection settings for regions and asset types.
   * 
   * @remarks
   * This operation is typically used to retrieve the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for retrieving resolution results. The domain name to be queried must use Alibaba Cloud DNS to obtain its resolution results.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeRegionResourceTypeAutoEnableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionResourceTypeAutoEnableResponse
   */
  async describeRegionResourceTypeAutoEnableWithOptions(request: $_model.DescribeRegionResourceTypeAutoEnableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionResourceTypeAutoEnableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegionResourceTypeAutoEnable",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionResourceTypeAutoEnableResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionResourceTypeAutoEnableResponse({}));
  }

  /**
   * Queries the traffic redirection settings for regions and asset types.
   * 
   * @remarks
   * This operation is typically used to retrieve the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for retrieving resolution results. The domain name to be queried must use Alibaba Cloud DNS to obtain its resolution results.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeRegionResourceTypeAutoEnableRequest
   * @returns DescribeRegionResourceTypeAutoEnableResponse
   */
  async describeRegionResourceTypeAutoEnable(request: $_model.DescribeRegionResourceTypeAutoEnableRequest): Promise<$_model.DescribeRegionResourceTypeAutoEnableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionResourceTypeAutoEnableWithOptions(request, runtime);
  }

  /**
   * Queries the default traffic redirection for asset types.
   * 
   * @remarks
   * This operation is generally used to obtain the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for obtaining resolution results. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limit
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeResourceTypeAutoEnableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceTypeAutoEnableResponse
   */
  async describeResourceTypeAutoEnableWithOptions(request: $_model.DescribeResourceTypeAutoEnableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceTypeAutoEnableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResourceTypeAutoEnable",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceTypeAutoEnableResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceTypeAutoEnableResponse({}));
  }

  /**
   * Queries the default traffic redirection for asset types.
   * 
   * @remarks
   * This operation is generally used to obtain the DNS resolution results of a domain name. Currently, only Alibaba Cloud DNS is supported for obtaining resolution results. The domain name to be queried must use Alibaba Cloud DNS to retrieve its resolution results.
   * ## QPS limit
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeResourceTypeAutoEnableRequest
   * @returns DescribeResourceTypeAutoEnableResponse
   */
  async describeResourceTypeAutoEnable(request: $_model.DescribeResourceTypeAutoEnableRequest): Promise<$_model.DescribeResourceTypeAutoEnableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResourceTypeAutoEnableWithOptions(request, runtime);
  }

  /**
   * Queries the detailed data of intrusion prevention events.
   * 
   * @remarks
   * This operation queries and downloads detailed data of intrusion prevention events. Query 5 to 10 entries at a time. To prevent query timeouts, set the NoLocation parameter to true if you do not need to return IP geolocation information.
   * ## QPS limit
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API at a reasonable frequency.
   * 
   * @param request - DescribeRiskEventGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventGroupResponse
   */
  async describeRiskEventGroupWithOptions(request: $_model.DescribeRiskEventGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.attackAppCategory)) {
      query["AttackAppCategory"] = request.attackAppCategory;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dataType)) {
      query["DataType"] = request.dataType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.dstNetworkInstanceId)) {
      query["DstNetworkInstanceId"] = request.dstNetworkInstanceId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventName)) {
      query["EventName"] = request.eventName;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.isOnlyPrivateAssoc)) {
      query["IsOnlyPrivateAssoc"] = request.isOnlyPrivateAssoc;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.noLocation)) {
      query["NoLocation"] = request.noLocation;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleResult)) {
      query["RuleResult"] = request.ruleResult;
    }

    if (!$dara.isNull(request.ruleSource)) {
      query["RuleSource"] = request.ruleSource;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.srcNetworkInstanceId)) {
      query["SrcNetworkInstanceId"] = request.srcNetworkInstanceId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vulLevel)) {
      query["VulLevel"] = request.vulLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventGroup",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventGroupResponse({}));
  }

  /**
   * Queries the detailed data of intrusion prevention events.
   * 
   * @remarks
   * This operation queries and downloads detailed data of intrusion prevention events. Query 5 to 10 entries at a time. To prevent query timeouts, set the NoLocation parameter to true if you do not need to return IP geolocation information.
   * ## QPS limit
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API at a reasonable frequency.
   * 
   * @param request - DescribeRiskEventGroupRequest
   * @returns DescribeRiskEventGroupResponse
   */
  async describeRiskEventGroup(request: $_model.DescribeRiskEventGroupRequest): Promise<$_model.DescribeRiskEventGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventGroupWithOptions(request, runtime);
  }

  /**
   * Retrieves the attack payload of an intrusion prevention event.
   * 
   * @param request - DescribeRiskEventPayloadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventPayloadResponse
   */
  async describeRiskEventPayloadWithOptions(request: $_model.DescribeRiskEventPayloadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventPayloadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.dstVpcId)) {
      query["DstVpcId"] = request.dstVpcId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.publicIP)) {
      query["PublicIP"] = request.publicIP;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.srcVpcId)) {
      query["SrcVpcId"] = request.srcVpcId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.UUID)) {
      query["UUID"] = request.UUID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventPayload",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventPayloadResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventPayloadResponse({}));
  }

  /**
   * Retrieves the attack payload of an intrusion prevention event.
   * 
   * @param request - DescribeRiskEventPayloadRequest
   * @returns DescribeRiskEventPayloadResponse
   */
  async describeRiskEventPayload(request: $_model.DescribeRiskEventPayloadRequest): Promise<$_model.DescribeRiskEventPayloadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventPayloadWithOptions(request, runtime);
  }

  /**
   * Provides statistics for intrusion prevention events.
   * 
   * @param request - DescribeRiskEventStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventStatisticResponse
   */
  async describeRiskEventStatisticWithOptions(request: $_model.DescribeRiskEventStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventStatisticResponse({}));
  }

  /**
   * Provides statistics for intrusion prevention events.
   * 
   * @param request - DescribeRiskEventStatisticRequest
   * @returns DescribeRiskEventStatisticResponse
   */
  async describeRiskEventStatistic(request: $_model.DescribeRiskEventStatisticRequest): Promise<$_model.DescribeRiskEventStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventStatisticWithOptions(request, runtime);
  }

  /**
   * Retrieves the ranking of applications that are targeted by intrusion prevention attacks.
   * 
   * @param request - DescribeRiskEventTopAttackAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventTopAttackAppResponse
   */
  async describeRiskEventTopAttackAppWithOptions(request: $_model.DescribeRiskEventTopAttackAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventTopAttackAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventTopAttackApp",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventTopAttackAppResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventTopAttackAppResponse({}));
  }

  /**
   * Retrieves the ranking of applications that are targeted by intrusion prevention attacks.
   * 
   * @param request - DescribeRiskEventTopAttackAppRequest
   * @returns DescribeRiskEventTopAttackAppResponse
   */
  async describeRiskEventTopAttackApp(request: $_model.DescribeRiskEventTopAttackAppRequest): Promise<$_model.DescribeRiskEventTopAttackAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventTopAttackAppWithOptions(request, runtime);
  }

  /**
   * Queries the top assets targeted by attacks.
   * 
   * @remarks
   * ## QPS limits
   * You can make up to 10 queries per second (QPS) to this API. If you exceed this limit, your API calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeRiskEventTopAttackAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventTopAttackAssetResponse
   */
  async describeRiskEventTopAttackAssetWithOptions(request: $_model.DescribeRiskEventTopAttackAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventTopAttackAssetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventTopAttackAsset",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventTopAttackAssetResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventTopAttackAssetResponse({}));
  }

  /**
   * Queries the top assets targeted by attacks.
   * 
   * @remarks
   * ## QPS limits
   * You can make up to 10 queries per second (QPS) to this API. If you exceed this limit, your API calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeRiskEventTopAttackAssetRequest
   * @returns DescribeRiskEventTopAttackAssetResponse
   */
  async describeRiskEventTopAttackAsset(request: $_model.DescribeRiskEventTopAttackAssetRequest): Promise<$_model.DescribeRiskEventTopAttackAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventTopAttackAssetWithOptions(request, runtime);
  }

  /**
   * Retrieves a ranked list of attack types from intrusion prevention events.
   * 
   * @param request - DescribeRiskEventTopAttackTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskEventTopAttackTypeResponse
   */
  async describeRiskEventTopAttackTypeWithOptions(request: $_model.DescribeRiskEventTopAttackTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskEventTopAttackTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskEventTopAttackType",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskEventTopAttackTypeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskEventTopAttackTypeResponse({}));
  }

  /**
   * Retrieves a ranked list of attack types from intrusion prevention events.
   * 
   * @param request - DescribeRiskEventTopAttackTypeRequest
   * @returns DescribeRiskEventTopAttackTypeResponse
   */
  async describeRiskEventTopAttackType(request: $_model.DescribeRiskEventTopAttackTypeRequest): Promise<$_model.DescribeRiskEventTopAttackTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskEventTopAttackTypeWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a risk security group.
   * 
   * @deprecated OpenAPI DescribeRiskSecurityGroupDetail is deprecated
   * 
   * @param request - DescribeRiskSecurityGroupDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRiskSecurityGroupDetailResponse
   */
  async describeRiskSecurityGroupDetailWithOptions(request: $_model.DescribeRiskSecurityGroupDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRiskSecurityGroupDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.ruleUuid)) {
      query["RuleUuid"] = request.ruleUuid;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRiskSecurityGroupDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRiskSecurityGroupDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRiskSecurityGroupDetailResponse({}));
  }

  /**
   * Retrieves the details of a risk security group.
   * 
   * @deprecated OpenAPI DescribeRiskSecurityGroupDetail is deprecated
   * 
   * @param request - DescribeRiskSecurityGroupDetailRequest
   * @returns DescribeRiskSecurityGroupDetailResponse
   */
  // Deprecated
  async describeRiskSecurityGroupDetail(request: $_model.DescribeRiskSecurityGroupDetailRequest): Promise<$_model.DescribeRiskSecurityGroupDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRiskSecurityGroupDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data leak event.
   * 
   * @param request - DescribeSdlEventDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlEventDetailResponse
   */
  async describeSdlEventDetailWithOptions(request: $_model.DescribeSdlEventDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlEventDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIp)) {
      query["DstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["SrcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlEventDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlEventDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlEventDetailResponse({}));
  }

  /**
   * Retrieves the details of a data leak event.
   * 
   * @param request - DescribeSdlEventDetailRequest
   * @returns DescribeSdlEventDetailResponse
   */
  async describeSdlEventDetail(request: $_model.DescribeSdlEventDetailRequest): Promise<$_model.DescribeSdlEventDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlEventDetailWithOptions(request, runtime);
  }

  /**
   * Queries the list of data leak events.
   * 
   * @param request - DescribeSdlEventListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlEventListResponse
   */
  async describeSdlEventListWithOptions(request: $_model.DescribeSdlEventListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlEventListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIp)) {
      query["DstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.location)) {
      query["Location"] = request.location;
    }

    if (!$dara.isNull(request.onlyAiEvt)) {
      query["OnlyAiEvt"] = request.onlyAiEvt;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sensitiveLevel)) {
      query["SensitiveLevel"] = request.sensitiveLevel;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["SrcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlEventList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlEventListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlEventListResponse({}));
  }

  /**
   * Queries the list of data leak events.
   * 
   * @param request - DescribeSdlEventListRequest
   * @returns DescribeSdlEventListResponse
   */
  async describeSdlEventList(request: $_model.DescribeSdlEventListRequest): Promise<$_model.DescribeSdlEventListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlEventListWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of sensitive data involved in data leaks.
   * 
   * @param request - DescribeSdlEventSdListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlEventSdListResponse
   */
  async describeSdlEventSdListWithOptions(request: $_model.DescribeSdlEventSdListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlEventSdListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dstIp)) {
      query["DstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["SrcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlEventSdList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlEventSdListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlEventSdListResponse({}));
  }

  /**
   * Retrieves the list of sensitive data involved in data leaks.
   * 
   * @param request - DescribeSdlEventSdListRequest
   * @returns DescribeSdlEventSdListResponse
   */
  async describeSdlEventSdList(request: $_model.DescribeSdlEventSdListRequest): Promise<$_model.DescribeSdlEventSdListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlEventSdListWithOptions(request, runtime);
  }

  /**
   * Queries statistics about data leaks.
   * 
   * @param request - DescribeSdlEventStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlEventStatisticResponse
   */
  async describeSdlEventStatisticWithOptions(request: $_model.DescribeSdlEventStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlEventStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlEventStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlEventStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlEventStatisticResponse({}));
  }

  /**
   * Queries statistics about data leaks.
   * 
   * @param request - DescribeSdlEventStatisticRequest
   * @returns DescribeSdlEventStatisticResponse
   */
  async describeSdlEventStatistic(request: $_model.DescribeSdlEventStatisticRequest): Promise<$_model.DescribeSdlEventStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlEventStatisticWithOptions(request, runtime);
  }

  /**
   * Retrieves the packet payload of a sensitive data leak event.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeSdlLastPayloadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlLastPayloadResponse
   */
  async describeSdlLastPayloadWithOptions(request: $_model.DescribeSdlLastPayloadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlLastPayloadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dstIp)) {
      query["DstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sensitiveCategory)) {
      query["SensitiveCategory"] = request.sensitiveCategory;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["SrcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlLastPayload",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlLastPayloadResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlLastPayloadResponse({}));
  }

  /**
   * Retrieves the packet payload of a sensitive data leak event.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeSdlLastPayloadRequest
   * @returns DescribeSdlLastPayloadResponse
   */
  async describeSdlLastPayload(request: $_model.DescribeSdlLastPayloadRequest): Promise<$_model.DescribeSdlLastPayloadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlLastPayloadWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of sensitive data.
   * 
   * @param request - DescribeSdlStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSdlStatisticResponse
   */
  async describeSdlStatisticWithOptions(request: $_model.DescribeSdlStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSdlStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSdlStatistic",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSdlStatisticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSdlStatisticResponse({}));
  }

  /**
   * Retrieves the details of sensitive data.
   * 
   * @param request - DescribeSdlStatisticRequest
   * @returns DescribeSdlStatisticResponse
   */
  async describeSdlStatistic(request: $_model.DescribeSdlStatisticRequest): Promise<$_model.DescribeSdlStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSdlStatisticWithOptions(request, runtime);
  }

  /**
   * Retrieves the safe mode pattern.
   * 
   * @remarks
   * This operation is typically used to perform a paged query for information about assets protected by Cloud Firewall. You can use paging to retrieve the data.
   * ## QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DescribeSecurityModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityModeResponse
   */
  async describeSecurityModeWithOptions(request: $_model.DescribeSecurityModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityModeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityMode",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityModeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityModeResponse({}));
  }

  /**
   * Retrieves the safe mode pattern.
   * 
   * @remarks
   * This operation is typically used to perform a paged query for information about assets protected by Cloud Firewall. You can use paging to retrieve the data.
   * ## QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DescribeSecurityModeRequest
   * @returns DescribeSecurityModeResponse
   */
  async describeSecurityMode(request: $_model.DescribeSecurityModeRequest): Promise<$_model.DescribeSecurityModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityModeWithOptions(request, runtime);
  }

  /**
   * Retrieves NAT firewall information.
   * 
   * @deprecated OpenAPI DescribeSecurityProxy is deprecated, please use Cloudfw::2017-12-07::DescribeNatFirewallList instead.
   * 
   * @param request - DescribeSecurityProxyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityProxyResponse
   */
  async describeSecurityProxyWithOptions(request: $_model.DescribeSecurityProxyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityProxyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.proxyName)) {
      query["ProxyName"] = request.proxyName;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityProxy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityProxyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityProxyResponse({}));
  }

  /**
   * Retrieves NAT firewall information.
   * 
   * @deprecated OpenAPI DescribeSecurityProxy is deprecated, please use Cloudfw::2017-12-07::DescribeNatFirewallList instead.
   * 
   * @param request - DescribeSecurityProxyRequest
   * @returns DescribeSecurityProxyResponse
   */
  // Deprecated
  async describeSecurityProxy(request: $_model.DescribeSecurityProxyRequest): Promise<$_model.DescribeSecurityProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityProxyWithOptions(request, runtime);
  }

  /**
   * Queries NAT firewall resources.
   * 
   * @param request - DescribeSecurityProxyResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityProxyResourcesResponse
   */
  async describeSecurityProxyResourcesWithOptions(request: $_model.DescribeSecurityProxyResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityProxyResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityProxyResources",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityProxyResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityProxyResourcesResponse({}));
  }

  /**
   * Queries NAT firewall resources.
   * 
   * @param request - DescribeSecurityProxyResourcesRequest
   * @returns DescribeSecurityProxyResourcesResponse
   */
  async describeSecurityProxyResources(request: $_model.DescribeSecurityProxyResourcesRequest): Promise<$_model.DescribeSecurityProxyResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityProxyResourcesWithOptions(request, runtime);
  }

  /**
   * Queries the status of the sensitive data detection switch.
   * 
   * @param request - DescribeSensitiveSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSensitiveSwitchResponse
   */
  async describeSensitiveSwitchWithOptions(request: $_model.DescribeSensitiveSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSensitiveSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryName)) {
      query["CategoryName"] = request.categoryName;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.parentCategory)) {
      query["ParentCategory"] = request.parentCategory;
    }

    if (!$dara.isNull(request.sensitiveCategory)) {
      query["SensitiveCategory"] = request.sensitiveCategory;
    }

    if (!$dara.isNull(request.sensitiveLevel)) {
      query["SensitiveLevel"] = request.sensitiveLevel;
    }

    if (!$dara.isNull(request.switchStatus)) {
      query["SwitchStatus"] = request.switchStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSensitiveSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSensitiveSwitchResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSensitiveSwitchResponse({}));
  }

  /**
   * Queries the status of the sensitive data detection switch.
   * 
   * @param request - DescribeSensitiveSwitchRequest
   * @returns DescribeSensitiveSwitchResponse
   */
  async describeSensitiveSwitch(request: $_model.DescribeSensitiveSwitchRequest): Promise<$_model.DescribeSensitiveSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSensitiveSwitchWithOptions(request, runtime);
  }

  /**
   * Queries the version information of the signature library.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSignatureLibVersionResponse
   */
  async describeSignatureLibVersionWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSignatureLibVersionResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSignatureLibVersion",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSignatureLibVersionResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSignatureLibVersionResponse({}));
  }

  /**
   * Queries the version information of the signature library.
   * @returns DescribeSignatureLibVersionResponse
   */
  async describeSignatureLibVersion(): Promise<$_model.DescribeSignatureLibVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSignatureLibVersionWithOptions(runtime);
  }

  /**
   * Retrieves the SLR authorization information for a user.
   * 
   * @param request - DescribeSlrGrantRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSlrGrantResponse
   */
  async describeSlrGrantWithOptions(request: $_model.DescribeSlrGrantRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSlrGrantResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSlrGrant",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSlrGrantResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSlrGrantResponse({}));
  }

  /**
   * Retrieves the SLR authorization information for a user.
   * 
   * @param request - DescribeSlrGrantRequest
   * @returns DescribeSlrGrantResponse
   */
  async describeSlrGrant(request: $_model.DescribeSlrGrantRequest): Promise<$_model.DescribeSlrGrantResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSlrGrantWithOptions(request, runtime);
  }

  /**
   * Retrieves the enabling status of SLS.
   * 
   * @param request - DescribeSlsAnalyzeOpenStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSlsAnalyzeOpenStatusResponse
   */
  async describeSlsAnalyzeOpenStatusWithOptions(request: $_model.DescribeSlsAnalyzeOpenStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSlsAnalyzeOpenStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSlsAnalyzeOpenStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSlsAnalyzeOpenStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSlsAnalyzeOpenStatusResponse({}));
  }

  /**
   * Retrieves the enabling status of SLS.
   * 
   * @param request - DescribeSlsAnalyzeOpenStatusRequest
   * @returns DescribeSlsAnalyzeOpenStatusResponse
   */
  async describeSlsAnalyzeOpenStatus(request: $_model.DescribeSlsAnalyzeOpenStatusRequest): Promise<$_model.DescribeSlsAnalyzeOpenStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSlsAnalyzeOpenStatusWithOptions(request, runtime);
  }

  /**
   * Queries the execution status of a log configuration modification task.
   * 
   * @remarks
   * Before calling this operation, call ModifySlsDispatchConfig to obtain the TaskId.
   * 
   * @param request - DescribeTaskDispatchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTaskDispatchStatusResponse
   */
  async describeTaskDispatchStatusWithOptions(request: $_model.DescribeTaskDispatchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTaskDispatchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTaskDispatchStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTaskDispatchStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTaskDispatchStatusResponse({}));
  }

  /**
   * Queries the execution status of a log configuration modification task.
   * 
   * @remarks
   * Before calling this operation, call ModifySlsDispatchConfig to obtain the TaskId.
   * 
   * @param request - DescribeTaskDispatchStatusRequest
   * @returns DescribeTaskDispatchStatusResponse
   */
  async describeTaskDispatchStatus(request: $_model.DescribeTaskDispatchStatusRequest): Promise<$_model.DescribeTaskDispatchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTaskDispatchStatusWithOptions(request, runtime);
  }

  /**
   * Queries the information about threat intelligence configurations.
   * 
   * @remarks
   * This operation is typically used to perform paging queries on the information about NAT firewall access control policies.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeThreatIntelligenceSwitchResponse
   */
  async describeThreatIntelligenceSwitchWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeThreatIntelligenceSwitchResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeThreatIntelligenceSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeThreatIntelligenceSwitchResponse>(await this.callApi(params, req, runtime), new $_model.DescribeThreatIntelligenceSwitchResponse({}));
  }

  /**
   * Queries the information about threat intelligence configurations.
   * 
   * @remarks
   * This operation is typically used to perform paging queries on the information about NAT firewall access control policies.
   * @returns DescribeThreatIntelligenceSwitchResponse
   */
  async describeThreatIntelligenceSwitch(): Promise<$_model.DescribeThreatIntelligenceSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeThreatIntelligenceSwitchWithOptions(runtime);
  }

  /**
   * You can obtain an ACL backup for a VPC firewall for a transit router.
   * 
   * @param tmpReq - DescribeTrFirewallPolicyBackUpAssociationListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrFirewallPolicyBackUpAssociationListResponse
   */
  async describeTrFirewallPolicyBackUpAssociationListWithOptions(tmpReq: $_model.DescribeTrFirewallPolicyBackUpAssociationListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrFirewallPolicyBackUpAssociationListResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeTrFirewallPolicyBackUpAssociationListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.candidateList)) {
      request.candidateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.candidateList, "CandidateList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.candidateListShrink)) {
      query["CandidateList"] = request.candidateListShrink;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicyId)) {
      query["TrFirewallRoutePolicyId"] = request.trFirewallRoutePolicyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrFirewallPolicyBackUpAssociationList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrFirewallPolicyBackUpAssociationListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrFirewallPolicyBackUpAssociationListResponse({}));
  }

  /**
   * You can obtain an ACL backup for a VPC firewall for a transit router.
   * 
   * @param request - DescribeTrFirewallPolicyBackUpAssociationListRequest
   * @returns DescribeTrFirewallPolicyBackUpAssociationListResponse
   */
  async describeTrFirewallPolicyBackUpAssociationList(request: $_model.DescribeTrFirewallPolicyBackUpAssociationListRequest): Promise<$_model.DescribeTrFirewallPolicyBackUpAssociationListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrFirewallPolicyBackUpAssociationListWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of route policies for a VPC firewall for a transit router.
   * 
   * @param request - DescribeTrFirewallV2RoutePolicyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrFirewallV2RoutePolicyListResponse
   */
  async describeTrFirewallV2RoutePolicyListWithOptions(request: $_model.DescribeTrFirewallV2RoutePolicyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrFirewallV2RoutePolicyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrFirewallV2RoutePolicyList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrFirewallV2RoutePolicyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrFirewallV2RoutePolicyListResponse({}));
  }

  /**
   * Retrieves the list of route policies for a VPC firewall for a transit router.
   * 
   * @param request - DescribeTrFirewallV2RoutePolicyListRequest
   * @returns DescribeTrFirewallV2RoutePolicyListResponse
   */
  async describeTrFirewallV2RoutePolicyList(request: $_model.DescribeTrFirewallV2RoutePolicyListRequest): Promise<$_model.DescribeTrFirewallV2RoutePolicyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrFirewallV2RoutePolicyListWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a VPC firewall for a transit router.
   * 
   * @remarks
   * Queries the details of a virtual private cloud (VPC) firewall for an Enterprise Edition transit router. You can obtain the FirewallId by calling DescribeTrFirewallsV2List. If the firewall is not created, you must first create an Enterprise Edition transit router in Cloud Enterprise Network (CEN) and then call CreateTrFirewallV2 to create the firewall and obtain the FirewallId.
   * 
   * @param request - DescribeTrFirewallsV2DetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrFirewallsV2DetailResponse
   */
  async describeTrFirewallsV2DetailWithOptions(request: $_model.DescribeTrFirewallsV2DetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrFirewallsV2DetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrFirewallsV2Detail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrFirewallsV2DetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrFirewallsV2DetailResponse({}));
  }

  /**
   * Retrieves the details of a VPC firewall for a transit router.
   * 
   * @remarks
   * Queries the details of a virtual private cloud (VPC) firewall for an Enterprise Edition transit router. You can obtain the FirewallId by calling DescribeTrFirewallsV2List. If the firewall is not created, you must first create an Enterprise Edition transit router in Cloud Enterprise Network (CEN) and then call CreateTrFirewallV2 to create the firewall and obtain the FirewallId.
   * 
   * @param request - DescribeTrFirewallsV2DetailRequest
   * @returns DescribeTrFirewallsV2DetailResponse
   */
  async describeTrFirewallsV2Detail(request: $_model.DescribeTrFirewallsV2DetailRequest): Promise<$_model.DescribeTrFirewallsV2DetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrFirewallsV2DetailWithOptions(request, runtime);
  }

  /**
   * Queries the list of VPC firewalls for a transit router.
   * 
   * @param request - DescribeTrFirewallsV2ListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrFirewallsV2ListResponse
   */
  async describeTrFirewallsV2ListWithOptions(request: $_model.DescribeTrFirewallsV2ListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrFirewallsV2ListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.firewallName)) {
      query["FirewallName"] = request.firewallName;
    }

    if (!$dara.isNull(request.firewallSwitchStatus)) {
      query["FirewallSwitchStatus"] = request.firewallSwitchStatus;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.routeMode)) {
      query["RouteMode"] = request.routeMode;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrFirewallsV2List",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrFirewallsV2ListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrFirewallsV2ListResponse({}));
  }

  /**
   * Queries the list of VPC firewalls for a transit router.
   * 
   * @param request - DescribeTrFirewallsV2ListRequest
   * @returns DescribeTrFirewallsV2ListResponse
   */
  async describeTrFirewallsV2List(request: $_model.DescribeTrFirewallsV2ListRequest): Promise<$_model.DescribeTrFirewallsV2ListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrFirewallsV2ListWithOptions(request, runtime);
  }

  /**
   * Retrieves the route table list of a VPC firewall for a transit router. Prerequisites: CEN → Enterprise Edition transit router → VPC connection → CreateTrFirewallV2 → routing policy.
   * 
   * @param request - DescribeTrFirewallsV2RouteListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrFirewallsV2RouteListResponse
   */
  async describeTrFirewallsV2RouteListWithOptions(request: $_model.DescribeTrFirewallsV2RouteListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrFirewallsV2RouteListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicyId)) {
      query["TrFirewallRoutePolicyId"] = request.trFirewallRoutePolicyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrFirewallsV2RouteList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrFirewallsV2RouteListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrFirewallsV2RouteListResponse({}));
  }

  /**
   * Retrieves the route table list of a VPC firewall for a transit router. Prerequisites: CEN → Enterprise Edition transit router → VPC connection → CreateTrFirewallV2 → routing policy.
   * 
   * @param request - DescribeTrFirewallsV2RouteListRequest
   * @returns DescribeTrFirewallsV2RouteListResponse
   */
  async describeTrFirewallsV2RouteList(request: $_model.DescribeTrFirewallsV2RouteListRequest): Promise<$_model.DescribeTrFirewallsV2RouteListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrFirewallsV2RouteListWithOptions(request, runtime);
  }

  /**
   * Queries log traffic information.
   * 
   * @param request - DescribeTrafficLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrafficLogResponse
   */
  async describeTrafficLogWithOptions(request: $_model.DescribeTrafficLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrafficLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclPreRuleId)) {
      query["AclPreRuleId"] = request.aclPreRuleId;
    }

    if (!$dara.isNull(request.aclPreState)) {
      query["AclPreState"] = request.aclPreState;
    }

    if (!$dara.isNull(request.appDpiState)) {
      query["AppDpiState"] = request.appDpiState;
    }

    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.assetRegion)) {
      query["AssetRegion"] = request.assetRegion;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.domainUrl)) {
      query["DomainUrl"] = request.domainUrl;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.dstPort)) {
      query["DstPort"] = request.dstPort;
    }

    if (!$dara.isNull(request.dstVpcId)) {
      query["DstVpcId"] = request.dstVpcId;
    }

    if (!$dara.isNull(request.dstVpcRegionNo)) {
      query["DstVpcRegionNo"] = request.dstVpcRegionNo;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.flowType)) {
      query["FlowType"] = request.flowType;
    }

    if (!$dara.isNull(request.ipProtocol)) {
      query["IpProtocol"] = request.ipProtocol;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.location)) {
      query["Location"] = request.location;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.natFirewallId)) {
      query["NatFirewallId"] = request.natFirewallId;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryId)) {
      query["QueryId"] = request.queryId;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleResult)) {
      query["RuleResult"] = request.ruleResult;
    }

    if (!$dara.isNull(request.ruleSource)) {
      query["RuleSource"] = request.ruleSource;
    }

    if (!$dara.isNull(request.ruleSourceFinal)) {
      query["RuleSourceFinal"] = request.ruleSourceFinal;
    }

    if (!$dara.isNull(request.sourceCode)) {
      query["SourceCode"] = request.sourceCode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.srcPort)) {
      query["SrcPort"] = request.srcPort;
    }

    if (!$dara.isNull(request.srcPrivateIP)) {
      query["SrcPrivateIP"] = request.srcPrivateIP;
    }

    if (!$dara.isNull(request.srcVpcId)) {
      query["SrcVpcId"] = request.srcVpcId;
    }

    if (!$dara.isNull(request.srcVpcRegionNo)) {
      query["SrcVpcRegionNo"] = request.srcVpcRegionNo;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tlsScopeId)) {
      query["TlsScopeId"] = request.tlsScopeId;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.vulLevel)) {
      query["VulLevel"] = request.vulLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTrafficLog",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrafficLogResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrafficLogResponse({}));
  }

  /**
   * Queries log traffic information.
   * 
   * @param request - DescribeTrafficLogRequest
   * @returns DescribeTrafficLogResponse
   */
  async describeTrafficLog(request: $_model.DescribeTrafficLogRequest): Promise<$_model.DescribeTrafficLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrafficLogWithOptions(request, runtime);
  }

  /**
   * Queries a list of Transit Router resources.
   * 
   * @param request - DescribeTransitRouterResourcesListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTransitRouterResourcesListResponse
   */
  async describeTransitRouterResourcesListWithOptions(request: $_model.DescribeTransitRouterResourcesListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTransitRouterResourcesListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTransitRouterResourcesList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTransitRouterResourcesListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTransitRouterResourcesListResponse({}));
  }

  /**
   * Queries a list of Transit Router resources.
   * 
   * @param request - DescribeTransitRouterResourcesListRequest
   * @returns DescribeTransitRouterResourcesListResponse
   */
  async describeTransitRouterResourcesList(request: $_model.DescribeTransitRouterResourcesListRequest): Promise<$_model.DescribeTransitRouterResourcesListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTransitRouterResourcesListWithOptions(request, runtime);
  }

  /**
   * Queries the trend of unprotected ports.
   * 
   * @param request - DescribeUnprotectedPortTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUnprotectedPortTrendResponse
   */
  async describeUnprotectedPortTrendWithOptions(request: $_model.DescribeUnprotectedPortTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUnprotectedPortTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUnprotectedPortTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUnprotectedPortTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUnprotectedPortTrendResponse({}));
  }

  /**
   * Queries the trend of unprotected ports.
   * 
   * @param request - DescribeUnprotectedPortTrendRequest
   * @returns DescribeUnprotectedPortTrendResponse
   */
  async describeUnprotectedPortTrend(request: $_model.DescribeUnprotectedPortTrendRequest): Promise<$_model.DescribeUnprotectedPortTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUnprotectedPortTrendWithOptions(request, runtime);
  }

  /**
   * Queries the trend of unprotected vulnerabilities.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If you exceed this limit, API calls are throttled, which may impact your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - DescribeUnprotectedVulnTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUnprotectedVulnTrendResponse
   */
  async describeUnprotectedVulnTrendWithOptions(request: $_model.DescribeUnprotectedVulnTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUnprotectedVulnTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUnprotectedVulnTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUnprotectedVulnTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUnprotectedVulnTrendResponse({}));
  }

  /**
   * Queries the trend of unprotected vulnerabilities.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If you exceed this limit, API calls are throttled, which may impact your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - DescribeUnprotectedVulnTrendRequest
   * @returns DescribeUnprotectedVulnTrendResponse
   */
  async describeUnprotectedVulnTrend(request: $_model.DescribeUnprotectedVulnTrendRequest): Promise<$_model.DescribeUnprotectedVulnTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUnprotectedVulnTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the user\\"s alert configuration.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit for this interface is 10 calls per second per user. Exceeding this limit throttles API calls and may affect your service. Plan your calls accordingly.
   * 
   * @param request - DescribeUserAlarmConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserAlarmConfigResponse
   */
  async describeUserAlarmConfigWithOptions(request: $_model.DescribeUserAlarmConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserAlarmConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserAlarmConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserAlarmConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserAlarmConfigResponse({}));
  }

  /**
   * Retrieves the user\\"s alert configuration.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit for this interface is 10 calls per second per user. Exceeding this limit throttles API calls and may affect your service. Plan your calls accordingly.
   * 
   * @param request - DescribeUserAlarmConfigRequest
   * @returns DescribeUserAlarmConfigResponse
   */
  async describeUserAlarmConfig(request: $_model.DescribeUserAlarmConfigRequest): Promise<$_model.DescribeUserAlarmConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserAlarmConfigWithOptions(request, runtime);
  }

  /**
   * Queries the traffic information for a specified asset.
   * 
   * @deprecated OpenAPI DescribeUserAssetIPTrafficInfo is deprecated
   * 
   * @param request - DescribeUserAssetIPTrafficInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserAssetIPTrafficInfoResponse
   */
  async describeUserAssetIPTrafficInfoWithOptions(request: $_model.DescribeUserAssetIPTrafficInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserAssetIPTrafficInfoResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserAssetIPTrafficInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserAssetIPTrafficInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserAssetIPTrafficInfoResponse({}));
  }

  /**
   * Queries the traffic information for a specified asset.
   * 
   * @deprecated OpenAPI DescribeUserAssetIPTrafficInfo is deprecated
   * 
   * @param request - DescribeUserAssetIPTrafficInfoRequest
   * @returns DescribeUserAssetIPTrafficInfoResponse
   */
  // Deprecated
  async describeUserAssetIPTrafficInfo(request: $_model.DescribeUserAssetIPTrafficInfoRequest): Promise<$_model.DescribeUserAssetIPTrafficInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserAssetIPTrafficInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves the version information of a user.
   * 
   * @remarks
   * This operation is typically used to query and retrieve Cloud Firewall instance information for a user.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you exceed this limit, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeUserBuyVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserBuyVersionResponse
   */
  async describeUserBuyVersionWithOptions(request: $_model.DescribeUserBuyVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserBuyVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserBuyVersion",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserBuyVersionResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserBuyVersionResponse({}));
  }

  /**
   * Retrieves the version information of a user.
   * 
   * @remarks
   * This operation is typically used to query and retrieve Cloud Firewall instance information for a user.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If you exceed this limit, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeUserBuyVersionRequest
   * @returns DescribeUserBuyVersionResponse
   */
  async describeUserBuyVersion(request: $_model.DescribeUserBuyVersionRequest): Promise<$_model.DescribeUserBuyVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserBuyVersionWithOptions(request, runtime);
  }

  /**
   * Queries the intrusion prevention system (IPS) whitelist for the Internet Border.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for this API is 10 calls per second for each user. If you exceed this limit, API calls are throttled, which can impact your business. We recommend that you call this API at a reasonable rate.
   * 
   * @param request - DescribeUserIPSWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserIPSWhitelistResponse
   */
  async describeUserIPSWhitelistWithOptions(request: $_model.DescribeUserIPSWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserIPSWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserIPSWhitelist",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserIPSWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserIPSWhitelistResponse({}));
  }

  /**
   * Queries the intrusion prevention system (IPS) whitelist for the Internet Border.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for this API is 10 calls per second for each user. If you exceed this limit, API calls are throttled, which can impact your business. We recommend that you call this API at a reasonable rate.
   * 
   * @param request - DescribeUserIPSWhitelistRequest
   * @returns DescribeUserIPSWhitelistResponse
   */
  async describeUserIPSWhitelist(request: $_model.DescribeUserIPSWhitelistRequest): Promise<$_model.DescribeUserIPSWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserIPSWhitelistWithOptions(request, runtime);
  }

  /**
   * Queries the IPS configuration list of a virtual private cloud (VPC) firewall.
   * 
   * @param request - DescribeVfwIPSConfigListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVfwIPSConfigListResponse
   */
  async describeVfwIPSConfigListWithOptions(request: $_model.DescribeVfwIPSConfigListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVfwIPSConfigListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVfwIPSConfigList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVfwIPSConfigListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVfwIPSConfigListResponse({}));
  }

  /**
   * Queries the IPS configuration list of a virtual private cloud (VPC) firewall.
   * 
   * @param request - DescribeVfwIPSConfigListRequest
   * @returns DescribeVfwIPSConfigListResponse
   */
  async describeVfwIPSConfigList(request: $_model.DescribeVfwIPSConfigListRequest): Promise<$_model.DescribeVfwIPSConfigListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVfwIPSConfigListWithOptions(request, runtime);
  }

  /**
   * Retrieves the access details of a VPC firewall.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at an appropriate frequency.
   * 
   * @param request - DescribeVpcFirewallAccessDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallAccessDetailResponse
   */
  async describeVpcFirewallAccessDetailWithOptions(request: $_model.DescribeVpcFirewallAccessDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallAccessDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetIP)) {
      query["AssetIP"] = request.assetIP;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IPProtocol)) {
      query["IPProtocol"] = request.IPProtocol;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.peerAssetIP)) {
      query["PeerAssetIP"] = request.peerAssetIP;
    }

    if (!$dara.isNull(request.peerAssetInstanceId)) {
      query["PeerAssetInstanceId"] = request.peerAssetInstanceId;
    }

    if (!$dara.isNull(request.peerAssetInstanceName)) {
      query["PeerAssetInstanceName"] = request.peerAssetInstanceName;
    }

    if (!$dara.isNull(request.peerVpcId)) {
      query["PeerVpcId"] = request.peerVpcId;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallAccessDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallAccessDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallAccessDetailResponse({}));
  }

  /**
   * Retrieves the access details of a VPC firewall.
   * 
   * @remarks
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at an appropriate frequency.
   * 
   * @param request - DescribeVpcFirewallAccessDetailRequest
   * @returns DescribeVpcFirewallAccessDetailResponse
   */
  async describeVpcFirewallAccessDetail(request: $_model.DescribeVpcFirewallAccessDetailRequest): Promise<$_model.DescribeVpcFirewallAccessDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallAccessDetailWithOptions(request, runtime);
  }

  /**
   * Queries all access control policy groups of a VPC firewall.
   * 
   * @remarks
   * This operation is used to query all access control policy groups of a VPC firewall.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallAclGroupListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallAclGroupListResponse
   */
  async describeVpcFirewallAclGroupListWithOptions(request: $_model.DescribeVpcFirewallAclGroupListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallAclGroupListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallConfigureStatus)) {
      query["FirewallConfigureStatus"] = request.firewallConfigureStatus;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallAclGroupList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallAclGroupListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallAclGroupListResponse({}));
  }

  /**
   * Queries all access control policy groups of a VPC firewall.
   * 
   * @remarks
   * This operation is used to query all access control policy groups of a VPC firewall.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallAclGroupListRequest
   * @returns DescribeVpcFirewallAclGroupListResponse
   */
  async describeVpcFirewallAclGroupList(request: $_model.DescribeVpcFirewallAclGroupListRequest): Promise<$_model.DescribeVpcFirewallAclGroupListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallAclGroupListWithOptions(request, runtime);
  }

  /**
   * Queries the asset list of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallAssetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallAssetListResponse
   */
  async describeVpcFirewallAssetListWithOptions(request: $_model.DescribeVpcFirewallAssetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallAssetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.assetIP)) {
      query["AssetIP"] = request.assetIP;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ecsInstanceId)) {
      query["EcsInstanceId"] = request.ecsInstanceId;
    }

    if (!$dara.isNull(request.ecsInstanceName)) {
      query["EcsInstanceName"] = request.ecsInstanceName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IPProtocol)) {
      query["IPProtocol"] = request.IPProtocol;
    }

    if (!$dara.isNull(request.isAITraffic)) {
      query["IsAITraffic"] = request.isAITraffic;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.peerVpcId)) {
      query["PeerVpcId"] = request.peerVpcId;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallAssetList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallAssetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallAssetListResponse({}));
  }

  /**
   * Queries the asset list of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallAssetListRequest
   * @returns DescribeVpcFirewallAssetListResponse
   */
  async describeVpcFirewallAssetList(request: $_model.DescribeVpcFirewallAssetListRequest): Promise<$_model.DescribeVpcFirewallAssetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallAssetListWithOptions(request, runtime);
  }

  /**
   * Queries the regions where VPC firewall assets are enabled.
   * 
   * @param request - DescribeVpcFirewallAssetRegionListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallAssetRegionListResponse
   */
  async describeVpcFirewallAssetRegionListWithOptions(request: $_model.DescribeVpcFirewallAssetRegionListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallAssetRegionListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallAssetRegionList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallAssetRegionListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallAssetRegionListResponse({}));
  }

  /**
   * Queries the regions where VPC firewall assets are enabled.
   * 
   * @param request - DescribeVpcFirewallAssetRegionListRequest
   * @returns DescribeVpcFirewallAssetRegionListResponse
   */
  async describeVpcFirewallAssetRegionList(request: $_model.DescribeVpcFirewallAssetRegionListRequest): Promise<$_model.DescribeVpcFirewallAssetRegionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallAssetRegionListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a virtual private cloud (VPC) firewall that controls mutual access traffic between a network instance in a Cloud Enterprise Network (CEN) instance and a specified VPC.
   * 
   * @remarks
   * This operation is used to query the details of a virtual private cloud (VPC) firewall. The VPC firewall controls mutual access traffic between network instances (including VPCs, virtual border routers (VBRs), and Cloud Connect Network (CCN) instances) in a CEN instance and a specified VPC.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls per second exceeds the limit, throttling is triggered. Throttling may affect your business. Invoke this operation within the limit.
   * 
   * @param request - DescribeVpcFirewallCenDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallCenDetailResponse
   */
  async describeVpcFirewallCenDetailWithOptions(request: $_model.DescribeVpcFirewallCenDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallCenDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.networkInstanceId)) {
      query["NetworkInstanceId"] = request.networkInstanceId;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallCenDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallCenDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallCenDetailResponse({}));
  }

  /**
   * Queries the details of a virtual private cloud (VPC) firewall that controls mutual access traffic between a network instance in a Cloud Enterprise Network (CEN) instance and a specified VPC.
   * 
   * @remarks
   * This operation is used to query the details of a virtual private cloud (VPC) firewall. The VPC firewall controls mutual access traffic between network instances (including VPCs, virtual border routers (VBRs), and Cloud Connect Network (CCN) instances) in a CEN instance and a specified VPC.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls per second exceeds the limit, throttling is triggered. Throttling may affect your business. Invoke this operation within the limit.
   * 
   * @param request - DescribeVpcFirewallCenDetailRequest
   * @returns DescribeVpcFirewallCenDetailResponse
   */
  async describeVpcFirewallCenDetail(request: $_model.DescribeVpcFirewallCenDetailRequest): Promise<$_model.DescribeVpcFirewallCenDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallCenDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of VPC firewalls that protect traffic between a specified VPC and network instances in a Cloud Enterprise Network (CEN) instance.
   * 
   * @remarks
   * This operation queries the details of a VPC firewall. The firewall protects traffic between a specified VPC and a network instance that is attached to a Cloud Enterprise Network (CEN) instance. The network instance can be a VPC, a Virtual Border Router (VBR), or a Cloud Connect Network (CCN) instance.
   * ## Limits
   * You can call this operation up to 10 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. We recommend that you plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallCenListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallCenListResponse
   */
  async describeVpcFirewallCenListWithOptions(request: $_model.DescribeVpcFirewallCenListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallCenListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallSwitchStatus)) {
      query["FirewallSwitchStatus"] = request.firewallSwitchStatus;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.networkInstanceId)) {
      query["NetworkInstanceId"] = request.networkInstanceId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.routeMode)) {
      query["RouteMode"] = request.routeMode;
    }

    if (!$dara.isNull(request.transitRouterType)) {
      query["TransitRouterType"] = request.transitRouterType;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallCenList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallCenListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallCenListResponse({}));
  }

  /**
   * Retrieves the details of VPC firewalls that protect traffic between a specified VPC and network instances in a Cloud Enterprise Network (CEN) instance.
   * 
   * @remarks
   * This operation queries the details of a VPC firewall. The firewall protects traffic between a specified VPC and a network instance that is attached to a Cloud Enterprise Network (CEN) instance. The network instance can be a VPC, a Virtual Border Router (VBR), or a Cloud Connect Network (CCN) instance.
   * ## Limits
   * You can call this operation up to 10 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. We recommend that you plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallCenListRequest
   * @returns DescribeVpcFirewallCenListResponse
   */
  async describeVpcFirewallCenList(request: $_model.DescribeVpcFirewallCenListRequest): Promise<$_model.DescribeVpcFirewallCenListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallCenListWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of Cloud Enterprise Network (CEN) instances for a VPC.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallCenSummaryListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallCenSummaryListResponse
   */
  async describeVpcFirewallCenSummaryListWithOptions(request: $_model.DescribeVpcFirewallCenSummaryListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallCenSummaryListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.transitRouterType)) {
      query["TransitRouterType"] = request.transitRouterType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallCenSummaryList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallCenSummaryListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallCenSummaryListResponse({}));
  }

  /**
   * Retrieves the list of Cloud Enterprise Network (CEN) instances for a VPC.
   * 
   * @remarks
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallCenSummaryListRequest
   * @returns DescribeVpcFirewallCenSummaryListResponse
   */
  async describeVpcFirewallCenSummaryList(request: $_model.DescribeVpcFirewallCenSummaryListRequest): Promise<$_model.DescribeVpcFirewallCenSummaryListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallCenSummaryListWithOptions(request, runtime);
  }

  /**
   * Queries all access control policies of the specified virtual private cloud (VPC) firewalls.
   * 
   * @remarks
   * This operation is typically used to query the access control policies of virtual private cloud (VPC) firewalls. Virtual private cloud (VPC) firewalls use different access control policies when protecting traffic between two VPCs connected by Cloud Enterprise Network (CEN) and traffic between two VPCs connected by Express Connect.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallControlPolicyResponse
   */
  async describeVpcFirewallControlPolicyWithOptions(request: $_model.DescribeVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Queries all access control policies of the specified virtual private cloud (VPC) firewalls.
   * 
   * @remarks
   * This operation is typically used to query the access control policies of virtual private cloud (VPC) firewalls. Virtual private cloud (VPC) firewalls use different access control policies when protecting traffic between two VPCs connected by Cloud Enterprise Network (CEN) and traffic between two VPCs connected by Express Connect.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this operation is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallControlPolicyRequest
   * @returns DescribeVpcFirewallControlPolicyResponse
   */
  async describeVpcFirewallControlPolicy(request: $_model.DescribeVpcFirewallControlPolicyRequest): Promise<$_model.DescribeVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the intrusion prevention configuration of a specified VPC firewall.
   * 
   * @remarks
   * This operation queries the intrusion prevention configuration of a specified VPC firewall. Before you call this operation, you must create a VPC firewall instance.
   * ## QPS limit
   * This API operation has a limit of 10 queries per second (QPS) per user. If you exceed this limit, your calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallDefaultIPSConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallDefaultIPSConfigResponse
   */
  async describeVpcFirewallDefaultIPSConfigWithOptions(request: $_model.DescribeVpcFirewallDefaultIPSConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallDefaultIPSConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallDefaultIPSConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallDefaultIPSConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallDefaultIPSConfigResponse({}));
  }

  /**
   * Queries the intrusion prevention configuration of a specified VPC firewall.
   * 
   * @remarks
   * This operation queries the intrusion prevention configuration of a specified VPC firewall. Before you call this operation, you must create a VPC firewall instance.
   * ## QPS limit
   * This API operation has a limit of 10 queries per second (QPS) per user. If you exceed this limit, your calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallDefaultIPSConfigRequest
   * @returns DescribeVpcFirewallDefaultIPSConfigResponse
   */
  async describeVpcFirewallDefaultIPSConfig(request: $_model.DescribeVpcFirewallDefaultIPSConfigRequest): Promise<$_model.DescribeVpcFirewallDefaultIPSConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallDefaultIPSConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a VPC firewall that protects traffic between two VPCs connected by an Express Connect circuit.
   * 
   * @remarks
   * This operation queries the details of a VPC firewall. The VPC firewall protects traffic between two VPCs that are connected by an Express Connect circuit. Before you call this operation, you must create a VPC firewall by calling the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 calls per second for each user. If you exceed this limit, your API calls are throttled. This can affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallDetailResponse
   */
  async describeVpcFirewallDetailWithOptions(request: $_model.DescribeVpcFirewallDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.localVpcId)) {
      query["LocalVpcId"] = request.localVpcId;
    }

    if (!$dara.isNull(request.peerVpcId)) {
      query["PeerVpcId"] = request.peerVpcId;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallDetailResponse({}));
  }

  /**
   * Retrieves the details of a VPC firewall that protects traffic between two VPCs connected by an Express Connect circuit.
   * 
   * @remarks
   * This operation queries the details of a VPC firewall. The VPC firewall protects traffic between two VPCs that are connected by an Express Connect circuit. Before you call this operation, you must create a VPC firewall by calling the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 calls per second for each user. If you exceed this limit, your API calls are throttled. This can affect your business. Plan your calls accordingly.
   * 
   * @param request - DescribeVpcFirewallDetailRequest
   * @returns DescribeVpcFirewallDetailResponse
   */
  async describeVpcFirewallDetail(request: $_model.DescribeVpcFirewallDetailRequest): Promise<$_model.DescribeVpcFirewallDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallDetailWithOptions(request, runtime);
  }

  /**
   * Queries a list of domain names accessed through a VPC firewall.
   * 
   * @remarks
   * ###
   * The queries per second (QPS) limit for this operation is 10 calls per second for each user. If you exceed this limit, API calls are throttled. Throttling can affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallDomainListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallDomainListResponse
   */
  async describeVpcFirewallDomainListWithOptions(request: $_model.DescribeVpcFirewallDomainListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallDomainListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.isAITraffic)) {
      query["IsAITraffic"] = request.isAITraffic;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.srcVpcId)) {
      query["SrcVpcId"] = request.srcVpcId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallDomainList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallDomainListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallDomainListResponse({}));
  }

  /**
   * Queries a list of domain names accessed through a VPC firewall.
   * 
   * @remarks
   * ###
   * The queries per second (QPS) limit for this operation is 10 calls per second for each user. If you exceed this limit, API calls are throttled. Throttling can affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeVpcFirewallDomainListRequest
   * @returns DescribeVpcFirewallDomainListResponse
   */
  async describeVpcFirewallDomainList(request: $_model.DescribeVpcFirewallDomainListRequest): Promise<$_model.DescribeVpcFirewallDomainListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallDomainListWithOptions(request, runtime);
  }

  /**
   * Queries connections to a specified domain name through VPC Firewall.
   * 
   * @param request - DescribeVpcFirewallDomainRelationListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallDomainRelationListResponse
   */
  async describeVpcFirewallDomainRelationListWithOptions(request: $_model.DescribeVpcFirewallDomainRelationListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallDomainRelationListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.domainList)) {
      query["DomainList"] = request.domainList;
    }

    if (!$dara.isNull(request.dstIP)) {
      query["DstIP"] = request.dstIP;
    }

    if (!$dara.isNull(request.dstVpcId)) {
      query["DstVpcId"] = request.dstVpcId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.srcIP)) {
      query["SrcIP"] = request.srcIP;
    }

    if (!$dara.isNull(request.srcVpcId)) {
      query["SrcVpcId"] = request.srcVpcId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallDomainRelationList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallDomainRelationListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallDomainRelationListResponse({}));
  }

  /**
   * Queries connections to a specified domain name through VPC Firewall.
   * 
   * @param request - DescribeVpcFirewallDomainRelationListRequest
   * @returns DescribeVpcFirewallDomainRelationListResponse
   */
  async describeVpcFirewallDomainRelationList(request: $_model.DescribeVpcFirewallDomainRelationListRequest): Promise<$_model.DescribeVpcFirewallDomainRelationListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallDomainRelationListWithOptions(request, runtime);
  }

  /**
   * Queries the blocking trends of the VPC firewall.
   * 
   * @param request - DescribeVpcFirewallDropTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallDropTrafficTrendResponse
   */
  async describeVpcFirewallDropTrafficTrendWithOptions(request: $_model.DescribeVpcFirewallDropTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallDropTrafficTrendResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallDropTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallDropTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallDropTrafficTrendResponse({}));
  }

  /**
   * Queries the blocking trends of the VPC firewall.
   * 
   * @param request - DescribeVpcFirewallDropTrafficTrendRequest
   * @returns DescribeVpcFirewallDropTrafficTrendResponse
   */
  async describeVpcFirewallDropTrafficTrend(request: $_model.DescribeVpcFirewallDropTrafficTrendRequest): Promise<$_model.DescribeVpcFirewallDropTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallDropTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the IPS whitelist of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallIPSWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallIPSWhitelistResponse
   */
  async describeVpcFirewallIPSWhitelistWithOptions(request: $_model.DescribeVpcFirewallIPSWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallIPSWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallIPSWhitelist",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallIPSWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallIPSWhitelistResponse({}));
  }

  /**
   * Retrieves the IPS whitelist of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallIPSWhitelistRequest
   * @returns DescribeVpcFirewallIPSWhitelistResponse
   */
  async describeVpcFirewallIPSWhitelist(request: $_model.DescribeVpcFirewallIPSWhitelistRequest): Promise<$_model.DescribeVpcFirewallIPSWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallIPSWhitelistWithOptions(request, runtime);
  }

  /**
   * Queries the information about virtual private cloud (VPC) border firewalls that protect traffic between two VPCs connected by Express Connect.
   * 
   * @remarks
   * This operation is generally used to perform a paging query on the information about virtual private cloud (VPC) border firewalls. The virtual private cloud (VPC) border firewalls protect traffic between two VPCs connected by Express Connect.
   * ### QPS limits
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallListResponse
   */
  async describeVpcFirewallListWithOptions(request: $_model.DescribeVpcFirewallListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectSubType)) {
      query["ConnectSubType"] = request.connectSubType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.firewallSwitchStatus)) {
      query["FirewallSwitchStatus"] = request.firewallSwitchStatus;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.peerUid)) {
      query["PeerUid"] = request.peerUid;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallListResponse({}));
  }

  /**
   * Queries the information about virtual private cloud (VPC) border firewalls that protect traffic between two VPCs connected by Express Connect.
   * 
   * @remarks
   * This operation is generally used to perform a paging query on the information about virtual private cloud (VPC) border firewalls. The virtual private cloud (VPC) border firewalls protect traffic between two VPCs connected by Express Connect.
   * ### QPS limits
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallListRequest
   * @returns DescribeVpcFirewallListResponse
   */
  async describeVpcFirewallList(request: $_model.DescribeVpcFirewallListRequest): Promise<$_model.DescribeVpcFirewallListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallListWithOptions(request, runtime);
  }

  /**
   * Queries the vSwitch list in manual mode for a VPC firewall.
   * 
   * @remarks
   * Queries the vSwitch list in manual mode for a firewall. **Required parameters**: If OwnerId (owner user ID, Long type) is empty, ErrorOwnerId is returned. If regionNo (region) is empty, ErrorRegionNoError is returned. If vpcId is empty, ErrorVpcIdError is returned. **Before you begin**: Call [DescribeVpcFirewallList](~~DescribeVpcFirewallList~~) to obtain VpcFirewallId, OwnerId (from LocalVpc.OwnerId or PeerVpc.OwnerId in the response), and VpcId (from LocalVpc.VpcId or PeerVpc.VpcId in the response).
   * 
   * @param request - DescribeVpcFirewallManualVSwitchListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallManualVSwitchListResponse
   */
  async describeVpcFirewallManualVSwitchListWithOptions(request: $_model.DescribeVpcFirewallManualVSwitchListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallManualVSwitchListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallManualVSwitchList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallManualVSwitchListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallManualVSwitchListResponse({}));
  }

  /**
   * Queries the vSwitch list in manual mode for a VPC firewall.
   * 
   * @remarks
   * Queries the vSwitch list in manual mode for a firewall. **Required parameters**: If OwnerId (owner user ID, Long type) is empty, ErrorOwnerId is returned. If regionNo (region) is empty, ErrorRegionNoError is returned. If vpcId is empty, ErrorVpcIdError is returned. **Before you begin**: Call [DescribeVpcFirewallList](~~DescribeVpcFirewallList~~) to obtain VpcFirewallId, OwnerId (from LocalVpc.OwnerId or PeerVpc.OwnerId in the response), and VpcId (from LocalVpc.VpcId or PeerVpc.VpcId in the response).
   * 
   * @param request - DescribeVpcFirewallManualVSwitchListRequest
   * @returns DescribeVpcFirewallManualVSwitchListResponse
   */
  async describeVpcFirewallManualVSwitchList(request: $_model.DescribeVpcFirewallManualVSwitchListRequest): Promise<$_model.DescribeVpcFirewallManualVSwitchListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallManualVSwitchListWithOptions(request, runtime);
  }

  /**
   * Queries the effective policy priority range of the access control policy in a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to query the effective policy priority range of the access control policy in a specified VPC firewall policy group.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallPolicyPriorUsedRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallPolicyPriorUsedResponse
   */
  async describeVpcFirewallPolicyPriorUsedWithOptions(request: $_model.DescribeVpcFirewallPolicyPriorUsedRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallPolicyPriorUsedResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallPolicyPriorUsed",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallPolicyPriorUsedResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallPolicyPriorUsedResponse({}));
  }

  /**
   * Queries the effective policy priority range of the access control policy in a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to query the effective policy priority range of the access control policy in a specified VPC firewall policy group.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallPolicyPriorUsedRequest
   * @returns DescribeVpcFirewallPolicyPriorUsedResponse
   */
  async describeVpcFirewallPolicyPriorUsed(request: $_model.DescribeVpcFirewallPolicyPriorUsedRequest): Promise<$_model.DescribeVpcFirewallPolicyPriorUsedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallPolicyPriorUsedWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a VPC firewall precheck.
   * 
   * @remarks
   * ## Rate limits
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If you exceed the limit, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallPrecheckDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallPrecheckDetailResponse
   */
  async describeVpcFirewallPrecheckDetailWithOptions(request: $_model.DescribeVpcFirewallPrecheckDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallPrecheckDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.networkInstanceType)) {
      query["NetworkInstanceType"] = request.networkInstanceType;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallPrecheckDetail",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallPrecheckDetailResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallPrecheckDetailResponse({}));
  }

  /**
   * Retrieves the details of a VPC firewall precheck.
   * 
   * @remarks
   * ## Rate limits
   * The rate limit for this API operation is 10 queries per second (QPS) per user. If you exceed the limit, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - DescribeVpcFirewallPrecheckDetailRequest
   * @returns DescribeVpcFirewallPrecheckDetailResponse
   */
  async describeVpcFirewallPrecheckDetail(request: $_model.DescribeVpcFirewallPrecheckDetailRequest): Promise<$_model.DescribeVpcFirewallPrecheckDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallPrecheckDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves the summary information of VPC firewalls.
   * 
   * @remarks
   * ### QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at an appropriate frequency.
   * 
   * @param request - DescribeVpcFirewallSummaryInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallSummaryInfoResponse
   */
  async describeVpcFirewallSummaryInfoWithOptions(request: $_model.DescribeVpcFirewallSummaryInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallSummaryInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userType)) {
      query["UserType"] = request.userType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallSummaryInfo",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallSummaryInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallSummaryInfoResponse({}));
  }

  /**
   * Retrieves the summary information of VPC firewalls.
   * 
   * @remarks
   * ### QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at an appropriate frequency.
   * 
   * @param request - DescribeVpcFirewallSummaryInfoRequest
   * @returns DescribeVpcFirewallSummaryInfoResponse
   */
  async describeVpcFirewallSummaryInfo(request: $_model.DescribeVpcFirewallSummaryInfoRequest): Promise<$_model.DescribeVpcFirewallSummaryInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallSummaryInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of assets that access domain names through VPC firewalls.
   * 
   * @remarks
   * Queries the information about assets involved in VPC mutual access. When you call this operation, you must set IsAITraffic to "true". Otherwise, the -340103 error is returned.
   * 
   * @param request - DescribeVpcFirewallTrafficAssetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallTrafficAssetListResponse
   */
  async describeVpcFirewallTrafficAssetListWithOptions(request: $_model.DescribeVpcFirewallTrafficAssetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallTrafficAssetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.IP)) {
      query["IP"] = request.IP;
    }

    if (!$dara.isNull(request.isAITraffic)) {
      query["IsAITraffic"] = request.isAITraffic;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallTrafficAssetList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallTrafficAssetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallTrafficAssetListResponse({}));
  }

  /**
   * Queries the list of assets that access domain names through VPC firewalls.
   * 
   * @remarks
   * Queries the information about assets involved in VPC mutual access. When you call this operation, you must set IsAITraffic to "true". Otherwise, the -340103 error is returned.
   * 
   * @param request - DescribeVpcFirewallTrafficAssetListRequest
   * @returns DescribeVpcFirewallTrafficAssetListResponse
   */
  async describeVpcFirewallTrafficAssetList(request: $_model.DescribeVpcFirewallTrafficAssetListRequest): Promise<$_model.DescribeVpcFirewallTrafficAssetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallTrafficAssetListWithOptions(request, runtime);
  }

  /**
   * Retrieves the traffic trends of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallTrafficTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallTrafficTrendResponse
   */
  async describeVpcFirewallTrafficTrendWithOptions(request: $_model.DescribeVpcFirewallTrafficTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallTrafficTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.peerVpcId)) {
      query["PeerVpcId"] = request.peerVpcId;
    }

    if (!$dara.isNull(request.privateIP)) {
      query["PrivateIP"] = request.privateIP;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallTrafficTrend",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallTrafficTrendResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallTrafficTrendResponse({}));
  }

  /**
   * Retrieves the traffic trends of a VPC firewall.
   * 
   * @param request - DescribeVpcFirewallTrafficTrendRequest
   * @returns DescribeVpcFirewallTrafficTrendResponse
   */
  async describeVpcFirewallTrafficTrend(request: $_model.DescribeVpcFirewallTrafficTrendRequest): Promise<$_model.DescribeVpcFirewallTrafficTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallTrafficTrendWithOptions(request, runtime);
  }

  /**
   * Queries the list of zones available for VPC firewalls.
   * 
   * @param request - DescribeVpcFirewallZoneRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcFirewallZoneResponse
   */
  async describeVpcFirewallZoneWithOptions(request: $_model.DescribeVpcFirewallZoneRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcFirewallZoneResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.environment)) {
      query["Environment"] = request.environment;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.transitRouterId)) {
      query["TransitRouterId"] = request.transitRouterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcFirewallZone",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcFirewallZoneResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcFirewallZoneResponse({}));
  }

  /**
   * Queries the list of zones available for VPC firewalls.
   * 
   * @param request - DescribeVpcFirewallZoneRequest
   * @returns DescribeVpcFirewallZoneResponse
   */
  async describeVpcFirewallZone(request: $_model.DescribeVpcFirewallZoneRequest): Promise<$_model.DescribeVpcFirewallZoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcFirewallZoneWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of VPCs.
   * 
   * @param request - DescribeVpcListLiteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcListLiteResponse
   */
  async describeVpcListLiteWithOptions(request: $_model.DescribeVpcListLiteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcListLiteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vpcName)) {
      query["VpcName"] = request.vpcName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcListLite",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcListLiteResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcListLiteResponse({}));
  }

  /**
   * Retrieves a list of VPCs.
   * 
   * @param request - DescribeVpcListLiteRequest
   * @returns DescribeVpcListLiteResponse
   */
  async describeVpcListLite(request: $_model.DescribeVpcListLiteRequest): Promise<$_model.DescribeVpcListLiteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcListLiteWithOptions(request, runtime);
  }

  /**
   * Queries the zones that are available for VPCs.
   * 
   * @param request - DescribeVpcZoneRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcZoneResponse
   */
  async describeVpcZoneWithOptions(request: $_model.DescribeVpcZoneRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcZoneResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.environment)) {
      query["Environment"] = request.environment;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcZone",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcZoneResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcZoneResponse({}));
  }

  /**
   * Queries the zones that are available for VPCs.
   * 
   * @param request - DescribeVpcZoneRequest
   * @returns DescribeVpcZoneResponse
   */
  async describeVpcZone(request: $_model.DescribeVpcZoneRequest): Promise<$_model.DescribeVpcZoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVpcZoneWithOptions(request, runtime);
  }

  /**
   * Queries a list of vulnerabilities that Cloud Firewall can protect against.
   * 
   * @param request - DescribeVulnerabilityProtectedListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVulnerabilityProtectedListResponse
   */
  async describeVulnerabilityProtectedListWithOptions(request: $_model.DescribeVulnerabilityProtectedListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVulnerabilityProtectedListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.buyVersion)) {
      query["BuyVersion"] = request.buyVersion;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleTag)) {
      query["RuleTag"] = request.ruleTag;
    }

    if (!$dara.isNull(request.sortKey)) {
      query["SortKey"] = request.sortKey;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.userType)) {
      query["UserType"] = request.userType;
    }

    if (!$dara.isNull(request.vulnCveName)) {
      query["VulnCveName"] = request.vulnCveName;
    }

    if (!$dara.isNull(request.vulnLevel)) {
      query["VulnLevel"] = request.vulnLevel;
    }

    if (!$dara.isNull(request.vulnResource)) {
      query["VulnResource"] = request.vulnResource;
    }

    if (!$dara.isNull(request.vulnStatus)) {
      query["VulnStatus"] = request.vulnStatus;
    }

    if (!$dara.isNull(request.vulnType)) {
      query["VulnType"] = request.vulnType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVulnerabilityProtectedList",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVulnerabilityProtectedListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVulnerabilityProtectedListResponse({}));
  }

  /**
   * Queries a list of vulnerabilities that Cloud Firewall can protect against.
   * 
   * @param request - DescribeVulnerabilityProtectedListRequest
   * @returns DescribeVulnerabilityProtectedListResponse
   */
  async describeVulnerabilityProtectedList(request: $_model.DescribeVulnerabilityProtectedListRequest): Promise<$_model.DescribeVulnerabilityProtectedListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeVulnerabilityProtectedListWithOptions(request, runtime);
  }

  /**
   * Disables sensitive data discovery protection for assets.
   * 
   * @param request - DisableSdlProtectedAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSdlProtectedAssetResponse
   */
  async disableSdlProtectedAssetWithOptions(request: $_model.DisableSdlProtectedAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSdlProtectedAssetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipList)) {
      query["IpList"] = request.ipList;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSdlProtectedAsset",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSdlProtectedAssetResponse>(await this.callApi(params, req, runtime), new $_model.DisableSdlProtectedAssetResponse({}));
  }

  /**
   * Disables sensitive data discovery protection for assets.
   * 
   * @param request - DisableSdlProtectedAssetRequest
   * @returns DisableSdlProtectedAssetResponse
   */
  async disableSdlProtectedAsset(request: $_model.DisableSdlProtectedAssetRequest): Promise<$_model.DisableSdlProtectedAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableSdlProtectedAssetWithOptions(request, runtime);
  }

  /**
   * Enables Sensitive Data Leak (SDL) protection for assets. Before calling this operation, ensure that the SDL feature is activated. You can query DescribeUserBuyVersion.Sdl to check the status. A value of 1 indicates that the feature is activated.
   * 
   * @remarks
   * Enables data leak detection (SDL) protection for the specified assets.
   * 
   * @param request - EnableSdlProtectedAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSdlProtectedAssetResponse
   */
  async enableSdlProtectedAssetWithOptions(request: $_model.EnableSdlProtectedAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSdlProtectedAssetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipList)) {
      query["IpList"] = request.ipList;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSdlProtectedAsset",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSdlProtectedAssetResponse>(await this.callApi(params, req, runtime), new $_model.EnableSdlProtectedAssetResponse({}));
  }

  /**
   * Enables Sensitive Data Leak (SDL) protection for assets. Before calling this operation, ensure that the SDL feature is activated. You can query DescribeUserBuyVersion.Sdl to check the status. A value of 1 indicates that the feature is activated.
   * 
   * @remarks
   * Enables data leak detection (SDL) protection for the specified assets.
   * 
   * @param request - EnableSdlProtectedAssetRequest
   * @returns EnableSdlProtectedAssetResponse
   */
  async enableSdlProtectedAsset(request: $_model.EnableSdlProtectedAssetRequest): Promise<$_model.EnableSdlProtectedAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableSdlProtectedAssetWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified application template, including the status of each switch, the action for unidentified applications, and the list of built-in application actions.
   * 
   * @param request - GetApplicationTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApplicationTemplateResponse
   */
  async getApplicationTemplateWithOptions(request: $_model.GetApplicationTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApplicationTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationTemplateId)) {
      query["ApplicationTemplateId"] = request.applicationTemplateId;
    }

    if (!$dara.isNull(request.builtInApplicationActionType)) {
      query["BuiltInApplicationActionType"] = request.builtInApplicationActionType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApplicationTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApplicationTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetApplicationTemplateResponse({}));
  }

  /**
   * Queries the details of a specified application template, including the status of each switch, the action for unidentified applications, and the list of built-in application actions.
   * 
   * @param request - GetApplicationTemplateRequest
   * @returns GetApplicationTemplateResponse
   */
  async getApplicationTemplate(request: $_model.GetApplicationTemplateRequest): Promise<$_model.GetApplicationTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApplicationTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the activation status of the application control and web filtering features for the current Alibaba Cloud account. This operation does not require request parameters and always returns the status of these two features.
   * 
   * @param request - GetFirewallFeatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFirewallFeatureResponse
   */
  async getFirewallFeatureWithOptions(request: $_model.GetFirewallFeatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFirewallFeatureResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetFirewallFeature",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFirewallFeatureResponse>(await this.callApi(params, req, runtime), new $_model.GetFirewallFeatureResponse({}));
  }

  /**
   * Queries the activation status of the application control and web filtering features for the current Alibaba Cloud account. This operation does not require request parameters and always returns the status of these two features.
   * 
   * @param request - GetFirewallFeatureRequest
   * @returns GetFirewallFeatureResponse
   */
  async getFirewallFeature(request: $_model.GetFirewallFeatureRequest): Promise<$_model.GetFirewallFeatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFirewallFeatureWithOptions(request, runtime);
  }

  /**
   * Retrieves the download path for the certificate of a Transport Layer Security (TLS) inspection policy.
   * 
   * @remarks
   * This operation returns a temporary download link for the Certificate Authority (CA) certificate. The link is valid for one minute. After the link expires, call this operation again to obtain a new download link.
   * 
   * @param request - GetTlsInspectCertificateDownloadUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTlsInspectCertificateDownloadUrlResponse
   */
  async getTlsInspectCertificateDownloadUrlWithOptions(request: $_model.GetTlsInspectCertificateDownloadUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTlsInspectCertificateDownloadUrlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caCertId)) {
      query["CaCertId"] = request.caCertId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTlsInspectCertificateDownloadUrl",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTlsInspectCertificateDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetTlsInspectCertificateDownloadUrlResponse({}));
  }

  /**
   * Retrieves the download path for the certificate of a Transport Layer Security (TLS) inspection policy.
   * 
   * @remarks
   * This operation returns a temporary download link for the Certificate Authority (CA) certificate. The link is valid for one minute. After the link expires, call this operation again to obtain a new download link.
   * 
   * @param request - GetTlsInspectCertificateDownloadUrlRequest
   * @returns GetTlsInspectCertificateDownloadUrlResponse
   */
  async getTlsInspectCertificateDownloadUrl(request: $_model.GetTlsInspectCertificateDownloadUrlRequest): Promise<$_model.GetTlsInspectCertificateDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTlsInspectCertificateDownloadUrlWithOptions(request, runtime);
  }

  /**
   * Performs a paged query to retrieve the list of custom rules under a specified application program template, sorted by priority in ascending order. Supports paging, fuzzy search by rule name, and filtering by rule ID, priority, action, and application ID.
   * 
   * @param request - ListApplicationCustomRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationCustomRulesResponse
   */
  async listApplicationCustomRulesWithOptions(request: $_model.ListApplicationCustomRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationCustomRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationCustomRuleId)) {
      query["ApplicationCustomRuleId"] = request.applicationCustomRuleId;
    }

    if (!$dara.isNull(request.applicationCustomRuleName)) {
      query["ApplicationCustomRuleName"] = request.applicationCustomRuleName;
    }

    if (!$dara.isNull(request.applicationId)) {
      query["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.applicationTemplateId)) {
      query["ApplicationTemplateId"] = request.applicationTemplateId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.ruleAction)) {
      query["RuleAction"] = request.ruleAction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplicationCustomRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationCustomRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationCustomRulesResponse({}));
  }

  /**
   * Performs a paged query to retrieve the list of custom rules under a specified application program template, sorted by priority in ascending order. Supports paging, fuzzy search by rule name, and filtering by rule ID, priority, action, and application ID.
   * 
   * @param request - ListApplicationCustomRulesRequest
   * @returns ListApplicationCustomRulesResponse
   */
  async listApplicationCustomRules(request: $_model.ListApplicationCustomRulesRequest): Promise<$_model.ListApplicationCustomRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationCustomRulesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query to retrieve the list of application program templates under the current Alibaba Cloud account. Supports paging, fuzzy search by template name and description, batch exact filtering by template ID, and exact filtering by switch statuses and actions for unrecognized applications.
   * 
   * @param request - ListApplicationTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationTemplateResponse
   */
  async listApplicationTemplateWithOptions(request: $_model.ListApplicationTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationTemplateIds)) {
      query["ApplicationTemplateIds"] = request.applicationTemplateIds;
    }

    if (!$dara.isNull(request.applicationTemplateName)) {
      query["ApplicationTemplateName"] = request.applicationTemplateName;
    }

    if (!$dara.isNull(request.builtInApplicationStatus)) {
      query["BuiltInApplicationStatus"] = request.builtInApplicationStatus;
    }

    if (!$dara.isNull(request.customRuleStatus)) {
      query["CustomRuleStatus"] = request.customRuleStatus;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.templateStatus)) {
      query["TemplateStatus"] = request.templateStatus;
    }

    if (!$dara.isNull(request.unknownAction)) {
      query["UnknownAction"] = request.unknownAction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplicationTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationTemplateResponse({}));
  }

  /**
   * Performs a paged query to retrieve the list of application program templates under the current Alibaba Cloud account. Supports paging, fuzzy search by template name and description, batch exact filtering by template ID, and exact filtering by switch statuses and actions for unrecognized applications.
   * 
   * @param request - ListApplicationTemplateRequest
   * @returns ListApplicationTemplateResponse
   */
  async listApplicationTemplate(request: $_model.ListApplicationTemplateRequest): Promise<$_model.ListApplicationTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationTemplateWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the version update records of the built-in application signature library and returns the paging results in descending sequence of update time. Each record corresponds to an incremental update of the signature library and includes the list of application programs added or updated in this update.
   * 
   * @param request - ListApplicationUpdateDynamicsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationUpdateDynamicsResponse
   */
  async listApplicationUpdateDynamicsWithOptions(request: $_model.ListApplicationUpdateDynamicsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationUpdateDynamicsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplicationUpdateDynamics",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationUpdateDynamicsResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationUpdateDynamicsResponse({}));
  }

  /**
   * Performs a paged query on the version update records of the built-in application signature library and returns the paging results in descending sequence of update time. Each record corresponds to an incremental update of the signature library and includes the list of application programs added or updated in this update.
   * 
   * @param request - ListApplicationUpdateDynamicsRequest
   * @returns ListApplicationUpdateDynamicsResponse
   */
  async listApplicationUpdateDynamics(request: $_model.ListApplicationUpdateDynamicsRequest): Promise<$_model.ListApplicationUpdateDynamicsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationUpdateDynamicsWithOptions(request, runtime);
  }

  /**
   * Queries the applications in the built-in application signature library by using paging. Supports fuzzy match by application name, description, technology type, category name, and group name, exact filtering by application ID and category ID, and filtering by risk level. The query targets the global built-in application library regardless of the Alibaba Cloud account.
   * 
   * @param request - ListApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationsResponse
   */
  async listApplicationsWithOptions(request: $_model.ListApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationId)) {
      query["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.categoryName)) {
      query["CategoryName"] = request.categoryName;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.risk)) {
      query["Risk"] = request.risk;
    }

    if (!$dara.isNull(request.technology)) {
      query["Technology"] = request.technology;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplications",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationsResponse({}));
  }

  /**
   * Queries the applications in the built-in application signature library by using paging. Supports fuzzy match by application name, description, technology type, category name, and group name, exact filtering by application ID and category ID, and filtering by risk level. The query targets the global built-in application library regardless of the Alibaba Cloud account.
   * 
   * @param request - ListApplicationsRequest
   * @returns ListApplicationsResponse
   */
  async listApplications(request: $_model.ListApplicationsRequest): Promise<$_model.ListApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationsWithOptions(request, runtime);
  }

  /**
   * Queries the CA certificates for TLS inspection.
   * 
   * @param request - ListTlsInspectCACertificatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTlsInspectCACertificatesResponse
   */
  async listTlsInspectCACertificatesWithOptions(request: $_model.ListTlsInspectCACertificatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTlsInspectCACertificatesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caCertId)) {
      query["CaCertId"] = request.caCertId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTlsInspectCACertificates",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTlsInspectCACertificatesResponse>(await this.callApi(params, req, runtime), new $_model.ListTlsInspectCACertificatesResponse({}));
  }

  /**
   * Queries the CA certificates for TLS inspection.
   * 
   * @param request - ListTlsInspectCACertificatesRequest
   * @returns ListTlsInspectCACertificatesResponse
   */
  async listTlsInspectCACertificates(request: $_model.ListTlsInspectCACertificatesRequest): Promise<$_model.ListTlsInspectCACertificatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTlsInspectCACertificatesWithOptions(request, runtime);
  }

  /**
   * Queries TLS inspection policies.
   * 
   * @param request - ListTlsInspectRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTlsInspectRulesResponse
   */
  async listTlsInspectRulesWithOptions(request: $_model.ListTlsInspectRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTlsInspectRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.associationStatus)) {
      query["AssociationStatus"] = request.associationStatus;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.inspectMode)) {
      query["InspectMode"] = request.inspectMode;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.tlsInspectRuleDescription)) {
      query["TlsInspectRuleDescription"] = request.tlsInspectRuleDescription;
    }

    if (!$dara.isNull(request.tlsInspectRuleId)) {
      query["TlsInspectRuleId"] = request.tlsInspectRuleId;
    }

    if (!$dara.isNull(request.tlsInspectRuleName)) {
      query["TlsInspectRuleName"] = request.tlsInspectRuleName;
    }

    if (!$dara.isNull(request.tlsInspectRuleStatus)) {
      query["TlsInspectRuleStatus"] = request.tlsInspectRuleStatus;
    }

    if (!$dara.isNull(request.tlsInspectScopeId)) {
      query["TlsInspectScopeId"] = request.tlsInspectScopeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTlsInspectRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTlsInspectRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListTlsInspectRulesResponse({}));
  }

  /**
   * Queries TLS inspection policies.
   * 
   * @param request - ListTlsInspectRulesRequest
   * @returns ListTlsInspectRulesResponse
   */
  async listTlsInspectRules(request: $_model.ListTlsInspectRulesRequest): Promise<$_model.ListTlsInspectRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTlsInspectRulesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the web filtering rules. Supports paging and exact filtering by web filtering template ID, rule ID, and rule action.
   * 
   * @param request - ListWebFilterRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWebFilterRulesResponse
   */
  async listWebFilterRulesWithOptions(request: $_model.ListWebFilterRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWebFilterRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleAction)) {
      query["RuleAction"] = request.ruleAction;
    }

    if (!$dara.isNull(request.webFilterRuleId)) {
      query["WebFilterRuleId"] = request.webFilterRuleId;
    }

    if (!$dara.isNull(request.webFilterTemplateId)) {
      query["WebFilterTemplateId"] = request.webFilterTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWebFilterRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWebFilterRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListWebFilterRulesResponse({}));
  }

  /**
   * Performs a paged query on the web filtering rules. Supports paging and exact filtering by web filtering template ID, rule ID, and rule action.
   * 
   * @param request - ListWebFilterRulesRequest
   * @returns ListWebFilterRulesResponse
   */
  async listWebFilterRules(request: $_model.ListWebFilterRulesRequest): Promise<$_model.ListWebFilterRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWebFilterRulesWithOptions(request, runtime);
  }

  /**
   * Queries the web filtering templates under the current Alibaba Cloud account by using paging. Supports fuzzy search by name and description, exact filtering by status, and batch exact filtering by template IDs.
   * 
   * @param request - ListWebFilterTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWebFilterTemplatesResponse
   */
  async listWebFilterTemplatesWithOptions(request: $_model.ListWebFilterTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWebFilterTemplatesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.webFilterTemplateIds)) {
      query["WebFilterTemplateIds"] = request.webFilterTemplateIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWebFilterTemplates",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWebFilterTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListWebFilterTemplatesResponse({}));
  }

  /**
   * Queries the web filtering templates under the current Alibaba Cloud account by using paging. Supports fuzzy search by name and description, exact filtering by status, and batch exact filtering by template IDs.
   * 
   * @param request - ListWebFilterTemplatesRequest
   * @returns ListWebFilterTemplatesResponse
   */
  async listWebFilterTemplates(request: $_model.ListWebFilterTemplatesRequest): Promise<$_model.ListWebFilterTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWebFilterTemplatesWithOptions(request, runtime);
  }

  /**
   * Modifies an address book.
   * 
   * @remarks
   * This operation is typically used to modify an address book.
   * ## QPS limits
   * The QPS limit for a single user calling this operation is 10 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param tmpReq - ModifyAddressBookRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAddressBookResponse
   */
  async modifyAddressBookWithOptions(tmpReq: $_model.ModifyAddressBookRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAddressBookResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyAddressBookShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetMemberUids)) {
      request.assetMemberUidsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetMemberUids, "AssetMemberUids", "json");
    }

    if (!$dara.isNull(tmpReq.assetRegionResourceTypes)) {
      request.assetRegionResourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetRegionResourceTypes, "AssetRegionResourceTypes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ackLabels)) {
      query["AckLabels"] = request.ackLabels;
    }

    if (!$dara.isNull(request.ackNamespaces)) {
      query["AckNamespaces"] = request.ackNamespaces;
    }

    if (!$dara.isNull(request.addressList)) {
      query["AddressList"] = request.addressList;
    }

    if (!$dara.isNull(request.assetMemberUidsShrink)) {
      query["AssetMemberUids"] = request.assetMemberUidsShrink;
    }

    if (!$dara.isNull(request.assetRegionResourceTypesShrink)) {
      query["AssetRegionResourceTypes"] = request.assetRegionResourceTypesShrink;
    }

    if (!$dara.isNull(request.autoAddTagEcs)) {
      query["AutoAddTagEcs"] = request.autoAddTagEcs;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.groupUuid)) {
      query["GroupUuid"] = request.groupUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.tagList)) {
      query["TagList"] = request.tagList;
    }

    if (!$dara.isNull(request.tagRelation)) {
      query["TagRelation"] = request.tagRelation;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAddressBook",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAddressBookResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAddressBookResponse({}));
  }

  /**
   * Modifies an address book.
   * 
   * @remarks
   * This operation is typically used to modify an address book.
   * ## QPS limits
   * The QPS limit for a single user calling this operation is 10 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param request - ModifyAddressBookRequest
   * @returns ModifyAddressBookResponse
   */
  async modifyAddressBook(request: $_model.ModifyAddressBookRequest): Promise<$_model.ModifyAddressBookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAddressBookWithOptions(request, runtime);
  }

  /**
   * Updates instance information for pay-as-you-go 2.0 users.
   * 
   * @remarks
   * Before calling this operation, ensure that you understand the billing methods and [pricing](https://help.aliyun.com/zh/cloud-firewall/cloudfirewall/product-overview/pay-as-you-go) for the pay-as-you-go edition of Cloud Firewall.
   * 
   * @param request - ModifyCfwInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyCfwInstanceResponse
   */
  async modifyCfwInstanceWithOptions(request: $_model.ModifyCfwInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyCfwInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.updateList)) {
      query["UpdateList"] = request.updateList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyCfwInstance",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyCfwInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ModifyCfwInstanceResponse({}));
  }

  /**
   * Updates instance information for pay-as-you-go 2.0 users.
   * 
   * @remarks
   * Before calling this operation, ensure that you understand the billing methods and [pricing](https://help.aliyun.com/zh/cloud-firewall/cloudfirewall/product-overview/pay-as-you-go) for the pay-as-you-go edition of Cloud Firewall.
   * 
   * @param request - ModifyCfwInstanceRequest
   * @returns ModifyCfwInstanceResponse
   */
  async modifyCfwInstance(request: $_model.ModifyCfwInstanceRequest): Promise<$_model.ModifyCfwInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyCfwInstanceWithOptions(request, runtime);
  }

  /**
   * Modifies the configurations of an access control policy.
   * 
   * @remarks
   * This operation is generally used to modify the configurations of an access control policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ModifyControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyControlPolicyResponse
   */
  async modifyControlPolicyWithOptions(request: $_model.ModifyControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyControlPolicyResponse({}));
  }

  /**
   * Modifies the configurations of an access control policy.
   * 
   * @remarks
   * This operation is generally used to modify the configurations of an access control policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ModifyControlPolicyRequest
   * @returns ModifyControlPolicyResponse
   */
  async modifyControlPolicy(request: $_model.ModifyControlPolicyRequest): Promise<$_model.ModifyControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyControlPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the priority of an IPv4 access control policy for the Internet Border firewall. IPv4 indicates that the source and destination IP addresses in the policy use the IPv4 format.
   * 
   * @remarks
   * This operation is typically used to modify the priority of an IPv4 access control policy for the Internet Border firewall. Modifying the priority of an IPv6 access control policy for the Internet Border firewall by invoking this operation is not supported.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Invoke this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI ModifyControlPolicyPosition is deprecated, please use Cloudfw::2017-12-07::ModifyControlPolicyPriority instead.
   * 
   * @param request - ModifyControlPolicyPositionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyControlPolicyPositionResponse
   */
  async modifyControlPolicyPositionWithOptions(request: $_model.ModifyControlPolicyPositionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyControlPolicyPositionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    if (!$dara.isNull(request.oldOrder)) {
      query["OldOrder"] = request.oldOrder;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyControlPolicyPosition",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyControlPolicyPositionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyControlPolicyPositionResponse({}));
  }

  /**
   * Modifies the priority of an IPv4 access control policy for the Internet Border firewall. IPv4 indicates that the source and destination IP addresses in the policy use the IPv4 format.
   * 
   * @remarks
   * This operation is typically used to modify the priority of an IPv4 access control policy for the Internet Border firewall. Modifying the priority of an IPv6 access control policy for the Internet Border firewall by invoking this operation is not supported.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Invoke this operation at a reasonable frequency.
   * 
   * @deprecated OpenAPI ModifyControlPolicyPosition is deprecated, please use Cloudfw::2017-12-07::ModifyControlPolicyPriority instead.
   * 
   * @param request - ModifyControlPolicyPositionRequest
   * @returns ModifyControlPolicyPositionResponse
   */
  // Deprecated
  async modifyControlPolicyPosition(request: $_model.ModifyControlPolicyPositionRequest): Promise<$_model.ModifyControlPolicyPositionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyControlPolicyPositionWithOptions(request, runtime);
  }

  /**
   * Modifies the priority of an access control policy.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## Before you begin
   * Before calling this operation, call DescribeControlPolicy and pass the same Direction parameter to obtain the current policy list and the number of policies. This helps you determine the valid value range of the Order parameter, which is from 1 to the number of policies.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - ModifyControlPolicyPriorityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyControlPolicyPriorityResponse
   */
  async modifyControlPolicyPriorityWithOptions(request: $_model.ModifyControlPolicyPriorityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyControlPolicyPriorityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyControlPolicyPriority",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyControlPolicyPriorityResponse>(await this.callApi(params, req, runtime), new $_model.ModifyControlPolicyPriorityResponse({}));
  }

  /**
   * Modifies the priority of an access control policy.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy that allows, denies, or monitors traffic passing through Cloud Firewall.
   * ## Before you begin
   * Before calling this operation, call DescribeControlPolicy and pass the same Direction parameter to obtain the current policy list and the number of policies. This helps you determine the valid value range of the Order parameter, which is from 1 to the number of policies.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - ModifyControlPolicyPriorityRequest
   * @returns ModifyControlPolicyPriorityResponse
   */
  async modifyControlPolicyPriority(request: $_model.ModifyControlPolicyPriorityRequest): Promise<$_model.ModifyControlPolicyPriorityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyControlPolicyPriorityWithOptions(request, runtime);
  }

  /**
   * Modifies the default IPS configuration.
   * 
   * @param request - ModifyDefaultIPSConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDefaultIPSConfigResponse
   */
  async modifyDefaultIPSConfigWithOptions(request: $_model.ModifyDefaultIPSConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDefaultIPSConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.basicRules)) {
      query["BasicRules"] = request.basicRules;
    }

    if (!$dara.isNull(request.ctiRules)) {
      query["CtiRules"] = request.ctiRules;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxSdl)) {
      query["MaxSdl"] = request.maxSdl;
    }

    if (!$dara.isNull(request.patchRules)) {
      query["PatchRules"] = request.patchRules;
    }

    if (!$dara.isNull(request.ruleClass)) {
      query["RuleClass"] = request.ruleClass;
    }

    if (!$dara.isNull(request.runMode)) {
      query["RunMode"] = request.runMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDefaultIPSConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDefaultIPSConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDefaultIPSConfigResponse({}));
  }

  /**
   * Modifies the default IPS configuration.
   * 
   * @param request - ModifyDefaultIPSConfigRequest
   * @returns ModifyDefaultIPSConfigResponse
   */
  async modifyDefaultIPSConfig(request: $_model.ModifyDefaultIPSConfigRequest): Promise<$_model.ModifyDefaultIPSConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDefaultIPSConfigWithOptions(request, runtime);
  }

  /**
   * Modifies a DNS firewall rule.
   * 
   * @remarks
   * Modifies a DNS firewall access control policy to allow, deny, or monitor DNS firewall traffic.
   * 
   * @param request - ModifyDnsFirewallPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDnsFirewallPolicyResponse
   */
  async modifyDnsFirewallPolicyWithOptions(request: $_model.ModifyDnsFirewallPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDnsFirewallPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDnsFirewallPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDnsFirewallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDnsFirewallPolicyResponse({}));
  }

  /**
   * Modifies a DNS firewall rule.
   * 
   * @remarks
   * Modifies a DNS firewall access control policy to allow, deny, or monitor DNS firewall traffic.
   * 
   * @param request - ModifyDnsFirewallPolicyRequest
   * @returns ModifyDnsFirewallPolicyResponse
   */
  async modifyDnsFirewallPolicy(request: $_model.ModifyDnsFirewallPolicyRequest): Promise<$_model.ModifyDnsFirewallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDnsFirewallPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the route policy switch.
   * 
   * @remarks
   * This operation modifies the route policy switch of the virtual private cloud (VPC) firewalls for a transit router (TR).
   * ## Before you begin
   * - You have created virtual private cloud (VPC) firewalls for a transit router (TR) and obtained the FirewallId by calling CreateTrFirewallV2.
   * - You have created a route policy and obtained the TrFirewallRoutePolicyId by calling CreateTrFirewallV2RoutePolicy.
   * - You can call DescribeTrFirewallsV2List and DescribeTrFirewallV2RoutePolicyList to query and confirm the preceding resources.
   * 
   * @param request - ModifyFirewallV2RoutePolicySwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyFirewallV2RoutePolicySwitchResponse
   */
  async modifyFirewallV2RoutePolicySwitchWithOptions(request: $_model.ModifyFirewallV2RoutePolicySwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyFirewallV2RoutePolicySwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.shouldRecover)) {
      query["ShouldRecover"] = request.shouldRecover;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicyId)) {
      query["TrFirewallRoutePolicyId"] = request.trFirewallRoutePolicyId;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicySwitchStatus)) {
      query["TrFirewallRoutePolicySwitchStatus"] = request.trFirewallRoutePolicySwitchStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyFirewallV2RoutePolicySwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyFirewallV2RoutePolicySwitchResponse>(await this.callApi(params, req, runtime), new $_model.ModifyFirewallV2RoutePolicySwitchResponse({}));
  }

  /**
   * Modifies the route policy switch.
   * 
   * @remarks
   * This operation modifies the route policy switch of the virtual private cloud (VPC) firewalls for a transit router (TR).
   * ## Before you begin
   * - You have created virtual private cloud (VPC) firewalls for a transit router (TR) and obtained the FirewallId by calling CreateTrFirewallV2.
   * - You have created a route policy and obtained the TrFirewallRoutePolicyId by calling CreateTrFirewallV2RoutePolicy.
   * - You can call DescribeTrFirewallsV2List and DescribeTrFirewallV2RoutePolicyList to query and confirm the preceding resources.
   * 
   * @param request - ModifyFirewallV2RoutePolicySwitchRequest
   * @returns ModifyFirewallV2RoutePolicySwitchResponse
   */
  async modifyFirewallV2RoutePolicySwitch(request: $_model.ModifyFirewallV2RoutePolicySwitchRequest): Promise<$_model.ModifyFirewallV2RoutePolicySwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyFirewallV2RoutePolicySwitchWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of member accounts in Cloud Firewall.
   * 
   * @remarks
   * This operation updates the attributes of member accounts in Cloud Firewall.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 for each user. If you exceed this limit, API calls are rate-limited. This may affect your business operations. Plan your calls accordingly.
   * 
   * @param request - ModifyInstanceMemberAttributesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceMemberAttributesResponse
   */
  async modifyInstanceMemberAttributesWithOptions(request: $_model.ModifyInstanceMemberAttributesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceMemberAttributesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.members)) {
      query["Members"] = request.members;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceMemberAttributes",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceMemberAttributesResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceMemberAttributesResponse({}));
  }

  /**
   * Updates the attributes of member accounts in Cloud Firewall.
   * 
   * @remarks
   * This operation updates the attributes of member accounts in Cloud Firewall.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 for each user. If you exceed this limit, API calls are rate-limited. This may affect your business operations. Plan your calls accordingly.
   * 
   * @param request - ModifyInstanceMemberAttributesRequest
   * @returns ModifyInstanceMemberAttributesResponse
   */
  async modifyInstanceMemberAttributes(request: $_model.ModifyInstanceMemberAttributesRequest): Promise<$_model.ModifyInstanceMemberAttributesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceMemberAttributesWithOptions(request, runtime);
  }

  /**
   * Modifies Intrusion Prevention System (IPS) rules.
   * 
   * @param request - ModifyIpsRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyIpsRulesResponse
   */
  async modifyIpsRulesWithOptions(request: $_model.ModifyIpsRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyIpsRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.ruleAction)) {
      query["RuleAction"] = request.ruleAction;
    }

    if (!$dara.isNull(request.ruleType)) {
      query["RuleType"] = request.ruleType;
    }

    if (!$dara.isNull(request.rules)) {
      query["Rules"] = request.rules;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyIpsRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyIpsRulesResponse>(await this.callApi(params, req, runtime), new $_model.ModifyIpsRulesResponse({}));
  }

  /**
   * Modifies Intrusion Prevention System (IPS) rules.
   * 
   * @param request - ModifyIpsRulesRequest
   * @returns ModifyIpsRulesResponse
   */
  async modifyIpsRules(request: $_model.ModifyIpsRulesRequest): Promise<$_model.ModifyIpsRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyIpsRulesWithOptions(request, runtime);
  }

  /**
   * Restores IPS rules to default.
   * 
   * @remarks
   * Restores user-defined intrusion prevention system (IPS) rules to the system defaults by deleting user override records. After restoration, the rules follow the default values of the rule library. This operation uses the FirewallType parameter to determine the scope and input constraints:\\n- **InternetFirewall / VpcFirewall**: The scope is the entire account. RuleType is required. You must specify at least one of Rules or AttackApp.\\n- **NatFirewall**: The scope is a single NAT firewall instance specified by ProxyId. RuleType is optional. Both Rules and AttackApp are optional.\\nThe two branches handle an empty array for Rules differently. For the Internet or VPC firewall, passing [] is equivalent to restoring all rules of the specified RuleType. For the NAT firewall, passing [] returns a 400 ErrorParameters error. To restore all rules for a NAT firewall, do not pass the Rules parameter.
   * 
   * @param request - ModifyIpsRulesToDefaultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyIpsRulesToDefaultResponse
   */
  async modifyIpsRulesToDefaultWithOptions(request: $_model.ModifyIpsRulesToDefaultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyIpsRulesToDefaultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attackApp)) {
      query["AttackApp"] = request.attackApp;
    }

    if (!$dara.isNull(request.firewallType)) {
      query["FirewallType"] = request.firewallType;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.ruleType)) {
      query["RuleType"] = request.ruleType;
    }

    if (!$dara.isNull(request.rules)) {
      query["Rules"] = request.rules;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyIpsRulesToDefault",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyIpsRulesToDefaultResponse>(await this.callApi(params, req, runtime), new $_model.ModifyIpsRulesToDefaultResponse({}));
  }

  /**
   * Restores IPS rules to default.
   * 
   * @remarks
   * Restores user-defined intrusion prevention system (IPS) rules to the system defaults by deleting user override records. After restoration, the rules follow the default values of the rule library. This operation uses the FirewallType parameter to determine the scope and input constraints:\\n- **InternetFirewall / VpcFirewall**: The scope is the entire account. RuleType is required. You must specify at least one of Rules or AttackApp.\\n- **NatFirewall**: The scope is a single NAT firewall instance specified by ProxyId. RuleType is optional. Both Rules and AttackApp are optional.\\nThe two branches handle an empty array for Rules differently. For the Internet or VPC firewall, passing [] is equivalent to restoring all rules of the specified RuleType. For the NAT firewall, passing [] returns a 400 ErrorParameters error. To restore all rules for a NAT firewall, do not pass the Rules parameter.
   * 
   * @param request - ModifyIpsRulesToDefaultRequest
   * @returns ModifyIpsRulesToDefaultResponse
   */
  async modifyIpsRulesToDefault(request: $_model.ModifyIpsRulesToDefaultRequest): Promise<$_model.ModifyIpsRulesToDefaultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyIpsRulesToDefaultWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an access control policy for a NAT firewall.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy that allows, denies, or monitors traffic passing through a NAT firewall.
   * 
   * @param request - ModifyNatFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNatFirewallControlPolicyResponse
   */
  async modifyNatFirewallControlPolicyWithOptions(request: $_model.ModifyNatFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNatFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNatFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNatFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNatFirewallControlPolicyResponse({}));
  }

  /**
   * Modifies the configuration of an access control policy for a NAT firewall.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy that allows, denies, or monitors traffic passing through a NAT firewall.
   * 
   * @param request - ModifyNatFirewallControlPolicyRequest
   * @returns ModifyNatFirewallControlPolicyResponse
   */
  async modifyNatFirewallControlPolicy(request: $_model.ModifyNatFirewallControlPolicyRequest): Promise<$_model.ModifyNatFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNatFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the priority of an access control policy for a NAT firewall.
   * 
   * @param request - ModifyNatFirewallControlPolicyPositionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNatFirewallControlPolicyPositionResponse
   */
  async modifyNatFirewallControlPolicyPositionWithOptions(request: $_model.ModifyNatFirewallControlPolicyPositionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNatFirewallControlPolicyPositionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNatFirewallControlPolicyPosition",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNatFirewallControlPolicyPositionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNatFirewallControlPolicyPositionResponse({}));
  }

  /**
   * Modifies the priority of an access control policy for a NAT firewall.
   * 
   * @param request - ModifyNatFirewallControlPolicyPositionRequest
   * @returns ModifyNatFirewallControlPolicyPositionResponse
   */
  async modifyNatFirewallControlPolicyPosition(request: $_model.ModifyNatFirewallControlPolicyPositionRequest): Promise<$_model.ModifyNatFirewallControlPolicyPositionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNatFirewallControlPolicyPositionWithOptions(request, runtime);
  }

  /**
   * Modifies object group operations.
   * 
   * @remarks
   * ## Before you begin
   * - Before you call this operation, you must activate Cloud Firewall.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the activation status. The UserStatus field in the response indicates whether the Cloud Firewall instance is valid. A value of false indicates that the instance is invalid or not activated.
   * - Activate Cloud Firewall:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * 
   * @param request - ModifyObjectGroupOperationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyObjectGroupOperationResponse
   */
  async modifyObjectGroupOperationWithOptions(request: $_model.ModifyObjectGroupOperationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyObjectGroupOperationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.objectList)) {
      query["ObjectList"] = request.objectList;
    }

    if (!$dara.isNull(request.objectOperation)) {
      query["ObjectOperation"] = request.objectOperation;
    }

    if (!$dara.isNull(request.objectType)) {
      query["ObjectType"] = request.objectType;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyObjectGroupOperation",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyObjectGroupOperationResponse>(await this.callApi(params, req, runtime), new $_model.ModifyObjectGroupOperationResponse({}));
  }

  /**
   * Modifies object group operations.
   * 
   * @remarks
   * ## Before you begin
   * - Before you call this operation, you must activate Cloud Firewall.
   * - You can call [DescribeUserBuyVersion](~~DescribeUserBuyVersion~~) to query the activation status. The UserStatus field in the response indicates whether the Cloud Firewall instance is valid. A value of false indicates that the instance is invalid or not activated.
   * - Activate Cloud Firewall:
   *   - China site: https://common-buy.aliyun.com/?commodityCode=cfw_sub_public_cn
   *   - International site: https://common-buy-intl.alibabacloud.com/?commodityCode=cfw_sub_public_intl
   * 
   * @param request - ModifyObjectGroupOperationRequest
   * @returns ModifyObjectGroupOperationResponse
   */
  async modifyObjectGroupOperation(request: $_model.ModifyObjectGroupOperationRequest): Promise<$_model.ModifyObjectGroupOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyObjectGroupOperationWithOptions(request, runtime);
  }

  /**
   * Enables or disables the strict mode for access control policies.
   * 
   * @remarks
   * This operation enables or disables the strict mode for access control policies.
   * ## QPS limits
   * The queries per second (QPS) limit for this operation is 10 calls per second per user. If you exceed the limit, API calls are throttled, which can affect your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - ModifyPolicyAdvancedConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPolicyAdvancedConfigResponse
   */
  async modifyPolicyAdvancedConfigWithOptions(request: $_model.ModifyPolicyAdvancedConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPolicyAdvancedConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eips)) {
      query["Eips"] = request.eips;
    }

    if (!$dara.isNull(request.internetSwitch)) {
      query["InternetSwitch"] = request.internetSwitch;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPolicyAdvancedConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPolicyAdvancedConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPolicyAdvancedConfigResponse({}));
  }

  /**
   * Enables or disables the strict mode for access control policies.
   * 
   * @remarks
   * This operation enables or disables the strict mode for access control policies.
   * ## QPS limits
   * The queries per second (QPS) limit for this operation is 10 calls per second per user. If you exceed the limit, API calls are throttled, which can affect your business. We recommend that you call this operation at a reasonable rate.
   * 
   * @param request - ModifyPolicyAdvancedConfigRequest
   * @returns ModifyPolicyAdvancedConfigResponse
   */
  async modifyPolicyAdvancedConfig(request: $_model.ModifyPolicyAdvancedConfigRequest): Promise<$_model.ModifyPolicyAdvancedConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPolicyAdvancedConfigWithOptions(request, runtime);
  }

  /**
   * Modifies a private DNS endpoint.
   * 
   * @param request - ModifyPrivateDnsEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPrivateDnsEndpointResponse
   */
  async modifyPrivateDnsEndpointWithOptions(request: $_model.ModifyPrivateDnsEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPrivateDnsEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessInstanceId)) {
      query["AccessInstanceId"] = request.accessInstanceId;
    }

    if (!$dara.isNull(request.accessInstanceName)) {
      query["AccessInstanceName"] = request.accessInstanceName;
    }

    if (!$dara.isNull(request.primaryDns)) {
      query["PrimaryDns"] = request.primaryDns;
    }

    if (!$dara.isNull(request.privateDnsType)) {
      query["PrivateDnsType"] = request.privateDnsType;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.standbyDns)) {
      query["StandbyDns"] = request.standbyDns;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPrivateDnsEndpoint",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPrivateDnsEndpointResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPrivateDnsEndpointResponse({}));
  }

  /**
   * Modifies a private DNS endpoint.
   * 
   * @param request - ModifyPrivateDnsEndpointRequest
   * @returns ModifyPrivateDnsEndpointResponse
   */
  async modifyPrivateDnsEndpoint(request: $_model.ModifyPrivateDnsEndpointRequest): Promise<$_model.ModifyPrivateDnsEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPrivateDnsEndpointWithOptions(request, runtime);
  }

  /**
   * Modifies the automatic protection settings for new assets.
   * 
   * @param request - ModifyResourceTypeAutoEnableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyResourceTypeAutoEnableResponse
   */
  async modifyResourceTypeAutoEnableWithOptions(request: $_model.ModifyResourceTypeAutoEnableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyResourceTypeAutoEnableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.resourceTypeAutoEnable)) {
      query["ResourceTypeAutoEnable"] = request.resourceTypeAutoEnable;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyResourceTypeAutoEnable",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyResourceTypeAutoEnableResponse>(await this.callApi(params, req, runtime), new $_model.ModifyResourceTypeAutoEnableResponse({}));
  }

  /**
   * Modifies the automatic protection settings for new assets.
   * 
   * @param request - ModifyResourceTypeAutoEnableRequest
   * @returns ModifyResourceTypeAutoEnableResponse
   */
  async modifyResourceTypeAutoEnable(request: $_model.ModifyResourceTypeAutoEnableRequest): Promise<$_model.ModifyResourceTypeAutoEnableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyResourceTypeAutoEnableWithOptions(request, runtime);
  }

  /**
   * Modifies the sensitive data switch.
   * 
   * @param request - ModifySensitiveSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySensitiveSwitchResponse
   */
  async modifySensitiveSwitchWithOptions(request: $_model.ModifySensitiveSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySensitiveSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sensitiveCategory)) {
      query["SensitiveCategory"] = request.sensitiveCategory;
    }

    if (!$dara.isNull(request.switchStatus)) {
      query["SwitchStatus"] = request.switchStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySensitiveSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySensitiveSwitchResponse>(await this.callApi(params, req, runtime), new $_model.ModifySensitiveSwitchResponse({}));
  }

  /**
   * Modifies the sensitive data switch.
   * 
   * @param request - ModifySensitiveSwitchRequest
   * @returns ModifySensitiveSwitchResponse
   */
  async modifySensitiveSwitch(request: $_model.ModifySensitiveSwitchRequest): Promise<$_model.ModifySensitiveSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySensitiveSwitchWithOptions(request, runtime);
  }

  /**
   * Modifies the configurations for log delivery to Simple Log Service (SLS).
   * 
   * @remarks
   * Before calling this operation, call DescribeUserBuyVersion to obtain the LogVersion of the user.
   * 
   * @param request - ModifySlsDispatchConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySlsDispatchConfigResponse
   */
  async modifySlsDispatchConfigWithOptions(request: $_model.ModifySlsDispatchConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySlsDispatchConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.detailConfig)) {
      query["DetailConfig"] = request.detailConfig;
    }

    if (!$dara.isNull(request.logVersion)) {
      query["LogVersion"] = request.logVersion;
    }

    if (!$dara.isNull(request.modifyType)) {
      query["ModifyType"] = request.modifyType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySlsDispatchConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySlsDispatchConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifySlsDispatchConfigResponse({}));
  }

  /**
   * Modifies the configurations for log delivery to Simple Log Service (SLS).
   * 
   * @remarks
   * Before calling this operation, call DescribeUserBuyVersion to obtain the LogVersion of the user.
   * 
   * @param request - ModifySlsDispatchConfigRequest
   * @returns ModifySlsDispatchConfigResponse
   */
  async modifySlsDispatchConfig(request: $_model.ModifySlsDispatchConfigRequest): Promise<$_model.ModifySlsDispatchConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySlsDispatchConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the log delivery settings for Simple Log Service (SLS).
   * 
   * @remarks
   * ## QPS limit
   * You can call this API up to 10 times per second per user. If you exceed this limit, API calls are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifySlsDispatchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySlsDispatchStatusResponse
   */
  async modifySlsDispatchStatusWithOptions(request: $_model.ModifySlsDispatchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySlsDispatchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dispatchValue)) {
      query["DispatchValue"] = request.dispatchValue;
    }

    if (!$dara.isNull(request.enableStatus)) {
      query["EnableStatus"] = request.enableStatus;
    }

    if (!$dara.isNull(request.filterKeys)) {
      query["FilterKeys"] = request.filterKeys;
    }

    if (!$dara.isNull(request.newRegionId)) {
      query["NewRegionId"] = request.newRegionId;
    }

    if (!$dara.isNull(request.site)) {
      query["Site"] = request.site;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySlsDispatchStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySlsDispatchStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifySlsDispatchStatusResponse({}));
  }

  /**
   * Modifies the log delivery settings for Simple Log Service (SLS).
   * 
   * @remarks
   * ## QPS limit
   * You can call this API up to 10 times per second per user. If you exceed this limit, API calls are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifySlsDispatchStatusRequest
   * @returns ModifySlsDispatchStatusResponse
   */
  async modifySlsDispatchStatus(request: $_model.ModifySlsDispatchStatusRequest): Promise<$_model.ModifySlsDispatchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySlsDispatchStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the threat intelligence configuration.
   * 
   * @param request - ModifyThreatIntelligenceSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyThreatIntelligenceSwitchResponse
   */
  async modifyThreatIntelligenceSwitchWithOptions(request: $_model.ModifyThreatIntelligenceSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyThreatIntelligenceSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryList)) {
      query["CategoryList"] = request.categoryList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyThreatIntelligenceSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyThreatIntelligenceSwitchResponse>(await this.callApi(params, req, runtime), new $_model.ModifyThreatIntelligenceSwitchResponse({}));
  }

  /**
   * Modifies the threat intelligence configuration.
   * 
   * @param request - ModifyThreatIntelligenceSwitchRequest
   * @returns ModifyThreatIntelligenceSwitchResponse
   */
  async modifyThreatIntelligenceSwitch(request: $_model.ModifyThreatIntelligenceSwitchRequest): Promise<$_model.ModifyThreatIntelligenceSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyThreatIntelligenceSwitchWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a TR firewall. Prerequisites: Cloud Enterprise Network (CEN) Enterprise Edition transit router -> Call CreateTrFirewallV2 to create a TR firewall -> Obtain the FirewallId and then call this API operation.
   * 
   * @remarks
   * Modifies the configuration of a virtual private cloud (VPC) firewall. Although the API operation is named ModifyTrFirewallV2Configuration, it supports all types of VPC firewalls and is not limited to CEN Enterprise Edition TR firewalls. The FirewallId format is not limited to the vfw-tr-* prefix. Before you call this API operation, you must create a VPC firewall instance. You can create a TR firewall by calling CreateTrFirewallV2 and query its FirewallId by calling DescribeTrFirewallsV2List.
   * 
   * @param request - ModifyTrFirewallV2ConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTrFirewallV2ConfigurationResponse
   */
  async modifyTrFirewallV2ConfigurationWithOptions(request: $_model.ModifyTrFirewallV2ConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTrFirewallV2ConfigurationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.firewallName)) {
      query["FirewallName"] = request.firewallName;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTrFirewallV2Configuration",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTrFirewallV2ConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTrFirewallV2ConfigurationResponse({}));
  }

  /**
   * Modifies the configuration of a TR firewall. Prerequisites: Cloud Enterprise Network (CEN) Enterprise Edition transit router -> Call CreateTrFirewallV2 to create a TR firewall -> Obtain the FirewallId and then call this API operation.
   * 
   * @remarks
   * Modifies the configuration of a virtual private cloud (VPC) firewall. Although the API operation is named ModifyTrFirewallV2Configuration, it supports all types of VPC firewalls and is not limited to CEN Enterprise Edition TR firewalls. The FirewallId format is not limited to the vfw-tr-* prefix. Before you call this API operation, you must create a VPC firewall instance. You can create a TR firewall by calling CreateTrFirewallV2 and query its FirewallId by calling DescribeTrFirewallsV2List.
   * 
   * @param request - ModifyTrFirewallV2ConfigurationRequest
   * @returns ModifyTrFirewallV2ConfigurationResponse
   */
  async modifyTrFirewallV2Configuration(request: $_model.ModifyTrFirewallV2ConfigurationRequest): Promise<$_model.ModifyTrFirewallV2ConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTrFirewallV2ConfigurationWithOptions(request, runtime);
  }

  /**
   * Modifies the scope of a routing policy for a VPC firewall for a transit router.
   * 
   * @remarks
   * Supports modifications for *point-to-multipoint* and *multipoint interconnection* scenarios. Does not support modifications for *point-to-point* scenarios.
   * 
   * @param tmpReq - ModifyTrFirewallV2RoutePolicyScopeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTrFirewallV2RoutePolicyScopeResponse
   */
  async modifyTrFirewallV2RoutePolicyScopeWithOptions(tmpReq: $_model.ModifyTrFirewallV2RoutePolicyScopeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTrFirewallV2RoutePolicyScopeResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyTrFirewallV2RoutePolicyScopeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.destCandidateList)) {
      request.destCandidateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.destCandidateList, "DestCandidateList", "json");
    }

    if (!$dara.isNull(tmpReq.srcCandidateList)) {
      request.srcCandidateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.srcCandidateList, "SrcCandidateList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.destCandidateListShrink)) {
      query["DestCandidateList"] = request.destCandidateListShrink;
    }

    if (!$dara.isNull(request.firewallId)) {
      query["FirewallId"] = request.firewallId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.shouldRecover)) {
      query["ShouldRecover"] = request.shouldRecover;
    }

    if (!$dara.isNull(request.srcCandidateListShrink)) {
      query["SrcCandidateList"] = request.srcCandidateListShrink;
    }

    if (!$dara.isNull(request.trFirewallRoutePolicyId)) {
      query["TrFirewallRoutePolicyId"] = request.trFirewallRoutePolicyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTrFirewallV2RoutePolicyScope",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTrFirewallV2RoutePolicyScopeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTrFirewallV2RoutePolicyScopeResponse({}));
  }

  /**
   * Modifies the scope of a routing policy for a VPC firewall for a transit router.
   * 
   * @remarks
   * Supports modifications for *point-to-multipoint* and *multipoint interconnection* scenarios. Does not support modifications for *point-to-point* scenarios.
   * 
   * @param request - ModifyTrFirewallV2RoutePolicyScopeRequest
   * @returns ModifyTrFirewallV2RoutePolicyScopeResponse
   */
  async modifyTrFirewallV2RoutePolicyScope(request: $_model.ModifyTrFirewallV2RoutePolicyScopeRequest): Promise<$_model.ModifyTrFirewallV2RoutePolicyScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTrFirewallV2RoutePolicyScopeWithOptions(request, runtime);
  }

  /**
   * Modifies user alert configuration.
   * 
   * @param tmpReq - ModifyUserAlarmConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserAlarmConfigResponse
   */
  async modifyUserAlarmConfigWithOptions(tmpReq: $_model.ModifyUserAlarmConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserAlarmConfigResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyUserAlarmConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contactConfig)) {
      request.contactConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contactConfig, "ContactConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.alarmConfig)) {
      query["AlarmConfig"] = request.alarmConfig;
    }

    if (!$dara.isNull(request.alarmLang)) {
      query["AlarmLang"] = request.alarmLang;
    }

    if (!$dara.isNull(request.contactConfigShrink)) {
      query["ContactConfig"] = request.contactConfigShrink;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.useDefaultContact)) {
      query["UseDefaultContact"] = request.useDefaultContact;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserAlarmConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserAlarmConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserAlarmConfigResponse({}));
  }

  /**
   * Modifies user alert configuration.
   * 
   * @param request - ModifyUserAlarmConfigRequest
   * @returns ModifyUserAlarmConfigResponse
   */
  async modifyUserAlarmConfig(request: $_model.ModifyUserAlarmConfigRequest): Promise<$_model.ModifyUserAlarmConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserAlarmConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the intrusion prevention system (IPS) whitelist for the Internet Border.
   * 
   * @remarks
   * ## QPS limit
   * This API is limited to 10 queries per second (QPS) for each user. If you exceed this limit, API calls are throttled. This can affect your business. We recommend that you call the API at a reasonable rate.
   * 
   * @param request - ModifyUserIPSWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserIPSWhitelistResponse
   */
  async modifyUserIPSWhitelistWithOptions(request: $_model.ModifyUserIPSWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserIPSWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.listType)) {
      query["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.listValue)) {
      query["ListValue"] = request.listValue;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.whiteType)) {
      query["WhiteType"] = request.whiteType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserIPSWhitelist",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserIPSWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserIPSWhitelistResponse({}));
  }

  /**
   * Modifies the intrusion prevention system (IPS) whitelist for the Internet Border.
   * 
   * @remarks
   * ## QPS limit
   * This API is limited to 10 queries per second (QPS) for each user. If you exceed this limit, API calls are throttled. This can affect your business. We recommend that you call the API at a reasonable rate.
   * 
   * @param request - ModifyUserIPSWhitelistRequest
   * @returns ModifyUserIPSWhitelistResponse
   */
  async modifyUserIPSWhitelist(request: $_model.ModifyUserIPSWhitelistRequest): Promise<$_model.ModifyUserIPSWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserIPSWhitelistWithOptions(request, runtime);
  }

  /**
   * Modifies the retention period of user logs.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. Calls that exceed this limit are rate-limited, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyUserSlsLogStorageTimeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserSlsLogStorageTimeResponse
   */
  async modifyUserSlsLogStorageTimeWithOptions(request: $_model.ModifyUserSlsLogStorageTimeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserSlsLogStorageTimeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.logVersion)) {
      query["LogVersion"] = request.logVersion;
    }

    if (!$dara.isNull(request.slsRegionId)) {
      query["SlsRegionId"] = request.slsRegionId;
    }

    if (!$dara.isNull(request.storageTime)) {
      query["StorageTime"] = request.storageTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserSlsLogStorageTime",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserSlsLogStorageTimeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserSlsLogStorageTimeResponse({}));
  }

  /**
   * Modifies the retention period of user logs.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. Calls that exceed this limit are rate-limited, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyUserSlsLogStorageTimeRequest
   * @returns ModifyUserSlsLogStorageTimeResponse
   */
  async modifyUserSlsLogStorageTime(request: $_model.ModifyUserSlsLogStorageTimeRequest): Promise<$_model.ModifyUserSlsLogStorageTimeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserSlsLogStorageTimeWithOptions(request, runtime);
  }

  /**
   * Modifies the access control engine mode of a virtual private cloud (VPC) firewall.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable frequency.
   * 
   * @param request - ModifyVpcFirewallAclEngineModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallAclEngineModeResponse
   */
  async modifyVpcFirewallAclEngineModeWithOptions(request: $_model.ModifyVpcFirewallAclEngineModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallAclEngineModeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.strictMode)) {
      query["StrictMode"] = request.strictMode;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallAclEngineMode",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallAclEngineModeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallAclEngineModeResponse({}));
  }

  /**
   * Modifies the access control engine mode of a virtual private cloud (VPC) firewall.
   * 
   * @remarks
   * ## Rate limit
   * The rate limit for this API operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable frequency.
   * 
   * @param request - ModifyVpcFirewallAclEngineModeRequest
   * @returns ModifyVpcFirewallAclEngineModeResponse
   */
  async modifyVpcFirewallAclEngineMode(request: $_model.ModifyVpcFirewallAclEngineModeRequest): Promise<$_model.ModifyVpcFirewallAclEngineModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallAclEngineModeWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a VPC firewall that protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation modifies the configuration of a VPC firewall. The VPC firewall protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC. The network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Network (CCN) instances. Before you call this operation, you must call the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation to create a VPC firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 for a single user. If the limit is exceeded, API calls are throttled. This may affect your business. Please plan your API calls accordingly.
   * 
   * @param request - ModifyVpcFirewallCenConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallCenConfigureResponse
   */
  async modifyVpcFirewallCenConfigureWithOptions(request: $_model.ModifyVpcFirewallCenConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallCenConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallCenConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallCenConfigureResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallCenConfigureResponse({}));
  }

  /**
   * Modifies the configuration of a VPC firewall that protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation modifies the configuration of a VPC firewall. The VPC firewall protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC. The network instances include VPCs, virtual border routers (VBRs), and Cloud Connect Network (CCN) instances. Before you call this operation, you must call the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation to create a VPC firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 for a single user. If the limit is exceeded, API calls are throttled. This may affect your business. Please plan your API calls accordingly.
   * 
   * @param request - ModifyVpcFirewallCenConfigureRequest
   * @returns ModifyVpcFirewallCenConfigureResponse
   */
  async modifyVpcFirewallCenConfigure(request: $_model.ModifyVpcFirewallCenConfigureRequest): Promise<$_model.ModifyVpcFirewallCenConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallCenConfigureWithOptions(request, runtime);
  }

  /**
   * Modifies the status of a VPC firewall that protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation modifies the status of a VPC firewall. The firewall protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified Virtual Private Cloud (VPC). The network instances include VPCs, Virtual Border Routers (VBRs), and Cloud Connect Network (CCN) instances. If the firewall is enabled, it protects traffic between the network instances in the CEN and the specified VPC. If the firewall is disabled, it no longer protects this traffic.
   * Before you call this operation, you must create a VPC firewall by calling the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation.
   * ## Limits
   * This operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled. Throttling may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallCenSwitchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallCenSwitchStatusResponse
   */
  async modifyVpcFirewallCenSwitchStatusWithOptions(request: $_model.ModifyVpcFirewallCenSwitchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallCenSwitchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallSwitch)) {
      query["FirewallSwitch"] = request.firewallSwitch;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallCenSwitchStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallCenSwitchStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallCenSwitchStatusResponse({}));
  }

  /**
   * Modifies the status of a VPC firewall that protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified VPC.
   * 
   * @remarks
   * This operation modifies the status of a VPC firewall. The firewall protects traffic between network instances in a Cloud Enterprise Network (CEN) and a specified Virtual Private Cloud (VPC). The network instances include VPCs, Virtual Border Routers (VBRs), and Cloud Connect Network (CCN) instances. If the firewall is enabled, it protects traffic between the network instances in the CEN and the specified VPC. If the firewall is disabled, it no longer protects this traffic.
   * Before you call this operation, you must create a VPC firewall by calling the [CreateVpcFirewallCenConfigure](https://help.aliyun.com/document_detail/345772.html) operation.
   * ## Limits
   * This operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled. Throttling may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallCenSwitchStatusRequest
   * @returns ModifyVpcFirewallCenSwitchStatusResponse
   */
  async modifyVpcFirewallCenSwitchStatus(request: $_model.ModifyVpcFirewallCenSwitchStatusRequest): Promise<$_model.ModifyVpcFirewallCenSwitchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallCenSwitchStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a virtual private cloud (VPC) border firewall that protects traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation is generally used to modify the configuration of a VPC border firewall. The VPC border firewall protects traffic between two VPCs connected over Express Connect.
   * Before you call this operation, make sure that you have called the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create a VPC border firewall.
   * ## Rate limit
   * You can call this operation up to 10 times per second. Requests that exceed this limit are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallConfigureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallConfigureResponse
   */
  async modifyVpcFirewallConfigureWithOptions(request: $_model.ModifyVpcFirewallConfigureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallConfigureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.localVpcCidrTableList)) {
      query["LocalVpcCidrTableList"] = request.localVpcCidrTableList;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.peerVpcCidrTableList)) {
      query["PeerVpcCidrTableList"] = request.peerVpcCidrTableList;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.vpcFirewallName)) {
      query["VpcFirewallName"] = request.vpcFirewallName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallConfigure",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallConfigureResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallConfigureResponse({}));
  }

  /**
   * Modifies the configuration of a virtual private cloud (VPC) border firewall that protects traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation is generally used to modify the configuration of a VPC border firewall. The VPC border firewall protects traffic between two VPCs connected over Express Connect.
   * Before you call this operation, make sure that you have called the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create a VPC border firewall.
   * ## Rate limit
   * You can call this operation up to 10 times per second. Requests that exceed this limit are throttled, which may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallConfigureRequest
   * @returns ModifyVpcFirewallConfigureResponse
   */
  async modifyVpcFirewallConfigure(request: $_model.ModifyVpcFirewallConfigureRequest): Promise<$_model.ModifyVpcFirewallConfigureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallConfigureWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an access control policy for a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy for a specified VPC firewall policy group. VPC firewall instances that protect Cloud Enterprise Network (CEN) instances and VPC firewall instances that protect Express Connect circuits use different access control policies.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - ModifyVpcFirewallControlPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallControlPolicyResponse
   */
  async modifyVpcFirewallControlPolicyWithOptions(request: $_model.ModifyVpcFirewallControlPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallControlPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclAction)) {
      query["AclAction"] = request.aclAction;
    }

    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.applicationNameList)) {
      query["ApplicationNameList"] = request.applicationNameList;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.destPort)) {
      query["DestPort"] = request.destPort;
    }

    if (!$dara.isNull(request.destPortGroup)) {
      query["DestPortGroup"] = request.destPortGroup;
    }

    if (!$dara.isNull(request.destPortType)) {
      query["DestPortType"] = request.destPortType;
    }

    if (!$dara.isNull(request.destination)) {
      query["Destination"] = request.destination;
    }

    if (!$dara.isNull(request.destinationType)) {
      query["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.domainResolveType)) {
      query["DomainResolveType"] = request.domainResolveType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proto)) {
      query["Proto"] = request.proto;
    }

    if (!$dara.isNull(request.release)) {
      query["Release"] = request.release;
    }

    if (!$dara.isNull(request.repeatDays)) {
      query["RepeatDays"] = request.repeatDays;
    }

    if (!$dara.isNull(request.repeatEndTime)) {
      query["RepeatEndTime"] = request.repeatEndTime;
    }

    if (!$dara.isNull(request.repeatStartTime)) {
      query["RepeatStartTime"] = request.repeatStartTime;
    }

    if (!$dara.isNull(request.repeatType)) {
      query["RepeatType"] = request.repeatType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallControlPolicy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallControlPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallControlPolicyResponse({}));
  }

  /**
   * Modifies the configuration of an access control policy for a specified VPC firewall policy group.
   * 
   * @remarks
   * This operation is typically used to modify the configuration of an access control policy for a specified VPC firewall policy group. VPC firewall instances that protect Cloud Enterprise Network (CEN) instances and VPC firewall instances that protect Express Connect circuits use different access control policies.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - ModifyVpcFirewallControlPolicyRequest
   * @returns ModifyVpcFirewallControlPolicyResponse
   */
  async modifyVpcFirewallControlPolicy(request: $_model.ModifyVpcFirewallControlPolicyRequest): Promise<$_model.ModifyVpcFirewallControlPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallControlPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the priority of an access control policy in a policy group for a VPC firewall.
   * 
   * @remarks
   * You can call this operation to modify the priority of an access control policy in a policy group for a VPC firewall.
   * ## QPS limit
   * The limit on the number of queries per second (QPS) for a single user is 10. If you exceed this limit, API calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallControlPolicyPositionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallControlPolicyPositionResponse
   */
  async modifyVpcFirewallControlPolicyPositionWithOptions(request: $_model.ModifyVpcFirewallControlPolicyPositionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallControlPolicyPositionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.newOrder)) {
      query["NewOrder"] = request.newOrder;
    }

    if (!$dara.isNull(request.oldOrder)) {
      query["OldOrder"] = request.oldOrder;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallControlPolicyPosition",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallControlPolicyPositionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallControlPolicyPositionResponse({}));
  }

  /**
   * Modifies the priority of an access control policy in a policy group for a VPC firewall.
   * 
   * @remarks
   * You can call this operation to modify the priority of an access control policy in a policy group for a VPC firewall.
   * ## QPS limit
   * The limit on the number of queries per second (QPS) for a single user is 10. If you exceed this limit, API calls are throttled. This may affect your business. Plan your calls accordingly.
   * 
   * @param request - ModifyVpcFirewallControlPolicyPositionRequest
   * @returns ModifyVpcFirewallControlPolicyPositionResponse
   */
  async modifyVpcFirewallControlPolicyPosition(request: $_model.ModifyVpcFirewallControlPolicyPositionRequest): Promise<$_model.ModifyVpcFirewallControlPolicyPositionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallControlPolicyPositionWithOptions(request, runtime);
  }

  /**
   * Modifies the intrusion prevention configuration of a VPC firewall.
   * 
   * @remarks
   * You can call this operation to modify the intrusion prevention configuration of a VPC firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. If the QPS limit is exceeded, API calls are throttled. This may affect your business. We recommend that you take this limit into consideration when you call this operation.
   * 
   * @param request - ModifyVpcFirewallDefaultIPSConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallDefaultIPSConfigResponse
   */
  async modifyVpcFirewallDefaultIPSConfigWithOptions(request: $_model.ModifyVpcFirewallDefaultIPSConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallDefaultIPSConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.basicRules)) {
      query["BasicRules"] = request.basicRules;
    }

    if (!$dara.isNull(request.enableAllPatch)) {
      query["EnableAllPatch"] = request.enableAllPatch;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.ruleClass)) {
      query["RuleClass"] = request.ruleClass;
    }

    if (!$dara.isNull(request.runMode)) {
      query["RunMode"] = request.runMode;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallDefaultIPSConfig",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallDefaultIPSConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallDefaultIPSConfigResponse({}));
  }

  /**
   * Modifies the intrusion prevention configuration of a VPC firewall.
   * 
   * @remarks
   * You can call this operation to modify the intrusion prevention configuration of a VPC firewall.
   * ## QPS limit
   * The queries per second (QPS) limit for this operation is 10 per user. If the QPS limit is exceeded, API calls are throttled. This may affect your business. We recommend that you take this limit into consideration when you call this operation.
   * 
   * @param request - ModifyVpcFirewallDefaultIPSConfigRequest
   * @returns ModifyVpcFirewallDefaultIPSConfigResponse
   */
  async modifyVpcFirewallDefaultIPSConfig(request: $_model.ModifyVpcFirewallDefaultIPSConfigRequest): Promise<$_model.ModifyVpcFirewallDefaultIPSConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallDefaultIPSConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the IPS whitelist for a VPC firewall. Before calling this operation, ensure that Cloud Firewall is activated. You can check the activation status by using the UserStatus parameter returned by the DescribeUserBuyVersion operation. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - ModifyVpcFirewallIPSWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallIPSWhitelistResponse
   */
  async modifyVpcFirewallIPSWhitelistWithOptions(request: $_model.ModifyVpcFirewallIPSWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallIPSWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.listType)) {
      query["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.listValue)) {
      query["ListValue"] = request.listValue;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    if (!$dara.isNull(request.whiteType)) {
      query["WhiteType"] = request.whiteType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallIPSWhitelist",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallIPSWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallIPSWhitelistResponse({}));
  }

  /**
   * Modifies the IPS whitelist for a VPC firewall. Before calling this operation, ensure that Cloud Firewall is activated. You can check the activation status by using the UserStatus parameter returned by the DescribeUserBuyVersion operation. A value of false indicates that Cloud Firewall is not activated.
   * 
   * @param request - ModifyVpcFirewallIPSWhitelistRequest
   * @returns ModifyVpcFirewallIPSWhitelistResponse
   */
  async modifyVpcFirewallIPSWhitelist(request: $_model.ModifyVpcFirewallIPSWhitelistRequest): Promise<$_model.ModifyVpcFirewallIPSWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallIPSWhitelistWithOptions(request, runtime);
  }

  /**
   * Modifies the switch status of virtual private cloud (VPC) firewalls at the border that protect traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation modifies the switch status of virtual private cloud (VPC) firewalls at the border. The virtual private cloud (VPC) firewalls at the border protect traffic between two VPCs connected over Express Connect. After you enable the virtual private cloud (VPC) firewalls at the border, the mutual access traffic between the two VPCs connected over Express Connect is protected by the virtual private cloud (VPC) firewalls at the border. After the shutdown of the virtual private cloud (VPC) firewalls at the border, the virtual private cloud (VPC) firewalls at the border no longer protect the mutual access traffic between the two VPCs connected over Express Connect.
   * Before you invoke this operation, you must have invoked the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create virtual private cloud (VPC) firewalls at the border.
   * ## QPS limit
   * The QPS limit per user for this operation is 10. If the number of invocations per second exceeds the limit, throttling is triggered, which may affect your services. Make invocations at a reasonable rate.
   * 
   * @param request - ModifyVpcFirewallSwitchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyVpcFirewallSwitchStatusResponse
   */
  async modifyVpcFirewallSwitchStatusWithOptions(request: $_model.ModifyVpcFirewallSwitchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyVpcFirewallSwitchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firewallSwitch)) {
      query["FirewallSwitch"] = request.firewallSwitch;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.vpcFirewallId)) {
      query["VpcFirewallId"] = request.vpcFirewallId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyVpcFirewallSwitchStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyVpcFirewallSwitchStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyVpcFirewallSwitchStatusResponse({}));
  }

  /**
   * Modifies the switch status of virtual private cloud (VPC) firewalls at the border that protect traffic between two VPCs connected over Express Connect.
   * 
   * @remarks
   * This operation modifies the switch status of virtual private cloud (VPC) firewalls at the border. The virtual private cloud (VPC) firewalls at the border protect traffic between two VPCs connected over Express Connect. After you enable the virtual private cloud (VPC) firewalls at the border, the mutual access traffic between the two VPCs connected over Express Connect is protected by the virtual private cloud (VPC) firewalls at the border. After the shutdown of the virtual private cloud (VPC) firewalls at the border, the virtual private cloud (VPC) firewalls at the border no longer protect the mutual access traffic between the two VPCs connected over Express Connect.
   * Before you invoke this operation, you must have invoked the [CreateVpcFirewallConfigure](https://help.aliyun.com/document_detail/342893.html) operation to create virtual private cloud (VPC) firewalls at the border.
   * ## QPS limit
   * The QPS limit per user for this operation is 10. If the number of invocations per second exceeds the limit, throttling is triggered, which may affect your services. Make invocations at a reasonable rate.
   * 
   * @param request - ModifyVpcFirewallSwitchStatusRequest
   * @returns ModifyVpcFirewallSwitchStatusResponse
   */
  async modifyVpcFirewallSwitchStatus(request: $_model.ModifyVpcFirewallSwitchStatusRequest): Promise<$_model.ModifyVpcFirewallSwitchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyVpcFirewallSwitchStatusWithOptions(request, runtime);
  }

  /**
   * Disables all firewall switches.
   * 
   * @remarks
   * This operation disables all firewall switches.
   * ## Rate limit
   * The rate limit for a single user is 10 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - PutDisableAllFwSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutDisableAllFwSwitchResponse
   */
  async putDisableAllFwSwitchWithOptions(request: $_model.PutDisableAllFwSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutDisableAllFwSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutDisableAllFwSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutDisableAllFwSwitchResponse>(await this.callApi(params, req, runtime), new $_model.PutDisableAllFwSwitchResponse({}));
  }

  /**
   * Disables all firewall switches.
   * 
   * @remarks
   * This operation disables all firewall switches.
   * ## Rate limit
   * The rate limit for a single user is 10 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - PutDisableAllFwSwitchRequest
   * @returns PutDisableAllFwSwitchResponse
   */
  async putDisableAllFwSwitch(request: $_model.PutDisableAllFwSwitchRequest): Promise<$_model.PutDisableAllFwSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putDisableAllFwSwitchWithOptions(request, runtime);
  }

  /**
   * Disables the firewall switch.
   * 
   * @remarks
   * Disables the firewall switch. After the firewall switch is disabled, traffic does not pass through Cloud Firewall.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - PutDisableFwSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutDisableFwSwitchResponse
   */
  async putDisableFwSwitchWithOptions(request: $_model.PutDisableFwSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutDisableFwSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipaddrList)) {
      query["IpaddrList"] = request.ipaddrList;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.regionList)) {
      query["RegionList"] = request.regionList;
    }

    if (!$dara.isNull(request.resourceTypeList)) {
      query["ResourceTypeList"] = request.resourceTypeList;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutDisableFwSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutDisableFwSwitchResponse>(await this.callApi(params, req, runtime), new $_model.PutDisableFwSwitchResponse({}));
  }

  /**
   * Disables the firewall switch.
   * 
   * @remarks
   * Disables the firewall switch. After the firewall switch is disabled, traffic does not pass through Cloud Firewall.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - PutDisableFwSwitchRequest
   * @returns PutDisableFwSwitchResponse
   */
  async putDisableFwSwitch(request: $_model.PutDisableFwSwitchRequest): Promise<$_model.PutDisableFwSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putDisableFwSwitchWithOptions(request, runtime);
  }

  /**
   * Enables all firewall switches.
   * 
   * @remarks
   * This API operation protects all public IP addresses of your Alibaba Cloud account.
   * ## QPS limits
   * This API operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled, which may affect your business. We recommend that you call this API operation at a reasonable rate.
   * 
   * @param request - PutEnableAllFwSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutEnableAllFwSwitchResponse
   */
  async putEnableAllFwSwitchWithOptions(request: $_model.PutEnableAllFwSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutEnableAllFwSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutEnableAllFwSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutEnableAllFwSwitchResponse>(await this.callApi(params, req, runtime), new $_model.PutEnableAllFwSwitchResponse({}));
  }

  /**
   * Enables all firewall switches.
   * 
   * @remarks
   * This API operation protects all public IP addresses of your Alibaba Cloud account.
   * ## QPS limits
   * This API operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled, which may affect your business. We recommend that you call this API operation at a reasonable rate.
   * 
   * @param request - PutEnableAllFwSwitchRequest
   * @returns PutEnableAllFwSwitchResponse
   */
  async putEnableAllFwSwitch(request: $_model.PutEnableAllFwSwitchRequest): Promise<$_model.PutEnableAllFwSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putEnableAllFwSwitchWithOptions(request, runtime);
  }

  /**
   * Enables the firewall switch.
   * 
   * @remarks
   * This operation enables the firewall switch. Traffic passes through Cloud Firewall only after the firewall switch is enabled.
   * ## QPS limit
   * The QPS limit for a single user is 5 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API at a reasonable frequency.
   * 
   * @param request - PutEnableFwSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutEnableFwSwitchResponse
   */
  async putEnableFwSwitchWithOptions(request: $_model.PutEnableFwSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutEnableFwSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.ipaddrList)) {
      query["IpaddrList"] = request.ipaddrList;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.regionList)) {
      query["RegionList"] = request.regionList;
    }

    if (!$dara.isNull(request.resourceTypeList)) {
      query["ResourceTypeList"] = request.resourceTypeList;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutEnableFwSwitch",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutEnableFwSwitchResponse>(await this.callApi(params, req, runtime), new $_model.PutEnableFwSwitchResponse({}));
  }

  /**
   * Enables the firewall switch.
   * 
   * @remarks
   * This operation enables the firewall switch. Traffic passes through Cloud Firewall only after the firewall switch is enabled.
   * ## QPS limit
   * The QPS limit for a single user is 5 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API at a reasonable frequency.
   * 
   * @param request - PutEnableFwSwitchRequest
   * @returns PutEnableFwSwitchResponse
   */
  async putEnableFwSwitch(request: $_model.PutEnableFwSwitchRequest): Promise<$_model.PutEnableFwSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putEnableFwSwitchWithOptions(request, runtime);
  }

  /**
   * Releases an expired instance.
   * 
   * @param request - ReleaseExpiredInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseExpiredInstanceResponse
   */
  async releaseExpiredInstanceWithOptions(request: $_model.ReleaseExpiredInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseExpiredInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseExpiredInstance",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseExpiredInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseExpiredInstanceResponse({}));
  }

  /**
   * Releases an expired instance.
   * 
   * @param request - ReleaseExpiredInstanceRequest
   * @returns ReleaseExpiredInstanceResponse
   */
  async releaseExpiredInstance(request: $_model.ReleaseExpiredInstanceRequest): Promise<$_model.ReleaseExpiredInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseExpiredInstanceWithOptions(request, runtime);
  }

  /**
   * Releases a pay-as-you-go firewall.
   * 
   * @param request - ReleasePostInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleasePostInstanceResponse
   */
  async releasePostInstanceWithOptions(request: $_model.ReleasePostInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleasePostInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleasePostInstance",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleasePostInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleasePostInstanceResponse({}));
  }

  /**
   * Releases a pay-as-you-go firewall.
   * 
   * @param request - ReleasePostInstanceRequest
   * @returns ReleasePostInstanceResponse
   */
  async releasePostInstance(request: $_model.ReleasePostInstanceRequest): Promise<$_model.ReleasePostInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releasePostInstanceWithOptions(request, runtime);
  }

  /**
   * Resets the hit count of a NAT firewall rule.
   * 
   * @param request - ResetNatFirewallRuleHitCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetNatFirewallRuleHitCountResponse
   */
  async resetNatFirewallRuleHitCountWithOptions(request: $_model.ResetNatFirewallRuleHitCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetNatFirewallRuleHitCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetNatFirewallRuleHitCount",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetNatFirewallRuleHitCountResponse>(await this.callApi(params, req, runtime), new $_model.ResetNatFirewallRuleHitCountResponse({}));
  }

  /**
   * Resets the hit count of a NAT firewall rule.
   * 
   * @param request - ResetNatFirewallRuleHitCountRequest
   * @returns ResetNatFirewallRuleHitCountResponse
   */
  async resetNatFirewallRuleHitCount(request: $_model.ResetNatFirewallRuleHitCountRequest): Promise<$_model.ResetNatFirewallRuleHitCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetNatFirewallRuleHitCountWithOptions(request, runtime);
  }

  /**
   * Resets the hit count of a rule.
   * 
   * @remarks
   * This operation resets the hit count of an access control policy in a VPC firewall policy group.
   * ## QPS limit
   * This operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled, which may impact your business. Plan your calls accordingly.
   * 
   * @param request - ResetRuleHitCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetRuleHitCountResponse
   */
  async resetRuleHitCountWithOptions(request: $_model.ResetRuleHitCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetRuleHitCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetRuleHitCount",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetRuleHitCountResponse>(await this.callApi(params, req, runtime), new $_model.ResetRuleHitCountResponse({}));
  }

  /**
   * Resets the hit count of a rule.
   * 
   * @remarks
   * This operation resets the hit count of an access control policy in a VPC firewall policy group.
   * ## QPS limit
   * This operation is limited to 10 queries per second (QPS) per user. If you exceed this limit, API calls are throttled, which may impact your business. Plan your calls accordingly.
   * 
   * @param request - ResetRuleHitCountRequest
   * @returns ResetRuleHitCountResponse
   */
  async resetRuleHitCount(request: $_model.ResetRuleHitCountRequest): Promise<$_model.ResetRuleHitCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetRuleHitCountWithOptions(request, runtime);
  }

  /**
   * Resets the hit count of an access control policy in a specified VPC firewall policy group to zero.
   * 
   * @remarks
   * This operation resets the hit count of a specific access control policy in a VPC firewall policy group to zero.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 per user. Calls that exceed this limit are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - ResetVpcFirewallRuleHitCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetVpcFirewallRuleHitCountResponse
   */
  async resetVpcFirewallRuleHitCountWithOptions(request: $_model.ResetVpcFirewallRuleHitCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetVpcFirewallRuleHitCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aclUuid)) {
      query["AclUuid"] = request.aclUuid;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetVpcFirewallRuleHitCount",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetVpcFirewallRuleHitCountResponse>(await this.callApi(params, req, runtime), new $_model.ResetVpcFirewallRuleHitCountResponse({}));
  }

  /**
   * Resets the hit count of an access control policy in a specified VPC firewall policy group to zero.
   * 
   * @remarks
   * This operation resets the hit count of a specific access control policy in a VPC firewall policy group to zero.
   * ## QPS limit
   * This operation has a queries per second (QPS) limit of 10 per user. Calls that exceed this limit are throttled, which may affect your business. Call this operation at a reasonable rate.
   * 
   * @param request - ResetVpcFirewallRuleHitCountRequest
   * @returns ResetVpcFirewallRuleHitCountResponse
   */
  async resetVpcFirewallRuleHitCount(request: $_model.ResetVpcFirewallRuleHitCountRequest): Promise<$_model.ResetVpcFirewallRuleHitCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetVpcFirewallRuleHitCountWithOptions(request, runtime);
  }

  /**
   * Enables automatic protection for newly added assets.
   * 
   * @remarks
   * Each Cloud Firewall instance supports up to 100 associations for TLS inspection policies.
   * 
   * @param request - SetAutoProtectNewAssetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetAutoProtectNewAssetsResponse
   */
  async setAutoProtectNewAssetsWithOptions(request: $_model.SetAutoProtectNewAssetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetAutoProtectNewAssetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoProtect)) {
      query["AutoProtect"] = request.autoProtect;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetAutoProtectNewAssets",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetAutoProtectNewAssetsResponse>(await this.callApi(params, req, runtime), new $_model.SetAutoProtectNewAssetsResponse({}));
  }

  /**
   * Enables automatic protection for newly added assets.
   * 
   * @remarks
   * Each Cloud Firewall instance supports up to 100 associations for TLS inspection policies.
   * 
   * @param request - SetAutoProtectNewAssetsRequest
   * @returns SetAutoProtectNewAssetsResponse
   */
  async setAutoProtectNewAssets(request: $_model.SetAutoProtectNewAssetsRequest): Promise<$_model.SetAutoProtectNewAssetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setAutoProtectNewAssetsWithOptions(request, runtime);
  }

  /**
   * Enables or disables a NAT firewall.
   * 
   * @param request - SwitchSecurityProxyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SwitchSecurityProxyResponse
   */
  async switchSecurityProxyWithOptions(request: $_model.SwitchSecurityProxyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SwitchSecurityProxyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.natRouteEntryList)) {
      query["NatRouteEntryList"] = request.natRouteEntryList;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.routeAction)) {
      query["RouteAction"] = request.routeAction;
    }

    if (!$dara.isNull(request.switch)) {
      query["Switch"] = request.switch;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SwitchSecurityProxy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SwitchSecurityProxyResponse>(await this.callApi(params, req, runtime), new $_model.SwitchSecurityProxyResponse({}));
  }

  /**
   * Enables or disables a NAT firewall.
   * 
   * @param request - SwitchSecurityProxyRequest
   * @returns SwitchSecurityProxyResponse
   */
  async switchSecurityProxy(request: $_model.SwitchSecurityProxyRequest): Promise<$_model.SwitchSecurityProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.switchSecurityProxyWithOptions(request, runtime);
  }

  /**
   * Changes the enabling status of AI-powered traffic analysis.
   * 
   * @remarks
   * The analysis covers all data for your Cloud Firewall instance from the date of purchase.
   * 
   * @param request - UpdateAITrafficAnalysisStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAITrafficAnalysisStatusResponse
   */
  async updateAITrafficAnalysisStatusWithOptions(request: $_model.UpdateAITrafficAnalysisStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAITrafficAnalysisStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAITrafficAnalysisStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAITrafficAnalysisStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAITrafficAnalysisStatusResponse({}));
  }

  /**
   * Changes the enabling status of AI-powered traffic analysis.
   * 
   * @remarks
   * The analysis covers all data for your Cloud Firewall instance from the date of purchase.
   * 
   * @param request - UpdateAITrafficAnalysisStatusRequest
   * @returns UpdateAITrafficAnalysisStatusResponse
   */
  async updateAITrafficAnalysisStatus(request: $_model.UpdateAITrafficAnalysisStatusRequest): Promise<$_model.UpdateAITrafficAnalysisStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAITrafficAnalysisStatusWithOptions(request, runtime);
  }

  /**
   * Updates an ACK cluster connector.
   * 
   * @param request - UpdateAckClusterConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAckClusterConnectorResponse
   */
  async updateAckClusterConnectorWithOptions(request: $_model.UpdateAckClusterConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAckClusterConnectorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.connectorName)) {
      query["ConnectorName"] = request.connectorName;
    }

    if (!$dara.isNull(request.ttl)) {
      query["Ttl"] = request.ttl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAckClusterConnector",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAckClusterConnectorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAckClusterConnectorResponse({}));
  }

  /**
   * Updates an ACK cluster connector.
   * 
   * @param request - UpdateAckClusterConnectorRequest
   * @returns UpdateAckClusterConnectorResponse
   */
  async updateAckClusterConnector(request: $_model.UpdateAckClusterConnectorRequest): Promise<$_model.UpdateAckClusterConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAckClusterConnectorWithOptions(request, runtime);
  }

  /**
   * Modifies the status of an ACL check detail.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - UpdateAclCheckDetailStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAclCheckDetailStatusResponse
   */
  async updateAclCheckDetailStatusWithOptions(request: $_model.UpdateAclCheckDetailStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAclCheckDetailStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAclCheckDetailStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAclCheckDetailStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAclCheckDetailStatusResponse({}));
  }

  /**
   * Modifies the status of an ACL check detail.
   * 
   * @remarks
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable rate.
   * 
   * @param request - UpdateAclCheckDetailStatusRequest
   * @returns UpdateAclCheckDetailStatusResponse
   */
  async updateAclCheckDetailStatus(request: $_model.UpdateAclCheckDetailStatusRequest): Promise<$_model.UpdateAclCheckDetailStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAclCheckDetailStatusWithOptions(request, runtime);
  }

  /**
   * Modifies custom application rules in batches. You can modify up to 20 rules at a time. The template to which a rule belongs is queried based on the rule ID, so you do not need to specify the template ID.
   * 
   * @param tmpReq - UpdateApplicationCustomRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApplicationCustomRulesResponse
   */
  async updateApplicationCustomRulesWithOptions(tmpReq: $_model.UpdateApplicationCustomRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApplicationCustomRulesResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateApplicationCustomRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rules)) {
      request.rulesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rules, "Rules", "json");
    }

    let query = { };
    if (!$dara.isNull(request.rulesShrink)) {
      query["Rules"] = request.rulesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateApplicationCustomRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApplicationCustomRulesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApplicationCustomRulesResponse({}));
  }

  /**
   * Modifies custom application rules in batches. You can modify up to 20 rules at a time. The template to which a rule belongs is queried based on the rule ID, so you do not need to specify the template ID.
   * 
   * @param request - UpdateApplicationCustomRulesRequest
   * @returns UpdateApplicationCustomRulesResponse
   */
  async updateApplicationCustomRules(request: $_model.UpdateApplicationCustomRulesRequest): Promise<$_model.UpdateApplicationCustomRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateApplicationCustomRulesWithOptions(request, runtime);
  }

  /**
   * Modifies the name, switch status, action for unidentified applications, or custom actions for built-in applications of an application template. The template ID must belong to the current Alibaba Cloud account.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param tmpReq - UpdateApplicationTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApplicationTemplateResponse
   */
  async updateApplicationTemplateWithOptions(tmpReq: $_model.UpdateApplicationTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApplicationTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateApplicationTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addBuiltInApplicationCustomActions)) {
      request.addBuiltInApplicationCustomActionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addBuiltInApplicationCustomActions, "AddBuiltInApplicationCustomActions", "json");
    }

    if (!$dara.isNull(tmpReq.removeBuiltInApplicationCustomActions)) {
      request.removeBuiltInApplicationCustomActionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeBuiltInApplicationCustomActions, "RemoveBuiltInApplicationCustomActions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.addBuiltInApplicationCustomActionsShrink)) {
      query["AddBuiltInApplicationCustomActions"] = request.addBuiltInApplicationCustomActionsShrink;
    }

    if (!$dara.isNull(request.applicationTemplateId)) {
      query["ApplicationTemplateId"] = request.applicationTemplateId;
    }

    if (!$dara.isNull(request.applicationTemplateName)) {
      query["ApplicationTemplateName"] = request.applicationTemplateName;
    }

    if (!$dara.isNull(request.builtInApplicationStatus)) {
      query["BuiltInApplicationStatus"] = request.builtInApplicationStatus;
    }

    if (!$dara.isNull(request.customRuleStatus)) {
      query["CustomRuleStatus"] = request.customRuleStatus;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.removeBuiltInApplicationCustomActionsShrink)) {
      query["RemoveBuiltInApplicationCustomActions"] = request.removeBuiltInApplicationCustomActionsShrink;
    }

    if (!$dara.isNull(request.templateStatus)) {
      query["TemplateStatus"] = request.templateStatus;
    }

    if (!$dara.isNull(request.unknownAction)) {
      query["UnknownAction"] = request.unknownAction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateApplicationTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApplicationTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApplicationTemplateResponse({}));
  }

  /**
   * Modifies the name, switch status, action for unidentified applications, or custom actions for built-in applications of an application template. The template ID must belong to the current Alibaba Cloud account.
   * 
   * @remarks
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - UpdateApplicationTemplateRequest
   * @returns UpdateApplicationTemplateResponse
   */
  async updateApplicationTemplate(request: $_model.UpdateApplicationTemplateRequest): Promise<$_model.UpdateApplicationTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateApplicationTemplateWithOptions(request, runtime);
  }

  /**
   * Enables the application control or web filtering feature for the current Alibaba Cloud account. Only enabling is supported. This feature cannot be enabled for Finance Cloud Free Edition or pay-as-you-go 1.0 instances.
   * 
   * @param request - UpdateFirewallFeatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFirewallFeatureResponse
   */
  async updateFirewallFeatureWithOptions(request: $_model.UpdateFirewallFeatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFirewallFeatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.featureName)) {
      query["FeatureName"] = request.featureName;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFirewallFeature",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFirewallFeatureResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFirewallFeatureResponse({}));
  }

  /**
   * Enables the application control or web filtering feature for the current Alibaba Cloud account. Only enabling is supported. This feature cannot be enabled for Finance Cloud Free Edition or pay-as-you-go 1.0 instances.
   * 
   * @param request - UpdateFirewallFeatureRequest
   * @returns UpdateFirewallFeatureResponse
   */
  async updateFirewallFeature(request: $_model.UpdateFirewallFeatureRequest): Promise<$_model.UpdateFirewallFeatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateFirewallFeatureWithOptions(request, runtime);
  }

  /**
   * Updates the status of the Internet Border switch module for pay-as-you-go users.
   * 
   * @param request - UpdatePostpayUserInternetStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePostpayUserInternetStatusResponse
   */
  async updatePostpayUserInternetStatusWithOptions(request: $_model.UpdatePostpayUserInternetStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePostpayUserInternetStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.operate)) {
      query["Operate"] = request.operate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePostpayUserInternetStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePostpayUserInternetStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePostpayUserInternetStatusResponse({}));
  }

  /**
   * Updates the status of the Internet Border switch module for pay-as-you-go users.
   * 
   * @param request - UpdatePostpayUserInternetStatusRequest
   * @returns UpdatePostpayUserInternetStatusResponse
   */
  async updatePostpayUserInternetStatus(request: $_model.UpdatePostpayUserInternetStatusRequest): Promise<$_model.UpdatePostpayUserInternetStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePostpayUserInternetStatusWithOptions(request, runtime);
  }

  /**
   * Updates the status of a NAT border firewall for a pay-as-you-go instance.
   * 
   * @param request - UpdatePostpayUserNatStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePostpayUserNatStatusResponse
   */
  async updatePostpayUserNatStatusWithOptions(request: $_model.UpdatePostpayUserNatStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePostpayUserNatStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.operate)) {
      query["Operate"] = request.operate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePostpayUserNatStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePostpayUserNatStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePostpayUserNatStatusResponse({}));
  }

  /**
   * Updates the status of a NAT border firewall for a pay-as-you-go instance.
   * 
   * @param request - UpdatePostpayUserNatStatusRequest
   * @returns UpdatePostpayUserNatStatusResponse
   */
  async updatePostpayUserNatStatus(request: $_model.UpdatePostpayUserNatStatusRequest): Promise<$_model.UpdatePostpayUserNatStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePostpayUserNatStatusWithOptions(request, runtime);
  }

  /**
   * Updates the status of the VPC firewall switch module for pay-as-you-go users.
   * 
   * @param request - UpdatePostpayUserVpcStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePostpayUserVpcStatusResponse
   */
  async updatePostpayUserVpcStatusWithOptions(request: $_model.UpdatePostpayUserVpcStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePostpayUserVpcStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.operate)) {
      query["Operate"] = request.operate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePostpayUserVpcStatus",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePostpayUserVpcStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePostpayUserVpcStatusResponse({}));
  }

  /**
   * Updates the status of the VPC firewall switch module for pay-as-you-go users.
   * 
   * @param request - UpdatePostpayUserVpcStatusRequest
   * @returns UpdatePostpayUserVpcStatusResponse
   */
  async updatePostpayUserVpcStatus(request: $_model.UpdatePostpayUserVpcStatusRequest): Promise<$_model.UpdatePostpayUserVpcStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePostpayUserVpcStatusWithOptions(request, runtime);
  }

  /**
   * Updates a NAT border firewall.
   * 
   * @param request - UpdateSecurityProxyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityProxyResponse
   */
  async updateSecurityProxyWithOptions(request: $_model.UpdateSecurityProxyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityProxyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proxyId)) {
      query["ProxyId"] = request.proxyId;
    }

    if (!$dara.isNull(request.proxyName)) {
      query["ProxyName"] = request.proxyName;
    }

    if (!$dara.isNull(request.strictMode)) {
      query["StrictMode"] = request.strictMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityProxy",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityProxyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityProxyResponse({}));
  }

  /**
   * Updates a NAT border firewall.
   * 
   * @param request - UpdateSecurityProxyRequest
   * @returns UpdateSecurityProxyResponse
   */
  async updateSecurityProxy(request: $_model.UpdateSecurityProxyRequest): Promise<$_model.UpdateSecurityProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityProxyWithOptions(request, runtime);
  }

  /**
   * Modifies a TLS inspection policy.
   * 
   * @param request - UpdateTlsInspectRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTlsInspectRuleResponse
   */
  async updateTlsInspectRuleWithOptions(request: $_model.UpdateTlsInspectRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTlsInspectRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caCertId)) {
      query["CaCertId"] = request.caCertId;
    }

    if (!$dara.isNull(request.certVerifyMode)) {
      query["CertVerifyMode"] = request.certVerifyMode;
    }

    if (!$dara.isNull(request.clearDomains)) {
      query["ClearDomains"] = request.clearDomains;
    }

    if (!$dara.isNull(request.domainMatchMode)) {
      query["DomainMatchMode"] = request.domainMatchMode;
    }

    if (!$dara.isNull(request.domains)) {
      query["Domains"] = request.domains;
    }

    if (!$dara.isNull(request.echAction)) {
      query["EchAction"] = request.echAction;
    }

    if (!$dara.isNull(request.excludeBuiltInDomains)) {
      query["ExcludeBuiltInDomains"] = request.excludeBuiltInDomains;
    }

    if (!$dara.isNull(request.handshakeFailBypassTtl)) {
      query["HandshakeFailBypassTtl"] = request.handshakeFailBypassTtl;
    }

    if (!$dara.isNull(request.handshakeFailPolicy)) {
      query["HandshakeFailPolicy"] = request.handshakeFailPolicy;
    }

    if (!$dara.isNull(request.inspectMode)) {
      query["InspectMode"] = request.inspectMode;
    }

    if (!$dara.isNull(request.sniVerifyMode)) {
      query["SniVerifyMode"] = request.sniVerifyMode;
    }

    if (!$dara.isNull(request.tlsInspectRuleDescription)) {
      query["TlsInspectRuleDescription"] = request.tlsInspectRuleDescription;
    }

    if (!$dara.isNull(request.tlsInspectRuleId)) {
      query["TlsInspectRuleId"] = request.tlsInspectRuleId;
    }

    if (!$dara.isNull(request.tlsInspectRuleName)) {
      query["TlsInspectRuleName"] = request.tlsInspectRuleName;
    }

    if (!$dara.isNull(request.tlsInspectRuleStatus)) {
      query["TlsInspectRuleStatus"] = request.tlsInspectRuleStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTlsInspectRule",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTlsInspectRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTlsInspectRuleResponse({}));
  }

  /**
   * Modifies a TLS inspection policy.
   * 
   * @param request - UpdateTlsInspectRuleRequest
   * @returns UpdateTlsInspectRuleResponse
   */
  async updateTlsInspectRule(request: $_model.UpdateTlsInspectRuleRequest): Promise<$_model.UpdateTlsInspectRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateTlsInspectRuleWithOptions(request, runtime);
  }

  /**
   * Updates the actions and match conditions of web filtering rules in batches. You can update up to 20 rules at a time. The rule IDs in the list must be unique.
   * 
   * @param tmpReq - UpdateWebFilterRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWebFilterRulesResponse
   */
  async updateWebFilterRulesWithOptions(tmpReq: $_model.UpdateWebFilterRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWebFilterRulesResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWebFilterRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rules)) {
      request.rulesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rules, "Rules", "json");
    }

    let query = { };
    if (!$dara.isNull(request.rulesShrink)) {
      query["Rules"] = request.rulesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWebFilterRules",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWebFilterRulesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWebFilterRulesResponse({}));
  }

  /**
   * Updates the actions and match conditions of web filtering rules in batches. You can update up to 20 rules at a time. The rule IDs in the list must be unique.
   * 
   * @param request - UpdateWebFilterRulesRequest
   * @returns UpdateWebFilterRulesResponse
   */
  async updateWebFilterRules(request: $_model.UpdateWebFilterRulesRequest): Promise<$_model.UpdateWebFilterRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateWebFilterRulesWithOptions(request, runtime);
  }

  /**
   * Modifies the name, status, or description of a web filtering template. The template ID must belong to the current Alibaba Cloud account.
   * 
   * @param request - UpdateWebFilterTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWebFilterTemplateResponse
   */
  async updateWebFilterTemplateWithOptions(request: $_model.UpdateWebFilterTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWebFilterTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.webFilterTemplateId)) {
      query["WebFilterTemplateId"] = request.webFilterTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWebFilterTemplate",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWebFilterTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWebFilterTemplateResponse({}));
  }

  /**
   * Modifies the name, status, or description of a web filtering template. The template ID must belong to the current Alibaba Cloud account.
   * 
   * @param request - UpdateWebFilterTemplateRequest
   * @returns UpdateWebFilterTemplateResponse
   */
  async updateWebFilterTemplate(request: $_model.UpdateWebFilterTemplateRequest): Promise<$_model.UpdateWebFilterTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateWebFilterTemplateWithOptions(request, runtime);
  }

  /**
   * Restores an access control backup.
   * 
   * @param request - UseAclBackupDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UseAclBackupDataResponse
   */
  async useAclBackupDataWithOptions(request: $_model.UseAclBackupDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UseAclBackupDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backUpTime)) {
      query["BackUpTime"] = request.backUpTime;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UseAclBackupData",
      version: "2017-12-07",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UseAclBackupDataResponse>(await this.callApi(params, req, runtime), new $_model.UseAclBackupDataResponse({}));
  }

  /**
   * Restores an access control backup.
   * 
   * @param request - UseAclBackupDataRequest
   * @returns UseAclBackupDataResponse
   */
  async useAclBackupData(request: $_model.UseAclBackupDataRequest): Promise<$_model.UseAclBackupDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.useAclBackupDataWithOptions(request, runtime);
  }

}
