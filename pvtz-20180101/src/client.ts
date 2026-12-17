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
    this._productId = "pvtz";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("pvtz", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates a custom line.
   * 
   * @param request - AddCustomLineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddCustomLineResponse
   */
  async addCustomLineWithOptions(request: $_model.AddCustomLineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddCustomLineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dnsCategory)) {
      query["DnsCategory"] = request.dnsCategory;
    }

    if (!$dara.isNull(request.ipv4s)) {
      query["Ipv4s"] = request.ipv4s;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.shareScope)) {
      query["ShareScope"] = request.shareScope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddCustomLine",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddCustomLineResponse>(await this.callApi(params, req, runtime), new $_model.AddCustomLineResponse({}));
  }

  /**
   * Creates a custom line.
   * 
   * @param request - AddCustomLineRequest
   * @returns AddCustomLineResponse
   */
  async addCustomLine(request: $_model.AddCustomLineRequest): Promise<$_model.AddCustomLineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addCustomLineWithOptions(request, runtime);
  }

  /**
   * Creates an inbound endpoint.
   * 
   * @remarks
   * Creates an inbound endpoint for PrivateZone.
   * 
   * @param request - AddInboundEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddInboundEndpointResponse
   */
  async addInboundEndpointWithOptions(request: $_model.AddInboundEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddInboundEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.ipConfig)) {
      query["IpConfig"] = request.ipConfig;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.specVersion)) {
      query["SpecVersion"] = request.specVersion;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vpcRegionId)) {
      query["VpcRegionId"] = request.vpcRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddInboundEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddInboundEndpointResponse>(await this.callApi(params, req, runtime), new $_model.AddInboundEndpointResponse({}));
  }

  /**
   * Creates an inbound endpoint.
   * 
   * @remarks
   * Creates an inbound endpoint for PrivateZone.
   * 
   * @param request - AddInboundEndpointRequest
   * @returns AddInboundEndpointResponse
   */
  async addInboundEndpoint(request: $_model.AddInboundEndpointRequest): Promise<$_model.AddInboundEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addInboundEndpointWithOptions(request, runtime);
  }

  /**
   * Creates an outbound endpoint.
   * 
   * @param request - AddResolverEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddResolverEndpointResponse
   */
  async addResolverEndpointWithOptions(request: $_model.AddResolverEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddResolverEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipConfig)) {
      query["IpConfig"] = request.ipConfig;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vpcRegionId)) {
      query["VpcRegionId"] = request.vpcRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddResolverEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddResolverEndpointResponse>(await this.callApi(params, req, runtime), new $_model.AddResolverEndpointResponse({}));
  }

  /**
   * Creates an outbound endpoint.
   * 
   * @param request - AddResolverEndpointRequest
   * @returns AddResolverEndpointResponse
   */
  async addResolverEndpoint(request: $_model.AddResolverEndpointRequest): Promise<$_model.AddResolverEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addResolverEndpointWithOptions(request, runtime);
  }

  /**
   * Creates a forwarding rule.
   * 
   * @remarks
   * #### **Precautions**
   * If the outbound VPC and the inbound VPC are the same VPC, the IP address of the external DNS system in the forwarding rule associated with the outbound endpoint cannot be the same as the IP address of the inbound endpoint service. Otherwise, a request loop occurs and causes resolution failures.
   * 
   * @param request - AddResolverRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddResolverRuleResponse
   */
  async addResolverRuleWithOptions(request: $_model.AddResolverRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddResolverRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.edgeDnsClusters)) {
      query["EdgeDnsClusters"] = request.edgeDnsClusters;
    }

    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.forwardIp)) {
      query["ForwardIp"] = request.forwardIp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.vpcs)) {
      query["Vpcs"] = request.vpcs;
    }

    if (!$dara.isNull(request.zoneName)) {
      query["ZoneName"] = request.zoneName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddResolverRule",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddResolverRuleResponse>(await this.callApi(params, req, runtime), new $_model.AddResolverRuleResponse({}));
  }

  /**
   * Creates a forwarding rule.
   * 
   * @remarks
   * #### **Precautions**
   * If the outbound VPC and the inbound VPC are the same VPC, the IP address of the external DNS system in the forwarding rule associated with the outbound endpoint cannot be the same as the IP address of the inbound endpoint service. Otherwise, a request loop occurs and causes resolution failures.
   * 
   * @param request - AddResolverRuleRequest
   * @returns AddResolverRuleResponse
   */
  async addResolverRule(request: $_model.AddResolverRuleRequest): Promise<$_model.AddResolverRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addResolverRuleWithOptions(request, runtime);
  }

  /**
   * Adds cross-account VPC authorization.
   * 
   * @remarks
   * #### **Limits**
   * - Cross-account settings for the effective scope only support Alibaba Cloud accounts (primary accounts) and do not support RAM users. Only accounts within the same site can be associated, such as between Alibaba Cloud China Website (www.aliyun.com) accounts or between Alibaba Cloud International Website (www.alibabacloud.com) accounts. Cross-site association is not supported, such as between a China Website account and an International Website account.
   * - For scenarios that use authentication code authorization, no API is currently available for sending authentication codes.
   * #### **Precautions**
   * When you configure cross-account settings for the effective scope, billing is settled under the account that manages the built-in authoritative domain name.
   * 
   * @param request - AddUserVpcAuthorizationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddUserVpcAuthorizationResponse
   */
  async addUserVpcAuthorizationWithOptions(request: $_model.AddUserVpcAuthorizationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddUserVpcAuthorizationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authChannel)) {
      query["AuthChannel"] = request.authChannel;
    }

    if (!$dara.isNull(request.authCode)) {
      query["AuthCode"] = request.authCode;
    }

    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.authorizedUserId)) {
      query["AuthorizedUserId"] = request.authorizedUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddUserVpcAuthorization",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddUserVpcAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.AddUserVpcAuthorizationResponse({}));
  }

  /**
   * Adds cross-account VPC authorization.
   * 
   * @remarks
   * #### **Limits**
   * - Cross-account settings for the effective scope only support Alibaba Cloud accounts (primary accounts) and do not support RAM users. Only accounts within the same site can be associated, such as between Alibaba Cloud China Website (www.aliyun.com) accounts or between Alibaba Cloud International Website (www.alibabacloud.com) accounts. Cross-site association is not supported, such as between a China Website account and an International Website account.
   * - For scenarios that use authentication code authorization, no API is currently available for sending authentication codes.
   * #### **Precautions**
   * When you configure cross-account settings for the effective scope, billing is settled under the account that manages the built-in authoritative domain name.
   * 
   * @param request - AddUserVpcAuthorizationRequest
   * @returns AddUserVpcAuthorizationResponse
   */
  async addUserVpcAuthorization(request: $_model.AddUserVpcAuthorizationRequest): Promise<$_model.AddUserVpcAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addUserVpcAuthorizationWithOptions(request, runtime);
  }

  /**
   * Creates a built-in authoritative zone, which can be added to a normal zone or an accelerated zone.
   * 
   * @remarks
   * Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone add a zone, the zone Settings default to an accelerated zone. Starting <props="china">October 30, 2025 (UTC+8)<props="intl">April 30, 2026 (UTC+8), built-in authoritative zones in the normal zone for all users will undergo an automatic switchover to the accelerated zone. After the switchover, the number of parse requests may increase, resulting in higher costs. Enable [NSCD for ECS](https://help.aliyun.com/document_detail/2592999.html) to reduce the increase in parse requests caused by the lack of local cache.
   * 
   * @param request - AddZoneRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddZoneResponse
   */
  async addZoneWithOptions(request: $_model.AddZoneRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddZoneResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dnsGroup)) {
      query["DnsGroup"] = request.dnsGroup;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proxyPattern)) {
      query["ProxyPattern"] = request.proxyPattern;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.zoneName)) {
      query["ZoneName"] = request.zoneName;
    }

    if (!$dara.isNull(request.zoneTag)) {
      query["ZoneTag"] = request.zoneTag;
    }

    if (!$dara.isNull(request.zoneType)) {
      query["ZoneType"] = request.zoneType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddZone",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddZoneResponse>(await this.callApi(params, req, runtime), new $_model.AddZoneResponse({}));
  }

  /**
   * Creates a built-in authoritative zone, which can be added to a normal zone or an accelerated zone.
   * 
   * @remarks
   * Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone add a zone, the zone Settings default to an accelerated zone. Starting <props="china">October 30, 2025 (UTC+8)<props="intl">April 30, 2026 (UTC+8), built-in authoritative zones in the normal zone for all users will undergo an automatic switchover to the accelerated zone. After the switchover, the number of parse requests may increase, resulting in higher costs. Enable [NSCD for ECS](https://help.aliyun.com/document_detail/2592999.html) to reduce the increase in parse requests caused by the lack of local cache.
   * 
   * @param request - AddZoneRequest
   * @returns AddZoneResponse
   */
  async addZone(request: $_model.AddZoneRequest): Promise<$_model.AddZoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addZoneWithOptions(request, runtime);
  }

  /**
   * Calls AddZoneRecord to add a built-in authoritative DNS record. Within the effective scope of resolution, the internal network DNS records of the domain name overwrite its public network DNS records.
   * 
   * @param request - AddZoneRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddZoneRecordResponse
   */
  async addZoneRecordWithOptions(request: $_model.AddZoneRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddZoneRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.line)) {
      query["Line"] = request.line;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.rr)) {
      query["Rr"] = request.rr;
    }

    if (!$dara.isNull(request.ttl)) {
      query["Ttl"] = request.ttl;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.value)) {
      query["Value"] = request.value;
    }

    if (!$dara.isNull(request.weight)) {
      query["Weight"] = request.weight;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddZoneRecord",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddZoneRecordResponse>(await this.callApi(params, req, runtime), new $_model.AddZoneRecordResponse({}));
  }

  /**
   * Calls AddZoneRecord to add a built-in authoritative DNS record. Within the effective scope of resolution, the internal network DNS records of the domain name overwrite its public network DNS records.
   * 
   * @param request - AddZoneRecordRequest
   * @returns AddZoneRecordResponse
   */
  async addZoneRecord(request: $_model.AddZoneRecordRequest): Promise<$_model.AddZoneRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addZoneRecordWithOptions(request, runtime);
  }

  /**
   * Associates a forwarding rule with a VPC.
   * 
   * @remarks
   * >Notice: This operation uses a full overwrite mechanism. When you call this operation, all existing VPC bindings that are not included in the current request are removed. To add a VPC, make sure to include all existing VPC IDs in the request.
   * 
   * @param request - BindResolverRuleVpcRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindResolverRuleVpcResponse
   */
  async bindResolverRuleVpcWithOptions(request: $_model.BindResolverRuleVpcRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindResolverRuleVpcResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.vpc)) {
      query["Vpc"] = request.vpc;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindResolverRuleVpc",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindResolverRuleVpcResponse>(await this.callApi(params, req, runtime), new $_model.BindResolverRuleVpcResponse({}));
  }

  /**
   * Associates a forwarding rule with a VPC.
   * 
   * @remarks
   * >Notice: This operation uses a full overwrite mechanism. When you call this operation, all existing VPC bindings that are not included in the current request are removed. To add a VPC, make sure to include all existing VPC IDs in the request.
   * 
   * @param request - BindResolverRuleVpcRequest
   * @returns BindResolverRuleVpcResponse
   */
  async bindResolverRuleVpc(request: $_model.BindResolverRuleVpcRequest): Promise<$_model.BindResolverRuleVpcResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindResolverRuleVpcWithOptions(request, runtime);
  }

  /**
   * Associates or dissociates a zone with or from a list of VPCs to set the effective scope of the zone.
   * 
   * @remarks
   * ##### Precautions:
   * Set the effective scope of a zone after you configure all DNS records. If you set the effective scope when you create a zone, DNS resolution for the zone fails in the effective scope after the zone is created and before DNS records are added, unless the recursive resolution proxy for subdomains is enabled.
   * >Notice: This operation uses a full overwrite mechanism. When you call this operation, all existing VPC associations that are not included in the current request are removed. To add a VPC, make sure to include all existing VPC IDs in the request.
   * 
   * @param request - BindZoneVpcRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindZoneVpcResponse
   */
  async bindZoneVpcWithOptions(request: $_model.BindZoneVpcRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindZoneVpcResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.vpcs)) {
      query["Vpcs"] = request.vpcs;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindZoneVpc",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindZoneVpcResponse>(await this.callApi(params, req, runtime), new $_model.BindZoneVpcResponse({}));
  }

  /**
   * Associates or dissociates a zone with or from a list of VPCs to set the effective scope of the zone.
   * 
   * @remarks
   * ##### Precautions:
   * Set the effective scope of a zone after you configure all DNS records. If you set the effective scope when you create a zone, DNS resolution for the zone fails in the effective scope after the zone is created and before DNS records are added, unless the recursive resolution proxy for subdomains is enabled.
   * >Notice: This operation uses a full overwrite mechanism. When you call this operation, all existing VPC associations that are not included in the current request are removed. To add a VPC, make sure to include all existing VPC IDs in the request.
   * 
   * @param request - BindZoneVpcRequest
   * @returns BindZoneVpcResponse
   */
  async bindZoneVpc(request: $_model.BindZoneVpcRequest): Promise<$_model.BindZoneVpcResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindZoneVpcWithOptions(request, runtime);
  }

  /**
   * Modifies the location zone of a zone.
   * 
   * @remarks
   * Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone add a zone, the default Settings will be an accelerated zone. Starting <props="china">October 30, 2025 (UTC+8)<props="intl">April 30, 2026 (UTC+8), the built-in authoritative zones in the normal zone for all users will undergo an automatic switchover to accelerated zones. After the switchover, the number of parse requests may increase, resulting in higher costs. [Enable NSCD for ECS](https://help.aliyun.com/document_detail/2592999.html) to reduce the increase in parse requests caused by the absence of a local cache.
   * 
   * @param request - ChangeZoneDnsGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeZoneDnsGroupResponse
   */
  async changeZoneDnsGroupWithOptions(request: $_model.ChangeZoneDnsGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeZoneDnsGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dnsGroup)) {
      query["DnsGroup"] = request.dnsGroup;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeZoneDnsGroup",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeZoneDnsGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeZoneDnsGroupResponse({}));
  }

  /**
   * Modifies the location zone of a zone.
   * 
   * @remarks
   * Starting April 30, 2025 (UTC+8), when users who newly activate Alibaba Cloud DNS PrivateZone add a zone, the default Settings will be an accelerated zone. Starting <props="china">October 30, 2025 (UTC+8)<props="intl">April 30, 2026 (UTC+8), the built-in authoritative zones in the normal zone for all users will undergo an automatic switchover to accelerated zones. After the switchover, the number of parse requests may increase, resulting in higher costs. [Enable NSCD for ECS](https://help.aliyun.com/document_detail/2592999.html) to reduce the increase in parse requests caused by the absence of a local cache.
   * 
   * @param request - ChangeZoneDnsGroupRequest
   * @returns ChangeZoneDnsGroupResponse
   */
  async changeZoneDnsGroup(request: $_model.ChangeZoneDnsGroupRequest): Promise<$_model.ChangeZoneDnsGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeZoneDnsGroupWithOptions(request, runtime);
  }

  /**
   * Checks whether a zone name can be added based on rules.
   * 
   * @param request - CheckZoneNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckZoneNameResponse
   */
  async checkZoneNameWithOptions(request: $_model.CheckZoneNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckZoneNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneName)) {
      query["ZoneName"] = request.zoneName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckZoneName",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckZoneNameResponse>(await this.callApi(params, req, runtime), new $_model.CheckZoneNameResponse({}));
  }

  /**
   * Checks whether a zone name can be added based on rules.
   * 
   * @param request - CheckZoneNameRequest
   * @returns CheckZoneNameResponse
   */
  async checkZoneName(request: $_model.CheckZoneNameRequest): Promise<$_model.CheckZoneNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkZoneNameWithOptions(request, runtime);
  }

  /**
   * Deletes a custom line.
   * 
   * @param request - DeleteCustomLineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomLineResponse
   */
  async deleteCustomLineWithOptions(request: $_model.DeleteCustomLineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomLineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lineId)) {
      query["LineId"] = request.lineId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomLine",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomLineResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomLineResponse({}));
  }

  /**
   * Deletes a custom line.
   * 
   * @param request - DeleteCustomLineRequest
   * @returns DeleteCustomLineResponse
   */
  async deleteCustomLine(request: $_model.DeleteCustomLineRequest): Promise<$_model.DeleteCustomLineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomLineWithOptions(request, runtime);
  }

  /**
   * Deletes an inbound endpoint.
   * 
   * @remarks
   * Deletes an inbound endpoint.
   * 
   * @param request - DeleteInboundEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInboundEndpointResponse
   */
  async deleteInboundEndpointWithOptions(request: $_model.DeleteInboundEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInboundEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInboundEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInboundEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInboundEndpointResponse({}));
  }

  /**
   * Deletes an inbound endpoint.
   * 
   * @remarks
   * Deletes an inbound endpoint.
   * 
   * @param request - DeleteInboundEndpointRequest
   * @returns DeleteInboundEndpointResponse
   */
  async deleteInboundEndpoint(request: $_model.DeleteInboundEndpointRequest): Promise<$_model.DeleteInboundEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInboundEndpointWithOptions(request, runtime);
  }

  /**
   * Deletes an endpoint based on the endpoint ID.
   * 
   * @param request - DeleteResolverEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResolverEndpointResponse
   */
  async deleteResolverEndpointWithOptions(request: $_model.DeleteResolverEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResolverEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResolverEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResolverEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResolverEndpointResponse({}));
  }

  /**
   * Deletes an endpoint based on the endpoint ID.
   * 
   * @param request - DeleteResolverEndpointRequest
   * @returns DeleteResolverEndpointResponse
   */
  async deleteResolverEndpoint(request: $_model.DeleteResolverEndpointRequest): Promise<$_model.DeleteResolverEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResolverEndpointWithOptions(request, runtime);
  }

  /**
   * Deletes a forwarding rule by its ID.
   * 
   * @param request - DeleteResolverRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResolverRuleResponse
   */
  async deleteResolverRuleWithOptions(request: $_model.DeleteResolverRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResolverRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResolverRule",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResolverRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResolverRuleResponse({}));
  }

  /**
   * Deletes a forwarding rule by its ID.
   * 
   * @param request - DeleteResolverRuleRequest
   * @returns DeleteResolverRuleResponse
   */
  async deleteResolverRule(request: $_model.DeleteResolverRuleRequest): Promise<$_model.DeleteResolverRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResolverRuleWithOptions(request, runtime);
  }

  /**
   * Deletes cross-account authorization based on the account ID and authorization type.
   * 
   * @param request - DeleteUserVpcAuthorizationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserVpcAuthorizationResponse
   */
  async deleteUserVpcAuthorizationWithOptions(request: $_model.DeleteUserVpcAuthorizationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserVpcAuthorizationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.authorizedUserId)) {
      query["AuthorizedUserId"] = request.authorizedUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserVpcAuthorization",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserVpcAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserVpcAuthorizationResponse({}));
  }

  /**
   * Deletes cross-account authorization based on the account ID and authorization type.
   * 
   * @param request - DeleteUserVpcAuthorizationRequest
   * @returns DeleteUserVpcAuthorizationResponse
   */
  async deleteUserVpcAuthorization(request: $_model.DeleteUserVpcAuthorizationRequest): Promise<$_model.DeleteUserVpcAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserVpcAuthorizationWithOptions(request, runtime);
  }

  /**
   * Deletes an idle built-in authoritative zone.
   * 
   * @remarks
   * #### Precautions
   * If a domain name effective scope is configured for a built-in authoritative zone, you must dissociate the zone from the domain name effective scope before deleting it.
   * 
   * @param request - DeleteZoneRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteZoneResponse
   */
  async deleteZoneWithOptions(request: $_model.DeleteZoneRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteZoneResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteZone",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteZoneResponse>(await this.callApi(params, req, runtime), new $_model.DeleteZoneResponse({}));
  }

  /**
   * Deletes an idle built-in authoritative zone.
   * 
   * @remarks
   * #### Precautions
   * If a domain name effective scope is configured for a built-in authoritative zone, you must dissociate the zone from the domain name effective scope before deleting it.
   * 
   * @param request - DeleteZoneRequest
   * @returns DeleteZoneResponse
   */
  async deleteZone(request: $_model.DeleteZoneRequest): Promise<$_model.DeleteZoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteZoneWithOptions(request, runtime);
  }

  /**
   * Deletes a DNS record based on the record ID.
   * 
   * @remarks
   * #### **Precautions**
   * Deleted records cannot be recovered. Proceed with caution.
   * 
   * @param request - DeleteZoneRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteZoneRecordResponse
   */
  async deleteZoneRecordWithOptions(request: $_model.DeleteZoneRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteZoneRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteZoneRecord",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteZoneRecordResponse>(await this.callApi(params, req, runtime), new $_model.DeleteZoneRecordResponse({}));
  }

  /**
   * Deletes a DNS record based on the record ID.
   * 
   * @remarks
   * #### **Precautions**
   * Deleted records cannot be recovered. Proceed with caution.
   * 
   * @param request - DeleteZoneRecordRequest
   * @returns DeleteZoneRecordResponse
   */
  async deleteZoneRecord(request: $_model.DeleteZoneRecordRequest): Promise<$_model.DeleteZoneRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteZoneRecordWithOptions(request, runtime);
  }

  /**
   * Queries the operation logs for internal DNS resolution. The operation logs record operations on built-in authoritative zones, cache management, forwarding management, service addresses, and DNS record queries. You can perform fuzzy searches by using keywords such as actions and content.
   * 
   * @remarks
   * #### **Limits**
   * The time limit for querying internal DNS operation logs is 6 months.
   * 
   * @param request - DescribeChangeLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeChangeLogsResponse
   */
  async describeChangeLogsWithOptions(request: $_model.DescribeChangeLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeChangeLogsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.entityType)) {
      query["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeChangeLogs",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeChangeLogsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeChangeLogsResponse({}));
  }

  /**
   * Queries the operation logs for internal DNS resolution. The operation logs record operations on built-in authoritative zones, cache management, forwarding management, service addresses, and DNS record queries. You can perform fuzzy searches by using keywords such as actions and content.
   * 
   * @remarks
   * #### **Limits**
   * The time limit for querying internal DNS operation logs is 6 months.
   * 
   * @param request - DescribeChangeLogsRequest
   * @returns DescribeChangeLogsResponse
   */
  async describeChangeLogs(request: $_model.DescribeChangeLogsRequest): Promise<$_model.DescribeChangeLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeChangeLogsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a custom line.
   * 
   * @param request - DescribeCustomLineInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomLineInfoResponse
   */
  async describeCustomLineInfoWithOptions(request: $_model.DescribeCustomLineInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomLineInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lineId)) {
      query["LineId"] = request.lineId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomLineInfo",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomLineInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomLineInfoResponse({}));
  }

  /**
   * Queries the details of a custom line.
   * 
   * @param request - DescribeCustomLineInfoRequest
   * @returns DescribeCustomLineInfoResponse
   */
  async describeCustomLineInfo(request: $_model.DescribeCustomLineInfoRequest): Promise<$_model.DescribeCustomLineInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomLineInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of custom lines.
   * 
   * @param request - DescribeCustomLinesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomLinesResponse
   */
  async describeCustomLinesWithOptions(request: $_model.DescribeCustomLinesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomLinesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomLines",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomLinesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomLinesResponse({}));
  }

  /**
   * Queries the list of custom lines.
   * 
   * @param request - DescribeCustomLinesRequest
   * @returns DescribeCustomLinesResponse
   */
  async describeCustomLines(request: $_model.DescribeCustomLinesRequest): Promise<$_model.DescribeCustomLinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomLinesWithOptions(request, runtime);
  }

  /**
   * Retrieves the inbound endpoint.
   * 
   * @remarks
   * Retrieves the inbound endpoint.
   * 
   * @param request - DescribeInboundEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInboundEndpointResponse
   */
  async describeInboundEndpointWithOptions(request: $_model.DescribeInboundEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInboundEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInboundEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInboundEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInboundEndpointResponse({}));
  }

  /**
   * Retrieves the inbound endpoint.
   * 
   * @remarks
   * Retrieves the inbound endpoint.
   * 
   * @param request - DescribeInboundEndpointRequest
   * @returns DescribeInboundEndpointResponse
   */
  async describeInboundEndpoint(request: $_model.DescribeInboundEndpointRequest): Promise<$_model.DescribeInboundEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInboundEndpointWithOptions(request, runtime);
  }

  /**
   * Queries the list of inbound endpoints.
   * 
   * @remarks
   * Queries the list of inbound endpoints.
   * 
   * @param request - DescribeInboundEndpointsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInboundEndpointsResponse
   */
  async describeInboundEndpointsWithOptions(request: $_model.DescribeInboundEndpointsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInboundEndpointsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInboundEndpoints",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInboundEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInboundEndpointsResponse({}));
  }

  /**
   * Queries the list of inbound endpoints.
   * 
   * @remarks
   * Queries the list of inbound endpoints.
   * 
   * @param request - DescribeInboundEndpointsRequest
   * @returns DescribeInboundEndpointsResponse
   */
  async describeInboundEndpoints(request: $_model.DescribeInboundEndpointsRequest): Promise<$_model.DescribeInboundEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInboundEndpointsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of VPCs that the user can analyze.
   * 
   * @remarks
   * This API operation has low performance and is not recommended. Use DescribeZones to retrieve the list of zones. To retrieve the details of associated VPCs, call DescribeZoneInfo based on the zone ID.
   * 
   * @param request - DescribeIntranetUserCanAnalysisVpcsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIntranetUserCanAnalysisVpcsResponse
   */
  async describeIntranetUserCanAnalysisVpcsWithOptions(request: $_model.DescribeIntranetUserCanAnalysisVpcsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIntranetUserCanAnalysisVpcsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkType)) {
      query["NetworkType"] = request.networkType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryTreeLevel)) {
      query["QueryTreeLevel"] = request.queryTreeLevel;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vpcOwner)) {
      query["VpcOwner"] = request.vpcOwner;
    }

    if (!$dara.isNull(request.vpcType)) {
      query["VpcType"] = request.vpcType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIntranetUserCanAnalysisVpcs",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIntranetUserCanAnalysisVpcsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIntranetUserCanAnalysisVpcsResponse({}));
  }

  /**
   * Retrieves the list of VPCs that the user can analyze.
   * 
   * @remarks
   * This API operation has low performance and is not recommended. Use DescribeZones to retrieve the list of zones. To retrieve the details of associated VPCs, call DescribeZoneInfo based on the zone ID.
   * 
   * @param request - DescribeIntranetUserCanAnalysisVpcsRequest
   * @returns DescribeIntranetUserCanAnalysisVpcsResponse
   */
  async describeIntranetUserCanAnalysisVpcs(request: $_model.DescribeIntranetUserCanAnalysisVpcsRequest): Promise<$_model.DescribeIntranetUserCanAnalysisVpcsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeIntranetUserCanAnalysisVpcsWithOptions(request, runtime);
  }

  /**
   * Queries the global overview of DNS resolution statistics for Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only label information of zone resources can be queried.
   * - This operation can be invoked only by customers who are added to a whitelist. To use this operation, contact your account manager or submit a ticket to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsGlobalOverviewRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePvtzStatisticsGlobalOverviewResponse
   */
  async describePvtzStatisticsGlobalOverviewWithOptions(request: $_model.DescribePvtzStatisticsGlobalOverviewRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePvtzStatisticsGlobalOverviewResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkParams)) {
      query["NetworkParams"] = request.networkParams;
    }

    if (!$dara.isNull(request.overviewPeriod)) {
      query["OverviewPeriod"] = request.overviewPeriod;
    }

    if (!$dara.isNull(request.serverRegion)) {
      query["ServerRegion"] = request.serverRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePvtzStatisticsGlobalOverview",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePvtzStatisticsGlobalOverviewResponse>(await this.callApi(params, req, runtime), new $_model.DescribePvtzStatisticsGlobalOverviewResponse({}));
  }

  /**
   * Queries the global overview of DNS resolution statistics for Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only label information of zone resources can be queried.
   * - This operation can be invoked only by customers who are added to a whitelist. To use this operation, contact your account manager or submit a ticket to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsGlobalOverviewRequest
   * @returns DescribePvtzStatisticsGlobalOverviewResponse
   */
  async describePvtzStatisticsGlobalOverview(request: $_model.DescribePvtzStatisticsGlobalOverviewRequest): Promise<$_model.DescribePvtzStatisticsGlobalOverviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePvtzStatisticsGlobalOverviewWithOptions(request, runtime);
  }

  /**
   * Queries the trends of PrivateZone resolution statistics.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only the tag information of zone resources can be queried.
   * - This operation is available only to customers who have been added to the whitelist. To use this operation, contact your Alibaba Cloud account manager or submit a ticket to apply for whitelist access.
   * 
   * @param request - DescribePvtzStatisticsHistoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePvtzStatisticsHistoryResponse
   */
  async describePvtzStatisticsHistoryWithOptions(request: $_model.DescribePvtzStatisticsHistoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePvtzStatisticsHistoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.module)) {
      query["Module"] = request.module;
    }

    if (!$dara.isNull(request.networkParams)) {
      query["NetworkParams"] = request.networkParams;
    }

    if (!$dara.isNull(request.rcode)) {
      query["Rcode"] = request.rcode;
    }

    if (!$dara.isNull(request.serverRegion)) {
      query["ServerRegion"] = request.serverRegion;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    if (!$dara.isNull(request.statisticalType)) {
      query["StatisticalType"] = request.statisticalType;
    }

    if (!$dara.isNull(request.zoneName)) {
      query["ZoneName"] = request.zoneName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePvtzStatisticsHistory",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePvtzStatisticsHistoryResponse>(await this.callApi(params, req, runtime), new $_model.DescribePvtzStatisticsHistoryResponse({}));
  }

  /**
   * Queries the trends of PrivateZone resolution statistics.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only the tag information of zone resources can be queried.
   * - This operation is available only to customers who have been added to the whitelist. To use this operation, contact your Alibaba Cloud account manager or submit a ticket to apply for whitelist access.
   * 
   * @param request - DescribePvtzStatisticsHistoryRequest
   * @returns DescribePvtzStatisticsHistoryResponse
   */
  async describePvtzStatisticsHistory(request: $_model.DescribePvtzStatisticsHistoryRequest): Promise<$_model.DescribePvtzStatisticsHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePvtzStatisticsHistoryWithOptions(request, runtime);
  }

  /**
   * Queries the summary list of Alibaba Cloud DNS PrivateZone parse statistics information.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only label information of Zone resources can be queried.
   * - This operation can be invoked only by customers who have been added to the whitelist. To use this operation, contact your account manager or [submit a ticket](~~recent~~) to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePvtzStatisticsSummaryResponse
   */
  async describePvtzStatisticsSummaryWithOptions(request: $_model.DescribePvtzStatisticsSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePvtzStatisticsSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.growType)) {
      query["GrowType"] = request.growType;
    }

    if (!$dara.isNull(request.module)) {
      query["Module"] = request.module;
    }

    if (!$dara.isNull(request.networkParams)) {
      query["NetworkParams"] = request.networkParams;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.rcode)) {
      query["Rcode"] = request.rcode;
    }

    if (!$dara.isNull(request.serverRegion)) {
      query["ServerRegion"] = request.serverRegion;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    if (!$dara.isNull(request.statisticalType)) {
      query["StatisticalType"] = request.statisticalType;
    }

    if (!$dara.isNull(request.zoneName)) {
      query["ZoneName"] = request.zoneName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePvtzStatisticsSummary",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePvtzStatisticsSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescribePvtzStatisticsSummaryResponse({}));
  }

  /**
   * Queries the summary list of Alibaba Cloud DNS PrivateZone parse statistics information.
   * 
   * @remarks
   * #### **Limits**
   * - Currently, only label information of Zone resources can be queried.
   * - This operation can be invoked only by customers who have been added to the whitelist. To use this operation, contact your account manager or [submit a ticket](~~recent~~) to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsSummaryRequest
   * @returns DescribePvtzStatisticsSummaryResponse
   */
  async describePvtzStatisticsSummary(request: $_model.DescribePvtzStatisticsSummaryRequest): Promise<$_model.DescribePvtzStatisticsSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePvtzStatisticsSummaryWithOptions(request, runtime);
  }

  /**
   * Queries the overview of DNS parse statistics information at the zone dimension for Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * - This API operation has low performance. Use DescribeZones to obtain the zone list instead. To obtain the details of attached VPCs, invoke DescribeZoneInfo with the corresponding zoneId.
   * - This API operation is available only to customers who have been added to the whitelist. To use this operation, contact your account manager or submit a ticket to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsZoneOverviewRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePvtzStatisticsZoneOverviewResponse
   */
  async describePvtzStatisticsZoneOverviewWithOptions(request: $_model.DescribePvtzStatisticsZoneOverviewRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePvtzStatisticsZoneOverviewResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      query["AcceptLanguage"] = request.acceptLanguage;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.module)) {
      query["Module"] = request.module;
    }

    if (!$dara.isNull(request.networkParams)) {
      query["NetworkParams"] = request.networkParams;
    }

    if (!$dara.isNull(request.overviewPeriod)) {
      query["OverviewPeriod"] = request.overviewPeriod;
    }

    if (!$dara.isNull(request.serverRegion)) {
      query["ServerRegion"] = request.serverRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePvtzStatisticsZoneOverview",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePvtzStatisticsZoneOverviewResponse>(await this.callApi(params, req, runtime), new $_model.DescribePvtzStatisticsZoneOverviewResponse({}));
  }

  /**
   * Queries the overview of DNS parse statistics information at the zone dimension for Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * - This API operation has low performance. Use DescribeZones to obtain the zone list instead. To obtain the details of attached VPCs, invoke DescribeZoneInfo with the corresponding zoneId.
   * - This API operation is available only to customers who have been added to the whitelist. To use this operation, contact your account manager or submit a ticket to request whitelist access permissions.
   * 
   * @param request - DescribePvtzStatisticsZoneOverviewRequest
   * @returns DescribePvtzStatisticsZoneOverviewResponse
   */
  async describePvtzStatisticsZoneOverview(request: $_model.DescribePvtzStatisticsZoneOverviewRequest): Promise<$_model.DescribePvtzStatisticsZoneOverviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePvtzStatisticsZoneOverviewWithOptions(request, runtime);
  }

  /**
   * Queries the list of available regions for selection, which can be filtered by scenario, VPC type, and other conditions.
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      query["AcceptLanguage"] = request.acceptLanguage;
    }

    if (!$dara.isNull(request.authorizedUserId)) {
      query["AuthorizedUserId"] = request.authorizedUserId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.scene)) {
      query["Scene"] = request.scene;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.vpcType)) {
      query["VpcType"] = request.vpcType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the list of available regions for selection, which can be filtered by scenario, VPC type, and other conditions.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeRequestGraph to perform a conditional query on request volume details based on conditions such as the time range.
   * 
   * @param request - DescribeRequestGraphRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRequestGraphResponse
   */
  async describeRequestGraphWithOptions(request: $_model.DescribeRequestGraphRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRequestGraphResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizId)) {
      query["BizId"] = request.bizId;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRequestGraph",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRequestGraphResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRequestGraphResponse({}));
  }

  /**
   * Invokes DescribeRequestGraph to perform a conditional query on request volume details based on conditions such as the time range.
   * 
   * @param request - DescribeRequestGraphRequest
   * @returns DescribeRequestGraphResponse
   */
  async describeRequestGraph(request: $_model.DescribeRequestGraphRequest): Promise<$_model.DescribeRequestGraphResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRequestGraphWithOptions(request, runtime);
  }

  /**
   * Call DescribeResolverAvailableZones to retrieve a list of available zones.
   * 
   * @param request - DescribeResolverAvailableZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResolverAvailableZonesResponse
   */
  async describeResolverAvailableZonesWithOptions(request: $_model.DescribeResolverAvailableZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResolverAvailableZonesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.azId)) {
      query["AzId"] = request.azId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.resolverRegionId)) {
      query["ResolverRegionId"] = request.resolverRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResolverAvailableZones",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResolverAvailableZonesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResolverAvailableZonesResponse({}));
  }

  /**
   * Call DescribeResolverAvailableZones to retrieve a list of available zones.
   * 
   * @param request - DescribeResolverAvailableZonesRequest
   * @returns DescribeResolverAvailableZonesResponse
   */
  async describeResolverAvailableZones(request: $_model.DescribeResolverAvailableZonesRequest): Promise<$_model.DescribeResolverAvailableZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResolverAvailableZonesWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an endpoint based on the endpoint ID.
   * 
   * @param request - DescribeResolverEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResolverEndpointResponse
   */
  async describeResolverEndpointWithOptions(request: $_model.DescribeResolverEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResolverEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResolverEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResolverEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResolverEndpointResponse({}));
  }

  /**
   * Retrieves the details of an endpoint based on the endpoint ID.
   * 
   * @param request - DescribeResolverEndpointRequest
   * @returns DescribeResolverEndpointResponse
   */
  async describeResolverEndpoint(request: $_model.DescribeResolverEndpointRequest): Promise<$_model.DescribeResolverEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResolverEndpointWithOptions(request, runtime);
  }

  /**
   * Queries a list of endpoints.
   * 
   * @param request - DescribeResolverEndpointsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResolverEndpointsResponse
   */
  async describeResolverEndpointsWithOptions(request: $_model.DescribeResolverEndpointsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResolverEndpointsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.vpcRegionId)) {
      query["VpcRegionId"] = request.vpcRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResolverEndpoints",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResolverEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResolverEndpointsResponse({}));
  }

  /**
   * Queries a list of endpoints.
   * 
   * @param request - DescribeResolverEndpointsRequest
   * @returns DescribeResolverEndpointsResponse
   */
  async describeResolverEndpoints(request: $_model.DescribeResolverEndpointsRequest): Promise<$_model.DescribeResolverEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResolverEndpointsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a forwarding rule by forwarding rule ID.
   * 
   * @param request - DescribeResolverRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResolverRuleResponse
   */
  async describeResolverRuleWithOptions(request: $_model.DescribeResolverRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResolverRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResolverRule",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResolverRuleResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResolverRuleResponse({}));
  }

  /**
   * Queries the details of a forwarding rule by forwarding rule ID.
   * 
   * @param request - DescribeResolverRuleRequest
   * @returns DescribeResolverRuleResponse
   */
  async describeResolverRule(request: $_model.DescribeResolverRuleRequest): Promise<$_model.DescribeResolverRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResolverRuleWithOptions(request, runtime);
  }

  /**
   * Queries a list of forwarding rules.
   * 
   * @param request - DescribeResolverRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResolverRulesResponse
   */
  async describeResolverRulesWithOptions(request: $_model.DescribeResolverRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResolverRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.needDetailAttributes)) {
      query["NeedDetailAttributes"] = request.needDetailAttributes;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResolverRules",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResolverRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResolverRulesResponse({}));
  }

  /**
   * Queries a list of forwarding rules.
   * 
   * @param request - DescribeResolverRulesRequest
   * @returns DescribeResolverRulesResponse
   */
  async describeResolverRules(request: $_model.DescribeResolverRulesRequest): Promise<$_model.DescribeResolverRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResolverRulesWithOptions(request, runtime);
  }

  /**
   * Call the DescribeStatisticSummary operation to retrieve a summary of yesterday\\"s request volume. This summary includes the top three zones and top three VPCs ranked by request volume.
   * 
   * @param request - DescribeStatisticSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStatisticSummaryResponse
   */
  async describeStatisticSummaryWithOptions(request: $_model.DescribeStatisticSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStatisticSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStatisticSummary",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStatisticSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStatisticSummaryResponse({}));
  }

  /**
   * Call the DescribeStatisticSummary operation to retrieve a summary of yesterday\\"s request volume. This summary includes the top three zones and top three VPCs ranked by request volume.
   * 
   * @param request - DescribeStatisticSummaryRequest
   * @returns DescribeStatisticSummaryResponse
   */
  async describeStatisticSummary(request: $_model.DescribeStatisticSummaryRequest): Promise<$_model.DescribeStatisticSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStatisticSummaryWithOptions(request, runtime);
  }

  /**
   * Call DescribeSyncEcsHostTask to retrieve the details of a hostname sync task based on a zone ID.
   * 
   * @param request - DescribeSyncEcsHostTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSyncEcsHostTaskResponse
   */
  async describeSyncEcsHostTaskWithOptions(request: $_model.DescribeSyncEcsHostTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSyncEcsHostTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSyncEcsHostTask",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSyncEcsHostTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSyncEcsHostTaskResponse({}));
  }

  /**
   * Call DescribeSyncEcsHostTask to retrieve the details of a hostname sync task based on a zone ID.
   * 
   * @param request - DescribeSyncEcsHostTaskRequest
   * @returns DescribeSyncEcsHostTaskResponse
   */
  async describeSyncEcsHostTask(request: $_model.DescribeSyncEcsHostTaskRequest): Promise<$_model.DescribeSyncEcsHostTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSyncEcsHostTaskWithOptions(request, runtime);
  }

  /**
   * Queries the tags that are added to resources in PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * You can query tags for zone resources only.
   * 
   * @param request - DescribeTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTagsResponse
   */
  async describeTagsWithOptions(request: $_model.DescribeTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTags",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTagsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTagsResponse({}));
  }

  /**
   * Queries the tags that are added to resources in PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * You can query tags for zone resources only.
   * 
   * @param request - DescribeTagsRequest
   * @returns DescribeTagsResponse
   */
  async describeTags(request: $_model.DescribeTagsRequest): Promise<$_model.DescribeTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTagsWithOptions(request, runtime);
  }

  /**
   * Queries the service status of the current user, which indicates whether the service is activated or has overdue payments.
   * 
   * @param request - DescribeUserServiceStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserServiceStatusResponse
   */
  async describeUserServiceStatusWithOptions(request: $_model.DescribeUserServiceStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserServiceStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserServiceStatus",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserServiceStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserServiceStatusResponse({}));
  }

  /**
   * Queries the service status of the current user, which indicates whether the service is activated or has overdue payments.
   * 
   * @param request - DescribeUserServiceStatusRequest
   * @returns DescribeUserServiceStatusResponse
   */
  async describeUserServiceStatus(request: $_model.DescribeUserServiceStatusRequest): Promise<$_model.DescribeUserServiceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserServiceStatusWithOptions(request, runtime);
  }

  /**
   * Queries the cross-account authorizations.
   * 
   * @param request - DescribeUserVpcAuthorizationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserVpcAuthorizationsResponse
   */
  async describeUserVpcAuthorizationsWithOptions(request: $_model.DescribeUserVpcAuthorizationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserVpcAuthorizationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.authorizedUserId)) {
      query["AuthorizedUserId"] = request.authorizedUserId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserVpcAuthorizations",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserVpcAuthorizationsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserVpcAuthorizationsResponse({}));
  }

  /**
   * Queries the cross-account authorizations.
   * 
   * @param request - DescribeUserVpcAuthorizationsRequest
   * @returns DescribeUserVpcAuthorizationsResponse
   */
  async describeUserVpcAuthorizations(request: $_model.DescribeUserVpcAuthorizationsRequest): Promise<$_model.DescribeUserVpcAuthorizationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserVpcAuthorizationsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified built-in authoritative zone, including the list of VPCs associated with the zone.
   * 
   * @param request - DescribeZoneInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZoneInfoResponse
   */
  async describeZoneInfoWithOptions(request: $_model.DescribeZoneInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZoneInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZoneInfo",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZoneInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZoneInfoResponse({}));
  }

  /**
   * Queries the details of a specified built-in authoritative zone, including the list of VPCs associated with the zone.
   * 
   * @param request - DescribeZoneInfoRequest
   * @returns DescribeZoneInfoResponse
   */
  async describeZoneInfo(request: $_model.DescribeZoneInfoRequest): Promise<$_model.DescribeZoneInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZoneInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of a DNS record.
   * 
   * @param request - DescribeZoneRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZoneRecordResponse
   */
  async describeZoneRecordWithOptions(request: $_model.DescribeZoneRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZoneRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZoneRecord",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZoneRecordResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZoneRecordResponse({}));
  }

  /**
   * Queries the details of a DNS record.
   * 
   * @param request - DescribeZoneRecordRequest
   * @returns DescribeZoneRecordResponse
   */
  async describeZoneRecord(request: $_model.DescribeZoneRecordRequest): Promise<$_model.DescribeZoneRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZoneRecordWithOptions(request, runtime);
  }

  /**
   * Queries the DNS records.
   * 
   * @param request - DescribeZoneRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZoneRecordsResponse
   */
  async describeZoneRecordsWithOptions(request: $_model.DescribeZoneRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZoneRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchMode)) {
      query["SearchMode"] = request.searchMode;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZoneRecords",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZoneRecordsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZoneRecordsResponse({}));
  }

  /**
   * Queries the DNS records.
   * 
   * @param request - DescribeZoneRecordsRequest
   * @returns DescribeZoneRecordsResponse
   */
  async describeZoneRecords(request: $_model.DescribeZoneRecordsRequest): Promise<$_model.DescribeZoneRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZoneRecordsWithOptions(request, runtime);
  }

  /**
   * Call the DescribeZoneVpcTree operation to query the zones and the Virtual Private Clouds (VPCs) attached to them in your account.
   * 
   * @remarks
   * This operation is not recommended due to low performance. To retrieve a list of zones, call DescribeZones. To retrieve the details of attached VPCs, call DescribeZoneInfo with the zone ID.
   * 
   * @param request - DescribeZoneVpcTreeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZoneVpcTreeResponse
   */
  async describeZoneVpcTreeWithOptions(request: $_model.DescribeZoneVpcTreeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZoneVpcTreeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZoneVpcTree",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZoneVpcTreeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZoneVpcTreeResponse({}));
  }

  /**
   * Call the DescribeZoneVpcTree operation to query the zones and the Virtual Private Clouds (VPCs) attached to them in your account.
   * 
   * @remarks
   * This operation is not recommended due to low performance. To retrieve a list of zones, call DescribeZones. To retrieve the details of attached VPCs, call DescribeZoneInfo with the zone ID.
   * 
   * @param request - DescribeZoneVpcTreeRequest
   * @returns DescribeZoneVpcTreeResponse
   */
  async describeZoneVpcTree(request: $_model.DescribeZoneVpcTreeRequest): Promise<$_model.DescribeZoneVpcTreeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZoneVpcTreeWithOptions(request, runtime);
  }

  /**
   * Queries the zones of the current user.
   * 
   * @param request - DescribeZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZonesResponse
   */
  async describeZonesWithOptions(request: $_model.DescribeZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZonesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryRegionId)) {
      query["QueryRegionId"] = request.queryRegionId;
    }

    if (!$dara.isNull(request.queryVpcId)) {
      query["QueryVpcId"] = request.queryVpcId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceTag)) {
      query["ResourceTag"] = request.resourceTag;
    }

    if (!$dara.isNull(request.searchMode)) {
      query["SearchMode"] = request.searchMode;
    }

    if (!$dara.isNull(request.zoneTag)) {
      query["ZoneTag"] = request.zoneTag;
    }

    if (!$dara.isNull(request.zoneType)) {
      query["ZoneType"] = request.zoneType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZones",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZonesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZonesResponse({}));
  }

  /**
   * Queries the zones of the current user.
   * 
   * @param request - DescribeZonesRequest
   * @returns DescribeZonesResponse
   */
  async describeZones(request: $_model.DescribeZonesRequest): Promise<$_model.DescribeZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZonesWithOptions(request, runtime);
  }

  /**
   * Queries the tags that are added to resources in Private Zone.
   * 
   * @remarks
   * #### **Limits**
   * This operation queries tags for zone resources only.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2018-01-01",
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
   * Queries the tags that are added to resources in Private Zone.
   * 
   * @remarks
   * #### **Limits**
   * This operation queries tags for zone resources only.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * You can call the MoveResourceGroup operation to move a resource to a different resource group.
   * 
   * @remarks
   * #### Conditions
   * This operation can be used to change the resource group of only zone-specific resources.
   * 
   * @param request - MoveResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroupWithOptions(request: $_model.MoveResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.newResourceGroupId)) {
      query["NewResourceGroupId"] = request.newResourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveResourceGroup",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.MoveResourceGroupResponse({}));
  }

  /**
   * You can call the MoveResourceGroup operation to move a resource to a different resource group.
   * 
   * @remarks
   * #### Conditions
   * This operation can be used to change the resource group of only zone-specific resources.
   * 
   * @param request - MoveResourceGroupRequest
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroup(request: $_model.MoveResourceGroupRequest): Promise<$_model.MoveResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveResourceGroupWithOptions(request, runtime);
  }

  /**
   * Searches for custom lines.
   * 
   * @param request - SearchCustomLinesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchCustomLinesResponse
   */
  async searchCustomLinesWithOptions(request: $_model.SearchCustomLinesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchCustomLinesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.createTimestampEnd)) {
      query["CreateTimestampEnd"] = request.createTimestampEnd;
    }

    if (!$dara.isNull(request.createTimestampStart)) {
      query["CreateTimestampStart"] = request.createTimestampStart;
    }

    if (!$dara.isNull(request.creator)) {
      query["Creator"] = request.creator;
    }

    if (!$dara.isNull(request.ipv4)) {
      query["Ipv4"] = request.ipv4;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.updateTimestampEnd)) {
      query["UpdateTimestampEnd"] = request.updateTimestampEnd;
    }

    if (!$dara.isNull(request.updateTimestampStart)) {
      query["UpdateTimestampStart"] = request.updateTimestampStart;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchCustomLines",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchCustomLinesResponse>(await this.callApi(params, req, runtime), new $_model.SearchCustomLinesResponse({}));
  }

  /**
   * Searches for custom lines.
   * 
   * @param request - SearchCustomLinesRequest
   * @returns SearchCustomLinesResponse
   */
  async searchCustomLines(request: $_model.SearchCustomLinesRequest): Promise<$_model.SearchCustomLinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchCustomLinesWithOptions(request, runtime);
  }

  /**
   * Sets the recursive resolution proxy for subdomains.
   * 
   * @param request - SetProxyPatternRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetProxyPatternResponse
   */
  async setProxyPatternWithOptions(request: $_model.SetProxyPatternRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetProxyPatternResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.proxyPattern)) {
      query["ProxyPattern"] = request.proxyPattern;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetProxyPattern",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetProxyPatternResponse>(await this.callApi(params, req, runtime), new $_model.SetProxyPatternResponse({}));
  }

  /**
   * Sets the recursive resolution proxy for subdomains.
   * 
   * @param request - SetProxyPatternRequest
   * @returns SetProxyPatternResponse
   */
  async setProxyPattern(request: $_model.SetProxyPatternRequest): Promise<$_model.SetProxyPatternResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setProxyPatternWithOptions(request, runtime);
  }

  /**
   * Sets the weight enablement status.
   * 
   * @remarks
   * #### Precautions
   * You must dissociate a built-in authoritative domain name from its effective domain name scope before you can delete it.
   * 
   * @param request - SetZoneLbaStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetZoneLbaStatusResponse
   */
  async setZoneLbaStatusWithOptions(request: $_model.SetZoneLbaStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetZoneLbaStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.line)) {
      query["Line"] = request.line;
    }

    if (!$dara.isNull(request.open)) {
      query["Open"] = request.open;
    }

    if (!$dara.isNull(request.rr)) {
      query["Rr"] = request.rr;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetZoneLbaStatus",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetZoneLbaStatusResponse>(await this.callApi(params, req, runtime), new $_model.SetZoneLbaStatusResponse({}));
  }

  /**
   * Sets the weight enablement status.
   * 
   * @remarks
   * #### Precautions
   * You must dissociate a built-in authoritative domain name from its effective domain name scope before you can delete it.
   * 
   * @param request - SetZoneLbaStatusRequest
   * @returns SetZoneLbaStatusResponse
   */
  async setZoneLbaStatus(request: $_model.SetZoneLbaStatusRequest): Promise<$_model.SetZoneLbaStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setZoneLbaStatusWithOptions(request, runtime);
  }

  /**
   * You can call SetZoneRecordStatus to set the status of a DNS record for a zone. This enables or pauses DNS resolution.
   * 
   * @param request - SetZoneRecordStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetZoneRecordStatusResponse
   */
  async setZoneRecordStatusWithOptions(request: $_model.SetZoneRecordStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetZoneRecordStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetZoneRecordStatus",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetZoneRecordStatusResponse>(await this.callApi(params, req, runtime), new $_model.SetZoneRecordStatusResponse({}));
  }

  /**
   * You can call SetZoneRecordStatus to set the status of a DNS record for a zone. This enables or pauses DNS resolution.
   * 
   * @param request - SetZoneRecordStatusRequest
   * @returns SetZoneRecordStatusResponse
   */
  async setZoneRecordStatus(request: $_model.SetZoneRecordStatusRequest): Promise<$_model.SetZoneRecordStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setZoneRecordStatusWithOptions(request, runtime);
  }

  /**
   * You can call the TagResources operation to add or modify tags for one or more zones in a batch.
   * 
   * @remarks
   * ##### Limits
   * You can add tags only to zone resources.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.overWrite)) {
      query["OverWrite"] = request.overWrite;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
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
      version: "2018-01-01",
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
   * You can call the TagResources operation to add or modify tags for one or more zones in a batch.
   * 
   * @remarks
   * ##### Limits
   * You can add tags only to zone resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * You can call the UntagResources operation to remove tags from one or more zones in PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * You can remove tags only from zone resources.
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

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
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
      version: "2018-01-01",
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
   * You can call the UntagResources operation to remove tags from one or more zones in PrivateZone.
   * 
   * @remarks
   * #### **Limits**
   * You can remove tags only from zone resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Updates a custom line.
   * 
   * @param request - UpdateCustomLineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCustomLineResponse
   */
  async updateCustomLineWithOptions(request: $_model.UpdateCustomLineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCustomLineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dnsCategory)) {
      query["DnsCategory"] = request.dnsCategory;
    }

    if (!$dara.isNull(request.ipv4s)) {
      query["Ipv4s"] = request.ipv4s;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.lineId)) {
      query["LineId"] = request.lineId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCustomLine",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCustomLineResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCustomLineResponse({}));
  }

  /**
   * Updates a custom line.
   * 
   * @param request - UpdateCustomLineRequest
   * @returns UpdateCustomLineResponse
   */
  async updateCustomLine(request: $_model.UpdateCustomLineRequest): Promise<$_model.UpdateCustomLineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateCustomLineWithOptions(request, runtime);
  }

  /**
   * Modifies an inbound endpoint.
   * 
   * @remarks
   * #### **Precautions**
   * Modifying DNS records for regular zone domain names takes effect only after the TTL expires. Modifying DNS records for accelerated zone domain names takes effect immediately and is not affected by the TTL value.
   * 
   * @param request - UpdateInboundEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateInboundEndpointResponse
   */
  async updateInboundEndpointWithOptions(request: $_model.UpdateInboundEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateInboundEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.ipConfig)) {
      query["IpConfig"] = request.ipConfig;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateInboundEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateInboundEndpointResponse>(await this.callApi(params, req, runtime), new $_model.UpdateInboundEndpointResponse({}));
  }

  /**
   * Modifies an inbound endpoint.
   * 
   * @remarks
   * #### **Precautions**
   * Modifying DNS records for regular zone domain names takes effect only after the TTL expires. Modifying DNS records for accelerated zone domain names takes effect immediately and is not affected by the TTL value.
   * 
   * @param request - UpdateInboundEndpointRequest
   * @returns UpdateInboundEndpointResponse
   */
  async updateInboundEndpoint(request: $_model.UpdateInboundEndpointRequest): Promise<$_model.UpdateInboundEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateInboundEndpointWithOptions(request, runtime);
  }

  /**
   * Updates the global alert configuration for private DNS resolution.
   * 
   * @param tmpReq - UpdatePvtzGlobalAlertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePvtzGlobalAlertResponse
   */
  async updatePvtzGlobalAlertWithOptions(tmpReq: $_model.UpdatePvtzGlobalAlertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePvtzGlobalAlertResponse> {
    tmpReq.validate();
    let request = new $_model.UpdatePvtzGlobalAlertShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertConfig)) {
      request.alertConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertConfig, "AlertConfig", "json");
    }

    if (!$dara.isNull(tmpReq.alertGroup)) {
      request.alertGroupShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertGroup, "AlertGroup", "json");
    }

    let query = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      query["AcceptLanguage"] = request.acceptLanguage;
    }

    if (!$dara.isNull(request.alertConfigShrink)) {
      query["AlertConfig"] = request.alertConfigShrink;
    }

    if (!$dara.isNull(request.alertGroupShrink)) {
      query["AlertGroup"] = request.alertGroupShrink;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePvtzGlobalAlert",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePvtzGlobalAlertResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePvtzGlobalAlertResponse({}));
  }

  /**
   * Updates the global alert configuration for private DNS resolution.
   * 
   * @param request - UpdatePvtzGlobalAlertRequest
   * @returns UpdatePvtzGlobalAlertResponse
   */
  async updatePvtzGlobalAlert(request: $_model.UpdatePvtzGlobalAlertRequest): Promise<$_model.UpdatePvtzGlobalAlertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePvtzGlobalAlertWithOptions(request, runtime);
  }

  /**
   * Updates the remark of a DNS record based on the DNS record ID.
   * 
   * @param request - UpdateRecordRemarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRecordRemarkResponse
   */
  async updateRecordRemarkWithOptions(request: $_model.UpdateRecordRemarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRecordRemarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRecordRemark",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRecordRemarkResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRecordRemarkResponse({}));
  }

  /**
   * Updates the remark of a DNS record based on the DNS record ID.
   * 
   * @param request - UpdateRecordRemarkRequest
   * @returns UpdateRecordRemarkResponse
   */
  async updateRecordRemark(request: $_model.UpdateRecordRemarkRequest): Promise<$_model.UpdateRecordRemarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRecordRemarkWithOptions(request, runtime);
  }

  /**
   * Updates an endpoint.
   * 
   * @param request - UpdateResolverEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResolverEndpointResponse
   */
  async updateResolverEndpointWithOptions(request: $_model.UpdateResolverEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResolverEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.ipConfig)) {
      query["IpConfig"] = request.ipConfig;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResolverEndpoint",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResolverEndpointResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResolverEndpointResponse({}));
  }

  /**
   * Updates an endpoint.
   * 
   * @param request - UpdateResolverEndpointRequest
   * @returns UpdateResolverEndpointResponse
   */
  async updateResolverEndpoint(request: $_model.UpdateResolverEndpointRequest): Promise<$_model.UpdateResolverEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateResolverEndpointWithOptions(request, runtime);
  }

  /**
   * Modifies a forwarding rule.
   * 
   * @param request - UpdateResolverRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResolverRuleResponse
   */
  async updateResolverRuleWithOptions(request: $_model.UpdateResolverRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResolverRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    if (!$dara.isNull(request.forwardIp)) {
      query["ForwardIp"] = request.forwardIp;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.priorityForwardConfigs)) {
      query["PriorityForwardConfigs"] = request.priorityForwardConfigs;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResolverRule",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResolverRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResolverRuleResponse({}));
  }

  /**
   * Modifies a forwarding rule.
   * 
   * @param request - UpdateResolverRuleRequest
   * @returns UpdateResolverRuleResponse
   */
  async updateResolverRule(request: $_model.UpdateResolverRuleRequest): Promise<$_model.UpdateResolverRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateResolverRuleWithOptions(request, runtime);
  }

  /**
   * Creates or updates a hostname synchronization task.
   * 
   * @param request - UpdateSyncEcsHostTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSyncEcsHostTaskResponse
   */
  async updateSyncEcsHostTaskWithOptions(request: $_model.UpdateSyncEcsHostTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSyncEcsHostTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSyncEcsHostTask",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSyncEcsHostTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSyncEcsHostTaskResponse({}));
  }

  /**
   * Creates or updates a hostname synchronization task.
   * 
   * @param request - UpdateSyncEcsHostTaskRequest
   * @returns UpdateSyncEcsHostTaskResponse
   */
  async updateSyncEcsHostTask(request: $_model.UpdateSyncEcsHostTaskRequest): Promise<$_model.UpdateSyncEcsHostTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSyncEcsHostTaskWithOptions(request, runtime);
  }

  /**
   * The UpdateZoneRecord operation modifies a DNS record for a zone. You can change properties such as the host record, record type, and weight.
   * 
   * @remarks
   * #### **Notes**
   * Modifications to DNS records in standard zones take effect after the Time to Live (TTL) expires. Modifications to DNS records in acceleration regions take effect immediately and are not affected by the TTL.
   * 
   * @param request - UpdateZoneRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateZoneRecordResponse
   */
  async updateZoneRecordWithOptions(request: $_model.UpdateZoneRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateZoneRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.line)) {
      query["Line"] = request.line;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    if (!$dara.isNull(request.rr)) {
      query["Rr"] = request.rr;
    }

    if (!$dara.isNull(request.ttl)) {
      query["Ttl"] = request.ttl;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.value)) {
      query["Value"] = request.value;
    }

    if (!$dara.isNull(request.weight)) {
      query["Weight"] = request.weight;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateZoneRecord",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateZoneRecordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateZoneRecordResponse({}));
  }

  /**
   * The UpdateZoneRecord operation modifies a DNS record for a zone. You can change properties such as the host record, record type, and weight.
   * 
   * @remarks
   * #### **Notes**
   * Modifications to DNS records in standard zones take effect after the Time to Live (TTL) expires. Modifications to DNS records in acceleration regions take effect immediately and are not affected by the TTL.
   * 
   * @param request - UpdateZoneRecordRequest
   * @returns UpdateZoneRecordResponse
   */
  async updateZoneRecord(request: $_model.UpdateZoneRecordRequest): Promise<$_model.UpdateZoneRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateZoneRecordWithOptions(request, runtime);
  }

  /**
   * Updates the weight of an internal authoritative DNS record in Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * Updates the weight of an internal authoritative DNS record in Alibaba Cloud DNS PrivateZone.
   * 
   * @param request - UpdateZoneRecordWeightRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateZoneRecordWeightResponse
   */
  async updateZoneRecordWeightWithOptions(request: $_model.UpdateZoneRecordWeightRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateZoneRecordWeightResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.recordId)) {
      query["RecordId"] = request.recordId;
    }

    if (!$dara.isNull(request.weight)) {
      query["Weight"] = request.weight;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateZoneRecordWeight",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateZoneRecordWeightResponse>(await this.callApi(params, req, runtime), new $_model.UpdateZoneRecordWeightResponse({}));
  }

  /**
   * Updates the weight of an internal authoritative DNS record in Alibaba Cloud DNS PrivateZone.
   * 
   * @remarks
   * Updates the weight of an internal authoritative DNS record in Alibaba Cloud DNS PrivateZone.
   * 
   * @param request - UpdateZoneRecordWeightRequest
   * @returns UpdateZoneRecordWeightResponse
   */
  async updateZoneRecordWeight(request: $_model.UpdateZoneRecordWeightRequest): Promise<$_model.UpdateZoneRecordWeightResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateZoneRecordWeightWithOptions(request, runtime);
  }

  /**
   * Modifies the remark for a built-in authoritative domain name (zone).
   * 
   * @param request - UpdateZoneRemarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateZoneRemarkResponse
   */
  async updateZoneRemarkWithOptions(request: $_model.UpdateZoneRemarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateZoneRemarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.userClientIp)) {
      query["UserClientIp"] = request.userClientIp;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateZoneRemark",
      version: "2018-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateZoneRemarkResponse>(await this.callApi(params, req, runtime), new $_model.UpdateZoneRemarkResponse({}));
  }

  /**
   * Modifies the remark for a built-in authoritative domain name (zone).
   * 
   * @param request - UpdateZoneRemarkRequest
   * @returns UpdateZoneRemarkResponse
   */
  async updateZoneRemark(request: $_model.UpdateZoneRemarkRequest): Promise<$_model.UpdateZoneRemarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateZoneRemarkWithOptions(request, runtime);
  }

}
