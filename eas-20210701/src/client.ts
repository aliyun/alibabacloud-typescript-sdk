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
    this._productId = "eas";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-beijing': "pai-eas.cn-beijing.aliyuncs.com",
      'cn-zhangjiakou': "pai-eas.cn-zhangjiakou.aliyuncs.com",
      'cn-hangzhou': "pai-eas.cn-hangzhou.aliyuncs.com",
      'cn-shanghai': "pai-eas.cn-shanghai.aliyuncs.com",
      'cn-shenzhen': "pai-eas.cn-shenzhen.aliyuncs.com",
      'cn-hongkong': "pai-eas.cn-hongkong.aliyuncs.com",
      'ap-southeast-1': "pai-eas.ap-southeast-1.aliyuncs.com",
      'ap-southeast-5': "pai-eas.ap-southeast-5.aliyuncs.com",
      'us-east-1': "pai-eas.us-east-1.aliyuncs.com",
      'us-west-1': "pai-eas.us-west-1.aliyuncs.com",
      'eu-central-1': "pai-eas.eu-central-1.aliyuncs.com",
      'ap-south-1': "pai-eas.ap-south-1.aliyuncs.com",
      'cn-shanghai-finance-1': "pai-eas.cn-shanghai-finance-1.aliyuncs.com",
      'cn-north-2-gov-1': "pai-eas.cn-north-2-gov-1.aliyuncs.com",
      'cn-chengdu': "pai-eas.cn-chengdu.aliyuncs.com",
      'cn-zhongwei': "pai-eas.cn-zhongwei.aliyuncs.com",
      'cn-wulanchabu': "pai-eas.cn-wulanchabu.aliyuncs.com",
      'cn-heyuan': "pai-eas.cn-heyuan.aliyuncs.com",
      'ap-northeast-2': "pai-eas.ap-northeast-2.aliyuncs.com",
      'ap-northeast-1': "pai-eas.ap-northeast-1.aliyuncs.com",
      'cn-guangzhou': "pai-eas.cn-guangzhou.aliyuncs.com",
      'ap-southeast-3': "pai-eas.ap-southeast-3.aliyuncs.com",
      'ap-southeast-7': "pai-eas.ap-southeast-7.aliyuncs.com",
      'ap-southeast-8': "pai-eas.ap-southeast-8.aliyuncs.com",
      'us-southeast-1': "pai-eas.us-southeast-1.aliyuncs.com",
      'na-south-1': "pai-eas.na-south-1.aliyuncs.com",
      'me-east-1': "pai-eas.me-east-1.aliyuncs.com",
      'me-central-1': "pai-eas.me-central-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("eas", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Binds a custom domain name to a dedicated gateway.
   * 
   * @remarks
   * Before binding a custom domain name to a dedicated gateway, enable internal network access (EnableIntranet) or public network access (EnableInternet) by calling UpdateGateway. To enable internal network access, determine the VpcId and VSwitchIds first. Query existing resources by calling ListGateway, DescribeGateway, DescribeVpcs, and DescribeVSwitches in sequence. If necessary, call CreateVSwitch to create a vSwitch, and then call UpdateGateway to complete the network configuration.
   * 
   * @param tmpReq - AttachGatewayDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachGatewayDomainResponse
   */
  async attachGatewayDomainWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.AttachGatewayDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AttachGatewayDomainResponse> {
    tmpReq.validate();
    let request = new $_model.AttachGatewayDomainShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.customDomain)) {
      request.customDomainShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.customDomain, "CustomDomain", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customDomainShrink)) {
      query["CustomDomain"] = request.customDomainShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachGatewayDomain",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/domain/attach`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachGatewayDomainResponse>(await this.callApi(params, req, runtime), new $_model.AttachGatewayDomainResponse({}));
  }

  /**
   * Binds a custom domain name to a dedicated gateway.
   * 
   * @remarks
   * Before binding a custom domain name to a dedicated gateway, enable internal network access (EnableIntranet) or public network access (EnableInternet) by calling UpdateGateway. To enable internal network access, determine the VpcId and VSwitchIds first. Query existing resources by calling ListGateway, DescribeGateway, DescribeVpcs, and DescribeVSwitches in sequence. If necessary, call CreateVSwitch to create a vSwitch, and then call UpdateGateway to complete the network configuration.
   * 
   * @param request - AttachGatewayDomainRequest
   * @returns AttachGatewayDomainResponse
   */
  async attachGatewayDomain(ClusterId: string, GatewayId: string, request: $_model.AttachGatewayDomainRequest): Promise<$_model.AttachGatewayDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.attachGatewayDomainWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Copies a service.
   * 
   * @param tmpReq - CloneServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloneServiceResponse
   */
  async cloneServiceWithOptions(ClusterId: string, ServiceName: string, tmpReq: $_model.CloneServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CloneServiceResponse> {
    tmpReq.validate();
    let request = new $_model.CloneServiceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "Labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labelsShrink)) {
      query["Labels"] = request.labelsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CloneService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/clone`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloneServiceResponse>(await this.callApi(params, req, runtime), new $_model.CloneServiceResponse({}));
  }

  /**
   * Copies a service.
   * 
   * @param request - CloneServiceRequest
   * @returns CloneServiceResponse
   */
  async cloneService(ClusterId: string, ServiceName: string, request: $_model.CloneServiceRequest): Promise<$_model.CloneServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cloneServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Commits the Worker0 container in a custom container service as a new image and redeploys the service.
   * 
   * @param request - CommitServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CommitServiceResponse
   */
  async commitServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.CommitServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CommitServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CommitService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/commit`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CommitServiceResponse>(await this.callApi(params, req, runtime), new $_model.CommitServiceResponse({}));
  }

  /**
   * Commits the Worker0 container in a custom container service as a new image and redeploys the service.
   * 
   * @param request - CommitServiceRequest
   * @returns CommitServiceResponse
   */
  async commitService(ClusterId: string, ServiceName: string, request: $_model.CommitServiceRequest): Promise<$_model.CommitServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.commitServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Creates access permissions for a private gateway to allow specified IP address segments to access the gateway.
   * 
   * @param tmpReq - CreateAclPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAclPolicyResponse
   */
  async createAclPolicyWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.CreateAclPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAclPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAclPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclPolicyList)) {
      request.aclPolicyListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclPolicyList, "AclPolicyList", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aclPolicyListShrink)) {
      query["AclPolicyList"] = request.aclPolicyListShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAclPolicy",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/acl_policy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAclPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateAclPolicyResponse({}));
  }

  /**
   * Creates access permissions for a private gateway to allow specified IP address segments to access the gateway.
   * 
   * @param request - CreateAclPolicyRequest
   * @returns CreateAclPolicyResponse
   */
  async createAclPolicy(ClusterId: string, GatewayId: string, request: $_model.CreateAclPolicyRequest): Promise<$_model.CreateAclPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAclPolicyWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Creates an application service to obtain large language model inference capabilities.
   * 
   * @param request - CreateAppServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAppServiceResponse
   */
  async createAppServiceWithOptions(request: $_model.CreateAppServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAppServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.quotaId)) {
      query["QuotaId"] = request.quotaId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appType)) {
      body["AppType"] = request.appType;
    }

    if (!$dara.isNull(request.appVersion)) {
      body["AppVersion"] = request.appVersion;
    }

    if (!$dara.isNull(request.config)) {
      body["Config"] = request.config;
    }

    if (!$dara.isNull(request.replicas)) {
      body["Replicas"] = request.replicas;
    }

    if (!$dara.isNull(request.serviceName)) {
      body["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceSpec)) {
      body["ServiceSpec"] = request.serviceSpec;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAppService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/app_services`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAppServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateAppServiceResponse({}));
  }

  /**
   * Creates an application service to obtain large language model inference capabilities.
   * 
   * @param request - CreateAppServiceRequest
   * @returns CreateAppServiceResponse
   */
  async createAppService(request: $_model.CreateAppServiceRequest): Promise<$_model.CreateAppServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAppServiceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a stress testing task.
   * 
   * @param request - CreateBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBenchmarkTaskResponse
   */
  async createBenchmarkTaskWithOptions(request: $_model.CreateBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateBenchmarkTaskResponse({}));
  }

  /**
   * Creates a stress testing task.
   * 
   * @param request - CreateBenchmarkTaskRequest
   * @returns CreateBenchmarkTaskResponse
   */
  async createBenchmarkTask(request: $_model.CreateBenchmarkTaskRequest): Promise<$_model.CreateBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createBenchmarkTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates a single dynamic parameter in a specified service.
   * 
   * @remarks
   * ## Request description
   * - This API sends a POST request to a specified path to create a dynamic parameter.
   * - The name of the dynamic parameter (ConfigKey) supports letters, digits, periods, underscores, hyphens, and forward slashes, with a maximum length of 100 characters.
   * - The request body must contain the specific value (Value) of the dynamic parameter.
   * - After the dynamic parameter is created, the API returns the key information of the new dynamic parameter, including the parameter name (Key), value (Value), and the creation and update timestamps.
   * 
   * @param request - CreateConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConfigResponse
   */
  async createConfigWithOptions(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.CreateConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.value)) {
      body["Value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConfig",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/configs/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ConfigType)}/${$dara.URL.percentEncode(Name)}/${$dara.URL.percentEncode(ConfigKey)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConfigResponse>(await this.callApi(params, req, runtime), new $_model.CreateConfigResponse({}));
  }

  /**
   * Creates a single dynamic parameter in a specified service.
   * 
   * @remarks
   * ## Request description
   * - This API sends a POST request to a specified path to create a dynamic parameter.
   * - The name of the dynamic parameter (ConfigKey) supports letters, digits, periods, underscores, hyphens, and forward slashes, with a maximum length of 100 characters.
   * - The request body must contain the specific value (Value) of the dynamic parameter.
   * - After the dynamic parameter is created, the API returns the key information of the new dynamic parameter, including the parameter name (Key), value (Value), and the creation and update timestamps.
   * 
   * @param request - CreateConfigRequest
   * @returns CreateConfigResponse
   */
  async createConfig(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.CreateConfigRequest): Promise<$_model.CreateConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConfigWithOptions(ClusterId, ConfigType, Name, ConfigKey, request, headers, runtime);
  }

  /**
   * Creates a fault injection task.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS before you call this operation.**
   * 
   * @param request - CreateFaultInjectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFaultInjectionResponse
   */
  async createFaultInjectionWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.CreateFaultInjectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFaultInjectionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.faultArgs)) {
      body["FaultArgs"] = request.faultArgs;
    }

    if (!$dara.isNull(request.faultType)) {
      body["FaultType"] = request.faultType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFaultInjection",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/faults`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFaultInjectionResponse>(await this.callApi(params, req, runtime), new $_model.CreateFaultInjectionResponse({}));
  }

  /**
   * Creates a fault injection task.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS before you call this operation.**
   * 
   * @param request - CreateFaultInjectionRequest
   * @returns CreateFaultInjectionResponse
   */
  async createFaultInjection(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.CreateFaultInjectionRequest): Promise<$_model.CreateFaultInjectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createFaultInjectionWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Creates a gateway.
   * 
   * @param request - CreateGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayResponse
   */
  async createGatewayWithOptions(request: $_model.CreateGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceName)) {
      query["ResourceName"] = request.resourceName;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoRenewal)) {
      body["AutoRenewal"] = request.autoRenewal;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.enableInternet)) {
      body["EnableInternet"] = request.enableInternet;
    }

    if (!$dara.isNull(request.enableIntranet)) {
      body["EnableIntranet"] = request.enableIntranet;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["GatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.replicas)) {
      body["Replicas"] = request.replicas;
    }

    if (!$dara.isNull(request.workspaceId)) {
      body["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGateway",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayResponse({}));
  }

  /**
   * Creates a gateway.
   * 
   * @param request - CreateGatewayRequest
   * @returns CreateGatewayResponse
   */
  async createGateway(request: $_model.CreateGatewayRequest): Promise<$_model.CreateGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGatewayWithOptions(request, headers, runtime);
  }

  /**
   * Creates an internal access endpoint for a private gateway.
   * 
   * @remarks
   * *Before calling this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateGatewayIntranetLinkedVpcRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayIntranetLinkedVpcResponse
   */
  async createGatewayIntranetLinkedVpcWithOptions(ClusterId: string, GatewayId: string, request: $_model.CreateGatewayIntranetLinkedVpcRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayIntranetLinkedVpcResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountId)) {
      query["AccountId"] = request.accountId;
    }

    if (!$dara.isNull(request.enableAuthoritativeDns)) {
      query["EnableAuthoritativeDns"] = request.enableAuthoritativeDns;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayIntranetLinkedVpc",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayIntranetLinkedVpcResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayIntranetLinkedVpcResponse({}));
  }

  /**
   * Creates an internal access endpoint for a private gateway.
   * 
   * @remarks
   * *Before calling this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateGatewayIntranetLinkedVpcRequest
   * @returns CreateGatewayIntranetLinkedVpcResponse
   */
  async createGatewayIntranetLinkedVpc(ClusterId: string, GatewayId: string, request: $_model.CreateGatewayIntranetLinkedVpcRequest): Promise<$_model.CreateGatewayIntranetLinkedVpcResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGatewayIntranetLinkedVpcWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Creates a cross-VPC connection for the internal access endpoint of a gateway.
   * 
   * @param tmpReq - CreateGatewayIntranetLinkedVpcPeerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayIntranetLinkedVpcPeerResponse
   */
  async createGatewayIntranetLinkedVpcPeerWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.CreateGatewayIntranetLinkedVpcPeerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayIntranetLinkedVpcPeerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGatewayIntranetLinkedVpcPeerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.peerVpcs)) {
      request.peerVpcsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.peerVpcs, "PeerVpcs", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.peerVpcsShrink)) {
      query["PeerVpcs"] = request.peerVpcsShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayIntranetLinkedVpcPeer",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc_peer`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayIntranetLinkedVpcPeerResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayIntranetLinkedVpcPeerResponse({}));
  }

  /**
   * Creates a cross-VPC connection for the internal access endpoint of a gateway.
   * 
   * @param request - CreateGatewayIntranetLinkedVpcPeerRequest
   * @returns CreateGatewayIntranetLinkedVpcPeerResponse
   */
  async createGatewayIntranetLinkedVpcPeer(ClusterId: string, GatewayId: string, request: $_model.CreateGatewayIntranetLinkedVpcPeerRequest): Promise<$_model.CreateGatewayIntranetLinkedVpcPeerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGatewayIntranetLinkedVpcPeerWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Creates a service group.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS) before you call this operation.**
   * 
   * @param request - CreateGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupResponse
   */
  async createGroupWithOptions(request: $_model.CreateGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.network)) {
      body["Network"] = request.network;
    }

    if (!$dara.isNull(request.workSpaceId)) {
      body["WorkSpaceId"] = request.workSpaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroup",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupResponse({}));
  }

  /**
   * Creates a service group.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS) before you call this operation.**
   * 
   * @param request - CreateGroupRequest
   * @returns CreateGroupResponse
   */
  async createGroup(request: $_model.CreateGroupRequest): Promise<$_model.CreateGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupWithOptions(request, headers, runtime);
  }

  /**
   * Creates a resource group.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceResponse
   */
  async createResourceWithOptions(request: $_model.CreateResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoRenewal)) {
      body["AutoRenewal"] = request.autoRenewal;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.ecsInstanceCount)) {
      body["EcsInstanceCount"] = request.ecsInstanceCount;
    }

    if (!$dara.isNull(request.ecsInstanceType)) {
      body["EcsInstanceType"] = request.ecsInstanceType;
    }

    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.resourceName)) {
      body["ResourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.selfManagedResourceOptions)) {
      body["SelfManagedResourceOptions"] = request.selfManagedResourceOptions;
    }

    if (!$dara.isNull(request.systemDiskPerformanceLevel)) {
      body["SystemDiskPerformanceLevel"] = request.systemDiskPerformanceLevel;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.usageMode)) {
      body["UsageMode"] = request.usageMode;
    }

    if (!$dara.isNull(request.zone)) {
      body["Zone"] = request.zone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceResponse({}));
  }

  /**
   * Creates a resource group.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateResourceRequest
   * @returns CreateResourceResponse
   */
  async createResource(request: $_model.CreateResourceRequest): Promise<$_model.CreateResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createResourceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a new machine instance in a dedicated resource group.
   * 
   * @remarks
   * *Before you use this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateResourceInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceInstancesResponse
   */
  async createResourceInstancesWithOptions(ClusterId: string, ResourceId: string, request: $_model.CreateResourceInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceInstancesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoRenewal)) {
      body["AutoRenewal"] = request.autoRenewal;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.ecsInstanceCount)) {
      body["EcsInstanceCount"] = request.ecsInstanceCount;
    }

    if (!$dara.isNull(request.ecsInstanceType)) {
      body["EcsInstanceType"] = request.ecsInstanceType;
    }

    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.systemDiskPerformanceLevel)) {
      body["SystemDiskPerformanceLevel"] = request.systemDiskPerformanceLevel;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.userData)) {
      body["UserData"] = request.userData;
    }

    if (!$dara.isNull(request.zone)) {
      body["Zone"] = request.zone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResourceInstances",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceInstancesResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceInstancesResponse({}));
  }

  /**
   * Creates a new machine instance in a dedicated resource group.
   * 
   * @remarks
   * *Before you use this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateResourceInstancesRequest
   * @returns CreateResourceInstancesResponse
   */
  async createResourceInstances(ClusterId: string, ResourceId: string, request: $_model.CreateResourceInstancesRequest): Promise<$_model.CreateResourceInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createResourceInstancesWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Enables the Simple Log Service (SLS) log delivery feature for a resource group.
   * 
   * @param request - CreateResourceLogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceLogResponse
   */
  async createResourceLogWithOptions(ClusterId: string, ResourceId: string, request: $_model.CreateResourceLogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceLogResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.logStore)) {
      body["LogStore"] = request.logStore;
    }

    if (!$dara.isNull(request.projectName)) {
      body["ProjectName"] = request.projectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResourceLog",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/log`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceLogResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceLogResponse({}));
  }

  /**
   * Enables the Simple Log Service (SLS) log delivery feature for a resource group.
   * 
   * @param request - CreateResourceLogRequest
   * @returns CreateResourceLogResponse
   */
  async createResourceLog(ClusterId: string, ResourceId: string, request: $_model.CreateResourceLogRequest): Promise<$_model.CreateResourceLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createResourceLogWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Creates a PAI-EAS service.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param tmpReq - CreateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceResponse
   */
  async createServiceWithOptions(tmpReq: $_model.CreateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateServiceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "Labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.develop)) {
      query["Develop"] = request.develop;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.labelsShrink)) {
      query["Labels"] = request.labelsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceResponse({}));
  }

  /**
   * Creates a PAI-EAS service.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - CreateServiceRequest
   * @returns CreateServiceResponse
   */
  async createService(request: $_model.CreateServiceRequest): Promise<$_model.CreateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceWithOptions(request, headers, runtime);
  }

  /**
   * Enables the auto-scaling feature for a service and creates an auto-scaling controller for the service.
   * 
   * @param request - CreateServiceAutoScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceAutoScalerResponse
   */
  async createServiceAutoScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.CreateServiceAutoScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceAutoScalerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.behavior)) {
      body["behavior"] = request.behavior;
    }

    if (!$dara.isNull(request.max)) {
      body["max"] = request.max;
    }

    if (!$dara.isNull(request.min)) {
      body["min"] = request.min;
    }

    if (!$dara.isNull(request.scaleStrategies)) {
      body["scaleStrategies"] = request.scaleStrategies;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceAutoScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/autoscaler`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceAutoScalerResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceAutoScalerResponse({}));
  }

  /**
   * Enables the auto-scaling feature for a service and creates an auto-scaling controller for the service.
   * 
   * @param request - CreateServiceAutoScalerRequest
   * @returns CreateServiceAutoScalerResponse
   */
  async createServiceAutoScaler(ClusterId: string, ServiceName: string, request: $_model.CreateServiceAutoScalerRequest): Promise<$_model.CreateServiceAutoScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceAutoScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Enables the scheduled scaling feature for a service.
   * 
   * @param request - CreateServiceCronScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceCronScalerResponse
   */
  async createServiceCronScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.CreateServiceCronScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceCronScalerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.excludeDates)) {
      body["ExcludeDates"] = request.excludeDates;
    }

    if (!$dara.isNull(request.scaleJobs)) {
      body["ScaleJobs"] = request.scaleJobs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceCronScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/cronscaler`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceCronScalerResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceCronScalerResponse({}));
  }

  /**
   * Enables the scheduled scaling feature for a service.
   * 
   * @param request - CreateServiceCronScalerRequest
   * @returns CreateServiceCronScalerResponse
   */
  async createServiceCronScaler(ClusterId: string, ServiceName: string, request: $_model.CreateServiceCronScalerRequest): Promise<$_model.CreateServiceCronScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceCronScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Retrieves the token and WebSocket URL required to log on to a container.
   * 
   * @param request - CreateServiceInstanceTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceInstanceTokenResponse
   */
  async createServiceInstanceTokenWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.CreateServiceInstanceTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceInstanceTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.actionType)) {
      query["ActionType"] = request.actionType;
    }

    if (!$dara.isNull(request.workerName)) {
      query["WorkerName"] = request.workerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceInstanceToken",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/token`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceInstanceTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceInstanceTokenResponse({}));
  }

  /**
   * Retrieves the token and WebSocket URL required to log on to a container.
   * 
   * @param request - CreateServiceInstanceTokenRequest
   * @returns CreateServiceInstanceTokenResponse
   */
  async createServiceInstanceToken(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.CreateServiceInstanceTokenRequest): Promise<$_model.CreateServiceInstanceTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceInstanceTokenWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Enables the service traffic mirroring feature to mirror requests received by one service to another service.
   * 
   * @param request - CreateServiceMirrorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceMirrorResponse
   */
  async createServiceMirrorWithOptions(ClusterId: string, ServiceName: string, request: $_model.CreateServiceMirrorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceMirrorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ratio)) {
      body["Ratio"] = request.ratio;
    }

    if (!$dara.isNull(request.target)) {
      body["Target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceMirror",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/mirror`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceMirrorResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceMirrorResponse({}));
  }

  /**
   * Enables the service traffic mirroring feature to mirror requests received by one service to another service.
   * 
   * @param request - CreateServiceMirrorRequest
   * @returns CreateServiceMirrorResponse
   */
  async createServiceMirror(ClusterId: string, ServiceName: string, request: $_model.CreateServiceMirrorRequest): Promise<$_model.CreateServiceMirrorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceMirrorWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Creates a service update plan.
   * 
   * @remarks
   * ## Request description
   * - **Mutually exclusive policies**: You can choose only one of the Partition (partition-based rollout) and Batch (batch-based rollout) policies. You cannot use both at the same time.
   * - **Rate limit**: Up to 100 requests per second.
   * - **Authorization**: You must have the eas:CreateServiceRollout permission to call this operation.
   * - **Resource ARN**: acs:eas:{#regionId}:{#accountId}:service/{#ServiceName}.
   * - **Pause rollout**: You can pause the rollout process by setting the Paused parameter to true. You can then resume or cancel the rollout by calling the UpdateServiceRollout operation.
   * - **Monitoring and rollback**: Continuously monitor service metrics during the rollout to promptly identify and resolve issues. To roll back, adjust the Partition value or delete the rollout policy.
   * 
   * @param request - CreateServiceRolloutRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceRolloutResponse
   */
  async createServiceRolloutWithOptions(ClusterId: string, ServiceName: string, request: $_model.CreateServiceRolloutRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceRolloutResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.batch)) {
      body["Batch"] = request.batch;
    }

    if (!$dara.isNull(request.partition)) {
      body["Partition"] = request.partition;
    }

    if (!$dara.isNull(request.paused)) {
      body["Paused"] = request.paused;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceRollout",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/rollout`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceRolloutResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceRolloutResponse({}));
  }

  /**
   * Creates a service update plan.
   * 
   * @remarks
   * ## Request description
   * - **Mutually exclusive policies**: You can choose only one of the Partition (partition-based rollout) and Batch (batch-based rollout) policies. You cannot use both at the same time.
   * - **Rate limit**: Up to 100 requests per second.
   * - **Authorization**: You must have the eas:CreateServiceRollout permission to call this operation.
   * - **Resource ARN**: acs:eas:{#regionId}:{#accountId}:service/{#ServiceName}.
   * - **Pause rollout**: You can pause the rollout process by setting the Paused parameter to true. You can then resume or cancel the rollout by calling the UpdateServiceRollout operation.
   * - **Monitoring and rollback**: Continuously monitor service metrics during the rollout to promptly identify and resolve issues. To roll back, adjust the Partition value or delete the rollout policy.
   * 
   * @param request - CreateServiceRolloutRequest
   * @returns CreateServiceRolloutResponse
   */
  async createServiceRollout(ClusterId: string, ServiceName: string, request: $_model.CreateServiceRolloutRequest): Promise<$_model.CreateServiceRolloutResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceRolloutWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Creates a virtual resource group.
   * 
   * @param request - CreateVirtualResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVirtualResourceResponse
   */
  async createVirtualResourceWithOptions(request: $_model.CreateVirtualResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVirtualResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.disableSpotProtectionPeriod)) {
      body["DisableSpotProtectionPeriod"] = request.disableSpotProtectionPeriod;
    }

    if (!$dara.isNull(request.resources)) {
      body["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.virtualResourceName)) {
      body["VirtualResourceName"] = request.virtualResourceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVirtualResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/virtualresources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVirtualResourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateVirtualResourceResponse({}));
  }

  /**
   * Creates a virtual resource group.
   * 
   * @param request - CreateVirtualResourceRequest
   * @returns CreateVirtualResourceResponse
   */
  async createVirtualResource(request: $_model.CreateVirtualResourceRequest): Promise<$_model.CreateVirtualResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createVirtualResourceWithOptions(request, headers, runtime);
  }

  /**
   * Removes access permissions for a gateway. The removed IP address ranges no longer have access to the gateway.
   * 
   * @param tmpReq - DeleteAclPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAclPolicyResponse
   */
  async deleteAclPolicyWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.DeleteAclPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAclPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAclPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aclPolicyList)) {
      request.aclPolicyListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aclPolicyList, "AclPolicyList", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aclPolicyListShrink)) {
      query["AclPolicyList"] = request.aclPolicyListShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAclPolicy",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/acl_policy`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAclPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAclPolicyResponse({}));
  }

  /**
   * Removes access permissions for a gateway. The removed IP address ranges no longer have access to the gateway.
   * 
   * @param request - DeleteAclPolicyRequest
   * @returns DeleteAclPolicyResponse
   */
  async deleteAclPolicy(ClusterId: string, GatewayId: string, request: $_model.DeleteAclPolicyRequest): Promise<$_model.DeleteAclPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAclPolicyWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Deletes a specified stress testing task.
   * 
   * @param request - DeleteBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBenchmarkTaskResponse
   */
  async deleteBenchmarkTaskWithOptions(ClusterId: string, TaskName: string, request: $_model.DeleteBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBenchmarkTaskResponse({}));
  }

  /**
   * Deletes a specified stress testing task.
   * 
   * @param request - DeleteBenchmarkTaskRequest
   * @returns DeleteBenchmarkTaskResponse
   */
  async deleteBenchmarkTask(ClusterId: string, TaskName: string, request: $_model.DeleteBenchmarkTaskRequest): Promise<$_model.DeleteBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteBenchmarkTaskWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Deletes a single dynamic parameter for a specified service.
   * 
   * @remarks
   * ## Request description
   * This operation deletes a specific configuration item by specifying the cluster ID, configuration type, service name, and configuration item name. Ensure that the parameter values are accurate to prevent the accidental deletion of important configurations.
   * 
   * @param request - DeleteConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConfigResponse
   */
  async deleteConfigWithOptions(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.DeleteConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConfig",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/configs/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ConfigType)}/${$dara.URL.percentEncode(Name)}/${$dara.URL.percentEncode(ConfigKey)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConfigResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConfigResponse({}));
  }

  /**
   * Deletes a single dynamic parameter for a specified service.
   * 
   * @remarks
   * ## Request description
   * This operation deletes a specific configuration item by specifying the cluster ID, configuration type, service name, and configuration item name. Ensure that the parameter values are accurate to prevent the accidental deletion of important configurations.
   * 
   * @param request - DeleteConfigRequest
   * @returns DeleteConfigResponse
   */
  async deleteConfig(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.DeleteConfigRequest): Promise<$_model.DeleteConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConfigWithOptions(ClusterId, ConfigType, Name, ConfigKey, request, headers, runtime);
  }

  /**
   * Deletes a fault injection task.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS).**
   * 
   * @param request - DeleteFaultInjectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFaultInjectionResponse
   */
  async deleteFaultInjectionWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, FaultType: string, request: $_model.DeleteFaultInjectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFaultInjectionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFaultInjection",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/faults/${$dara.URL.percentEncode(FaultType)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFaultInjectionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFaultInjectionResponse({}));
  }

  /**
   * Deletes a fault injection task.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS).**
   * 
   * @param request - DeleteFaultInjectionRequest
   * @returns DeleteFaultInjectionResponse
   */
  async deleteFaultInjection(ClusterId: string, ServiceName: string, InstanceName: string, FaultType: string, request: $_model.DeleteFaultInjectionRequest): Promise<$_model.DeleteFaultInjectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteFaultInjectionWithOptions(ClusterId, ServiceName, InstanceName, FaultType, request, headers, runtime);
  }

  /**
   * Deletes a private gateway.
   * 
   * @param request - DeleteGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayResponse
   */
  async deleteGatewayWithOptions(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGateway",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayResponse({}));
  }

  /**
   * Deletes a private gateway.
   * 
   * @param request - DeleteGatewayRequest
   * @returns DeleteGatewayResponse
   */
  async deleteGateway(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayRequest): Promise<$_model.DeleteGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Deletes an internal endpoint of a private gateway.
   * 
   * @param request - DeleteGatewayIntranetLinkedVpcRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayIntranetLinkedVpcResponse
   */
  async deleteGatewayIntranetLinkedVpcWithOptions(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayIntranetLinkedVpcRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayIntranetLinkedVpcResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayIntranetLinkedVpc",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayIntranetLinkedVpcResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayIntranetLinkedVpcResponse({}));
  }

  /**
   * Deletes an internal endpoint of a private gateway.
   * 
   * @param request - DeleteGatewayIntranetLinkedVpcRequest
   * @returns DeleteGatewayIntranetLinkedVpcResponse
   */
  async deleteGatewayIntranetLinkedVpc(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayIntranetLinkedVpcRequest): Promise<$_model.DeleteGatewayIntranetLinkedVpcResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayIntranetLinkedVpcWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Deletes a VPC peering connection from an internal endpoint of a gateway.
   * 
   * @param tmpReq - DeleteGatewayIntranetLinkedVpcPeerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayIntranetLinkedVpcPeerResponse
   */
  async deleteGatewayIntranetLinkedVpcPeerWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.DeleteGatewayIntranetLinkedVpcPeerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayIntranetLinkedVpcPeerResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteGatewayIntranetLinkedVpcPeerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.peerVpcs)) {
      request.peerVpcsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.peerVpcs, "PeerVpcs", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.peerVpcsShrink)) {
      query["PeerVpcs"] = request.peerVpcsShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayIntranetLinkedVpcPeer",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc_peer`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayIntranetLinkedVpcPeerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayIntranetLinkedVpcPeerResponse({}));
  }

  /**
   * Deletes a VPC peering connection from an internal endpoint of a gateway.
   * 
   * @param request - DeleteGatewayIntranetLinkedVpcPeerRequest
   * @returns DeleteGatewayIntranetLinkedVpcPeerResponse
   */
  async deleteGatewayIntranetLinkedVpcPeer(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayIntranetLinkedVpcPeerRequest): Promise<$_model.DeleteGatewayIntranetLinkedVpcPeerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayIntranetLinkedVpcPeerWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Deletes gateway labels.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param tmpReq - DeleteGatewayLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayLabelResponse
   */
  async deleteGatewayLabelWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.DeleteGatewayLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayLabelResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteGatewayLabelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labelKeys)) {
      request.labelKeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelKeys, "LabelKeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labelKeysShrink)) {
      query["LabelKeys"] = request.labelKeysShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/label`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayLabelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayLabelResponse({}));
  }

  /**
   * Deletes gateway labels.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - DeleteGatewayLabelRequest
   * @returns DeleteGatewayLabelResponse
   */
  async deleteGatewayLabel(ClusterId: string, GatewayId: string, request: $_model.DeleteGatewayLabelRequest): Promise<$_model.DeleteGatewayLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayLabelWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Deletes a service group.
   * 
   * @param request - DeleteGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGroupResponse
   */
  async deleteGroupWithOptions(ClusterId: string, GroupName: string, request: $_model.DeleteGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cascadeDelete)) {
      query["CascadeDelete"] = request.cascadeDelete;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGroup",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GroupName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGroupResponse({}));
  }

  /**
   * Deletes a service group.
   * 
   * @param request - DeleteGroupRequest
   * @returns DeleteGroupResponse
   */
  async deleteGroup(ClusterId: string, GroupName: string, request: $_model.DeleteGroupRequest): Promise<$_model.DeleteGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGroupWithOptions(ClusterId, GroupName, request, headers, runtime);
  }

  /**
   * Deletes an existing resource group. A resource group can be deleted only when it contains no task services or resource instances.
   * 
   * @param request - DeleteResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceResponse
   */
  async deleteResourceWithOptions(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceResponse({}));
  }

  /**
   * Deletes an existing resource group. A resource group can be deleted only when it contains no task services or resource instances.
   * 
   * @param request - DeleteResourceRequest
   * @returns DeleteResourceResponse
   */
  async deleteResource(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceRequest): Promise<$_model.DeleteResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Disables the virtual private cloud (VPC) direct connection feature for a dedicated resource group.
   * 
   * @param request - DeleteResourceDLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceDLinkResponse
   */
  async deleteResourceDLinkWithOptions(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceDLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceDLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceDLink",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/dlink`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceDLinkResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceDLinkResponse({}));
  }

  /**
   * Disables the virtual private cloud (VPC) direct connection feature for a dedicated resource group.
   * 
   * @param request - DeleteResourceDLinkRequest
   * @returns DeleteResourceDLinkResponse
   */
  async deleteResourceDLink(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceDLinkRequest): Promise<$_model.DeleteResourceDLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceDLinkWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Deletes instance tags from a resource group.
   * 
   * @param tmpReq - DeleteResourceInstanceLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceInstanceLabelResponse
   */
  async deleteResourceInstanceLabelWithOptions(ClusterId: string, ResourceId: string, tmpReq: $_model.DeleteResourceInstanceLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceInstanceLabelResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteResourceInstanceLabelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    if (!$dara.isNull(tmpReq.keys)) {
      request.keysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.keys, "Keys", "simple");
    }

    if (!$dara.isNull(tmpReq.labelKeys)) {
      request.labelKeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelKeys, "LabelKeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allInstances)) {
      query["AllInstances"] = request.allInstances;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.keysShrink)) {
      query["Keys"] = request.keysShrink;
    }

    if (!$dara.isNull(request.labelKeysShrink)) {
      query["LabelKeys"] = request.labelKeysShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceInstanceLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/label`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceInstanceLabelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceInstanceLabelResponse({}));
  }

  /**
   * Deletes instance tags from a resource group.
   * 
   * @param request - DeleteResourceInstanceLabelRequest
   * @returns DeleteResourceInstanceLabelResponse
   */
  async deleteResourceInstanceLabel(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceInstanceLabelRequest): Promise<$_model.DeleteResourceInstanceLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceInstanceLabelWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Deletes instances in a dedicated resource group. You can delete only pay-as-you-go instances as a regular user.
   * 
   * @param request - DeleteResourceInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceInstancesResponse
   */
  async deleteResourceInstancesWithOptions(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allFailed)) {
      query["AllFailed"] = request.allFailed;
    }

    if (!$dara.isNull(request.instanceList)) {
      query["InstanceList"] = request.instanceList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceInstances",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instances`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceInstancesResponse({}));
  }

  /**
   * Deletes instances in a dedicated resource group. You can delete only pay-as-you-go instances as a regular user.
   * 
   * @param request - DeleteResourceInstancesRequest
   * @returns DeleteResourceInstancesResponse
   */
  async deleteResourceInstances(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceInstancesRequest): Promise<$_model.DeleteResourceInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceInstancesWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Disables the Simple Log Service (SLS) log delivery feature for a dedicated resource group.
   * 
   * @param request - DeleteResourceLogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceLogResponse
   */
  async deleteResourceLogWithOptions(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceLogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceLogResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceLog",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/log`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceLogResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceLogResponse({}));
  }

  /**
   * Disables the Simple Log Service (SLS) log delivery feature for a dedicated resource group.
   * 
   * @param request - DeleteResourceLogRequest
   * @returns DeleteResourceLogResponse
   */
  async deleteResourceLog(ClusterId: string, ResourceId: string, request: $_model.DeleteResourceLogRequest): Promise<$_model.DeleteResourceLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceLogWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Deletes a specified service.
   * 
   * @param request - DeleteServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceResponse
   */
  async deleteServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceResponse({}));
  }

  /**
   * Deletes a specified service.
   * 
   * @param request - DeleteServiceRequest
   * @returns DeleteServiceResponse
   */
  async deleteService(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceRequest): Promise<$_model.DeleteServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Deletes the existing Autoscaler controller and disables the Autoscaler feature for a service.
   * 
   * @param request - DeleteServiceAutoScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceAutoScalerResponse
   */
  async deleteServiceAutoScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceAutoScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceAutoScalerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceAutoScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/autoscaler`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceAutoScalerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceAutoScalerResponse({}));
  }

  /**
   * Deletes the existing Autoscaler controller and disables the Autoscaler feature for a service.
   * 
   * @param request - DeleteServiceAutoScalerRequest
   * @returns DeleteServiceAutoScalerResponse
   */
  async deleteServiceAutoScaler(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceAutoScalerRequest): Promise<$_model.DeleteServiceAutoScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceAutoScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Disables the Cronscaler feature for a service.
   * 
   * @param request - DeleteServiceCronScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceCronScalerResponse
   */
  async deleteServiceCronScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceCronScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceCronScalerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceCronScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/cronscaler`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceCronScalerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceCronScalerResponse({}));
  }

  /**
   * Disables the Cronscaler feature for a service.
   * 
   * @param request - DeleteServiceCronScalerRequest
   * @returns DeleteServiceCronScalerResponse
   */
  async deleteServiceCronScaler(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceCronScalerRequest): Promise<$_model.DeleteServiceCronScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceCronScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Restarts specified instances of a service.
   * 
   * @remarks
   * *Before you call this operation, make sure that you understand the billing methods and&#x20;**[**pricing**](https://help.aliyun.com/document_detail/144261.html)**&#x20;of Elastic Algorithm Service (EAS).**
   * 
   * @param request - DeleteServiceInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceInstancesResponse
   */
  async deleteServiceInstancesWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.container)) {
      query["Container"] = request.container;
    }

    if (!$dara.isNull(request.instanceList)) {
      query["InstanceList"] = request.instanceList;
    }

    if (!$dara.isNull(request.isReplica)) {
      query["IsReplica"] = request.isReplica;
    }

    if (!$dara.isNull(request.softRestart)) {
      query["SoftRestart"] = request.softRestart;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceInstances",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceInstancesResponse({}));
  }

  /**
   * Restarts specified instances of a service.
   * 
   * @remarks
   * *Before you call this operation, make sure that you understand the billing methods and&#x20;**[**pricing**](https://help.aliyun.com/document_detail/144261.html)**&#x20;of Elastic Algorithm Service (EAS).**
   * 
   * @param request - DeleteServiceInstancesRequest
   * @returns DeleteServiceInstancesResponse
   */
  async deleteServiceInstances(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceInstancesRequest): Promise<$_model.DeleteServiceInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceInstancesWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Deletes a service label.
   * 
   * @param tmpReq - DeleteServiceLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceLabelResponse
   */
  async deleteServiceLabelWithOptions(ClusterId: string, ServiceName: string, tmpReq: $_model.DeleteServiceLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceLabelResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteServiceLabelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.keys)) {
      request.keysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.keys, "Keys", "simple");
    }

    if (!$dara.isNull(tmpReq.labelKeys)) {
      request.labelKeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelKeys, "LabelKeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keysShrink)) {
      query["Keys"] = request.keysShrink;
    }

    if (!$dara.isNull(request.labelKeysShrink)) {
      query["LabelKeys"] = request.labelKeysShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/label`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceLabelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceLabelResponse({}));
  }

  /**
   * Deletes a service label.
   * 
   * @param request - DeleteServiceLabelRequest
   * @returns DeleteServiceLabelResponse
   */
  async deleteServiceLabel(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceLabelRequest): Promise<$_model.DeleteServiceLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceLabelWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Disables the traffic mirroring feature for a service.
   * 
   * @param request - DeleteServiceMirrorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceMirrorResponse
   */
  async deleteServiceMirrorWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceMirrorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceMirrorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceMirror",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/mirror`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceMirrorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceMirrorResponse({}));
  }

  /**
   * Disables the traffic mirroring feature for a service.
   * 
   * @param request - DeleteServiceMirrorRequest
   * @returns DeleteServiceMirrorResponse
   */
  async deleteServiceMirror(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceMirrorRequest): Promise<$_model.DeleteServiceMirrorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceMirrorWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Deletes a service update plan.
   * 
   * @remarks
   * Deletes the update plan for a specified service.
   * 
   * @param request - DeleteServiceRolloutRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceRolloutResponse
   */
  async deleteServiceRolloutWithOptions(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceRolloutRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceRolloutResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceRollout",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/rollout`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceRolloutResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceRolloutResponse({}));
  }

  /**
   * Deletes a service update plan.
   * 
   * @remarks
   * Deletes the update plan for a specified service.
   * 
   * @param request - DeleteServiceRolloutRequest
   * @returns DeleteServiceRolloutResponse
   */
  async deleteServiceRollout(ClusterId: string, ServiceName: string, request: $_model.DeleteServiceRolloutRequest): Promise<$_model.DeleteServiceRolloutResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceRolloutWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Deletes an existing virtual resource group. You can delete a virtual resource group only when it contains no service tasks.
   * 
   * @param request - DeleteVirtualResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVirtualResourceResponse
   */
  async deleteVirtualResourceWithOptions(ClusterId: string, VirtualResourceId: string, request: $_model.DeleteVirtualResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVirtualResourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVirtualResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/virtualresources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(VirtualResourceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVirtualResourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVirtualResourceResponse({}));
  }

  /**
   * Deletes an existing virtual resource group. You can delete a virtual resource group only when it contains no service tasks.
   * 
   * @param request - DeleteVirtualResourceRequest
   * @returns DeleteVirtualResourceResponse
   */
  async deleteVirtualResource(ClusterId: string, VirtualResourceId: string, request: $_model.DeleteVirtualResourceRequest): Promise<$_model.DeleteVirtualResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteVirtualResourceWithOptions(ClusterId, VirtualResourceId, request, headers, runtime);
  }

  /**
   * Queries the details of an artifact.
   * 
   * @param request - DescribeArtifactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeArtifactResponse
   */
  async describeArtifactWithOptions(ClusterId: string, ArtifactName: string, request: $_model.DescribeArtifactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeArtifactResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeArtifact",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/artifacts/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ArtifactName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeArtifactResponse>(await this.callApi(params, req, runtime), new $_model.DescribeArtifactResponse({}));
  }

  /**
   * Queries the details of an artifact.
   * 
   * @param request - DescribeArtifactRequest
   * @returns DescribeArtifactResponse
   */
  async describeArtifact(ClusterId: string, ArtifactName: string, request: $_model.DescribeArtifactRequest): Promise<$_model.DescribeArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeArtifactWithOptions(ClusterId, ArtifactName, request, headers, runtime);
  }

  /**
   * Retrieves the detailed configuration of a specified stress testing task.
   * 
   * @param request - DescribeBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBenchmarkTaskResponse
   */
  async describeBenchmarkTaskWithOptions(ClusterId: string, TaskName: string, request: $_model.DescribeBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBenchmarkTaskResponse({}));
  }

  /**
   * Retrieves the detailed configuration of a specified stress testing task.
   * 
   * @param request - DescribeBenchmarkTaskRequest
   * @returns DescribeBenchmarkTaskResponse
   */
  async describeBenchmarkTask(ClusterId: string, TaskName: string, request: $_model.DescribeBenchmarkTaskRequest): Promise<$_model.DescribeBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeBenchmarkTaskWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Retrieves the report of a specified stress testing task.
   * 
   * @param request - DescribeBenchmarkTaskReportRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBenchmarkTaskReportResponse
   */
  async describeBenchmarkTaskReportWithOptions(ClusterId: string, TaskName: string, request: $_model.DescribeBenchmarkTaskReportRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBenchmarkTaskReportResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reportType)) {
      query["ReportType"] = request.reportType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBenchmarkTaskReport",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}/report`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBenchmarkTaskReportResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBenchmarkTaskReportResponse({}));
  }

  /**
   * Retrieves the report of a specified stress testing task.
   * 
   * @param request - DescribeBenchmarkTaskReportRequest
   * @returns DescribeBenchmarkTaskReportResponse
   */
  async describeBenchmarkTaskReport(ClusterId: string, TaskName: string, request: $_model.DescribeBenchmarkTaskReportRequest): Promise<$_model.DescribeBenchmarkTaskReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeBenchmarkTaskReportWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Queries the details of a private gateway.
   * 
   * @param request - DescribeGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayResponse
   */
  async describeGatewayWithOptions(ClusterId: string, GatewayId: string, request: $_model.DescribeGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGateway",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayResponse({}));
  }

  /**
   * Queries the details of a private gateway.
   * 
   * @param request - DescribeGatewayRequest
   * @returns DescribeGatewayResponse
   */
  async describeGateway(ClusterId: string, GatewayId: string, request: $_model.DescribeGatewayRequest): Promise<$_model.DescribeGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeGatewayWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Queries the information about a service group.
   * 
   * @param request - DescribeGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGroupResponse
   */
  async describeGroupWithOptions(ClusterId: string, GroupName: string, request: $_model.DescribeGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGroup",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GroupName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGroupResponse({}));
  }

  /**
   * Queries the information about a service group.
   * 
   * @param request - DescribeGroupRequest
   * @returns DescribeGroupResponse
   */
  async describeGroup(ClusterId: string, GroupName: string, request: $_model.DescribeGroupRequest): Promise<$_model.DescribeGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeGroupWithOptions(ClusterId, GroupName, request, headers, runtime);
  }

  /**
   * Retrieves a list of group endpoints.
   * 
   * @param request - DescribeGroupEndpointsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGroupEndpointsResponse
   */
  async describeGroupEndpointsWithOptions(ClusterId: string, GroupName: string, request: $_model.DescribeGroupEndpointsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupEndpointsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGroupEndpoints",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GroupName)}/endpoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGroupEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGroupEndpointsResponse({}));
  }

  /**
   * Retrieves a list of group endpoints.
   * 
   * @param request - DescribeGroupEndpointsRequest
   * @returns DescribeGroupEndpointsResponse
   */
  async describeGroupEndpoints(ClusterId: string, GroupName: string, request: $_model.DescribeGroupEndpointsRequest): Promise<$_model.DescribeGroupEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeGroupEndpointsWithOptions(ClusterId, GroupName, request, headers, runtime);
  }

  /**
   * Returns a list of available machine specifications.
   * 
   * @param tmpReq - DescribeMachineSpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMachineSpecResponse
   */
  async describeMachineSpecWithOptions(tmpReq: $_model.DescribeMachineSpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMachineSpecResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeMachineSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceTypes)) {
      request.instanceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceTypes, "InstanceTypes", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.instanceTypesShrink)) {
      query["InstanceTypes"] = request.instanceTypesShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMachineSpec",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/public/instance_types`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMachineSpecResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMachineSpecResponse({}));
  }

  /**
   * Returns a list of available machine specifications.
   * 
   * @param request - DescribeMachineSpecRequest
   * @returns DescribeMachineSpecResponse
   */
  async describeMachineSpec(request: $_model.DescribeMachineSpecRequest): Promise<$_model.DescribeMachineSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeMachineSpecWithOptions(request, headers, runtime);
  }

  /**
   * Queries available regions.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries available regions.
   * @returns DescribeRegionsResponse
   */
  async describeRegions(): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRegionsWithOptions(headers, runtime);
  }

  /**
   * Retrieves the details of a resource group.
   * 
   * @param request - DescribeResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceResponse
   */
  async describeResourceWithOptions(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceResponse({}));
  }

  /**
   * Retrieves the details of a resource group.
   * 
   * @param request - DescribeResourceRequest
   * @returns DescribeResourceResponse
   */
  async describeResource(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceRequest): Promise<$_model.DescribeResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeResourceWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Queries detailed configurations about a virtual private cloud (VPC) direct connection of a dedicated resource group.
   * 
   * @param request - DescribeResourceDLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceDLinkResponse
   */
  async describeResourceDLinkWithOptions(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceDLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceDLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResourceDLink",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/dlink`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceDLinkResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceDLinkResponse({}));
  }

  /**
   * Queries detailed configurations about a virtual private cloud (VPC) direct connection of a dedicated resource group.
   * 
   * @param request - DescribeResourceDLinkRequest
   * @returns DescribeResourceDLinkResponse
   */
  async describeResourceDLink(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceDLinkRequest): Promise<$_model.DescribeResourceDLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeResourceDLinkWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Queries the details about the LogShipper configurations of Log Service for a dedicated resource group.
   * 
   * @param request - DescribeResourceLogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceLogResponse
   */
  async describeResourceLogWithOptions(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceLogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceLogResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResourceLog",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/log`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceLogResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceLogResponse({}));
  }

  /**
   * Queries the details about the LogShipper configurations of Log Service for a dedicated resource group.
   * 
   * @param request - DescribeResourceLogRequest
   * @returns DescribeResourceLogResponse
   */
  async describeResourceLog(ClusterId: string, ResourceId: string, request: $_model.DescribeResourceLogRequest): Promise<$_model.DescribeResourceLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeResourceLogWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Retrieves the details of a specified service.
   * 
   * @param request - DescribeServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceResponse
   */
  async describeServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceResponse({}));
  }

  /**
   * Retrieves the details of a specified service.
   * 
   * @param request - DescribeServiceRequest
   * @returns DescribeServiceResponse
   */
  async describeService(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceRequest): Promise<$_model.DescribeServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries information about the Autoscaler configurations of a service.
   * 
   * @param request - DescribeServiceAutoScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceAutoScalerResponse
   */
  async describeServiceAutoScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceAutoScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceAutoScalerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceAutoScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/autoscaler`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceAutoScalerResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceAutoScalerResponse({}));
  }

  /**
   * Queries information about the Autoscaler configurations of a service.
   * 
   * @param request - DescribeServiceAutoScalerRequest
   * @returns DescribeServiceAutoScalerResponse
   */
  async describeServiceAutoScaler(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceAutoScalerRequest): Promise<$_model.DescribeServiceAutoScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceAutoScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the Cron Horizontal Pod Autoscaler (CronHPA) configurations of a service.
   * 
   * @param request - DescribeServiceCronScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceCronScalerResponse
   */
  async describeServiceCronScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceCronScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceCronScalerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceCronScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/cronscaler`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceCronScalerResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceCronScalerResponse({}));
  }

  /**
   * Queries the Cron Horizontal Pod Autoscaler (CronHPA) configurations of a service.
   * 
   * @param request - DescribeServiceCronScalerRequest
   * @returns DescribeServiceCronScalerResponse
   */
  async describeServiceCronScaler(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceCronScalerRequest): Promise<$_model.DescribeServiceCronScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceCronScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the diagnostics details of a service.
   * 
   * @param request - DescribeServiceDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceDiagnosisResponse
   */
  async describeServiceDiagnosisWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceDiagnosisResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceDiagnosis",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/diagnosis`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceDiagnosisResponse({}));
  }

  /**
   * Queries the diagnostics details of a service.
   * 
   * @param request - DescribeServiceDiagnosisRequest
   * @returns DescribeServiceDiagnosisResponse
   */
  async describeServiceDiagnosis(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceDiagnosisRequest): Promise<$_model.DescribeServiceDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceDiagnosisWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Retrieves a list of service endpoints.
   * 
   * @param request - DescribeServiceEndpointsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceEndpointsResponse
   */
  async describeServiceEndpointsWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceEndpointsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceEndpointsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceEndpoints",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/endpoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceEndpointsResponse({}));
  }

  /**
   * Retrieves a list of service endpoints.
   * 
   * @param request - DescribeServiceEndpointsRequest
   * @returns DescribeServiceEndpointsResponse
   */
  async describeServiceEndpoints(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceEndpointsRequest): Promise<$_model.DescribeServiceEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceEndpointsWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries recent deployment events for a service.
   * 
   * @param request - DescribeServiceEventRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceEventResponse
   */
  async describeServiceEventWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceEventRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceEventResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceEvent",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceEventResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceEventResponse({}));
  }

  /**
   * Queries recent deployment events for a service.
   * 
   * @param request - DescribeServiceEventRequest
   * @returns DescribeServiceEventResponse
   */
  async describeServiceEvent(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceEventRequest): Promise<$_model.DescribeServiceEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceEventWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the diagnostics details of an instance that runs Elastic Algorithm Service (EAS).
   * 
   * @param request - DescribeServiceInstanceDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceInstanceDiagnosisResponse
   */
  async describeServiceInstanceDiagnosisWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.DescribeServiceInstanceDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceInstanceDiagnosisResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceInstanceDiagnosis",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/diagnosis`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceInstanceDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceInstanceDiagnosisResponse({}));
  }

  /**
   * Queries the diagnostics details of an instance that runs Elastic Algorithm Service (EAS).
   * 
   * @param request - DescribeServiceInstanceDiagnosisRequest
   * @returns DescribeServiceInstanceDiagnosisResponse
   */
  async describeServiceInstanceDiagnosis(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.DescribeServiceInstanceDiagnosisRequest): Promise<$_model.DescribeServiceInstanceDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceInstanceDiagnosisWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Queries the information about the logs of a service.
   * 
   * @param request - DescribeServiceLogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceLogResponse
   */
  async describeServiceLogWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceLogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceLogResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.containerName)) {
      query["ContainerName"] = request.containerName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.previous)) {
      query["Previous"] = request.previous;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceLog",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/logs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceLogResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceLogResponse({}));
  }

  /**
   * Queries the information about the logs of a service.
   * 
   * @param request - DescribeServiceLogRequest
   * @returns DescribeServiceLogResponse
   */
  async describeServiceLog(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceLogRequest): Promise<$_model.DescribeServiceLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceLogWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries details about the traffic mirroring settings of a service.
   * 
   * @param request - DescribeServiceMirrorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceMirrorResponse
   */
  async describeServiceMirrorWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceMirrorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceMirrorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceMirror",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/mirror`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceMirrorResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceMirrorResponse({}));
  }

  /**
   * Queries details about the traffic mirroring settings of a service.
   * 
   * @param request - DescribeServiceMirrorRequest
   * @returns DescribeServiceMirrorResponse
   */
  async describeServiceMirror(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceMirrorRequest): Promise<$_model.DescribeServiceMirrorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceMirrorWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the service rollout plan.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the rollout configuration and current execution status of a specific service.
   * - The returned information includes but is not limited to the specific parameters of the rollout and the current rollout progress.
   * - You must provide ClusterId and the service name ServiceName as path parameters in the request.
   * - Note that the request rate limit is up to 100 requests per second.
   * - If the service does not exist or no rollout is created, calling this operation returns an error.
   * - The returned status is the result of a real-time query and may change over time. Adjust the polling interval as needed.
   * 
   * @param request - DescribeServiceRolloutRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceRolloutResponse
   */
  async describeServiceRolloutWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceRolloutRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceRolloutResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceRollout",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/rollout`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceRolloutResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceRolloutResponse({}));
  }

  /**
   * Queries the service rollout plan.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the rollout configuration and current execution status of a specific service.
   * - The returned information includes but is not limited to the specific parameters of the rollout and the current rollout progress.
   * - You must provide ClusterId and the service name ServiceName as path parameters in the request.
   * - Note that the request rate limit is up to 100 requests per second.
   * - If the service does not exist or no rollout is created, calling this operation returns an error.
   * - The returned status is the result of a real-time query and may change over time. Adjust the polling interval as needed.
   * 
   * @param request - DescribeServiceRolloutRequest
   * @returns DescribeServiceRolloutResponse
   */
  async describeServiceRollout(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceRolloutRequest): Promise<$_model.DescribeServiceRolloutResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceRolloutWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Obtains the logon-free URL of the service.
   * 
   * @param request - DescribeServiceSignedUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceSignedUrlResponse
   */
  async describeServiceSignedUrlWithOptions(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceSignedUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceSignedUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expire)) {
      query["Expire"] = request.expire;
    }

    if (!$dara.isNull(request.internal)) {
      query["Internal"] = request.internal;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceSignedUrl",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/signed_url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceSignedUrlResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceSignedUrlResponse({}));
  }

  /**
   * Obtains the logon-free URL of the service.
   * 
   * @param request - DescribeServiceSignedUrlRequest
   * @returns DescribeServiceSignedUrlResponse
   */
  async describeServiceSignedUrl(ClusterId: string, ServiceName: string, request: $_model.DescribeServiceSignedUrlRequest): Promise<$_model.DescribeServiceSignedUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeServiceSignedUrlWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the historical prices of preemptible instances. For more information about preemptible instances, see Create and use preemptible instances.
   * 
   * @param request - DescribeSpotDiscountHistoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSpotDiscountHistoryResponse
   */
  async describeSpotDiscountHistoryWithOptions(request: $_model.DescribeSpotDiscountHistoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSpotDiscountHistoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.isProtect)) {
      query["IsProtect"] = request.isProtect;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSpotDiscountHistory",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/public/spot_discount`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSpotDiscountHistoryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSpotDiscountHistoryResponse({}));
  }

  /**
   * Queries the historical prices of preemptible instances. For more information about preemptible instances, see Create and use preemptible instances.
   * 
   * @param request - DescribeSpotDiscountHistoryRequest
   * @returns DescribeSpotDiscountHistoryResponse
   */
  async describeSpotDiscountHistory(request: $_model.DescribeSpotDiscountHistoryRequest): Promise<$_model.DescribeSpotDiscountHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeSpotDiscountHistoryWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a virtual resource group.
   * 
   * @param request - DescribeVirtualResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVirtualResourceResponse
   */
  async describeVirtualResourceWithOptions(ClusterId: string, VirtualResourceId: string, request: $_model.DescribeVirtualResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVirtualResourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVirtualResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/virtualresources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(VirtualResourceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVirtualResourceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVirtualResourceResponse({}));
  }

  /**
   * Queries the details of a virtual resource group.
   * 
   * @param request - DescribeVirtualResourceRequest
   * @returns DescribeVirtualResourceResponse
   */
  async describeVirtualResource(ClusterId: string, VirtualResourceId: string, request: $_model.DescribeVirtualResourceRequest): Promise<$_model.DescribeVirtualResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeVirtualResourceWithOptions(ClusterId, VirtualResourceId, request, headers, runtime);
  }

  /**
   * Unbinds a custom domain name from a private gateway.
   * 
   * @param tmpReq - DetachGatewayDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachGatewayDomainResponse
   */
  async detachGatewayDomainWithOptions(ClusterId: string, GatewayId: string, tmpReq: $_model.DetachGatewayDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DetachGatewayDomainResponse> {
    tmpReq.validate();
    let request = new $_model.DetachGatewayDomainShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.customDomain)) {
      request.customDomainShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.customDomain, "CustomDomain", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customDomainShrink)) {
      query["CustomDomain"] = request.customDomainShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachGatewayDomain",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/domain/detach`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachGatewayDomainResponse>(await this.callApi(params, req, runtime), new $_model.DetachGatewayDomainResponse({}));
  }

  /**
   * Unbinds a custom domain name from a private gateway.
   * 
   * @param request - DetachGatewayDomainRequest
   * @returns DetachGatewayDomainResponse
   */
  async detachGatewayDomain(ClusterId: string, GatewayId: string, request: $_model.DetachGatewayDomainRequest): Promise<$_model.DetachGatewayDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.detachGatewayDomainWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Enables or disables development mode for a container service.
   * 
   * @param request - DevelopServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DevelopServiceResponse
   */
  async developServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.DevelopServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DevelopServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.exit)) {
      query["Exit"] = request.exit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DevelopService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/develop`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DevelopServiceResponse>(await this.callApi(params, req, runtime), new $_model.DevelopServiceResponse({}));
  }

  /**
   * Enables or disables development mode for a container service.
   * 
   * @param request - DevelopServiceRequest
   * @returns DevelopServiceResponse
   */
  async developService(ClusterId: string, ServiceName: string, request: $_model.DevelopServiceRequest): Promise<$_model.DevelopServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.developServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries access control lists (ACLs) created for a private gateway.
   * 
   * @param request - ListAclPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAclPolicyResponse
   */
  async listAclPolicyWithOptions(ClusterId: string, GatewayId: string, request: $_model.ListAclPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAclPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAclPolicy",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/acl_policy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAclPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListAclPolicyResponse({}));
  }

  /**
   * Queries access control lists (ACLs) created for a private gateway.
   * 
   * @param request - ListAclPolicyRequest
   * @returns ListAclPolicyResponse
   */
  async listAclPolicy(ClusterId: string, GatewayId: string, request: $_model.ListAclPolicyRequest): Promise<$_model.ListAclPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAclPolicyWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Queries all stress testing tasks deployed by the current user.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - ListBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBenchmarkTaskResponse
   */
  async listBenchmarkTaskWithOptions(request: $_model.ListBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListBenchmarkTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.requestMethod)) {
      query["RequestMethod"] = request.requestMethod;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.ListBenchmarkTaskResponse({}));
  }

  /**
   * Queries all stress testing tasks deployed by the current user.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - ListBenchmarkTaskRequest
   * @returns ListBenchmarkTaskResponse
   */
  async listBenchmarkTask(request: $_model.ListBenchmarkTaskRequest): Promise<$_model.ListBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listBenchmarkTaskWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of dynamic parameters for a specified service.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the list of dynamic parameters for a specific service.
   * - `ClusterId` specifies the region of the service to query.
   * - `ConfigType` currently supports only the `service` type.
   * - `Name` specifies the service name.
   * - You can use the `Page` and `PageSize` parameters to perform a paged query. By default, 100 records are displayed per page, and a maximum of 200 records are supported.
   * - The response includes the details of the dynamic parameters and paging information.
   * 
   * @param request - ListConfigsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConfigsResponse
   */
  async listConfigsWithOptions(ClusterId: string, ConfigType: string, Name: string, request: $_model.ListConfigsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConfigsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConfigs",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/configs/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ConfigType)}/${$dara.URL.percentEncode(Name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConfigsResponse>(await this.callApi(params, req, runtime), new $_model.ListConfigsResponse({}));
  }

  /**
   * Queries the list of dynamic parameters for a specified service.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the list of dynamic parameters for a specific service.
   * - `ClusterId` specifies the region of the service to query.
   * - `ConfigType` currently supports only the `service` type.
   * - `Name` specifies the service name.
   * - You can use the `Page` and `PageSize` parameters to perform a paged query. By default, 100 records are displayed per page, and a maximum of 200 records are supported.
   * - The response includes the details of the dynamic parameters and paging information.
   * 
   * @param request - ListConfigsRequest
   * @returns ListConfigsResponse
   */
  async listConfigs(ClusterId: string, ConfigType: string, Name: string, request: $_model.ListConfigsRequest): Promise<$_model.ListConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConfigsWithOptions(ClusterId, ConfigType, Name, request, headers, runtime);
  }

  /**
   * Queries the list of private gateways.
   * 
   * @param tmpReq - ListGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayResponse
   */
  async listGatewayWithOptions(tmpReq: $_model.ListGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayResponse> {
    tmpReq.validate();
    let request = new $_model.ListGatewayShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.label)) {
      request.labelShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.label, "Label", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayName)) {
      query["GatewayName"] = request.gatewayName;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["GatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.internetEnabled)) {
      query["InternetEnabled"] = request.internetEnabled;
    }

    if (!$dara.isNull(request.labelShrink)) {
      query["Label"] = request.labelShrink;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceName)) {
      query["ResourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGateway",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayResponse({}));
  }

  /**
   * Queries the list of private gateways.
   * 
   * @param request - ListGatewayRequest
   * @returns ListGatewayResponse
   */
  async listGateway(request: $_model.ListGatewayRequest): Promise<$_model.ListGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of custom domain names for a dedicated gateway.
   * 
   * @param request - ListGatewayDomainsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayDomainsResponse
   */
  async listGatewayDomainsWithOptions(ClusterId: string, GatewayId: string, request: $_model.ListGatewayDomainsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayDomainsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayDomains",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/domains`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayDomainsResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayDomainsResponse({}));
  }

  /**
   * Queries the list of custom domain names for a dedicated gateway.
   * 
   * @param request - ListGatewayDomainsRequest
   * @returns ListGatewayDomainsResponse
   */
  async listGatewayDomains(ClusterId: string, GatewayId: string, request: $_model.ListGatewayDomainsRequest): Promise<$_model.ListGatewayDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayDomainsWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Lists the internal access endpoints of a private gateway.
   * 
   * @remarks
   * *Before you call this operation, make sure that you understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS).**
   * 
   * @param request - ListGatewayIntranetLinkedVpcRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayIntranetLinkedVpcResponse
   */
  async listGatewayIntranetLinkedVpcWithOptions(ClusterId: string, GatewayId: string, request: $_model.ListGatewayIntranetLinkedVpcRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayIntranetLinkedVpcResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayIntranetLinkedVpc",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayIntranetLinkedVpcResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayIntranetLinkedVpcResponse({}));
  }

  /**
   * Lists the internal access endpoints of a private gateway.
   * 
   * @remarks
   * *Before you call this operation, make sure that you understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS).**
   * 
   * @param request - ListGatewayIntranetLinkedVpcRequest
   * @returns ListGatewayIntranetLinkedVpcResponse
   */
  async listGatewayIntranetLinkedVpc(ClusterId: string, GatewayId: string, request: $_model.ListGatewayIntranetLinkedVpcRequest): Promise<$_model.ListGatewayIntranetLinkedVpcResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayIntranetLinkedVpcWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Retrieves the list of cross-VPC connections for the internal access endpoint of a gateway.
   * 
   * @param request - ListGatewayIntranetLinkedVpcPeerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayIntranetLinkedVpcPeerResponse
   */
  async listGatewayIntranetLinkedVpcPeerWithOptions(ClusterId: string, GatewayId: string, request: $_model.ListGatewayIntranetLinkedVpcPeerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayIntranetLinkedVpcPeerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayIntranetLinkedVpcPeer",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_endpoint_linked_vpc_peer`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayIntranetLinkedVpcPeerResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayIntranetLinkedVpcPeerResponse({}));
  }

  /**
   * Retrieves the list of cross-VPC connections for the internal access endpoint of a gateway.
   * 
   * @param request - ListGatewayIntranetLinkedVpcPeerRequest
   * @returns ListGatewayIntranetLinkedVpcPeerResponse
   */
  async listGatewayIntranetLinkedVpcPeer(ClusterId: string, GatewayId: string, request: $_model.ListGatewayIntranetLinkedVpcPeerRequest): Promise<$_model.ListGatewayIntranetLinkedVpcPeerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayIntranetLinkedVpcPeerWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Queries the zones supported by the internal network of a private gateway.
   * 
   * @param request - ListGatewayIntranetSupportedZoneRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayIntranetSupportedZoneResponse
   */
  async listGatewayIntranetSupportedZoneWithOptions(GatewayId: string, ClusterId: string, request: $_model.ListGatewayIntranetSupportedZoneRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayIntranetSupportedZoneResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayIntranetSupportedZone",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/intranet_supported_zone`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayIntranetSupportedZoneResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayIntranetSupportedZoneResponse({}));
  }

  /**
   * Queries the zones supported by the internal network of a private gateway.
   * 
   * @param request - ListGatewayIntranetSupportedZoneRequest
   * @returns ListGatewayIntranetSupportedZoneResponse
   */
  async listGatewayIntranetSupportedZone(GatewayId: string, ClusterId: string, request: $_model.ListGatewayIntranetSupportedZoneRequest): Promise<$_model.ListGatewayIntranetSupportedZoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayIntranetSupportedZoneWithOptions(GatewayId, ClusterId, request, headers, runtime);
  }

  /**
   * Lists existing service groups.
   * 
   * @param tmpReq - ListGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGroupsResponse
   */
  async listGroupsWithOptions(tmpReq: $_model.ListGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.ListGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "Labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.labelsShrink)) {
      query["Labels"] = request.labelsShrink;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.trafficMode)) {
      query["TrafficMode"] = request.trafficMode;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGroups",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListGroupsResponse({}));
  }

  /**
   * Lists existing service groups.
   * 
   * @param request - ListGroupsRequest
   * @returns ListGroupsResponse
   */
  async listGroups(request: $_model.ListGroupsRequest): Promise<$_model.ListGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the service workers of a resource instance.
   * 
   * @param request - ListResourceInstanceWorkerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourceInstanceWorkerResponse
   */
  async listResourceInstanceWorkerWithOptions(ClusterId: string, ResourceId: string, InstanceName: string, request: $_model.ListResourceInstanceWorkerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourceInstanceWorkerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ready)) {
      query["Ready"] = request.ready;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.workerName)) {
      query["WorkerName"] = request.workerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourceInstanceWorker",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instance/${$dara.URL.percentEncode(InstanceName)}/workers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourceInstanceWorkerResponse>(await this.callApi(params, req, runtime), new $_model.ListResourceInstanceWorkerResponse({}));
  }

  /**
   * Lists the service workers of a resource instance.
   * 
   * @param request - ListResourceInstanceWorkerRequest
   * @returns ListResourceInstanceWorkerResponse
   */
  async listResourceInstanceWorker(ClusterId: string, ResourceId: string, InstanceName: string, request: $_model.ListResourceInstanceWorkerRequest): Promise<$_model.ListResourceInstanceWorkerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourceInstanceWorkerWithOptions(ClusterId, ResourceId, InstanceName, request, headers, runtime);
  }

  /**
   * Retrieves a list of machine instances in a specified dedicated resource group.
   * 
   * @param tmpReq - ListResourceInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourceInstancesResponse
   */
  async listResourceInstancesWithOptions(ClusterId: string, ResourceId: string, tmpReq: $_model.ListResourceInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourceInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.ListResourceInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.label)) {
      request.labelShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.label, "Label", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.instanceIP)) {
      query["InstanceIP"] = request.instanceIP;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceStatus)) {
      query["InstanceStatus"] = request.instanceStatus;
    }

    if (!$dara.isNull(request.labelShrink)) {
      query["Label"] = request.labelShrink;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.systemDiskPerformanceLevel)) {
      query["SystemDiskPerformanceLevel"] = request.systemDiskPerformanceLevel;
    }

    if (!$dara.isNull(request.zone)) {
      query["Zone"] = request.zone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourceInstances",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourceInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListResourceInstancesResponse({}));
  }

  /**
   * Retrieves a list of machine instances in a specified dedicated resource group.
   * 
   * @param request - ListResourceInstancesRequest
   * @returns ListResourceInstancesResponse
   */
  async listResourceInstances(ClusterId: string, ResourceId: string, request: $_model.ListResourceInstancesRequest): Promise<$_model.ListResourceInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourceInstancesWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Lists the services deployed in a dedicated resource group.
   * 
   * @deprecated OpenAPI ListResourceServices is deprecated
   * 
   * @param request - ListResourceServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourceServicesResponse
   */
  async listResourceServicesWithOptions(ClusterId: string, ResourceId: string, request: $_model.ListResourceServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourceServicesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourceServices",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourceServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListResourceServicesResponse({}));
  }

  /**
   * Lists the services deployed in a dedicated resource group.
   * 
   * @deprecated OpenAPI ListResourceServices is deprecated
   * 
   * @param request - ListResourceServicesRequest
   * @returns ListResourceServicesResponse
   */
  // Deprecated
  async listResourceServices(ClusterId: string, ResourceId: string, request: $_model.ListResourceServicesRequest): Promise<$_model.ListResourceServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourceServicesWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Lists the resource groups for the current user.
   * 
   * @param request - ListResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourcesResponse
   */
  async listResourcesWithOptions(request: $_model.ListResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceName)) {
      query["ResourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceStatus)) {
      query["ResourceStatus"] = request.resourceStatus;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.usageMode)) {
      query["UsageMode"] = request.usageMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResources",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListResourcesResponse({}));
  }

  /**
   * Lists the resource groups for the current user.
   * 
   * @param request - ListResourcesRequest
   * @returns ListResourcesResponse
   */
  async listResources(request: $_model.ListResourcesRequest): Promise<$_model.ListResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the containers of a service.
   * 
   * @param request - ListServiceContainersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceContainersResponse
   */
  async listServiceContainersWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.ListServiceContainersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceContainersResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceContainers",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/containers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceContainersResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceContainersResponse({}));
  }

  /**
   * Queries the containers of a service.
   * 
   * @param request - ListServiceContainersRequest
   * @returns ListServiceContainersResponse
   */
  async listServiceContainers(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.ListServiceContainersRequest): Promise<$_model.ListServiceContainersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceContainersWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Retrieves fault injection information.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - ListServiceInstanceFaultInjectionInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceInstanceFaultInjectionInfoResponse
   */
  async listServiceInstanceFaultInjectionInfoWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.ListServiceInstanceFaultInjectionInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceInstanceFaultInjectionInfoResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceInstanceFaultInjectionInfo",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}/faults`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceInstanceFaultInjectionInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceInstanceFaultInjectionInfoResponse({}));
  }

  /**
   * Retrieves fault injection information.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - ListServiceInstanceFaultInjectionInfoRequest
   * @returns ListServiceInstanceFaultInjectionInfoResponse
   */
  async listServiceInstanceFaultInjectionInfo(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.ListServiceInstanceFaultInjectionInfoRequest): Promise<$_model.ListServiceInstanceFaultInjectionInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceInstanceFaultInjectionInfoWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Lists the instances of a specified service.
   * 
   * @remarks
   * *Ensure that you understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS) before you call this operation.**
   * 
   * @param request - ListServiceInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceInstancesResponse
   */
  async listServiceInstancesWithOptions(ClusterId: string, ServiceName: string, request: $_model.ListServiceInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.hostIP)) {
      query["HostIP"] = request.hostIP;
    }

    if (!$dara.isNull(request.instanceIP)) {
      query["InstanceIP"] = request.instanceIP;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceStatus)) {
      query["InstanceStatus"] = request.instanceStatus;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.isSpot)) {
      query["IsSpot"] = request.isSpot;
    }

    if (!$dara.isNull(request.listReplica)) {
      query["ListReplica"] = request.listReplica;
    }

    if (!$dara.isNull(request.memberType)) {
      query["MemberType"] = request.memberType;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.quotaId)) {
      query["QuotaId"] = request.quotaId;
    }

    if (!$dara.isNull(request.replicaName)) {
      query["ReplicaName"] = request.replicaName;
    }

    if (!$dara.isNull(request.resource)) {
      query["Resource"] = request.resource;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.role)) {
      query["Role"] = request.role;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceInstances",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceInstancesResponse({}));
  }

  /**
   * Lists the instances of a specified service.
   * 
   * @remarks
   * *Ensure that you understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of Elastic Algorithm Service (EAS) before you call this operation.**
   * 
   * @param request - ListServiceInstancesRequest
   * @returns ListServiceInstancesResponse
   */
  async listServiceInstances(ClusterId: string, ServiceName: string, request: $_model.ListServiceInstancesRequest): Promise<$_model.ListServiceInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceInstancesWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Queries the historical versions of a service.
   * 
   * @param request - ListServiceVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceVersionsResponse
   */
  async listServiceVersionsWithOptions(ClusterId: string, ServiceName: string, request: $_model.ListServiceVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceVersionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceVersions",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/versions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceVersionsResponse({}));
  }

  /**
   * Queries the historical versions of a service.
   * 
   * @param request - ListServiceVersionsRequest
   * @returns ListServiceVersionsResponse
   */
  async listServiceVersions(ClusterId: string, ServiceName: string, request: $_model.ListServiceVersionsRequest): Promise<$_model.ListServiceVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceVersionsWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Lists services.
   * 
   * @param tmpReq - ListServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServicesResponse
   */
  async listServicesWithOptions(tmpReq: $_model.ListServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServicesResponse> {
    tmpReq.validate();
    let request = new $_model.ListServicesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.label)) {
      request.labelShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.label, "Label", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessibility)) {
      query["Accessibility"] = request.accessibility;
    }

    if (!$dara.isNull(request.autoscalerEnabled)) {
      query["AutoscalerEnabled"] = request.autoscalerEnabled;
    }

    if (!$dara.isNull(request.callerUid)) {
      query["CallerUid"] = request.callerUid;
    }

    if (!$dara.isNull(request.cronscalerEnabled)) {
      query["CronscalerEnabled"] = request.cronscalerEnabled;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.gateway)) {
      query["Gateway"] = request.gateway;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.includeNoWorkspace)) {
      query["IncludeNoWorkspace"] = request.includeNoWorkspace;
    }

    if (!$dara.isNull(request.labelShrink)) {
      query["Label"] = request.labelShrink;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.parentServiceUid)) {
      query["ParentServiceUid"] = request.parentServiceUid;
    }

    if (!$dara.isNull(request.quotaId)) {
      query["QuotaId"] = request.quotaId;
    }

    if (!$dara.isNull(request.resourceAliasName)) {
      query["ResourceAliasName"] = request.resourceAliasName;
    }

    if (!$dara.isNull(request.resourceBurstable)) {
      query["ResourceBurstable"] = request.resourceBurstable;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceName)) {
      query["ResourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.role)) {
      query["Role"] = request.role;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["ServiceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceStatus)) {
      query["ServiceStatus"] = request.serviceStatus;
    }

    if (!$dara.isNull(request.serviceType)) {
      query["ServiceType"] = request.serviceType;
    }

    if (!$dara.isNull(request.serviceUid)) {
      query["ServiceUid"] = request.serviceUid;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.trafficState)) {
      query["TrafficState"] = request.trafficState;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServices",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListServicesResponse({}));
  }

  /**
   * Lists services.
   * 
   * @param request - ListServicesRequest
   * @returns ListServicesResponse
   */
  async listServices(request: $_model.ListServicesRequest): Promise<$_model.ListServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServicesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of tenant plugins.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantAddonsResponse
   */
  async listTenantAddonsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantAddonsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantAddons",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/tenantaddons`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantAddonsResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantAddonsResponse({}));
  }

  /**
   * Queries the list of tenant plugins.
   * @returns ListTenantAddonsResponse
   */
  async listTenantAddons(): Promise<$_model.ListTenantAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTenantAddonsWithOptions(headers, runtime);
  }

  /**
   * Retrieves the list of virtual resource groups for the current user.
   * 
   * @param request - ListVirtualResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirtualResourceResponse
   */
  async listVirtualResourceWithOptions(request: $_model.ListVirtualResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirtualResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.virtualResourceId)) {
      query["VirtualResourceId"] = request.virtualResourceId;
    }

    if (!$dara.isNull(request.virtualResourceName)) {
      query["VirtualResourceName"] = request.virtualResourceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirtualResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/virtualresources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirtualResourceResponse>(await this.callApi(params, req, runtime), new $_model.ListVirtualResourceResponse({}));
  }

  /**
   * Retrieves the list of virtual resource groups for the current user.
   * 
   * @param request - ListVirtualResourceRequest
   * @returns ListVirtualResourceResponse
   */
  async listVirtualResource(request: $_model.ListVirtualResourceRequest): Promise<$_model.ListVirtualResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listVirtualResourceWithOptions(request, headers, runtime);
  }

  /**
   * Migrates machine instances in a resource group.
   * 
   * @param request - MigrateResourceInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MigrateResourceInstanceResponse
   */
  async migrateResourceInstanceWithOptions(ClusterId: string, ResourceId: string, request: $_model.MigrateResourceInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MigrateResourceInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.destResourceId)) {
      body["DestResourceId"] = request.destResourceId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      body["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.migrateToHybrid)) {
      body["MigrateToHybrid"] = request.migrateToHybrid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MigrateResourceInstance",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instances/migrate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MigrateResourceInstanceResponse>(await this.callApi(params, req, runtime), new $_model.MigrateResourceInstanceResponse({}));
  }

  /**
   * Migrates machine instances in a resource group.
   * 
   * @param request - MigrateResourceInstanceRequest
   * @returns MigrateResourceInstanceResponse
   */
  async migrateResourceInstance(ClusterId: string, ResourceId: string, request: $_model.MigrateResourceInstanceRequest): Promise<$_model.MigrateResourceInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.migrateResourceInstanceWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Resets the tenant configuration.
   * 
   * @param request - ReinstallTenantAddonRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReinstallTenantAddonResponse
   */
  async reinstallTenantAddonWithOptions(ClusterId: string, TenantAddonName: string, request: $_model.ReinstallTenantAddonRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReinstallTenantAddonResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ReinstallTenantAddon",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/tenantaddons/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TenantAddonName)}/reinstall`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReinstallTenantAddonResponse>(await this.callApi(params, req, runtime), new $_model.ReinstallTenantAddonResponse({}));
  }

  /**
   * Resets the tenant configuration.
   * 
   * @param request - ReinstallTenantAddonRequest
   * @returns ReinstallTenantAddonResponse
   */
  async reinstallTenantAddon(ClusterId: string, TenantAddonName: string, request: $_model.ReinstallTenantAddonRequest): Promise<$_model.ReinstallTenantAddonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.reinstallTenantAddonWithOptions(ClusterId, TenantAddonName, request, headers, runtime);
  }

  /**
   * Switch the traffic state or weight of the service.
   * 
   * @param request - ReleaseServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseServiceResponse
   */
  async releaseServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.ReleaseServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.trafficState)) {
      body["TrafficState"] = request.trafficState;
    }

    if (!$dara.isNull(request.weight)) {
      body["Weight"] = request.weight;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/release`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseServiceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseServiceResponse({}));
  }

  /**
   * Switch the traffic state or weight of the service.
   * 
   * @param request - ReleaseServiceRequest
   * @returns ReleaseServiceResponse
   */
  async releaseService(ClusterId: string, ServiceName: string, request: $_model.ReleaseServiceRequest): Promise<$_model.ReleaseServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.releaseServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Restarts a service.
   * 
   * @param request - RestartServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartServiceResponse
   */
  async restartServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.RestartServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RestartServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/restart`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartServiceResponse>(await this.callApi(params, req, runtime), new $_model.RestartServiceResponse({}));
  }

  /**
   * Restarts a service.
   * 
   * @param request - RestartServiceRequest
   * @returns RestartServiceResponse
   */
  async restartService(ClusterId: string, ServiceName: string, request: $_model.RestartServiceRequest): Promise<$_model.RestartServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.restartServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Scales a service.
   * 
   * @param request - ScaleServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ScaleServiceResponse
   */
  async scaleServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.ScaleServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ScaleServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instance)) {
      body["Instance"] = request.instance;
    }

    if (!$dara.isNull(request.instancesToDelete)) {
      body["InstancesToDelete"] = request.instancesToDelete;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ScaleService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/scale`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ScaleServiceResponse>(await this.callApi(params, req, runtime), new $_model.ScaleServiceResponse({}));
  }

  /**
   * Scales a service.
   * 
   * @param request - ScaleServiceRequest
   * @returns ScaleServiceResponse
   */
  async scaleService(ClusterId: string, ServiceName: string, request: $_model.ScaleServiceRequest): Promise<$_model.ScaleServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.scaleServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Starts the specified stress testing task.
   * 
   * @param request - StartBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartBenchmarkTaskResponse
   */
  async startBenchmarkTaskWithOptions(ClusterId: string, TaskName: string, request: $_model.StartBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StartBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}/start`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.StartBenchmarkTaskResponse({}));
  }

  /**
   * Starts the specified stress testing task.
   * 
   * @param request - StartBenchmarkTaskRequest
   * @returns StartBenchmarkTaskResponse
   */
  async startBenchmarkTask(ClusterId: string, TaskName: string, request: $_model.StartBenchmarkTaskRequest): Promise<$_model.StartBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startBenchmarkTaskWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Starts a stopped service.
   * 
   * @param request - StartServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartServiceResponse
   */
  async startServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.StartServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/start`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartServiceResponse>(await this.callApi(params, req, runtime), new $_model.StartServiceResponse({}));
  }

  /**
   * Starts a stopped service.
   * 
   * @param request - StartServiceRequest
   * @returns StartServiceResponse
   */
  async startService(ClusterId: string, ServiceName: string, request: $_model.StartServiceRequest): Promise<$_model.StartServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Stops the specified stress testing task.
   * 
   * @param request - StopBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopBenchmarkTaskResponse
   */
  async stopBenchmarkTaskWithOptions(ClusterId: string, TaskName: string, request: $_model.StopBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StopBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}/stop`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.StopBenchmarkTaskResponse({}));
  }

  /**
   * Stops the specified stress testing task.
   * 
   * @param request - StopBenchmarkTaskRequest
   * @returns StopBenchmarkTaskResponse
   */
  async stopBenchmarkTask(ClusterId: string, TaskName: string, request: $_model.StopBenchmarkTaskRequest): Promise<$_model.StopBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.stopBenchmarkTaskWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Stops a running service.
   * 
   * @param request - StopServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopServiceResponse
   */
  async stopServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.StopServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StopServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/stop`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopServiceResponse>(await this.callApi(params, req, runtime), new $_model.StopServiceResponse({}));
  }

  /**
   * Stops a running service.
   * 
   * @param request - StopServiceRequest
   * @returns StopServiceResponse
   */
  async stopService(ClusterId: string, ServiceName: string, request: $_model.StopServiceRequest): Promise<$_model.StopServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.stopServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates an application service.
   * 
   * @param request - UpdateAppServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAppServiceResponse
   */
  async updateAppServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateAppServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAppServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.quotaId)) {
      query["QuotaId"] = request.quotaId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appType)) {
      body["AppType"] = request.appType;
    }

    if (!$dara.isNull(request.appVersion)) {
      body["AppVersion"] = request.appVersion;
    }

    if (!$dara.isNull(request.config)) {
      body["Config"] = request.config;
    }

    if (!$dara.isNull(request.replicas)) {
      body["Replicas"] = request.replicas;
    }

    if (!$dara.isNull(request.serviceSpec)) {
      body["ServiceSpec"] = request.serviceSpec;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAppService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/app_services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAppServiceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAppServiceResponse({}));
  }

  /**
   * Updates an application service.
   * 
   * @param request - UpdateAppServiceRequest
   * @returns UpdateAppServiceResponse
   */
  async updateAppService(ClusterId: string, ServiceName: string, request: $_model.UpdateAppServiceRequest): Promise<$_model.UpdateAppServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAppServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates a specified stress testing task.
   * 
   * @remarks
   * Updates a specified stress testing task. Only stress testing tasks whose mode is manual or async and that are in the Running state can be updated. You can call the DescribeBenchmarkTask operation to query the task status. If the task is in the Stopped state, you must first call the StartBenchmarkTask operation and wait until the task enters the Running state.
   * 
   * @param request - UpdateBenchmarkTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBenchmarkTaskResponse
   */
  async updateBenchmarkTaskWithOptions(ClusterId: string, TaskName: string, request: $_model.UpdateBenchmarkTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBenchmarkTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBenchmarkTask",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/benchmark-tasks/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(TaskName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBenchmarkTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBenchmarkTaskResponse({}));
  }

  /**
   * Updates a specified stress testing task.
   * 
   * @remarks
   * Updates a specified stress testing task. Only stress testing tasks whose mode is manual or async and that are in the Running state can be updated. You can call the DescribeBenchmarkTask operation to query the task status. If the task is in the Stopped state, you must first call the StartBenchmarkTask operation and wait until the task enters the Running state.
   * 
   * @param request - UpdateBenchmarkTaskRequest
   * @returns UpdateBenchmarkTaskResponse
   */
  async updateBenchmarkTask(ClusterId: string, TaskName: string, request: $_model.UpdateBenchmarkTaskRequest): Promise<$_model.UpdateBenchmarkTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateBenchmarkTaskWithOptions(ClusterId, TaskName, request, headers, runtime);
  }

  /**
   * Updates the value of a single dynamic parameter for a specified cluster and service.
   * 
   * @remarks
   * ## Request description
   * This API allows you to update the value of a specific dynamic parameter by specifying ClusterId, ConfigType, Name, and ConfigKey. The request body must include the new parameter value Value. Ensure that the provided path parameters are accurate to avoid updating the wrong dynamic parameter.
   * 
   * @param request - UpdateConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConfigResponse
   */
  async updateConfigWithOptions(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.UpdateConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.value)) {
      body["Value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConfig",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/configs/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ConfigType)}/${$dara.URL.percentEncode(Name)}/${$dara.URL.percentEncode(ConfigKey)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConfigResponse({}));
  }

  /**
   * Updates the value of a single dynamic parameter for a specified cluster and service.
   * 
   * @remarks
   * ## Request description
   * This API allows you to update the value of a specific dynamic parameter by specifying ClusterId, ConfigType, Name, and ConfigKey. The request body must include the new parameter value Value. Ensure that the provided path parameters are accurate to avoid updating the wrong dynamic parameter.
   * 
   * @param request - UpdateConfigRequest
   * @returns UpdateConfigResponse
   */
  async updateConfig(ClusterId: string, ConfigType: string, Name: string, ConfigKey: string, request: $_model.UpdateConfigRequest): Promise<$_model.UpdateConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConfigWithOptions(ClusterId, ConfigType, Name, ConfigKey, request, headers, runtime);
  }

  /**
   * Updates a private gateway.
   * 
   * @param request - UpdateGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayResponse
   */
  async updateGatewayWithOptions(GatewayId: string, ClusterId: string, request: $_model.UpdateGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enableInternet)) {
      body["EnableInternet"] = request.enableInternet;
    }

    if (!$dara.isNull(request.enableIntranet)) {
      body["EnableIntranet"] = request.enableIntranet;
    }

    if (!$dara.isNull(request.enableSSLRedirection)) {
      body["EnableSSLRedirection"] = request.enableSSLRedirection;
    }

    if (!$dara.isNull(request.idleTimeout)) {
      body["IdleTimeout"] = request.idleTimeout;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.isDefault)) {
      body["IsDefault"] = request.isDefault;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.replicas)) {
      body["Replicas"] = request.replicas;
    }

    if (!$dara.isNull(request.requestTimeout)) {
      body["RequestTimeout"] = request.requestTimeout;
    }

    if (!$dara.isNull(request.vSwitchIds)) {
      body["VSwitchIds"] = request.vSwitchIds;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      body["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGateway",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayResponse({}));
  }

  /**
   * Updates a private gateway.
   * 
   * @param request - UpdateGatewayRequest
   * @returns UpdateGatewayResponse
   */
  async updateGateway(GatewayId: string, ClusterId: string, request: $_model.UpdateGatewayRequest): Promise<$_model.UpdateGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayWithOptions(GatewayId, ClusterId, request, headers, runtime);
  }

  /**
   * Adds a gateway tag or updates an existing gateway tag.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS before you call this operation.**
   * 
   * @param request - UpdateGatewayLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayLabelResponse
   */
  async updateGatewayLabelWithOptions(ClusterId: string, GatewayId: string, request: $_model.UpdateGatewayLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayLabelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/gateways/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GatewayId)}/label`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayLabelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayLabelResponse({}));
  }

  /**
   * Adds a gateway tag or updates an existing gateway tag.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS before you call this operation.**
   * 
   * @param request - UpdateGatewayLabelRequest
   * @returns UpdateGatewayLabelResponse
   */
  async updateGatewayLabel(ClusterId: string, GatewayId: string, request: $_model.UpdateGatewayLabelRequest): Promise<$_model.UpdateGatewayLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayLabelWithOptions(ClusterId, GatewayId, request, headers, runtime);
  }

  /**
   * Updates specific fields of a service group.
   * 
   * @param request - UpdateGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGroupResponse
   */
  async updateGroupWithOptions(ClusterId: string, GroupName: string, request: $_model.UpdateGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.network)) {
      body["Network"] = request.network;
    }

    if (!$dara.isNull(request.trafficMode)) {
      body["TrafficMode"] = request.trafficMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGroup",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/groups/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(GroupName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGroupResponse({}));
  }

  /**
   * Updates specific fields of a service group.
   * 
   * @param request - UpdateGroupRequest
   * @returns UpdateGroupResponse
   */
  async updateGroup(ClusterId: string, GroupName: string, request: $_model.UpdateGroupRequest): Promise<$_model.UpdateGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGroupWithOptions(ClusterId, GroupName, request, headers, runtime);
  }

  /**
   * Updates the information of a dedicated resource group.
   * 
   * @param request - UpdateResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceResponse
   */
  async updateResourceWithOptions(ClusterId: string, ResourceId: string, request: $_model.UpdateResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceName)) {
      body["ResourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.selfManagedResourceOptions)) {
      body["SelfManagedResourceOptions"] = request.selfManagedResourceOptions;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceResponse({}));
  }

  /**
   * Updates the information of a dedicated resource group.
   * 
   * @param request - UpdateResourceRequest
   * @returns UpdateResourceResponse
   */
  async updateResource(ClusterId: string, ResourceId: string, request: $_model.UpdateResourceRequest): Promise<$_model.UpdateResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourceWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Updates the configurations of a virtual private cloud (VPC) direct connection for a dedicated resource group.
   * 
   * @param request - UpdateResourceDLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceDLinkResponse
   */
  async updateResourceDLinkWithOptions(ClusterId: string, ResourceId: string, request: $_model.UpdateResourceDLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceDLinkResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.destinationCIDRs)) {
      body["DestinationCIDRs"] = request.destinationCIDRs;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      body["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      body["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vSwitchIdList)) {
      body["VSwitchIdList"] = request.vSwitchIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResourceDLink",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/dlink`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceDLinkResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceDLinkResponse({}));
  }

  /**
   * Updates the configurations of a virtual private cloud (VPC) direct connection for a dedicated resource group.
   * 
   * @param request - UpdateResourceDLinkRequest
   * @returns UpdateResourceDLinkResponse
   */
  async updateResourceDLink(ClusterId: string, ResourceId: string, request: $_model.UpdateResourceDLinkRequest): Promise<$_model.UpdateResourceDLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourceDLinkWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Updates the scheduling status of machine instances in a dedicated resource group.
   * 
   * @param request - UpdateResourceInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceInstanceResponse
   */
  async updateResourceInstanceWithOptions(ClusterId: string, ResourceId: string, InstanceId: string, request: $_model.UpdateResourceInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["Action"] = request.action;
    }

    if (!$dara.isNull(request.newDiskPerformanceLevel)) {
      body["NewDiskPerformanceLevel"] = request.newDiskPerformanceLevel;
    }

    if (!$dara.isNull(request.newDiskSize)) {
      body["NewDiskSize"] = request.newDiskSize;
    }

    if (!$dara.isNull(request.reason)) {
      body["Reason"] = request.reason;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResourceInstance",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/instances/${$dara.URL.percentEncode(InstanceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceInstanceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceInstanceResponse({}));
  }

  /**
   * Updates the scheduling status of machine instances in a dedicated resource group.
   * 
   * @param request - UpdateResourceInstanceRequest
   * @returns UpdateResourceInstanceResponse
   */
  async updateResourceInstance(ClusterId: string, ResourceId: string, InstanceId: string, request: $_model.UpdateResourceInstanceRequest): Promise<$_model.UpdateResourceInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourceInstanceWithOptions(ClusterId, ResourceId, InstanceId, request, headers, runtime);
  }

  /**
   * Updates the instance labels in a resource group.
   * 
   * @param tmpReq - UpdateResourceInstanceLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceInstanceLabelResponse
   */
  async updateResourceInstanceLabelWithOptions(ClusterId: string, ResourceId: string, tmpReq: $_model.UpdateResourceInstanceLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceInstanceLabelResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateResourceInstanceLabelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allInstances)) {
      query["AllInstances"] = request.allInstances;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResourceInstanceLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/resources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ResourceId)}/label`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceInstanceLabelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceInstanceLabelResponse({}));
  }

  /**
   * Updates the instance labels in a resource group.
   * 
   * @param request - UpdateResourceInstanceLabelRequest
   * @returns UpdateResourceInstanceLabelResponse
   */
  async updateResourceInstanceLabel(ClusterId: string, ResourceId: string, request: $_model.UpdateResourceInstanceLabelRequest): Promise<$_model.UpdateResourceInstanceLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourceInstanceLabelWithOptions(ClusterId, ResourceId, request, headers, runtime);
  }

  /**
   * Updates the model or processor of a service. If only the metadata.instance field is updated, this operation scales the service.
   * 
   * @param request - UpdateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceResponse
   */
  async updateServiceWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.memberToUpdate)) {
      query["MemberToUpdate"] = request.memberToUpdate;
    }

    if (!$dara.isNull(request.updateType)) {
      query["UpdateType"] = request.updateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateService",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceResponse({}));
  }

  /**
   * Updates the model or processor of a service. If only the metadata.instance field is updated, this operation scales the service.
   * 
   * @param request - UpdateServiceRequest
   * @returns UpdateServiceResponse
   */
  async updateService(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceRequest): Promise<$_model.UpdateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the Autoscaler configurations of a service.
   * 
   * @param request - UpdateServiceAutoScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceAutoScalerResponse
   */
  async updateServiceAutoScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceAutoScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceAutoScalerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.behavior)) {
      body["behavior"] = request.behavior;
    }

    if (!$dara.isNull(request.max)) {
      body["max"] = request.max;
    }

    if (!$dara.isNull(request.min)) {
      body["min"] = request.min;
    }

    if (!$dara.isNull(request.scaleStrategies)) {
      body["scaleStrategies"] = request.scaleStrategies;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceAutoScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/autoscaler`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceAutoScalerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceAutoScalerResponse({}));
  }

  /**
   * Updates the Autoscaler configurations of a service.
   * 
   * @param request - UpdateServiceAutoScalerRequest
   * @returns UpdateServiceAutoScalerResponse
   */
  async updateServiceAutoScaler(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceAutoScalerRequest): Promise<$_model.UpdateServiceAutoScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceAutoScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the scheduled scaling configuration of a service.
   * 
   * @param request - UpdateServiceCronScalerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceCronScalerResponse
   */
  async updateServiceCronScalerWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceCronScalerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceCronScalerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.excludeDates)) {
      body["ExcludeDates"] = request.excludeDates;
    }

    if (!$dara.isNull(request.scaleJobs)) {
      body["ScaleJobs"] = request.scaleJobs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceCronScaler",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/cronscaler`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceCronScalerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceCronScalerResponse({}));
  }

  /**
   * Updates the scheduled scaling configuration of a service.
   * 
   * @param request - UpdateServiceCronScalerRequest
   * @returns UpdateServiceCronScalerResponse
   */
  async updateServiceCronScaler(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceCronScalerRequest): Promise<$_model.UpdateServiceCronScalerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceCronScalerWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the attributes of a service instance. Currently, only isolating service instances is supported.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - UpdateServiceInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceInstanceResponse
   */
  async updateServiceInstanceWithOptions(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.UpdateServiceInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isReplica)) {
      query["IsReplica"] = request.isReplica;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.detach)) {
      body["Detach"] = request.detach;
    }

    if (!$dara.isNull(request.hibernate)) {
      body["Hibernate"] = request.hibernate;
    }

    if (!$dara.isNull(request.isolate)) {
      body["Isolate"] = request.isolate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceInstance",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/instances/${$dara.URL.percentEncode(InstanceName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceInstanceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceInstanceResponse({}));
  }

  /**
   * Updates the attributes of a service instance. Currently, only isolating service instances is supported.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://help.aliyun.com/document_detail/144261.html) of EAS.**
   * 
   * @param request - UpdateServiceInstanceRequest
   * @returns UpdateServiceInstanceResponse
   */
  async updateServiceInstance(ClusterId: string, ServiceName: string, InstanceName: string, request: $_model.UpdateServiceInstanceRequest): Promise<$_model.UpdateServiceInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceInstanceWithOptions(ClusterId, ServiceName, InstanceName, request, headers, runtime);
  }

  /**
   * Creates a service tag or updates an existing service tag.
   * 
   * @param request - UpdateServiceLabelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceLabelResponse
   */
  async updateServiceLabelWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceLabelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceLabelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["Labels"] = request.labels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceLabel",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/label`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceLabelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceLabelResponse({}));
  }

  /**
   * Creates a service tag or updates an existing service tag.
   * 
   * @param request - UpdateServiceLabelRequest
   * @returns UpdateServiceLabelResponse
   */
  async updateServiceLabel(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceLabelRequest): Promise<$_model.UpdateServiceLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceLabelWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the traffic mirror configuration of a service.
   * 
   * @remarks
   * Updates the traffic mirror configuration of a service. Before calling this operation, you must enable traffic mirroring for the target service by calling CreateServiceMirror. If traffic mirroring is not enabled, an InvalidServiceMirror.NotFound error is returned.
   * 
   * @param request - UpdateServiceMirrorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceMirrorResponse
   */
  async updateServiceMirrorWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceMirrorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceMirrorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ratio)) {
      body["Ratio"] = request.ratio;
    }

    if (!$dara.isNull(request.target)) {
      body["Target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceMirror",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/mirror`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceMirrorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceMirrorResponse({}));
  }

  /**
   * Updates the traffic mirror configuration of a service.
   * 
   * @remarks
   * Updates the traffic mirror configuration of a service. Before calling this operation, you must enable traffic mirroring for the target service by calling CreateServiceMirror. If traffic mirroring is not enabled, an InvalidServiceMirror.NotFound error is returned.
   * 
   * @param request - UpdateServiceMirrorRequest
   * @returns UpdateServiceMirrorResponse
   */
  async updateServiceMirror(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceMirrorRequest): Promise<$_model.UpdateServiceMirrorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceMirrorWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the service rollout plan.
   * 
   * @remarks
   * ## Request description
   * - **Provide at least one parameter**: You must specify at least one of the Partition, Batch, or Paused parameters in the request.
   * - **Mutually exclusive policies**: You cannot provide both Partition and Batch configurations at the same time.
   * - **Immediate effect**: Updates take effect immediately and affect the ongoing service rollout process.
   * - **Rollback operations**: You can roll back to a previous version by increasing the Partition value. However, this is not triggered automatically and requires you to manually update the service image.
   * - **Pausing does not affect parameters**: Pausing the rollout does not change the configured Partition or Batch parameters. It only pauses the execution of the current policy.
   * 
   * @param request - UpdateServiceRolloutRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceRolloutResponse
   */
  async updateServiceRolloutWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceRolloutRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceRolloutResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.batch)) {
      body["Batch"] = request.batch;
    }

    if (!$dara.isNull(request.partition)) {
      body["Partition"] = request.partition;
    }

    if (!$dara.isNull(request.paused)) {
      body["Paused"] = request.paused;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceRollout",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/rollout`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceRolloutResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceRolloutResponse({}));
  }

  /**
   * Updates the service rollout plan.
   * 
   * @remarks
   * ## Request description
   * - **Provide at least one parameter**: You must specify at least one of the Partition, Batch, or Paused parameters in the request.
   * - **Mutually exclusive policies**: You cannot provide both Partition and Batch configurations at the same time.
   * - **Immediate effect**: Updates take effect immediately and affect the ongoing service rollout process.
   * - **Rollback operations**: You can roll back to a previous version by increasing the Partition value. However, this is not triggered automatically and requires you to manually update the service image.
   * - **Pausing does not affect parameters**: Pausing the rollout does not change the configured Partition or Batch parameters. It only pauses the execution of the current policy.
   * 
   * @param request - UpdateServiceRolloutRequest
   * @returns UpdateServiceRolloutResponse
   */
  async updateServiceRollout(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceRolloutRequest): Promise<$_model.UpdateServiceRolloutResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceRolloutWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the safety lock of a service to minimize misoperations on the service.
   * 
   * @param request - UpdateServiceSafetyLockRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceSafetyLockResponse
   */
  async updateServiceSafetyLockWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceSafetyLockRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceSafetyLockResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lock)) {
      body["Lock"] = request.lock;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceSafetyLock",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/lock`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceSafetyLockResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceSafetyLockResponse({}));
  }

  /**
   * Updates the safety lock of a service to minimize misoperations on the service.
   * 
   * @param request - UpdateServiceSafetyLockRequest
   * @returns UpdateServiceSafetyLockResponse
   */
  async updateServiceSafetyLock(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceSafetyLockRequest): Promise<$_model.UpdateServiceSafetyLockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceSafetyLockWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the current version of a service to a historical version to enable rollback.
   * 
   * @param request - UpdateServiceVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceVersionResponse
   */
  async updateServiceVersionWithOptions(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      body["Version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceVersion",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/version`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceVersionResponse({}));
  }

  /**
   * Updates the current version of a service to a historical version to enable rollback.
   * 
   * @param request - UpdateServiceVersionRequest
   * @returns UpdateServiceVersionResponse
   */
  async updateServiceVersion(ClusterId: string, ServiceName: string, request: $_model.UpdateServiceVersionRequest): Promise<$_model.UpdateServiceVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceVersionWithOptions(ClusterId, ServiceName, request, headers, runtime);
  }

  /**
   * Updates the remarks for a service version.
   * 
   * @remarks
   * Updates the traffic mirroring configuration for a service. Before you call this operation, you must first enable traffic mirroring for the target service by calling CreateServiceMirror. If traffic mirroring is not enabled, the InvalidServiceMirror.NotFound error is returned.
   * 
   * @param request - UpdateServiceVersionRemarkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceVersionRemarkResponse
   */
  async updateServiceVersionRemarkWithOptions(ClusterId: string, ServiceName: string, Version: string, request: $_model.UpdateServiceVersionRemarkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceVersionRemarkResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.remark)) {
      body["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceVersionRemark",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/services/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(ServiceName)}/version/${$dara.URL.percentEncode(Version)}/remark`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceVersionRemarkResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceVersionRemarkResponse({}));
  }

  /**
   * Updates the remarks for a service version.
   * 
   * @remarks
   * Updates the traffic mirroring configuration for a service. Before you call this operation, you must first enable traffic mirroring for the target service by calling CreateServiceMirror. If traffic mirroring is not enabled, the InvalidServiceMirror.NotFound error is returned.
   * 
   * @param request - UpdateServiceVersionRemarkRequest
   * @returns UpdateServiceVersionRemarkResponse
   */
  async updateServiceVersionRemark(ClusterId: string, ServiceName: string, Version: string, request: $_model.UpdateServiceVersionRemarkRequest): Promise<$_model.UpdateServiceVersionRemarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceVersionRemarkWithOptions(ClusterId, ServiceName, Version, request, headers, runtime);
  }

  /**
   * Updates the information of a virtual resource group.
   * 
   * @param request - UpdateVirtualResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVirtualResourceResponse
   */
  async updateVirtualResourceWithOptions(ClusterId: string, VirtualResourceId: string, request: $_model.UpdateVirtualResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVirtualResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.disableSpotProtectionPeriod)) {
      body["DisableSpotProtectionPeriod"] = request.disableSpotProtectionPeriod;
    }

    if (!$dara.isNull(request.resources)) {
      body["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.virtualResourceName)) {
      body["VirtualResourceName"] = request.virtualResourceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVirtualResource",
      version: "2021-07-01",
      protocol: "HTTPS",
      pathname: `/api/v2/virtualresources/${$dara.URL.percentEncode(ClusterId)}/${$dara.URL.percentEncode(VirtualResourceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVirtualResourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVirtualResourceResponse({}));
  }

  /**
   * Updates the information of a virtual resource group.
   * 
   * @param request - UpdateVirtualResourceRequest
   * @returns UpdateVirtualResourceResponse
   */
  async updateVirtualResource(ClusterId: string, VirtualResourceId: string, request: $_model.UpdateVirtualResourceRequest): Promise<$_model.UpdateVirtualResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateVirtualResourceWithOptions(ClusterId, VirtualResourceId, request, headers, runtime);
  }

}
