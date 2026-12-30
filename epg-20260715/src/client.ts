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
    this._productId = "EPG";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("epg", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds IP addresses to an egress proxy IP address pool.
   * 
   * @remarks
   * When you call this operation to add IP addresses to an egress proxy IP address pool, note the following:
   * - You can add IP addresses only when the egress proxy IP address pool is in the **Available** state.
   * - The type of the IP addresses to be added must match the address type (AddressType) of the IP address pool:
   *     - If the IP address pool uses private addresses (Intranet), you can add private IPv4 addresses in a vSwitch by specifying PrivateIpv4Address, or automatically allocate private IPv4 addresses by specifying IpCount.
   *     - If the IP address pool uses public addresses (Internet), you can add elastic IP addresses (EIPs) by specifying EipAllocationId.
   * - The IP addresses to be added must not duplicate existing IP addresses in the IP address pool, and must be unique within the same request.
   * - The **AddIpAddressesToEgressProxyIpPool** operation is asynchronous. After the operation is called, the IP addresses are not immediately added, and the system continues to process the addition task in the background. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   *     - If the egress proxy IP address pool is in the **Configuring** state, the configuration change is in progress.
   *     - If the egress proxy IP address pool is in the **Available** state, the IP addresses are added.
   * 
   * @param request - AddIpAddressesToEgressProxyIpPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddIpAddressesToEgressProxyIpPoolResponse
   */
  async addIpAddressesToEgressProxyIpPoolWithOptions(request: $_model.AddIpAddressesToEgressProxyIpPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddIpAddressesToEgressProxyIpPoolResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.zoneMappings)) {
      bodyFlat["ZoneMappings"] = request.zoneMappings;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddIpAddressesToEgressProxyIpPool",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddIpAddressesToEgressProxyIpPoolResponse>(await this.callApi(params, req, runtime), new $_model.AddIpAddressesToEgressProxyIpPoolResponse({}));
  }

  /**
   * Adds IP addresses to an egress proxy IP address pool.
   * 
   * @remarks
   * When you call this operation to add IP addresses to an egress proxy IP address pool, note the following:
   * - You can add IP addresses only when the egress proxy IP address pool is in the **Available** state.
   * - The type of the IP addresses to be added must match the address type (AddressType) of the IP address pool:
   *     - If the IP address pool uses private addresses (Intranet), you can add private IPv4 addresses in a vSwitch by specifying PrivateIpv4Address, or automatically allocate private IPv4 addresses by specifying IpCount.
   *     - If the IP address pool uses public addresses (Internet), you can add elastic IP addresses (EIPs) by specifying EipAllocationId.
   * - The IP addresses to be added must not duplicate existing IP addresses in the IP address pool, and must be unique within the same request.
   * - The **AddIpAddressesToEgressProxyIpPool** operation is asynchronous. After the operation is called, the IP addresses are not immediately added, and the system continues to process the addition task in the background. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   *     - If the egress proxy IP address pool is in the **Configuring** state, the configuration change is in progress.
   *     - If the egress proxy IP address pool is in the **Available** state, the IP addresses are added.
   * 
   * @param request - AddIpAddressesToEgressProxyIpPoolRequest
   * @returns AddIpAddressesToEgressProxyIpPoolResponse
   */
  async addIpAddressesToEgressProxyIpPool(request: $_model.AddIpAddressesToEgressProxyIpPoolRequest): Promise<$_model.AddIpAddressesToEgressProxyIpPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addIpAddressesToEgressProxyIpPoolWithOptions(request, runtime);
  }

  /**
   * Attaches egress rule groups to an egress configuration.
   * 
   * @remarks
   * When you call this operation to attach egress rule groups to an egress proxy configuration, note the following items:
   * - This operation attaches one or more egress rule groups to a specified egress configuration and specifies the priority of each egress rule group in the egress configuration.
   * - The **AttachEgressProxyRuleGroupsToConfiguration** operation is asynchronous. After the request is sent, the system returns a response, but the egress rule groups are not yet attached. The attachment task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress configuration:
   *     - If the egress configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress configuration is in the **Available** state, the attachment is successful.
   * 
   * @param request - AttachEgressProxyRuleGroupsToConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachEgressProxyRuleGroupsToConfigurationResponse
   */
  async attachEgressProxyRuleGroupsToConfigurationWithOptions(request: $_model.AttachEgressProxyRuleGroupsToConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachEgressProxyRuleGroupsToConfigurationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRuleGroups)) {
      bodyFlat["EgressProxyRuleGroups"] = request.egressProxyRuleGroups;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachEgressProxyRuleGroupsToConfiguration",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachEgressProxyRuleGroupsToConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.AttachEgressProxyRuleGroupsToConfigurationResponse({}));
  }

  /**
   * Attaches egress rule groups to an egress configuration.
   * 
   * @remarks
   * When you call this operation to attach egress rule groups to an egress proxy configuration, note the following items:
   * - This operation attaches one or more egress rule groups to a specified egress configuration and specifies the priority of each egress rule group in the egress configuration.
   * - The **AttachEgressProxyRuleGroupsToConfiguration** operation is asynchronous. After the request is sent, the system returns a response, but the egress rule groups are not yet attached. The attachment task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress configuration:
   *     - If the egress configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress configuration is in the **Available** state, the attachment is successful.
   * 
   * @param request - AttachEgressProxyRuleGroupsToConfigurationRequest
   * @returns AttachEgressProxyRuleGroupsToConfigurationResponse
   */
  async attachEgressProxyRuleGroupsToConfiguration(request: $_model.AttachEgressProxyRuleGroupsToConfigurationRequest): Promise<$_model.AttachEgressProxyRuleGroupsToConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachEgressProxyRuleGroupsToConfigurationWithOptions(request, runtime);
  }

  /**
   * Creates an egress proxy configuration.
   * 
   * @remarks
   * Take note of the following when you call this operation to create an egress proxy configuration:
   * - The **CreateEgressProxyConfiguration** operation is asynchronous. The system returns the ID of the egress proxy configuration, but the configuration is not yet created. The creation task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Provisioning** state, the configuration is being created.
   *     - If the egress proxy configuration is in the **Available** state, the configuration is created.
   * 
   * @param request - CreateEgressProxyConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEgressProxyConfigurationResponse
   */
  async createEgressProxyConfigurationWithOptions(request: $_model.CreateEgressProxyConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEgressProxyConfigurationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultRulePhaseActions)) {
      bodyFlat["DefaultRulePhaseActions"] = request.defaultRulePhaseActions;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationName)) {
      body["EgressProxyConfigurationName"] = request.egressProxyConfigurationName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEgressProxyConfiguration",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEgressProxyConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.CreateEgressProxyConfigurationResponse({}));
  }

  /**
   * Creates an egress proxy configuration.
   * 
   * @remarks
   * Take note of the following when you call this operation to create an egress proxy configuration:
   * - The **CreateEgressProxyConfiguration** operation is asynchronous. The system returns the ID of the egress proxy configuration, but the configuration is not yet created. The creation task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Provisioning** state, the configuration is being created.
   *     - If the egress proxy configuration is in the **Available** state, the configuration is created.
   * 
   * @param request - CreateEgressProxyConfigurationRequest
   * @returns CreateEgressProxyConfigurationResponse
   */
  async createEgressProxyConfiguration(request: $_model.CreateEgressProxyConfigurationRequest): Promise<$_model.CreateEgressProxyConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEgressProxyConfigurationWithOptions(request, runtime);
  }

  /**
   * Creates an egress proxy gateway instance.
   * 
   * @remarks
   * The **CreateEgressProxyGateway** operation is asynchronous. After you call this operation, the system returns an instance ID, but the egress proxy gateway instance is not yet created and the creation task is still running in the background. You can call GetEgressProxyGatewayAttribute to query the creation status of the egress proxy gateway instance:
   * - When the egress proxy gateway instance is in the **Provisioning** state, the instance is being created.
   * - When the egress proxy gateway instance is in the **Active** state, the instance is created.
   * 
   * @param request - CreateEgressProxyGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEgressProxyGatewayResponse
   */
  async createEgressProxyGatewayWithOptions(request: $_model.CreateEgressProxyGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEgressProxyGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    if (!$dara.isNull(request.egressProxyGatewayName)) {
      body["EgressProxyGatewayName"] = request.egressProxyGatewayName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listenerProperties)) {
      bodyFlat["ListenerProperties"] = request.listenerProperties;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.tlsInterceptProperties)) {
      bodyFlat["TlsInterceptProperties"] = request.tlsInterceptProperties;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneMappings)) {
      bodyFlat["ZoneMappings"] = request.zoneMappings;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEgressProxyGateway",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEgressProxyGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateEgressProxyGatewayResponse({}));
  }

  /**
   * Creates an egress proxy gateway instance.
   * 
   * @remarks
   * The **CreateEgressProxyGateway** operation is asynchronous. After you call this operation, the system returns an instance ID, but the egress proxy gateway instance is not yet created and the creation task is still running in the background. You can call GetEgressProxyGatewayAttribute to query the creation status of the egress proxy gateway instance:
   * - When the egress proxy gateway instance is in the **Provisioning** state, the instance is being created.
   * - When the egress proxy gateway instance is in the **Active** state, the instance is created.
   * 
   * @param request - CreateEgressProxyGatewayRequest
   * @returns CreateEgressProxyGatewayResponse
   */
  async createEgressProxyGateway(request: $_model.CreateEgressProxyGatewayRequest): Promise<$_model.CreateEgressProxyGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEgressProxyGatewayWithOptions(request, runtime);
  }

  /**
   * Creates an egress proxy IP pool under a specified egress proxy gateway.
   * 
   * @remarks
   * When you call this operation to create an egress proxy IP pool under a specified egress proxy gateway, take note of the following items:
   * - The address type (AddressType) of the egress proxy IP pool cannot be modified after creation. If the value is set to private network address (Intranet), only private network IPv4 addresses in a vSwitch are supported. If the value is set to public IP address (Internet), only elastic IP addresses (EIPs) are supported.
   * - If the scheduling algorithm (Scheduler) is set to ConsistentHash, you must specify a hash factor (HashFactor). If the hash factor is set to HttpHeader, you must also specify the corresponding HTTP request header name.
   * - The **CreateEgressProxyIpPool** operation is asynchronous. After you call this operation, the system returns an egress proxy IP pool ID, but the IP pool is not yet created and the creation task is still running in the background. You can call **GetEgressProxyIpPoolAttribute** to query the creation status of the egress proxy IP pool:
   *     - If the egress proxy IP pool is in the **Provisioning** state, the IP pool is being created.
   *     - If the egress proxy IP pool is in the **Available** state, the IP pool is created.
   * 
   * @param request - CreateEgressProxyIpPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEgressProxyIpPoolResponse
   */
  async createEgressProxyIpPoolWithOptions(request: $_model.CreateEgressProxyIpPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEgressProxyIpPoolResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addressType)) {
      body["AddressType"] = request.addressType;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyGatewayId)) {
      body["EgressProxyGatewayId"] = request.egressProxyGatewayId;
    }

    if (!$dara.isNull(request.egressProxyIpPoolName)) {
      body["EgressProxyIpPoolName"] = request.egressProxyIpPoolName;
    }

    if (!$dara.isNull(request.hashFactor)) {
      body["HashFactor"] = request.hashFactor;
    }

    if (!$dara.isNull(request.hashHeaderName)) {
      body["HashHeaderName"] = request.hashHeaderName;
    }

    if (!$dara.isNull(request.scheduler)) {
      body["Scheduler"] = request.scheduler;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.zoneMappings)) {
      bodyFlat["ZoneMappings"] = request.zoneMappings;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEgressProxyIpPool",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEgressProxyIpPoolResponse>(await this.callApi(params, req, runtime), new $_model.CreateEgressProxyIpPoolResponse({}));
  }

  /**
   * Creates an egress proxy IP pool under a specified egress proxy gateway.
   * 
   * @remarks
   * When you call this operation to create an egress proxy IP pool under a specified egress proxy gateway, take note of the following items:
   * - The address type (AddressType) of the egress proxy IP pool cannot be modified after creation. If the value is set to private network address (Intranet), only private network IPv4 addresses in a vSwitch are supported. If the value is set to public IP address (Internet), only elastic IP addresses (EIPs) are supported.
   * - If the scheduling algorithm (Scheduler) is set to ConsistentHash, you must specify a hash factor (HashFactor). If the hash factor is set to HttpHeader, you must also specify the corresponding HTTP request header name.
   * - The **CreateEgressProxyIpPool** operation is asynchronous. After you call this operation, the system returns an egress proxy IP pool ID, but the IP pool is not yet created and the creation task is still running in the background. You can call **GetEgressProxyIpPoolAttribute** to query the creation status of the egress proxy IP pool:
   *     - If the egress proxy IP pool is in the **Provisioning** state, the IP pool is being created.
   *     - If the egress proxy IP pool is in the **Available** state, the IP pool is created.
   * 
   * @param request - CreateEgressProxyIpPoolRequest
   * @returns CreateEgressProxyIpPoolResponse
   */
  async createEgressProxyIpPool(request: $_model.CreateEgressProxyIpPoolRequest): Promise<$_model.CreateEgressProxyIpPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEgressProxyIpPoolWithOptions(request, runtime);
  }

  /**
   * Creates an egress rule group.
   * 
   * @remarks
   * When you call this operation to create an egress rule group, take note of the following items:
   * - You can create egress rules in batches by effective phase (PreDns, PreRequest, and PostResponse) while creating the rule group.
   * - Within the same effective phase of a rule group, the priority of rules cannot be duplicated. The priority value ranges from 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. The system returns the ID of the created egress rule group, but the rule group is not yet created. The creation task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Provisioning** state, the rule group is being created.
   *     - If the egress rule group is in the **Available** state, the rule group is created.
   * 
   * @param request - CreateEgressProxyRuleGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEgressProxyRuleGroupResponse
   */
  async createEgressProxyRuleGroupWithOptions(request: $_model.CreateEgressProxyRuleGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEgressProxyRuleGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupName)) {
      body["EgressProxyRuleGroupName"] = request.egressProxyRuleGroupName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRules)) {
      bodyFlat["EgressProxyRules"] = request.egressProxyRules;
    }

    if (!$dara.isNull(request.forwardPolicy)) {
      bodyFlat["ForwardPolicy"] = request.forwardPolicy;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEgressProxyRuleGroup",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEgressProxyRuleGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateEgressProxyRuleGroupResponse({}));
  }

  /**
   * Creates an egress rule group.
   * 
   * @remarks
   * When you call this operation to create an egress rule group, take note of the following items:
   * - You can create egress rules in batches by effective phase (PreDns, PreRequest, and PostResponse) while creating the rule group.
   * - Within the same effective phase of a rule group, the priority of rules cannot be duplicated. The priority value ranges from 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. The system returns the ID of the created egress rule group, but the rule group is not yet created. The creation task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Provisioning** state, the rule group is being created.
   *     - If the egress rule group is in the **Available** state, the rule group is created.
   * 
   * @param request - CreateEgressProxyRuleGroupRequest
   * @returns CreateEgressProxyRuleGroupResponse
   */
  async createEgressProxyRuleGroup(request: $_model.CreateEgressProxyRuleGroupRequest): Promise<$_model.CreateEgressProxyRuleGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEgressProxyRuleGroupWithOptions(request, runtime);
  }

  /**
   * Creates multiple egress proxy rules.
   * 
   * @remarks
   * When you call this operation to create multiple egress proxy rules in a specified egress rule group, note the following items:
   * - Egress rules are created in groups based on the effective phase (PreDns, PreRequest, and PostResponse).
   * - Within the same effective phase of the same egress rule group, rule priorities cannot be duplicated.
   * - Valid values for the priority range from 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. The system returns the IDs of the created egress rules, but the rules are not yet created. The creation task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Provisioning** state, the rules are being created.
   *     - If the egress rule group is in the **Available** state, the rules are created.
   * 
   * @param request - CreateEgressProxyRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEgressProxyRulesResponse
   */
  async createEgressProxyRulesWithOptions(request: $_model.CreateEgressProxyRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEgressProxyRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRules)) {
      bodyFlat["EgressProxyRules"] = request.egressProxyRules;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEgressProxyRules",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEgressProxyRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreateEgressProxyRulesResponse({}));
  }

  /**
   * Creates multiple egress proxy rules.
   * 
   * @remarks
   * When you call this operation to create multiple egress proxy rules in a specified egress rule group, note the following items:
   * - Egress rules are created in groups based on the effective phase (PreDns, PreRequest, and PostResponse).
   * - Within the same effective phase of the same egress rule group, rule priorities cannot be duplicated.
   * - Valid values for the priority range from 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. The system returns the IDs of the created egress rules, but the rules are not yet created. The creation task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Provisioning** state, the rules are being created.
   *     - If the egress rule group is in the **Available** state, the rules are created.
   * 
   * @param request - CreateEgressProxyRulesRequest
   * @returns CreateEgressProxyRulesResponse
   */
  async createEgressProxyRules(request: $_model.CreateEgressProxyRulesRequest): Promise<$_model.CreateEgressProxyRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEgressProxyRulesWithOptions(request, runtime);
  }

  /**
   * Deletes an egress configuration.
   * 
   * @param request - DeleteEgressProxyConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEgressProxyConfigurationResponse
   */
  async deleteEgressProxyConfigurationWithOptions(request: $_model.DeleteEgressProxyConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEgressProxyConfigurationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEgressProxyConfiguration",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEgressProxyConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEgressProxyConfigurationResponse({}));
  }

  /**
   * Deletes an egress configuration.
   * 
   * @param request - DeleteEgressProxyConfigurationRequest
   * @returns DeleteEgressProxyConfigurationResponse
   */
  async deleteEgressProxyConfiguration(request: $_model.DeleteEgressProxyConfigurationRequest): Promise<$_model.DeleteEgressProxyConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEgressProxyConfigurationWithOptions(request, runtime);
  }

  /**
   * Deletes an egress proxy gateway instance.
   * 
   * @remarks
   * ## Request description
   * - `EgressProxyGatewayId` is a required parameter used to specify the instance ID of the egress proxy gateway to delete.
   * - `ClientToken` is an optional parameter used to ensure the idempotence of the request.
   * 
   * @param request - DeleteEgressProxyGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEgressProxyGatewayResponse
   */
  async deleteEgressProxyGatewayWithOptions(request: $_model.DeleteEgressProxyGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEgressProxyGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyGatewayId)) {
      body["EgressProxyGatewayId"] = request.egressProxyGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEgressProxyGateway",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEgressProxyGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEgressProxyGatewayResponse({}));
  }

  /**
   * Deletes an egress proxy gateway instance.
   * 
   * @remarks
   * ## Request description
   * - `EgressProxyGatewayId` is a required parameter used to specify the instance ID of the egress proxy gateway to delete.
   * - `ClientToken` is an optional parameter used to ensure the idempotence of the request.
   * 
   * @param request - DeleteEgressProxyGatewayRequest
   * @returns DeleteEgressProxyGatewayResponse
   */
  async deleteEgressProxyGateway(request: $_model.DeleteEgressProxyGatewayRequest): Promise<$_model.DeleteEgressProxyGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEgressProxyGatewayWithOptions(request, runtime);
  }

  /**
   * Deletes an egress proxy IP address pool.
   * 
   * @remarks
   * ## Request description
   * - **EgressProxyIpPoolId** is a required parameter. You must specify the ID of the egress proxy IP address pool to delete.
   * - **ClientToken** is an optional parameter used to ensure the idempotence of the request.
   * - **DryRun** is an optional parameter. Default value: `false`. If you set this parameter to `true`, the system only prechecks the request without actually performing the delete operation.
   * 
   * @param request - DeleteEgressProxyIpPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEgressProxyIpPoolResponse
   */
  async deleteEgressProxyIpPoolWithOptions(request: $_model.DeleteEgressProxyIpPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEgressProxyIpPoolResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEgressProxyIpPool",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEgressProxyIpPoolResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEgressProxyIpPoolResponse({}));
  }

  /**
   * Deletes an egress proxy IP address pool.
   * 
   * @remarks
   * ## Request description
   * - **EgressProxyIpPoolId** is a required parameter. You must specify the ID of the egress proxy IP address pool to delete.
   * - **ClientToken** is an optional parameter used to ensure the idempotence of the request.
   * - **DryRun** is an optional parameter. Default value: `false`. If you set this parameter to `true`, the system only prechecks the request without actually performing the delete operation.
   * 
   * @param request - DeleteEgressProxyIpPoolRequest
   * @returns DeleteEgressProxyIpPoolResponse
   */
  async deleteEgressProxyIpPool(request: $_model.DeleteEgressProxyIpPoolRequest): Promise<$_model.DeleteEgressProxyIpPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEgressProxyIpPoolWithOptions(request, runtime);
  }

  /**
   * Deletes an egress rule group.
   * 
   * @param request - DeleteEgressProxyRuleGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEgressProxyRuleGroupResponse
   */
  async deleteEgressProxyRuleGroupWithOptions(request: $_model.DeleteEgressProxyRuleGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEgressProxyRuleGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEgressProxyRuleGroup",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEgressProxyRuleGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEgressProxyRuleGroupResponse({}));
  }

  /**
   * Deletes an egress rule group.
   * 
   * @param request - DeleteEgressProxyRuleGroupRequest
   * @returns DeleteEgressProxyRuleGroupResponse
   */
  async deleteEgressProxyRuleGroup(request: $_model.DeleteEgressProxyRuleGroupRequest): Promise<$_model.DeleteEgressProxyRuleGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEgressProxyRuleGroupWithOptions(request, runtime);
  }

  /**
   * Deletes egress proxy rules in batches.
   * 
   * @param request - DeleteEgressProxyRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEgressProxyRulesResponse
   */
  async deleteEgressProxyRulesWithOptions(request: $_model.DeleteEgressProxyRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEgressProxyRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRuleIds)) {
      bodyFlat["EgressProxyRuleIds"] = request.egressProxyRuleIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEgressProxyRules",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEgressProxyRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEgressProxyRulesResponse({}));
  }

  /**
   * Deletes egress proxy rules in batches.
   * 
   * @param request - DeleteEgressProxyRulesRequest
   * @returns DeleteEgressProxyRulesResponse
   */
  async deleteEgressProxyRules(request: $_model.DeleteEgressProxyRulesRequest): Promise<$_model.DeleteEgressProxyRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEgressProxyRulesWithOptions(request, runtime);
  }

  /**
   * Queries the available regions.
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      body["AcceptLanguage"] = request.acceptLanguage;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2026-07-15",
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
   * Queries the available regions.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Queries zones.
   * 
   * @param request - DescribeZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZonesResponse
   */
  async describeZonesWithOptions(request: $_model.DescribeZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZonesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      body["AcceptLanguage"] = request.acceptLanguage;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZones",
      version: "2026-07-15",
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
   * Queries zones.
   * 
   * @param request - DescribeZonesRequest
   * @returns DescribeZonesResponse
   */
  async describeZones(request: $_model.DescribeZonesRequest): Promise<$_model.DescribeZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZonesWithOptions(request, runtime);
  }

  /**
   * Disassociates egress proxy rule groups from an egress proxy configuration.
   * 
   * @remarks
   * When you call this operation to disassociate egress proxy rule groups from an egress proxy configuration, take note of the following items:
   * - This operation disassociates one or more egress proxy rule groups from a specified egress proxy configuration. After the disassociation, these egress proxy rule groups no longer take effect in the egress proxy configuration.
   * - The **DetachEgressProxyRuleGroupsFromConfiguration** operation is asynchronous. After you send a request, the system returns a response, but the egress proxy rule groups are not immediately disassociated. The disassociation task is still running in the background. You can call the GetEgressProxyConfigurationAttribute operation to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress proxy configuration is in the **Available** state, the disassociation is successful.
   * 
   * @param request - DetachEgressProxyRuleGroupsFromConfigurationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachEgressProxyRuleGroupsFromConfigurationResponse
   */
  async detachEgressProxyRuleGroupsFromConfigurationWithOptions(request: $_model.DetachEgressProxyRuleGroupsFromConfigurationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachEgressProxyRuleGroupsFromConfigurationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRuleGroupIds)) {
      bodyFlat["EgressProxyRuleGroupIds"] = request.egressProxyRuleGroupIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachEgressProxyRuleGroupsFromConfiguration",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachEgressProxyRuleGroupsFromConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.DetachEgressProxyRuleGroupsFromConfigurationResponse({}));
  }

  /**
   * Disassociates egress proxy rule groups from an egress proxy configuration.
   * 
   * @remarks
   * When you call this operation to disassociate egress proxy rule groups from an egress proxy configuration, take note of the following items:
   * - This operation disassociates one or more egress proxy rule groups from a specified egress proxy configuration. After the disassociation, these egress proxy rule groups no longer take effect in the egress proxy configuration.
   * - The **DetachEgressProxyRuleGroupsFromConfiguration** operation is asynchronous. After you send a request, the system returns a response, but the egress proxy rule groups are not immediately disassociated. The disassociation task is still running in the background. You can call the GetEgressProxyConfigurationAttribute operation to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress proxy configuration is in the **Available** state, the disassociation is successful.
   * 
   * @param request - DetachEgressProxyRuleGroupsFromConfigurationRequest
   * @returns DetachEgressProxyRuleGroupsFromConfigurationResponse
   */
  async detachEgressProxyRuleGroupsFromConfiguration(request: $_model.DetachEgressProxyRuleGroupsFromConfigurationRequest): Promise<$_model.DetachEgressProxyRuleGroupsFromConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachEgressProxyRuleGroupsFromConfigurationWithOptions(request, runtime);
  }

  /**
   * Queries the details of an egress proxy configuration.
   * 
   * @remarks
   * *GetEgressProxyConfigurationAttribute** is a synchronous API operation. After you call this operation, it returns the details of the specified egress proxy configuration in real time.
   * You can determine the current status of the egress proxy configuration based on the returned **Status** parameter. For example, **Provisioning** indicates that the configuration is being created, and **Available** indicates that the configuration is created and available.
   * 
   * @param request - GetEgressProxyConfigurationAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEgressProxyConfigurationAttributeResponse
   */
  async getEgressProxyConfigurationAttributeWithOptions(request: $_model.GetEgressProxyConfigurationAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEgressProxyConfigurationAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEgressProxyConfigurationAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEgressProxyConfigurationAttributeResponse>(await this.callApi(params, req, runtime), new $_model.GetEgressProxyConfigurationAttributeResponse({}));
  }

  /**
   * Queries the details of an egress proxy configuration.
   * 
   * @remarks
   * *GetEgressProxyConfigurationAttribute** is a synchronous API operation. After you call this operation, it returns the details of the specified egress proxy configuration in real time.
   * You can determine the current status of the egress proxy configuration based on the returned **Status** parameter. For example, **Provisioning** indicates that the configuration is being created, and **Available** indicates that the configuration is created and available.
   * 
   * @param request - GetEgressProxyConfigurationAttributeRequest
   * @returns GetEgressProxyConfigurationAttributeResponse
   */
  async getEgressProxyConfigurationAttribute(request: $_model.GetEgressProxyConfigurationAttributeRequest): Promise<$_model.GetEgressProxyConfigurationAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEgressProxyConfigurationAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the details of an egress proxy gateway instance.
   * 
   * @remarks
   * *GetEgressProxyGatewayAttribute** is a synchronous operation that returns the current attributes of the egress proxy gateway in real time.
   * You can determine the current status of the egress proxy gateway based on the returned **Status** value. For example, **Provisioning** indicates that the gateway is being created, **Active** indicates that the gateway is running, **Configuring** indicates that the gateway configuration is being changed, and **Inactive** indicates that the gateway is stopped.
   * 
   * @param request - GetEgressProxyGatewayAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEgressProxyGatewayAttributeResponse
   */
  async getEgressProxyGatewayAttributeWithOptions(request: $_model.GetEgressProxyGatewayAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEgressProxyGatewayAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyGatewayId)) {
      body["EgressProxyGatewayId"] = request.egressProxyGatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEgressProxyGatewayAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEgressProxyGatewayAttributeResponse>(await this.callApi(params, req, runtime), new $_model.GetEgressProxyGatewayAttributeResponse({}));
  }

  /**
   * Queries the details of an egress proxy gateway instance.
   * 
   * @remarks
   * *GetEgressProxyGatewayAttribute** is a synchronous operation that returns the current attributes of the egress proxy gateway in real time.
   * You can determine the current status of the egress proxy gateway based on the returned **Status** value. For example, **Provisioning** indicates that the gateway is being created, **Active** indicates that the gateway is running, **Configuring** indicates that the gateway configuration is being changed, and **Inactive** indicates that the gateway is stopped.
   * 
   * @param request - GetEgressProxyGatewayAttributeRequest
   * @returns GetEgressProxyGatewayAttributeResponse
   */
  async getEgressProxyGatewayAttribute(request: $_model.GetEgressProxyGatewayAttributeRequest): Promise<$_model.GetEgressProxyGatewayAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEgressProxyGatewayAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the details of an egress proxy IP pool.
   * 
   * @remarks
   * *GetEgressProxyIpPoolAttribute** is a synchronous API operation that returns the current attribute information of the egress proxy IP pool in real time after it is called.
   * You can determine the current status of the egress proxy IP pool based on the returned **Status** parameter. For example, **Provisioning** indicates that the pool is being created, **Available** indicates that the pool is available, and **Configuring** indicates that the pool is being reconfigured.
   * 
   * @param request - GetEgressProxyIpPoolAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEgressProxyIpPoolAttributeResponse
   */
  async getEgressProxyIpPoolAttributeWithOptions(request: $_model.GetEgressProxyIpPoolAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEgressProxyIpPoolAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEgressProxyIpPoolAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEgressProxyIpPoolAttributeResponse>(await this.callApi(params, req, runtime), new $_model.GetEgressProxyIpPoolAttributeResponse({}));
  }

  /**
   * Queries the details of an egress proxy IP pool.
   * 
   * @remarks
   * *GetEgressProxyIpPoolAttribute** is a synchronous API operation that returns the current attribute information of the egress proxy IP pool in real time after it is called.
   * You can determine the current status of the egress proxy IP pool based on the returned **Status** parameter. For example, **Provisioning** indicates that the pool is being created, **Available** indicates that the pool is available, and **Configuring** indicates that the pool is being reconfigured.
   * 
   * @param request - GetEgressProxyIpPoolAttributeRequest
   * @returns GetEgressProxyIpPoolAttributeResponse
   */
  async getEgressProxyIpPoolAttribute(request: $_model.GetEgressProxyIpPoolAttributeRequest): Promise<$_model.GetEgressProxyIpPoolAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEgressProxyIpPoolAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the details of an egress proxy rule group.
   * 
   * @remarks
   * *GetEgressProxyRuleGroupAttribute** is a synchronous operation that returns the current attributes of an egress proxy rule group in real time.
   * The list of egress rules is grouped by effective stage. Rules within the same stage are sorted in ascending order of priority.
   * 
   * @param request - GetEgressProxyRuleGroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEgressProxyRuleGroupAttributeResponse
   */
  async getEgressProxyRuleGroupAttributeWithOptions(request: $_model.GetEgressProxyRuleGroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEgressProxyRuleGroupAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEgressProxyRuleGroupAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEgressProxyRuleGroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.GetEgressProxyRuleGroupAttributeResponse({}));
  }

  /**
   * Queries the details of an egress proxy rule group.
   * 
   * @remarks
   * *GetEgressProxyRuleGroupAttribute** is a synchronous operation that returns the current attributes of an egress proxy rule group in real time.
   * The list of egress rules is grouped by effective stage. Rules within the same stage are sorted in ascending order of priority.
   * 
   * @param request - GetEgressProxyRuleGroupAttributeRequest
   * @returns GetEgressProxyRuleGroupAttributeResponse
   */
  async getEgressProxyRuleGroupAttribute(request: $_model.GetEgressProxyRuleGroupAttributeRequest): Promise<$_model.GetEgressProxyRuleGroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEgressProxyRuleGroupAttributeWithOptions(request, runtime);
  }

  /**
   * Queries egress proxy configurations.
   * 
   * @remarks
   * *ListEgressProxyConfigurations** is a synchronous operation that returns a list of egress proxy configurations that meet the specified conditions in real time. The results are paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter in the next call to continue the query.
   * 
   * @param request - ListEgressProxyConfigurationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEgressProxyConfigurationsResponse
   */
  async listEgressProxyConfigurationsWithOptions(request: $_model.ListEgressProxyConfigurationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEgressProxyConfigurationsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyConfigurationIds)) {
      bodyFlat["EgressProxyConfigurationIds"] = request.egressProxyConfigurationIds;
    }

    if (!$dara.isNull(request.egressProxyConfigurationNames)) {
      bodyFlat["EgressProxyConfigurationNames"] = request.egressProxyConfigurationNames;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.skip)) {
      body["Skip"] = request.skip;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEgressProxyConfigurations",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEgressProxyConfigurationsResponse>(await this.callApi(params, req, runtime), new $_model.ListEgressProxyConfigurationsResponse({}));
  }

  /**
   * Queries egress proxy configurations.
   * 
   * @remarks
   * *ListEgressProxyConfigurations** is a synchronous operation that returns a list of egress proxy configurations that meet the specified conditions in real time. The results are paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter in the next call to continue the query.
   * 
   * @param request - ListEgressProxyConfigurationsRequest
   * @returns ListEgressProxyConfigurationsResponse
   */
  async listEgressProxyConfigurations(request: $_model.ListEgressProxyConfigurationsRequest): Promise<$_model.ListEgressProxyConfigurationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEgressProxyConfigurationsWithOptions(request, runtime);
  }

  /**
   * Queries egress proxy gateway instances.
   * 
   * @remarks
   * You can invoke this API operation to perform a paged query on egress proxy gateway instances in a specified region and return the basic information of each instance.
   * You can perform a filtered query based on conditional parameters such as the egress proxy gateway instance ID, name, VPC, status, associated egress proxy configuration, resource group, or label.
   * **ListEgressProxyGateways** is a synchronization operation. After you invoke the operation, it returns a list of egress proxy gateway instances that meet the specified conditions in real-time. The results support paging through **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data is returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter the next time you invoke the operation to continue the paged query.
   * 
   * @param request - ListEgressProxyGatewaysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEgressProxyGatewaysResponse
   */
  async listEgressProxyGatewaysWithOptions(request: $_model.ListEgressProxyGatewaysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEgressProxyGatewaysResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyConfigurationIds)) {
      bodyFlat["EgressProxyConfigurationIds"] = request.egressProxyConfigurationIds;
    }

    if (!$dara.isNull(request.egressProxyGatewayIds)) {
      bodyFlat["EgressProxyGatewayIds"] = request.egressProxyGatewayIds;
    }

    if (!$dara.isNull(request.egressProxyGatewayNames)) {
      bodyFlat["EgressProxyGatewayNames"] = request.egressProxyGatewayNames;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.skip)) {
      body["Skip"] = request.skip;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.vpcIds)) {
      bodyFlat["VpcIds"] = request.vpcIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEgressProxyGateways",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEgressProxyGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.ListEgressProxyGatewaysResponse({}));
  }

  /**
   * Queries egress proxy gateway instances.
   * 
   * @remarks
   * You can invoke this API operation to perform a paged query on egress proxy gateway instances in a specified region and return the basic information of each instance.
   * You can perform a filtered query based on conditional parameters such as the egress proxy gateway instance ID, name, VPC, status, associated egress proxy configuration, resource group, or label.
   * **ListEgressProxyGateways** is a synchronization operation. After you invoke the operation, it returns a list of egress proxy gateway instances that meet the specified conditions in real-time. The results support paging through **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data is returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter the next time you invoke the operation to continue the paged query.
   * 
   * @param request - ListEgressProxyGatewaysRequest
   * @returns ListEgressProxyGatewaysResponse
   */
  async listEgressProxyGateways(request: $_model.ListEgressProxyGatewaysRequest): Promise<$_model.ListEgressProxyGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEgressProxyGatewaysWithOptions(request, runtime);
  }

  /**
   * Queries egress proxy IP pools.
   * 
   * @remarks
   * Invokes this API operation to perform a paged query of egress proxy IP pools.
   * You can filter the query results by egress proxy gateway ID, egress proxy IP pool ID, egress proxy IP pool name, status, or tag.
   * **ListEgressProxyIpPools** is a synchronous API operation that returns a list of egress proxy IP pools that meet the specified conditions in real time after you invoke it. The response is paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter in the next invocation to continue the paged query.
   * 
   * @param request - ListEgressProxyIpPoolsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEgressProxyIpPoolsResponse
   */
  async listEgressProxyIpPoolsWithOptions(request: $_model.ListEgressProxyIpPoolsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEgressProxyIpPoolsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyGatewayIds)) {
      bodyFlat["EgressProxyGatewayIds"] = request.egressProxyGatewayIds;
    }

    if (!$dara.isNull(request.egressProxyIpPoolIds)) {
      bodyFlat["EgressProxyIpPoolIds"] = request.egressProxyIpPoolIds;
    }

    if (!$dara.isNull(request.egressProxyIpPoolNames)) {
      bodyFlat["EgressProxyIpPoolNames"] = request.egressProxyIpPoolNames;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.skip)) {
      body["Skip"] = request.skip;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEgressProxyIpPools",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEgressProxyIpPoolsResponse>(await this.callApi(params, req, runtime), new $_model.ListEgressProxyIpPoolsResponse({}));
  }

  /**
   * Queries egress proxy IP pools.
   * 
   * @remarks
   * Invokes this API operation to perform a paged query of egress proxy IP pools.
   * You can filter the query results by egress proxy gateway ID, egress proxy IP pool ID, egress proxy IP pool name, status, or tag.
   * **ListEgressProxyIpPools** is a synchronous API operation that returns a list of egress proxy IP pools that meet the specified conditions in real time after you invoke it. The response is paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** parameter in the next invocation to continue the paged query.
   * 
   * @param request - ListEgressProxyIpPoolsRequest
   * @returns ListEgressProxyIpPoolsResponse
   */
  async listEgressProxyIpPools(request: $_model.ListEgressProxyIpPoolsRequest): Promise<$_model.ListEgressProxyIpPoolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEgressProxyIpPoolsWithOptions(request, runtime);
  }

  /**
   * Queries egress proxy rule groups.
   * 
   * @remarks
   * Calls this API operation to query egress proxy rule groups in a specified region by page.
   * You can filter the query results by egress proxy rule group ID, name, status, resource group, or tag.
   * **ListEgressProxyRuleGroups** is a synchronous API operation that returns the list of egress proxy rule groups that meet the conditions in real time. The returned results are paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** for the next call to continue the query.
   * 
   * @param request - ListEgressProxyRuleGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEgressProxyRuleGroupsResponse
   */
  async listEgressProxyRuleGroupsWithOptions(request: $_model.ListEgressProxyRuleGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEgressProxyRuleGroupsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRuleGroupIds)) {
      bodyFlat["EgressProxyRuleGroupIds"] = request.egressProxyRuleGroupIds;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupNames)) {
      bodyFlat["EgressProxyRuleGroupNames"] = request.egressProxyRuleGroupNames;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.skip)) {
      body["Skip"] = request.skip;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEgressProxyRuleGroups",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEgressProxyRuleGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListEgressProxyRuleGroupsResponse({}));
  }

  /**
   * Queries egress proxy rule groups.
   * 
   * @remarks
   * Calls this API operation to query egress proxy rule groups in a specified region by page.
   * You can filter the query results by egress proxy rule group ID, name, status, resource group, or tag.
   * **ListEgressProxyRuleGroups** is a synchronous API operation that returns the list of egress proxy rule groups that meet the conditions in real time. The returned results are paginated by using **MaxResults** and **NextToken**:
   * - If **NextToken** is empty, all data has been returned.
   * - If **NextToken** has a value, you can use it as the **NextToken** for the next call to continue the query.
   * 
   * @param request - ListEgressProxyRuleGroupsRequest
   * @returns ListEgressProxyRuleGroupsResponse
   */
  async listEgressProxyRuleGroups(request: $_model.ListEgressProxyRuleGroupsRequest): Promise<$_model.ListEgressProxyRuleGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEgressProxyRuleGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the tags associated with the specified resources.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      bodyFlat["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2026-07-15",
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
   * Queries the tags associated with the specified resources.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group of a resource.
   * 
   * @remarks
   * Moves a resource to another resource group. After the resource is moved, it belongs to the new resource group. For valid values of ResourceType, see the parameter description.
   * 
   * @param request - MoveResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroupWithOptions(request: $_model.MoveResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveResourceGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.newResourceGroupId)) {
      body["NewResourceGroupId"] = request.newResourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveResourceGroup",
      version: "2026-07-15",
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
   * Modifies the resource group of a resource.
   * 
   * @remarks
   * Moves a resource to another resource group. After the resource is moved, it belongs to the new resource group. For valid values of ResourceType, see the parameter description.
   * 
   * @param request - MoveResourceGroupRequest
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroup(request: $_model.MoveResourceGroupRequest): Promise<$_model.MoveResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveResourceGroupWithOptions(request, runtime);
  }

  /**
   * Removes IP addresses from an egress proxy IP address pool.
   * 
   * @remarks
   * When you call this operation to remove IP addresses from an egress proxy IP address pool, take note of the following items:
   * - You can remove IP addresses only when the egress proxy IP address pool is in the **Available** state.
   * - The type of the addresses to be removed must match the address type (AddressType) of the IPAM pool:
   *     - If the IPAM pool uses private endpoints (Intranet), specify the private network IPv4 addresses to be removed by using PrivateIpv4Address.
   *     - If the IPAM pool uses public IP addresses (Internet), specify the elastic IP addresses (EIPs) to be removed by using EipAllocationId.
   * - The addresses to be removed must already exist in the IP address pool. You cannot specify the same address multiple times in a single request.
   * - At least one IP address must be retained in each zone. You cannot remove all addresses in a zone.
   * - The **RemoveIpAddressesFromEgressProxyIpPool** operation is asynchronous. After the operation is called, the addresses are not immediately removed, and the removal task is still running in the background. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   *     - If the egress proxy IP address pool is in the **Configuring** state, the configuration is being changed.
   *     - If the egress proxy IP address pool is in the **Available** state, the addresses are removed.
   * 
   * @param request - RemoveIpAddressesFromEgressProxyIpPoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveIpAddressesFromEgressProxyIpPoolResponse
   */
  async removeIpAddressesFromEgressProxyIpPoolWithOptions(request: $_model.RemoveIpAddressesFromEgressProxyIpPoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveIpAddressesFromEgressProxyIpPoolResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.zoneMappings)) {
      bodyFlat["ZoneMappings"] = request.zoneMappings;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveIpAddressesFromEgressProxyIpPool",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveIpAddressesFromEgressProxyIpPoolResponse>(await this.callApi(params, req, runtime), new $_model.RemoveIpAddressesFromEgressProxyIpPoolResponse({}));
  }

  /**
   * Removes IP addresses from an egress proxy IP address pool.
   * 
   * @remarks
   * When you call this operation to remove IP addresses from an egress proxy IP address pool, take note of the following items:
   * - You can remove IP addresses only when the egress proxy IP address pool is in the **Available** state.
   * - The type of the addresses to be removed must match the address type (AddressType) of the IPAM pool:
   *     - If the IPAM pool uses private endpoints (Intranet), specify the private network IPv4 addresses to be removed by using PrivateIpv4Address.
   *     - If the IPAM pool uses public IP addresses (Internet), specify the elastic IP addresses (EIPs) to be removed by using EipAllocationId.
   * - The addresses to be removed must already exist in the IP address pool. You cannot specify the same address multiple times in a single request.
   * - At least one IP address must be retained in each zone. You cannot remove all addresses in a zone.
   * - The **RemoveIpAddressesFromEgressProxyIpPool** operation is asynchronous. After the operation is called, the addresses are not immediately removed, and the removal task is still running in the background. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   *     - If the egress proxy IP address pool is in the **Configuring** state, the configuration is being changed.
   *     - If the egress proxy IP address pool is in the **Available** state, the addresses are removed.
   * 
   * @param request - RemoveIpAddressesFromEgressProxyIpPoolRequest
   * @returns RemoveIpAddressesFromEgressProxyIpPoolResponse
   */
  async removeIpAddressesFromEgressProxyIpPool(request: $_model.RemoveIpAddressesFromEgressProxyIpPoolRequest): Promise<$_model.RemoveIpAddressesFromEgressProxyIpPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeIpAddressesFromEgressProxyIpPoolWithOptions(request, runtime);
  }

  /**
   * Creates and attaches tags to the specified resources.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      bodyFlat["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2026-07-15",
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
   * Creates and attaches tags to the specified resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Removes tags from the specified resources.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      body["All"] = request.all;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      bodyFlat["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      bodyFlat["TagKey"] = request.tagKey;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2026-07-15",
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
   * Removes tags from the specified resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of an egress proxy configuration.
   * 
   * @remarks
   * When you call this operation to update an egress proxy configuration, note the following items:
   * - The **UpdateEgressProxyConfigurationAttribute** operation is asynchronous. After the system returns a response, the configuration attributes are not yet updated, and the update task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress proxy configuration is in the **Available** state, the configuration is updated.
   * 
   * @param request - UpdateEgressProxyConfigurationAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEgressProxyConfigurationAttributeResponse
   */
  async updateEgressProxyConfigurationAttributeWithOptions(request: $_model.UpdateEgressProxyConfigurationAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEgressProxyConfigurationAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultRulePhaseActions)) {
      bodyFlat["DefaultRulePhaseActions"] = request.defaultRulePhaseActions;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyConfigurationId)) {
      body["EgressProxyConfigurationId"] = request.egressProxyConfigurationId;
    }

    if (!$dara.isNull(request.egressProxyConfigurationName)) {
      body["EgressProxyConfigurationName"] = request.egressProxyConfigurationName;
    }

    if (!$dara.isNull(request.egressProxyRuleGroups)) {
      bodyFlat["EgressProxyRuleGroups"] = request.egressProxyRuleGroups;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEgressProxyConfigurationAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEgressProxyConfigurationAttributeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEgressProxyConfigurationAttributeResponse({}));
  }

  /**
   * Updates the attributes of an egress proxy configuration.
   * 
   * @remarks
   * When you call this operation to update an egress proxy configuration, note the following items:
   * - The **UpdateEgressProxyConfigurationAttribute** operation is asynchronous. After the system returns a response, the configuration attributes are not yet updated, and the update task is still running in the background. You can call GetEgressProxyConfigurationAttribute to query the status of the egress proxy configuration:
   *     - If the egress proxy configuration is in the **Configuring** state, the configuration is being updated.
   *     - If the egress proxy configuration is in the **Available** state, the configuration is updated.
   * 
   * @param request - UpdateEgressProxyConfigurationAttributeRequest
   * @returns UpdateEgressProxyConfigurationAttributeResponse
   */
  async updateEgressProxyConfigurationAttribute(request: $_model.UpdateEgressProxyConfigurationAttributeRequest): Promise<$_model.UpdateEgressProxyConfigurationAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEgressProxyConfigurationAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of an egress proxy gateway instance.
   * 
   * @remarks
   * The **UpdateEgressProxyGatewayAttribute** operation is asynchronous. After you call this operation, the system returns a request ID, but the attributes of the egress proxy gateway instance are not immediately modified. The modification task is still running in the background. You can call **GetEgressProxyGatewayAttribute** to query the status of the egress proxy gateway instance:
   * - If the egress proxy gateway instance is in the **Configuring** state, the attributes are being modified.
   * - If the egress proxy gateway instance is in the **Active** state, the attributes are modified.
   * 
   * @param request - UpdateEgressProxyGatewayAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEgressProxyGatewayAttributeResponse
   */
  async updateEgressProxyGatewayAttributeWithOptions(request: $_model.UpdateEgressProxyGatewayAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEgressProxyGatewayAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addListenerProperties)) {
      bodyFlat["AddListenerProperties"] = request.addListenerProperties;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.defaultEgressProxyIpPoolId)) {
      body["DefaultEgressProxyIpPoolId"] = request.defaultEgressProxyIpPoolId;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyGatewayId)) {
      body["EgressProxyGatewayId"] = request.egressProxyGatewayId;
    }

    if (!$dara.isNull(request.egressProxyGatewayName)) {
      body["EgressProxyGatewayName"] = request.egressProxyGatewayName;
    }

    if (!$dara.isNull(request.removeListenerProperties)) {
      bodyFlat["RemoveListenerProperties"] = request.removeListenerProperties;
    }

    if (!$dara.isNull(request.tlsInterceptProperties)) {
      bodyFlat["TlsInterceptProperties"] = request.tlsInterceptProperties;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEgressProxyGatewayAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEgressProxyGatewayAttributeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEgressProxyGatewayAttributeResponse({}));
  }

  /**
   * Modifies the attributes of an egress proxy gateway instance.
   * 
   * @remarks
   * The **UpdateEgressProxyGatewayAttribute** operation is asynchronous. After you call this operation, the system returns a request ID, but the attributes of the egress proxy gateway instance are not immediately modified. The modification task is still running in the background. You can call **GetEgressProxyGatewayAttribute** to query the status of the egress proxy gateway instance:
   * - If the egress proxy gateway instance is in the **Configuring** state, the attributes are being modified.
   * - If the egress proxy gateway instance is in the **Active** state, the attributes are modified.
   * 
   * @param request - UpdateEgressProxyGatewayAttributeRequest
   * @returns UpdateEgressProxyGatewayAttributeResponse
   */
  async updateEgressProxyGatewayAttribute(request: $_model.UpdateEgressProxyGatewayAttributeRequest): Promise<$_model.UpdateEgressProxyGatewayAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEgressProxyGatewayAttributeWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of an egress proxy IP address pool.
   * 
   * @remarks
   * The **UpdateEgressProxyIpPoolAttribute** operation is asynchronous. After the operation is called, the attributes of the egress proxy IP address pool are not immediately updated, and the backend update task is still in progress. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   * - If the egress proxy IP address pool is in the **Configuring** state, the attributes are being updated.
   * - If the egress proxy IP address pool is in the **Available** state, the attributes are updated.
   * 
   * @param request - UpdateEgressProxyIpPoolAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEgressProxyIpPoolAttributeResponse
   */
  async updateEgressProxyIpPoolAttributeWithOptions(request: $_model.UpdateEgressProxyIpPoolAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEgressProxyIpPoolAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    if (!$dara.isNull(request.egressProxyIpPoolName)) {
      body["EgressProxyIpPoolName"] = request.egressProxyIpPoolName;
    }

    if (!$dara.isNull(request.hashFactor)) {
      body["HashFactor"] = request.hashFactor;
    }

    if (!$dara.isNull(request.hashHeaderName)) {
      body["HashHeaderName"] = request.hashHeaderName;
    }

    if (!$dara.isNull(request.scheduler)) {
      body["Scheduler"] = request.scheduler;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEgressProxyIpPoolAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEgressProxyIpPoolAttributeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEgressProxyIpPoolAttributeResponse({}));
  }

  /**
   * Updates the attributes of an egress proxy IP address pool.
   * 
   * @remarks
   * The **UpdateEgressProxyIpPoolAttribute** operation is asynchronous. After the operation is called, the attributes of the egress proxy IP address pool are not immediately updated, and the backend update task is still in progress. You can call **GetEgressProxyIpPoolAttribute** to query the status of the egress proxy IP address pool:
   * - If the egress proxy IP address pool is in the **Configuring** state, the attributes are being updated.
   * - If the egress proxy IP address pool is in the **Available** state, the attributes are updated.
   * 
   * @param request - UpdateEgressProxyIpPoolAttributeRequest
   * @returns UpdateEgressProxyIpPoolAttributeResponse
   */
  async updateEgressProxyIpPoolAttribute(request: $_model.UpdateEgressProxyIpPoolAttributeRequest): Promise<$_model.UpdateEgressProxyIpPoolAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEgressProxyIpPoolAttributeWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of an egress rule group.
   * 
   * @remarks
   * When you call this operation to update the attributes of an egress rule group, take note of the following items:
   * - The **UpdateEgressProxyRuleGroupAttribute** operation is asynchronous. After you send the request, the system returns a request ID, but the attributes of the egress rule group are not immediately updated. The update task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Configuring** state, the rule group is being updated.
   *     - If the egress rule group is in the **Available** state, the rule group is updated.
   * 
   * @param request - UpdateEgressProxyRuleGroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEgressProxyRuleGroupAttributeResponse
   */
  async updateEgressProxyRuleGroupAttributeWithOptions(request: $_model.UpdateEgressProxyRuleGroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEgressProxyRuleGroupAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyIpPoolId)) {
      body["EgressProxyIpPoolId"] = request.egressProxyIpPoolId;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupName)) {
      body["EgressProxyRuleGroupName"] = request.egressProxyRuleGroupName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forwardPolicy)) {
      bodyFlat["ForwardPolicy"] = request.forwardPolicy;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEgressProxyRuleGroupAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEgressProxyRuleGroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEgressProxyRuleGroupAttributeResponse({}));
  }

  /**
   * Updates the attributes of an egress rule group.
   * 
   * @remarks
   * When you call this operation to update the attributes of an egress rule group, take note of the following items:
   * - The **UpdateEgressProxyRuleGroupAttribute** operation is asynchronous. After you send the request, the system returns a request ID, but the attributes of the egress rule group are not immediately updated. The update task is still running in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Configuring** state, the rule group is being updated.
   *     - If the egress rule group is in the **Available** state, the rule group is updated.
   * 
   * @param request - UpdateEgressProxyRuleGroupAttributeRequest
   * @returns UpdateEgressProxyRuleGroupAttributeResponse
   */
  async updateEgressProxyRuleGroupAttribute(request: $_model.UpdateEgressProxyRuleGroupAttributeRequest): Promise<$_model.UpdateEgressProxyRuleGroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEgressProxyRuleGroupAttributeWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of egress proxy rules in batches.
   * 
   * @remarks
   * When you call this operation to batch update the attributes of existing egress rules in a specified egress rule group, note the following items:
   * - When you modify matching conditions, use AddConditions to add conditions and RemoveConditions to remove conditions.
   * - When you modify the priority (Priority), the priorities of rules in the same effective stage of the same egress rule group must be unique. Valid values: 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. After the system returns a request ID, the modification task continues to run in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Configuring** state, the rules are being modified.
   *     - If the egress rule group is in the **Available** state, the rules are successfully modified.
   * 
   * @param request - UpdateEgressProxyRulesAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEgressProxyRulesAttributeResponse
   */
  async updateEgressProxyRulesAttributeWithOptions(request: $_model.UpdateEgressProxyRulesAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEgressProxyRulesAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.egressProxyRuleGroupId)) {
      body["EgressProxyRuleGroupId"] = request.egressProxyRuleGroupId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.egressProxyRules)) {
      bodyFlat["EgressProxyRules"] = request.egressProxyRules;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEgressProxyRulesAttribute",
      version: "2026-07-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEgressProxyRulesAttributeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEgressProxyRulesAttributeResponse({}));
  }

  /**
   * Updates the attributes of egress proxy rules in batches.
   * 
   * @remarks
   * When you call this operation to batch update the attributes of existing egress rules in a specified egress rule group, note the following items:
   * - When you modify matching conditions, use AddConditions to add conditions and RemoveConditions to remove conditions.
   * - When you modify the priority (Priority), the priorities of rules in the same effective stage of the same egress rule group must be unique. Valid values: 1 to 1000. A smaller value indicates a higher priority.
   * - This operation is asynchronous. After the system returns a request ID, the modification task continues to run in the background. You can call GetEgressProxyRuleGroupAttribute to query the status of the egress rule group:
   *     - If the egress rule group is in the **Configuring** state, the rules are being modified.
   *     - If the egress rule group is in the **Available** state, the rules are successfully modified.
   * 
   * @param request - UpdateEgressProxyRulesAttributeRequest
   * @returns UpdateEgressProxyRulesAttributeResponse
   */
  async updateEgressProxyRulesAttribute(request: $_model.UpdateEgressProxyRulesAttributeRequest): Promise<$_model.UpdateEgressProxyRulesAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEgressProxyRulesAttributeWithOptions(request, runtime);
  }

}
