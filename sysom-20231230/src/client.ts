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
    this._productId = "SysOM";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("sysom", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Authorizes SysOM to diagnose ECS instances within the current account. You can call the InvokeDiagnosis operation to initiate a diagnosis for a specific ECS instance only after you call this operation to grant the authorization.
   * 
   * @remarks
   * >Notice: The diagnosis feature requires a service-linked role to be created for the Resource Access Management (RAM) user. When you call this operation, the system automatically checks whether the service-linked role is created. If the service-linked role does not exist, the system automatically creates it. This requires the RAM user that calls this operation to have the ram:CreateServiceLinkedRole permission.</notice>
   * Take note of the following items when you call this operation to authorize SysOM to diagnose ECS instances:
   * - Each authorization is valid for 7 days. After 7 days, the authorization expires, and you must call this operation again to grant the authorization.
   * - If the SysOM service-linked role (AliyunServiceRoleForSysom) does not exist when you call this operation to grant the authorization, the system automatically creates it. This requires the RAM user that calls this operation to have the `ram:CreateServiceLinkedRole` permission.
   * - When you call this operation to authorize the diagnosis for a specific instance, the system automatically adds the `sysom:diagnosis` tag to the destination ECS instance. SysOM can diagnose only instances that have this tag.
   * 
   * @param request - AuthDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthDiagnosisResponse
   */
  async authDiagnosisWithOptions(request: $_model.AuthDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AuthDiagnosisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoCreateRole)) {
      body["autoCreateRole"] = request.autoCreateRole;
    }

    if (!$dara.isNull(request.autoInstallAgent)) {
      body["autoInstallAgent"] = request.autoInstallAgent;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthDiagnosis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/diagnosis/auth`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.AuthDiagnosisResponse({}));
  }

  /**
   * Authorizes SysOM to diagnose ECS instances within the current account. You can call the InvokeDiagnosis operation to initiate a diagnosis for a specific ECS instance only after you call this operation to grant the authorization.
   * 
   * @remarks
   * >Notice: The diagnosis feature requires a service-linked role to be created for the Resource Access Management (RAM) user. When you call this operation, the system automatically checks whether the service-linked role is created. If the service-linked role does not exist, the system automatically creates it. This requires the RAM user that calls this operation to have the ram:CreateServiceLinkedRole permission.</notice>
   * Take note of the following items when you call this operation to authorize SysOM to diagnose ECS instances:
   * - Each authorization is valid for 7 days. After 7 days, the authorization expires, and you must call this operation again to grant the authorization.
   * - If the SysOM service-linked role (AliyunServiceRoleForSysom) does not exist when you call this operation to grant the authorization, the system automatically creates it. This requires the RAM user that calls this operation to have the `ram:CreateServiceLinkedRole` permission.
   * - When you call this operation to authorize the diagnosis for a specific instance, the system automatically adds the `sysom:diagnosis` tag to the destination ECS instance. SysOM can diagnose only instances that have this tag.
   * 
   * @param request - AuthDiagnosisRequest
   * @returns AuthDiagnosisResponse
   */
  async authDiagnosis(request: $_model.AuthDiagnosisRequest): Promise<$_model.AuthDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.authDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Checks whether resources (clusters and nodes) support the current configuration.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - CheckAgentConfigSupportedRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckAgentConfigSupportedResponse
   */
  async checkAgentConfigSupportedWithOptions(request: $_model.CheckAgentConfigSupportedRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckAgentConfigSupportedResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.checkType)) {
      query["checkType"] = request.checkType;
    }

    if (!$dara.isNull(request.clusters)) {
      query["clusters"] = request.clusters;
    }

    if (!$dara.isNull(request.configId)) {
      query["configId"] = request.configId;
    }

    if (!$dara.isNull(request.content)) {
      query["content"] = request.content;
    }

    if (!$dara.isNull(request.instances)) {
      query["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckAgentConfigSupported",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/checkAgentConfigSupported`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckAgentConfigSupportedResponse>(await this.callApi(params, req, runtime), new $_model.CheckAgentConfigSupportedResponse({}));
  }

  /**
   * Checks whether resources (clusters and nodes) support the current configuration.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - CheckAgentConfigSupportedRequest
   * @returns CheckAgentConfigSupportedResponse
   */
  async checkAgentConfigSupported(request: $_model.CheckAgentConfigSupportedRequest): Promise<$_model.CheckAgentConfigSupportedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkAgentConfigSupportedWithOptions(request, headers, runtime);
  }

  /**
   * Checks whether the target instance is supported by SysOM.
   * 
   * @remarks
   * The instance list obtained by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - CheckInstanceSupportRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckInstanceSupportResponse
   */
  async checkInstanceSupportWithOptions(request: $_model.CheckInstanceSupportRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckInstanceSupportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    if (!$dara.isNull(request.region)) {
      body["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckInstanceSupport",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/supportInstanceList/checkInstanceSupport`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckInstanceSupportResponse>(await this.callApi(params, req, runtime), new $_model.CheckInstanceSupportResponse({}));
  }

  /**
   * Checks whether the target instance is supported by SysOM.
   * 
   * @remarks
   * The instance list obtained by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - CheckInstanceSupportRequest
   * @returns CheckInstanceSupportResponse
   */
  async checkInstanceSupport(request: $_model.CheckInstanceSupportRequest): Promise<$_model.CheckInstanceSupportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkInstanceSupportWithOptions(request, headers, runtime);
  }

  /**
   * Streams responses from the high CPU agent.
   * 
   * @param request - CpuHighAgentStreamResponseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CpuHighAgentStreamResponseResponse
   */
  async *cpuHighAgentStreamResponseWithSSE(request: $_model.CpuHighAgentStreamResponseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.CpuHighAgentStreamResponseResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmParamString)) {
      body["llmParamString"] = request.llmParamString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CpuHighAgentStreamResponse",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/highCpuAgent/streamResponse`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.CpuHighAgentStreamResponseResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.CpuHighAgentStreamResponseResponse({}));
      }

    }
  }

  /**
   * Streams responses from the high CPU agent.
   * 
   * @param request - CpuHighAgentStreamResponseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CpuHighAgentStreamResponseResponse
   */
  async cpuHighAgentStreamResponseWithOptions(request: $_model.CpuHighAgentStreamResponseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CpuHighAgentStreamResponseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmParamString)) {
      body["llmParamString"] = request.llmParamString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CpuHighAgentStreamResponse",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/highCpuAgent/streamResponse`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CpuHighAgentStreamResponseResponse>(await this.callApi(params, req, runtime), new $_model.CpuHighAgentStreamResponseResponse({}));
  }

  /**
   * Streams responses from the high CPU agent.
   * 
   * @param request - CpuHighAgentStreamResponseRequest
   * @returns CpuHighAgentStreamResponseResponse
   */
  async cpuHighAgentStreamResponse(request: $_model.CpuHighAgentStreamResponseRequest): Promise<$_model.CpuHighAgentStreamResponseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cpuHighAgentStreamResponseWithOptions(request, headers, runtime);
  }

  /**
   * Creates a component configuration.
   * 
   * @param request - CreateAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentConfigResponse
   */
  async createAgentConfigWithOptions(request: $_model.CreateAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.configName)) {
      body["configName"] = request.configName;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/createAgentConfig`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentConfigResponse({}));
  }

  /**
   * Creates a component configuration.
   * 
   * @param request - CreateAgentConfigRequest
   * @returns CreateAgentConfigResponse
   */
  async createAgentConfig(request: $_model.CreateAgentConfigRequest): Promise<$_model.CreateAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Creates a contact for alert notifications.
   * 
   * @param request - CreateAlertDestinationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertDestinationResponse
   */
  async createAlertDestinationWithOptions(request: $_model.CreateAlertDestinationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertDestinationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["app_id"] = request.appId;
    }

    if (!$dara.isNull(request.appSecret)) {
      body["app_secret"] = request.appSecret;
    }

    if (!$dara.isNull(request.groupId)) {
      body["group_id"] = request.groupId;
    }

    if (!$dara.isNull(request.imbot)) {
      body["imbot"] = request.imbot;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    if (!$dara.isNull(request.target)) {
      body["target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertDestination",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/createDestination`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertDestinationResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertDestinationResponse({}));
  }

  /**
   * Creates a contact for alert notifications.
   * 
   * @param request - CreateAlertDestinationRequest
   * @returns CreateAlertDestinationResponse
   */
  async createAlertDestination(request: $_model.CreateAlertDestinationRequest): Promise<$_model.CreateAlertDestinationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertDestinationWithOptions(request, headers, runtime);
  }

  /**
   * Creates an alert push policy.
   * 
   * @param request - CreateAlertStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertStrategyResponse
   */
  async createAlertStrategyWithOptions(request: $_model.CreateAlertStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.k8sLabel)) {
      body["k8sLabel"] = request.k8sLabel;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.strategy)) {
      body["strategy"] = request.strategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertStrategy",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/createStrategy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertStrategyResponse({}));
  }

  /**
   * Creates an alert push policy.
   * 
   * @param request - CreateAlertStrategyRequest
   * @returns CreateAlertStrategyResponse
   */
  async createAlertStrategy(request: $_model.CreateAlertStrategyRequest): Promise<$_model.CreateAlertStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a VPC endpoint connection for a cluster.
   * 
   * @remarks
   * - Must be used with the call_sseapi operation in the aliyun-tea-openapi-inner package.
   * - Populate the parameters according to the input parameters of the general LLM service, convert the parameters to a string, and assign the string to llmParamString.
   * - Convert the returned string to a dictionary before use. Refer to the response format of the general LLM service.
   * 
   * @param request - CreateClusterVpcEndpointConnectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClusterVpcEndpointConnectionResponse
   */
  async createClusterVpcEndpointConnectionWithOptions(request: $_model.CreateClusterVpcEndpointConnectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClusterVpcEndpointConnectionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      body["clusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.region)) {
      body["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClusterVpcEndpointConnection",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/k8sProxy/access/createClusterVpcEndpointConnection`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClusterVpcEndpointConnectionResponse>(await this.callApi(params, req, runtime), new $_model.CreateClusterVpcEndpointConnectionResponse({}));
  }

  /**
   * Creates a VPC endpoint connection for a cluster.
   * 
   * @remarks
   * - Must be used with the call_sseapi operation in the aliyun-tea-openapi-inner package.
   * - Populate the parameters according to the input parameters of the general LLM service, convert the parameters to a string, and assign the string to llmParamString.
   * - Convert the returned string to a dictionary before use. Refer to the response format of the general LLM service.
   * 
   * @param request - CreateClusterVpcEndpointConnectionRequest
   * @returns CreateClusterVpcEndpointConnectionResponse
   */
  async createClusterVpcEndpointConnection(request: $_model.CreateClusterVpcEndpointConnectionRequest): Promise<$_model.CreateClusterVpcEndpointConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createClusterVpcEndpointConnectionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Copilot session.
   * 
   * @remarks
   * - This operation only creates a session. It does not send messages or trigger agent execution.
   * - After the session is created, use the returned sessionId to call GenerateCopilotStreamResponse to send messages.
   * - The session ID is generated by the server and cannot be specified by the caller.
   * - Each successful call creates an independent session. This operation does not provide client-side idempotency parameters. Repeated calls may create multiple sessions.
   * 
   * @param request - CreateCopilotSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCopilotSessionResponse
   */
  async createCopilotSessionWithOptions(request: $_model.CreateCopilotSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCopilotSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCopilotSession",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/sessions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCopilotSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateCopilotSessionResponse({}));
  }

  /**
   * Creates a Copilot session.
   * 
   * @remarks
   * - This operation only creates a session. It does not send messages or trigger agent execution.
   * - After the session is created, use the returned sessionId to call GenerateCopilotStreamResponse to send messages.
   * - The session ID is generated by the server and cannot be specified by the caller.
   * - Each successful call creates an independent session. This operation does not provide client-side idempotency parameters. Repeated calls may create multiple sessions.
   * 
   * @param request - CreateCopilotSessionRequest
   * @returns CreateCopilotSessionResponse
   */
  async createCopilotSession(request: $_model.CreateCopilotSessionRequest): Promise<$_model.CreateCopilotSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCopilotSessionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a SysOM instance inspection.
   * 
   * @param request - CreateInstanceInspectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceInspectionResponse
   */
  async createInstanceInspectionWithOptions(request: $_model.CreateInstanceInspectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceInspectionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.items)) {
      body["items"] = request.items;
    }

    if (!$dara.isNull(request.metricSource)) {
      body["metricSource"] = request.metricSource;
    }

    if (!$dara.isNull(request.region)) {
      body["region"] = request.region;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceInspection",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/inspection/createInstanceInspection`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceInspectionResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceInspectionResponse({}));
  }

  /**
   * Creates a SysOM instance inspection.
   * 
   * @param request - CreateInstanceInspectionRequest
   * @returns CreateInstanceInspectionResponse
   */
  async createInstanceInspection(request: $_model.CreateInstanceInspectionRequest): Promise<$_model.CreateInstanceInspectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createInstanceInspectionWithOptions(request, headers, runtime);
  }

  /**
   * Creates an intelligent breakdown diagnostic task to diagnose the vmcore or dmesg log files specified in the parameters.
   * 
   * @param request - CreateVmcoreDiagnosisTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVmcoreDiagnosisTaskResponse
   */
  async createVmcoreDiagnosisTaskWithOptions(request: $_model.CreateVmcoreDiagnosisTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVmcoreDiagnosisTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.debuginfoCommonUrl)) {
      body["debuginfoCommonUrl"] = request.debuginfoCommonUrl;
    }

    if (!$dara.isNull(request.debuginfoUrl)) {
      body["debuginfoUrl"] = request.debuginfoUrl;
    }

    if (!$dara.isNull(request.dmesgUrl)) {
      body["dmesgUrl"] = request.dmesgUrl;
    }

    if (!$dara.isNull(request.taskType)) {
      body["taskType"] = request.taskType;
    }

    if (!$dara.isNull(request.vmcoreUrl)) {
      body["vmcoreUrl"] = request.vmcoreUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVmcoreDiagnosisTask",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/crashAgent/diagnosis/createDiagnosisTask`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVmcoreDiagnosisTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVmcoreDiagnosisTaskResponse({}));
  }

  /**
   * Creates an intelligent breakdown diagnostic task to diagnose the vmcore or dmesg log files specified in the parameters.
   * 
   * @param request - CreateVmcoreDiagnosisTaskRequest
   * @returns CreateVmcoreDiagnosisTaskResponse
   */
  async createVmcoreDiagnosisTask(request: $_model.CreateVmcoreDiagnosisTaskRequest): Promise<$_model.CreateVmcoreDiagnosisTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createVmcoreDiagnosisTaskWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a component configuration.
   * 
   * @param request - DeleteAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentConfigResponse
   */
  async deleteAgentConfigWithOptions(request: $_model.DeleteAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentConfigResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.configId)) {
      query["configId"] = request.configId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/deleteAgentConfig`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentConfigResponse({}));
  }

  /**
   * Deletes a component configuration.
   * 
   * @param request - DeleteAgentConfigRequest
   * @returns DeleteAgentConfigResponse
   */
  async deleteAgentConfig(request: $_model.DeleteAgentConfigRequest): Promise<$_model.DeleteAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Deletes an alert contact.
   * 
   * @param request - DeleteAlertDestinationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertDestinationResponse
   */
  async deleteAlertDestinationWithOptions(request: $_model.DeleteAlertDestinationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertDestinationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertDestination",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/deleteDestination`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertDestinationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertDestinationResponse({}));
  }

  /**
   * Deletes an alert contact.
   * 
   * @param request - DeleteAlertDestinationRequest
   * @returns DeleteAlertDestinationResponse
   */
  async deleteAlertDestination(request: $_model.DeleteAlertDestinationRequest): Promise<$_model.DeleteAlertDestinationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertDestinationWithOptions(request, headers, runtime);
  }

  /**
   * Deletes an alert push policy.
   * 
   * @param request - DeleteAlertStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertStrategyResponse
   */
  async deleteAlertStrategyWithOptions(request: $_model.DeleteAlertStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertStrategy",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/deleteStrategy`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertStrategyResponse({}));
  }

  /**
   * Deletes an alert push policy.
   * 
   * @param request - DeleteAlertStrategyRequest
   * @returns DeleteAlertStrategyResponse
   */
  async deleteAlertStrategy(request: $_model.DeleteAlertStrategyRequest): Promise<$_model.DeleteAlertStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a specified Copilot session.
   * 
   * @remarks
   * - You can only delete sessions that belong to the current user.
   * - You cannot delete a session if it has an ongoing execution. Send `action=stop` by calling the GenerateCopilotStreamResponse operation first, and delete the session after you confirm that the execution has ended.
   * - After a session is deleted, you can no longer retrieve the session or its history by calling session query operations.
   * - An error is returned if the session does not exist or does not belong to the current user. Success is not guaranteed for repeated deletions of the same session.
   * - Deleting a session does not revoke executed operations or delete the scheduled task that created the session.
   * 
   * @param request - DeleteCopilotSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCopilotSessionResponse
   */
  async deleteCopilotSessionWithOptions(request: $_model.DeleteCopilotSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCopilotSessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCopilotSession",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/delete-session`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCopilotSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCopilotSessionResponse({}));
  }

  /**
   * Deletes a specified Copilot session.
   * 
   * @remarks
   * - You can only delete sessions that belong to the current user.
   * - You cannot delete a session if it has an ongoing execution. Send `action=stop` by calling the GenerateCopilotStreamResponse operation first, and delete the session after you confirm that the execution has ended.
   * - After a session is deleted, you can no longer retrieve the session or its history by calling session query operations.
   * - An error is returned if the session does not exist or does not belong to the current user. Success is not guaranteed for repeated deletions of the same session.
   * - Deleting a session does not revoke executed operations or delete the scheduled task that created the session.
   * 
   * @param request - DeleteCopilotSessionRequest
   * @returns DeleteCopilotSessionResponse
   */
  async deleteCopilotSession(request: $_model.DeleteCopilotSessionRequest): Promise<$_model.DeleteCopilotSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCopilotSessionWithOptions(request, headers, runtime);
  }

  /**
   * Queries metrics.
   * 
   * @remarks
   * The instance list obtained by this API operation contains only the machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - DescribeMetricListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricListResponse
   */
  async describeMetricListWithOptions(request: $_model.DescribeMetricListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricListResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.metricName)) {
      query["metricName"] = request.metricName;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricList",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/get/describeMetricList`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricListResponse({}));
  }

  /**
   * Queries metrics.
   * 
   * @remarks
   * The instance list obtained by this API operation contains only the machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - DescribeMetricListRequest
   * @returns DescribeMetricListResponse
   */
  async describeMetricList(request: $_model.DescribeMetricListRequest): Promise<$_model.DescribeMetricListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeMetricListWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the response from the Copilot service.
   * 
   * @remarks
   * - Populate the parameters according to the standard LLM service input parameters, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the standard LLM service response format.
   * 
   * @param request - GenerateCopilotResponseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateCopilotResponseResponse
   */
  async generateCopilotResponseWithOptions(request: $_model.GenerateCopilotResponseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateCopilotResponseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmParamString)) {
      body["llmParamString"] = request.llmParamString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateCopilotResponse",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/generate_copilot_response`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateCopilotResponseResponse>(await this.callApi(params, req, runtime), new $_model.GenerateCopilotResponseResponse({}));
  }

  /**
   * Retrieves the response from the Copilot service.
   * 
   * @remarks
   * - Populate the parameters according to the standard LLM service input parameters, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the standard LLM service response format.
   * 
   * @param request - GenerateCopilotResponseRequest
   * @returns GenerateCopilotResponseResponse
   */
  async generateCopilotResponse(request: $_model.GenerateCopilotResponseRequest): Promise<$_model.GenerateCopilotResponseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.generateCopilotResponseWithOptions(request, headers, runtime);
  }

  /**
   * Calls the streaming Copilot service API.
   * 
   * @remarks
   * - Must be used in conjunction with the call_sseapi method of the aliyun-tea-openapi-inner package.
   * - Populate the parameters based on the standard LLM service input parameters, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the standard LLM service response format.
   * 
   * @param request - GenerateCopilotStreamResponseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateCopilotStreamResponseResponse
   */
  async *generateCopilotStreamResponseWithSSE(request: $_model.GenerateCopilotStreamResponseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.GenerateCopilotStreamResponseResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmParamString)) {
      body["llmParamString"] = request.llmParamString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateCopilotStreamResponse",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/generate_copilot_stream_response`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.GenerateCopilotStreamResponseResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.GenerateCopilotStreamResponseResponse({}));
      }

    }
  }

  /**
   * Calls the streaming Copilot service API.
   * 
   * @remarks
   * - Must be used in conjunction with the call_sseapi method of the aliyun-tea-openapi-inner package.
   * - Populate the parameters based on the standard LLM service input parameters, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the standard LLM service response format.
   * 
   * @param request - GenerateCopilotStreamResponseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateCopilotStreamResponseResponse
   */
  async generateCopilotStreamResponseWithOptions(request: $_model.GenerateCopilotStreamResponseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateCopilotStreamResponseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmParamString)) {
      body["llmParamString"] = request.llmParamString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateCopilotStreamResponse",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/generate_copilot_stream_response`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateCopilotStreamResponseResponse>(await this.callApi(params, req, runtime), new $_model.GenerateCopilotStreamResponseResponse({}));
  }

  /**
   * Calls the streaming Copilot service API.
   * 
   * @remarks
   * - Must be used in conjunction with the call_sseapi method of the aliyun-tea-openapi-inner package.
   * - Populate the parameters based on the standard LLM service input parameters, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the standard LLM service response format.
   * 
   * @param request - GenerateCopilotStreamResponseRequest
   * @returns GenerateCopilotStreamResponseResponse
   */
  async generateCopilotStreamResponse(request: $_model.GenerateCopilotStreamResponseRequest): Promise<$_model.GenerateCopilotStreamResponseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.generateCopilotStreamResponseWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the AI Infra analysis results.
   * 
   * @param request - GetAIQueryResultRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAIQueryResultResponse
   */
  async getAIQueryResultWithOptions(request: $_model.GetAIQueryResultRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAIQueryResultResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analysisId)) {
      body["analysisId"] = request.analysisId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAIQueryResult",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/app_observ/aiAnalysis/query_result`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAIQueryResultResponse>(await this.callApi(params, req, runtime), new $_model.GetAIQueryResultResponse({}));
  }

  /**
   * Retrieves the AI Infra analysis results.
   * 
   * @param request - GetAIQueryResultRequest
   * @returns GetAIQueryResultResponse
   */
  async getAIQueryResult(request: $_model.GetAIQueryResultRequest): Promise<$_model.GetAIQueryResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAIQueryResultWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the number of unhandled (undiagnosed) anomaly events at different levels for nodes or pods.
   * 
   * @param request - GetAbnormalEventsCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAbnormalEventsCountResponse
   */
  async getAbnormalEventsCountWithOptions(request: $_model.GetAbnormalEventsCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAbnormalEventsCountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.level)) {
      query["level"] = request.level;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pod)) {
      query["pod"] = request.pod;
    }

    if (!$dara.isNull(request.showPod)) {
      query["showPod"] = request.showPod;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAbnormalEventsCount",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/abnormaly_events_count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAbnormalEventsCountResponse>(await this.callApi(params, req, runtime), new $_model.GetAbnormalEventsCountResponse({}));
  }

  /**
   * Retrieves the number of unhandled (undiagnosed) anomaly events at different levels for nodes or pods.
   * 
   * @param request - GetAbnormalEventsCountRequest
   * @returns GetAbnormalEventsCountResponse
   */
  async getAbnormalEventsCount(request: $_model.GetAbnormalEventsCountRequest): Promise<$_model.GetAbnormalEventsCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAbnormalEventsCountWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of a specific component.
   * 
   * @param request - GetAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentResponse
   */
  async getAgentWithOptions(request: $_model.GetAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agent_id"] = request.agentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgent",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/get_agent`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentResponse({}));
  }

  /**
   * Retrieves the details of a specific component.
   * 
   * @param request - GetAgentRequest
   * @returns GetAgentResponse
   */
  async getAgent(request: $_model.GetAgentRequest): Promise<$_model.GetAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the component configuration.
   * 
   * @param request - GetAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentConfigResponse
   */
  async getAgentConfigWithOptions(request: $_model.GetAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentConfigResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.configId)) {
      query["configId"] = request.configId;
    }

    if (!$dara.isNull(request.configName)) {
      query["configName"] = request.configName;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/getAgentConfig`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentConfigResponse({}));
  }

  /**
   * Retrieves the component configuration.
   * 
   * @param request - GetAgentConfigRequest
   * @returns GetAgentConfigResponse
   */
  async getAgentConfig(request: $_model.GetAgentConfigRequest): Promise<$_model.GetAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the execution status of an agent installation task.
   * 
   * @param request - GetAgentTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentTaskResponse
   */
  async getAgentTaskWithOptions(request: $_model.GetAgentTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["task_id"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentTask",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/get_agent_task`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentTaskResponse({}));
  }

  /**
   * Retrieves the execution status of an agent installation task.
   * 
   * @param request - GetAgentTaskRequest
   * @returns GetAgentTaskResponse
   */
  async getAgentTask(request: $_model.GetAgentTaskRequest): Promise<$_model.GetAgentTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentTaskWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the diagnostic results.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be in progress. You can check the `data.status` field in the response to determine the status. If `data.status` is `Success`, the diagnosis is successful, and you can read the diagnostic results from `data.result`.
   * 
   * @param request - GetAifgResultRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAifgResultResponse
   */
  async getAifgResultWithOptions(request: $_model.GetAifgResultRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAifgResultResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAifgResult",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aifg/getAifgResult`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAifgResultResponse>(await this.callApi(params, req, runtime), new $_model.GetAifgResultResponse({}));
  }

  /**
   * Retrieves the diagnostic results.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be in progress. You can check the `data.status` field in the response to determine the status. If `data.status` is `Success`, the diagnosis is successful, and you can read the diagnostic results from `data.result`.
   * 
   * @param request - GetAifgResultRequest
   * @returns GetAifgResultResponse
   */
  async getAifgResult(request: $_model.GetAifgResultRequest): Promise<$_model.GetAifgResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAifgResultWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the URL of the diagnostic result.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be in progress. You can check the `data.status` field in the response to determine the status. If `data.status == Success`, the diagnosis is successful, and you can read the diagnostic result from `data.result`.
   * 
   * @param request - GetAifgUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAifgUrlResponse
   */
  async getAifgUrlWithOptions(request: $_model.GetAifgUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAifgUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAifgUrl",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aifg/getAifgUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAifgUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAifgUrlResponse({}));
  }

  /**
   * Retrieves the URL of the diagnostic result.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be in progress. You can check the `data.status` field in the response to determine the status. If `data.status == Success`, the diagnosis is successful, and you can read the diagnostic result from `data.result`.
   * 
   * @param request - GetAifgUrlRequest
   * @returns GetAifgUrlResponse
   */
  async getAifgUrl(request: $_model.GetAifgUrlRequest): Promise<$_model.GetAifgUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAifgUrlWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the information about a specified alert contact.
   * 
   * @param request - GetAlertDestinationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertDestinationResponse
   */
  async getAlertDestinationWithOptions(request: $_model.GetAlertDestinationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertDestinationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertDestination",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/getDestination`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertDestinationResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertDestinationResponse({}));
  }

  /**
   * Retrieves the information about a specified alert contact.
   * 
   * @param request - GetAlertDestinationRequest
   * @returns GetAlertDestinationResponse
   */
  async getAlertDestination(request: $_model.GetAlertDestinationRequest): Promise<$_model.GetAlertDestinationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertDestinationWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves an alert policy for a user based on the policy ID.
   * 
   * @param request - GetAlertStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertStrategyResponse
   */
  async getAlertStrategyWithOptions(request: $_model.GetAlertStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertStrategy",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/getStrategy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertStrategyResponse({}));
  }

  /**
   * Retrieves an alert policy for a user based on the policy ID.
   * 
   * @param request - GetAlertStrategyRequest
   * @returns GetAlertStrategyResponse
   */
  async getAlertStrategy(request: $_model.GetAlertStrategyRequest): Promise<$_model.GetAlertStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the configuration information based on the configuration name.
   * 
   * @param request - GetConfigByNameRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConfigByNameResponse
   */
  async getConfigByNameWithOptions(request: $_model.GetConfigByNameRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConfigByNameResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.configName)) {
      query["configName"] = request.configName;
    }

    if (!$dara.isNull(request.configType)) {
      query["configType"] = request.configType;
    }

    if (!$dara.isNull(request.entityId)) {
      query["entityId"] = request.entityId;
    }

    if (!$dara.isNull(request.useGlobalUid)) {
      query["useGlobalUid"] = request.useGlobalUid;
    }

    if (!$dara.isNull(request.versionId)) {
      query["versionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConfigByName",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/configManage/config/getConfigByName`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConfigByNameResponse>(await this.callApi(params, req, runtime), new $_model.GetConfigByNameResponse({}));
  }

  /**
   * Retrieves the configuration information based on the configuration name.
   * 
   * @param request - GetConfigByNameRequest
   * @returns GetConfigByNameResponse
   */
  async getConfigByName(request: $_model.GetConfigByNameRequest): Promise<$_model.GetConfigByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConfigByNameWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the historical chat records of Copilot.
   * 
   * @param request - GetCopilotHistoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCopilotHistoryResponse
   */
  async getCopilotHistoryWithOptions(request: $_model.GetCopilotHistoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCopilotHistoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.count)) {
      body["count"] = request.count;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCopilotHistory",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/get_copilot_history`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCopilotHistoryResponse>(await this.callApi(params, req, runtime), new $_model.GetCopilotHistoryResponse({}));
  }

  /**
   * Retrieves the historical chat records of Copilot.
   * 
   * @param request - GetCopilotHistoryRequest
   * @returns GetCopilotHistoryResponse
   */
  async getCopilotHistory(request: $_model.GetCopilotHistoryRequest): Promise<$_model.GetCopilotHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCopilotHistoryWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the Copilot session and execution status.
   * 
   * @remarks
   * - You can only query sessions of the current user, one session at a time.
   * - Returns session details and execution summaries, but does not return chat content. To query historical messages and events, call ListCopilotSessionMessages.
   * - The status of the session indicates whether it is archived. To determine whether it is being executed, read activeTurn.
   * - lastTurn indicates the most recent execution, which may not have finished. During execution, activeTurn and lastTurn can point to the same execution turn.
   * - An error is returned if the session does not exist, has been deleted, or does not belong to the current user.
   * 
   * @param request - GetCopilotSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCopilotSessionResponse
   */
  async getCopilotSessionWithOptions(sessionId: string, request: $_model.GetCopilotSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCopilotSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCopilotSession",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCopilotSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetCopilotSessionResponse({}));
  }

  /**
   * Retrieves the Copilot session and execution status.
   * 
   * @remarks
   * - You can only query sessions of the current user, one session at a time.
   * - Returns session details and execution summaries, but does not return chat content. To query historical messages and events, call ListCopilotSessionMessages.
   * - The status of the session indicates whether it is archived. To determine whether it is being executed, read activeTurn.
   * - lastTurn indicates the most recent execution, which may not have finished. During execution, activeTurn and lastTurn can point to the same execution turn.
   * - An error is returned if the session does not exist, has been deleted, or does not belong to the current user.
   * 
   * @param request - GetCopilotSessionRequest
   * @returns GetCopilotSessionResponse
   */
  async getCopilotSession(sessionId: string, request: $_model.GetCopilotSessionRequest): Promise<$_model.GetCopilotSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCopilotSessionWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Queries the hotfixes and compatible packages for CVEs.
   * 
   * @remarks
   * Queries published hotfixes in batches by CVE ID. You can filter the results by full kernel version.
   * 
   * @param request - GetCveHotfixRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCveHotfixResponse
   */
  async getCveHotfixWithOptions(request: $_model.GetCveHotfixRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCveHotfixResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cveIds)) {
      body["cveIds"] = request.cveIds;
    }

    if (!$dara.isNull(request.kernelVersions)) {
      body["kernelVersions"] = request.kernelVersions;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCveHotfix",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/hotfixManager/hotfixes/cve`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCveHotfixResponse>(await this.callApi(params, req, runtime), new $_model.GetCveHotfixResponse({}));
  }

  /**
   * Queries the hotfixes and compatible packages for CVEs.
   * 
   * @remarks
   * Queries published hotfixes in batches by CVE ID. You can filter the results by full kernel version.
   * 
   * @param request - GetCveHotfixRequest
   * @returns GetCveHotfixResponse
   */
  async getCveHotfix(request: $_model.GetCveHotfixRequest): Promise<$_model.GetCveHotfixResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCveHotfixWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the diagnostic results.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be running. You can check the data.status field in the response to determine the status. If data.status is Success, the diagnosis is successful, and you can read the diagnostic results from data.result.
   * 
   * @param request - GetDiagnosisResultRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDiagnosisResultResponse
   */
  async getDiagnosisResultWithOptions(request: $_model.GetDiagnosisResultRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDiagnosisResultResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["task_id"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDiagnosisResult",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/diagnosis/get_diagnosis_results`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDiagnosisResultResponse>(await this.callApi(params, req, runtime), new $_model.GetDiagnosisResultResponse({}));
  }

  /**
   * Retrieves the diagnostic results.
   * 
   * @remarks
   * The diagnostic process is asynchronous. Therefore, when you call this operation, the diagnosis may still be running. You can check the data.status field in the response to determine the status. If data.status is Success, the diagnosis is successful, and you can read the diagnostic results from data.result.
   * 
   * @param request - GetDiagnosisResultRequest
   * @returns GetDiagnosisResultResponse
   */
  async getDiagnosisResult(request: $_model.GetDiagnosisResultRequest): Promise<$_model.GetDiagnosisResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDiagnosisResultWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of parameters for a GPU cluster.
   * 
   * @remarks
   * After the component is installed for the target ACK cluster:
   * 1. Upon initial management of the cluster, the component is installed on all ECS instances currently in the cluster. If the cluster contains more than 50 nodes, only 50 nodes are processed in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetGpuClusterArgsOptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGpuClusterArgsOptionsResponse
   */
  async getGpuClusterArgsOptionsWithOptions(request: $_model.GetGpuClusterArgsOptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGpuClusterArgsOptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterType)) {
      query["filterType"] = request.filterType;
    }

    if (!$dara.isNull(request.filterValues)) {
      query["filterValues"] = request.filterValues;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGpuClusterArgsOptions",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aiTopology/topology/listClusterTopologyOptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGpuClusterArgsOptionsResponse>(await this.callApi(params, req, runtime), new $_model.GetGpuClusterArgsOptionsResponse({}));
  }

  /**
   * Retrieves the list of parameters for a GPU cluster.
   * 
   * @remarks
   * After the component is installed for the target ACK cluster:
   * 1. Upon initial management of the cluster, the component is installed on all ECS instances currently in the cluster. If the cluster contains more than 50 nodes, only 50 nodes are processed in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetGpuClusterArgsOptionsRequest
   * @returns GetGpuClusterArgsOptionsResponse
   */
  async getGpuClusterArgsOptions(request: $_model.GetGpuClusterArgsOptionsRequest): Promise<$_model.GetGpuClusterArgsOptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGpuClusterArgsOptionsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of GPU cluster alerts.
   * 
   * @remarks
   * After the component is installed for the target ACK cluster:
   * 1. When the cluster is initially managed, the component is installed on all existing ECS instances in the cluster. If the cluster contains more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When new ECS instances are added to the cluster, the console automatically installs the component on them without user intervention.
   * 
   * @param request - GetGpuClusterListAlarmRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGpuClusterListAlarmRecordResponse
   */
  async getGpuClusterListAlarmRecordWithOptions(request: $_model.GetGpuClusterListAlarmRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGpuClusterListAlarmRecordResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alarmCluster)) {
      query["alarmCluster"] = request.alarmCluster;
    }

    if (!$dara.isNull(request.alarmExtInfo)) {
      query["alarmExtInfo"] = request.alarmExtInfo;
    }

    if (!$dara.isNull(request.alarmTask)) {
      query["alarmTask"] = request.alarmTask;
    }

    if (!$dara.isNull(request.alarmTime)) {
      query["alarmTime"] = request.alarmTime;
    }

    if (!$dara.isNull(request.alarmType)) {
      query["alarmType"] = request.alarmType;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGpuClusterListAlarmRecord",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aiTopology/topology/listAlarmRecord`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGpuClusterListAlarmRecordResponse>(await this.callApi(params, req, runtime), new $_model.GetGpuClusterListAlarmRecordResponse({}));
  }

  /**
   * Retrieves a list of GPU cluster alerts.
   * 
   * @remarks
   * After the component is installed for the target ACK cluster:
   * 1. When the cluster is initially managed, the component is installed on all existing ECS instances in the cluster. If the cluster contains more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When new ECS instances are added to the cluster, the console automatically installs the component on them without user intervention.
   * 
   * @param request - GetGpuClusterListAlarmRecordRequest
   * @returns GetGpuClusterListAlarmRecordResponse
   */
  async getGpuClusterListAlarmRecord(request: $_model.GetGpuClusterListAlarmRecordRequest): Promise<$_model.GetGpuClusterListAlarmRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGpuClusterListAlarmRecordWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the topology of a GPU cluster.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, only 50 nodes are installed in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetGpuClusterTopologyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGpuClusterTopologyResponse
   */
  async getGpuClusterTopologyWithOptions(request: $_model.GetGpuClusterTopologyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGpuClusterTopologyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channelId)) {
      query["channelId"] = request.channelId;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["clusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.communicationId)) {
      query["communicationId"] = request.communicationId;
    }

    if (!$dara.isNull(request.instanceIdList)) {
      query["instanceIdList"] = request.instanceIdList;
    }

    if (!$dara.isNull(request.podList)) {
      query["podList"] = request.podList;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskIdList)) {
      query["taskIdList"] = request.taskIdList;
    }

    if (!$dara.isNull(request.topoType)) {
      query["topoType"] = request.topoType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGpuClusterTopology",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aiTopology/topology/clusterTopology`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGpuClusterTopologyResponse>(await this.callApi(params, req, runtime), new $_model.GetGpuClusterTopologyResponse({}));
  }

  /**
   * Retrieves the topology of a GPU cluster.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, only 50 nodes are installed in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetGpuClusterTopologyRequest
   * @returns GetGpuClusterTopologyResponse
   */
  async getGpuClusterTopology(request: $_model.GetGpuClusterTopologyRequest): Promise<$_model.GetGpuClusterTopologyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGpuClusterTopologyWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the proportion of node and Pod health statuses over a specified period.
   * 
   * @param request - GetHealthPercentageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHealthPercentageResponse
   */
  async getHealthPercentageWithOptions(request: $_model.GetHealthPercentageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHealthPercentageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHealthPercentage",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/health_percentage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHealthPercentageResponse>(await this.callApi(params, req, runtime), new $_model.GetHealthPercentageResponse({}));
  }

  /**
   * Retrieves the proportion of node and Pod health statuses over a specified period.
   * 
   * @param request - GetHealthPercentageRequest
   * @returns GetHealthPercentageResponse
   */
  async getHealthPercentage(request: $_model.GetHealthPercentageRequest): Promise<$_model.GetHealthPercentageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHealthPercentageWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the number of nodes or pods in a cluster.
   * 
   * @param request - GetHostCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHostCountResponse
   */
  async getHostCountWithOptions(request: $_model.GetHostCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHostCountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHostCount",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/host_count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHostCountResponse>(await this.callApi(params, req, runtime), new $_model.GetHostCountResponse({}));
  }

  /**
   * Retrieves the number of nodes or pods in a cluster.
   * 
   * @param request - GetHostCountRequest
   * @returns GetHostCountResponse
   */
  async getHostCount(request: $_model.GetHostCountRequest): Promise<$_model.GetHostCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHostCountWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of fields for an instance.
   * 
   * @param request - GetHotSpotUniqListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotSpotUniqListResponse
   */
  async getHotSpotUniqListWithOptions(request: $_model.GetHotSpotUniqListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotSpotUniqListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.begEnd)) {
      body["beg_end"] = request.begEnd;
    }

    if (!$dara.isNull(request.begStart)) {
      body["beg_start"] = request.begStart;
    }

    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pid)) {
      body["pid"] = request.pid;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    if (!$dara.isNull(request.uniq)) {
      body["uniq"] = request.uniq;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotSpotUniqList",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/livetrace_proxy/hotspot_uniq_list`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotSpotUniqListResponse>(await this.callApi(params, req, runtime), new $_model.GetHotSpotUniqListResponse({}));
  }

  /**
   * Retrieves a list of fields for an instance.
   * 
   * @param request - GetHotSpotUniqListRequest
   * @returns GetHotSpotUniqListResponse
   */
  async getHotSpotUniqList(request: $_model.GetHotSpotUniqListRequest): Promise<$_model.GetHotSpotUniqListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotSpotUniqListWithOptions(request, headers, runtime);
  }

  /**
   * Queries the status of an asynchronous CVE hotfix task.
   * 
   * @remarks
   * The hotfix task process is asynchronous. When you call this operation, the task may still be running. You can check the `data.status` field in the response to determine the task status. If `data.status` is `Success`, the task succeeded, and you can obtain the task result from the `data.result` field.
   * 
   * @param request - GetHotfixTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotfixTaskResponse
   */
  async getHotfixTaskWithOptions(request: $_model.GetHotfixTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotfixTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotfixTask",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/hotfix_manager/task/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotfixTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetHotfixTaskResponse({}));
  }

  /**
   * Queries the status of an asynchronous CVE hotfix task.
   * 
   * @remarks
   * The hotfix task process is asynchronous. When you call this operation, the task may still be running. You can check the `data.status` field in the response to determine the task status. If `data.status` is `Success`, the task succeeded, and you can obtain the task result from the `data.result` field.
   * 
   * @param request - GetHotfixTaskRequest
   * @returns GetHotfixTaskResponse
   */
  async getHotfixTask(request: $_model.GetHotfixTaskRequest): Promise<$_model.GetHotfixTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotfixTaskWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves hotspot analysis results.
   * 
   * @param request - GetHotspotAnalysisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotspotAnalysisResponse
   */
  async getHotspotAnalysisWithOptions(request: $_model.GetHotspotAnalysisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotspotAnalysisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appType)) {
      body["appType"] = request.appType;
    }

    if (!$dara.isNull(request.begEnd)) {
      body["beg_end"] = request.begEnd;
    }

    if (!$dara.isNull(request.begStart)) {
      body["beg_start"] = request.begStart;
    }

    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pid)) {
      body["pid"] = request.pid;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotspotAnalysis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/livetrace_hotspot_analysis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotspotAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.GetHotspotAnalysisResponse({}));
  }

  /**
   * Retrieves hotspot analysis results.
   * 
   * @param request - GetHotspotAnalysisRequest
   * @returns GetHotspotAnalysisResponse
   */
  async getHotspotAnalysis(request: $_model.GetHotspotAnalysisRequest): Promise<$_model.GetHotspotAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotspotAnalysisWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the hot spot comparison tracking results.
   * 
   * @param request - GetHotspotCompareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotspotCompareResponse
   */
  async getHotspotCompareWithOptions(request: $_model.GetHotspotCompareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotspotCompareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.beg1End)) {
      body["beg1_end"] = request.beg1End;
    }

    if (!$dara.isNull(request.beg1Start)) {
      body["beg1_start"] = request.beg1Start;
    }

    if (!$dara.isNull(request.beg2End)) {
      body["beg2_end"] = request.beg2End;
    }

    if (!$dara.isNull(request.beg2Start)) {
      body["beg2_start"] = request.beg2Start;
    }

    if (!$dara.isNull(request.hotType)) {
      body["hot_type"] = request.hotType;
    }

    if (!$dara.isNull(request.instance1)) {
      body["instance1"] = request.instance1;
    }

    if (!$dara.isNull(request.instance2)) {
      body["instance2"] = request.instance2;
    }

    if (!$dara.isNull(request.pid1)) {
      body["pid1"] = request.pid1;
    }

    if (!$dara.isNull(request.pid2)) {
      body["pid2"] = request.pid2;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotspotCompare",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/livetrace_hotspot_compare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotspotCompareResponse>(await this.callApi(params, req, runtime), new $_model.GetHotspotCompareResponse({}));
  }

  /**
   * Retrieves the hot spot comparison tracking results.
   * 
   * @param request - GetHotspotCompareRequest
   * @returns GetHotspotCompareResponse
   */
  async getHotspotCompare(request: $_model.GetHotspotCompareRequest): Promise<$_model.GetHotspotCompareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotspotCompareWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of hot spot instances.
   * 
   * @param request - GetHotspotInstanceListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotspotInstanceListResponse
   */
  async getHotspotInstanceListWithOptions(request: $_model.GetHotspotInstanceListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotspotInstanceListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.begEnd)) {
      body["beg_end"] = request.begEnd;
    }

    if (!$dara.isNull(request.begStart)) {
      body["beg_start"] = request.begStart;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotspotInstanceList",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/livetrace_hotspot_instance_list`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotspotInstanceListResponse>(await this.callApi(params, req, runtime), new $_model.GetHotspotInstanceListResponse({}));
  }

  /**
   * Retrieves a list of hot spot instances.
   * 
   * @param request - GetHotspotInstanceListRequest
   * @returns GetHotspotInstanceListResponse
   */
  async getHotspotInstanceList(request: $_model.GetHotspotInstanceListRequest): Promise<$_model.GetHotspotInstanceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotspotInstanceListWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of PIDs for an instance.
   * 
   * @param request - GetHotspotPidListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotspotPidListResponse
   */
  async getHotspotPidListWithOptions(request: $_model.GetHotspotPidListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotspotPidListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.begEnd)) {
      body["beg_end"] = request.begEnd;
    }

    if (!$dara.isNull(request.begStart)) {
      body["beg_start"] = request.begStart;
    }

    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotspotPidList",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/livetrace_hotspot_pid_list`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotspotPidListResponse>(await this.callApi(params, req, runtime), new $_model.GetHotspotPidListResponse({}));
  }

  /**
   * Retrieves the list of PIDs for an instance.
   * 
   * @param request - GetHotspotPidListRequest
   * @returns GetHotspotPidListResponse
   */
  async getHotspotPidList(request: $_model.GetHotspotPidListRequest): Promise<$_model.GetHotspotPidListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotspotPidListWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves hot spot tracking results.
   * 
   * @param request - GetHotspotTrackingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotspotTrackingResponse
   */
  async getHotspotTrackingWithOptions(request: $_model.GetHotspotTrackingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotspotTrackingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.begEnd)) {
      body["beg_end"] = request.begEnd;
    }

    if (!$dara.isNull(request.begStart)) {
      body["beg_start"] = request.begStart;
    }

    if (!$dara.isNull(request.hotType)) {
      body["hot_type"] = request.hotType;
    }

    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pid)) {
      body["pid"] = request.pid;
    }

    if (!$dara.isNull(request.table)) {
      body["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotspotTracking",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/livetrace_hotspot_tracking`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotspotTrackingResponse>(await this.callApi(params, req, runtime), new $_model.GetHotspotTrackingResponse({}));
  }

  /**
   * Retrieves hot spot tracking results.
   * 
   * @param request - GetHotspotTrackingRequest
   * @returns GetHotspotTrackingResponse
   */
  async getHotspotTracking(request: $_model.GetHotspotTrackingRequest): Promise<$_model.GetHotspotTrackingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHotspotTrackingWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the SysOM inspection report.
   * 
   * @param request - GetInspectionReportRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInspectionReportResponse
   */
  async getInspectionReportWithOptions(request: $_model.GetInspectionReportRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInspectionReportResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reportId)) {
      query["reportId"] = request.reportId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInspectionReport",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/inspection/getInspectionReport`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInspectionReportResponse>(await this.callApi(params, req, runtime), new $_model.GetInspectionReportResponse({}));
  }

  /**
   * Retrieves the SysOM inspection report.
   * 
   * @param request - GetInspectionReportRequest
   * @returns GetInspectionReportResponse
   */
  async getInspectionReport(request: $_model.GetInspectionReportRequest): Promise<$_model.GetInspectionReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInspectionReportWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the real-time health score of a cluster or node.
   * 
   * @param request - GetInstantScoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstantScoreResponse
   */
  async getInstantScoreWithOptions(request: $_model.GetInstantScoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstantScoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstantScore",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/instant/score`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstantScoreResponse>(await this.callApi(params, req, runtime), new $_model.GetInstantScoreResponse({}));
  }

  /**
   * Retrieves the real-time health score of a cluster or node.
   * 
   * @param request - GetInstantScoreRequest
   * @returns GetInstantScoreResponse
   */
  async getInstantScore(request: $_model.GetInstantScoreRequest): Promise<$_model.GetInstantScoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstantScoreWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of GPU clusters.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. If a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetListGpuClusterRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetListGpuClusterResponse
   */
  async getListGpuClusterWithOptions(request: $_model.GetListGpuClusterRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetListGpuClusterResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.timeRegion)) {
      query["timeRegion"] = request.timeRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetListGpuCluster",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aiTopology/topology/listCluster`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetListGpuClusterResponse>(await this.callApi(params, req, runtime), new $_model.GetListGpuClusterResponse({}));
  }

  /**
   * Retrieves a list of GPU clusters.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. If a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetListGpuClusterRequest
   * @returns GetListGpuClusterResponse
   */
  async getListGpuCluster(request: $_model.GetListGpuClusterRequest): Promise<$_model.GetListGpuClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getListGpuClusterWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of AI Infra analysis records.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. If a new ECS instance is added to the cluster, the console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetListRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetListRecordResponse
   */
  async getListRecordWithOptions(request: $_model.GetListRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetListRecordResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analysisId)) {
      query["analysisId"] = request.analysisId;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.customId)) {
      query["customId"] = request.customId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetListRecord",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/app_observ/aiAnalysis/list_record`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetListRecordResponse>(await this.callApi(params, req, runtime), new $_model.GetListRecordResponse({}));
  }

  /**
   * Retrieves a list of AI Infra analysis records.
   * 
   * @remarks
   * After you install the component for the target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. If a new ECS instance is added to the cluster, the console automatically installs the component on the instance without user intervention.
   * 
   * @param request - GetListRecordRequest
   * @returns GetListRecordResponse
   */
  async getListRecord(request: $_model.GetListRecordRequest): Promise<$_model.GetListRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getListRecordWithOptions(request, headers, runtime);
  }

  /**
   * Queries the proportion of node or pod anomalies in a cluster within a specified time range.
   * 
   * @param request - GetProblemPercentageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProblemPercentageResponse
   */
  async getProblemPercentageWithOptions(request: $_model.GetProblemPercentageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProblemPercentageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProblemPercentage",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/problem_percentage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProblemPercentageResponse>(await this.callApi(params, req, runtime), new $_model.GetProblemPercentageResponse({}));
  }

  /**
   * Queries the proportion of node or pod anomalies in a cluster within a specified time range.
   * 
   * @param request - GetProblemPercentageRequest
   * @returns GetProblemPercentageResponse
   */
  async getProblemPercentage(request: $_model.GetProblemPercentageRequest): Promise<$_model.GetProblemPercentageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProblemPercentageWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the health score trend.
   * 
   * @param request - GetRangeScoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRangeScoreResponse
   */
  async getRangeScoreWithOptions(request: $_model.GetRangeScoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRangeScoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRangeScore",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/score`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRangeScoreResponse>(await this.callApi(params, req, runtime), new $_model.GetRangeScoreResponse({}));
  }

  /**
   * Retrieves the health score trend.
   * 
   * @param request - GetRangeScoreRequest
   * @returns GetRangeScoreResponse
   */
  async getRangeScore(request: $_model.GetRangeScoreRequest): Promise<$_model.GetRangeScoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRangeScoreWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the real-time resource usage of a cluster or node.
   * 
   * @param request - GetResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourcesResponse
   */
  async getResourcesWithOptions(request: $_model.GetResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResources",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/instant/resource`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourcesResponse>(await this.callApi(params, req, runtime), new $_model.GetResourcesResponse({}));
  }

  /**
   * Retrieves the real-time resource usage of a cluster or node.
   * 
   * @param request - GetResourcesRequest
   * @returns GetResourcesResponse
   */
  async getResources(request: $_model.GetResourcesRequest): Promise<$_model.GetResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the configuration of feature modules.
   * 
   * @remarks
   * This operation retrieves the service configuration status.
   * 
   * @param tmpReq - GetServiceFuncStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceFuncStatusResponse
   */
  async getServiceFuncStatusWithOptions(tmpReq: $_model.GetServiceFuncStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceFuncStatusResponse> {
    tmpReq.validate();
    let request = new $_model.GetServiceFuncStatusShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.params)) {
      request.paramsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.params, "params", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.paramsShrink)) {
      query["params"] = request.paramsShrink;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["service_name"] = request.serviceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceFuncStatus",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/func-switch/get-service-func-status`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceFuncStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceFuncStatusResponse({}));
  }

  /**
   * Retrieves the configuration of feature modules.
   * 
   * @remarks
   * This operation retrieves the service configuration status.
   * 
   * @param request - GetServiceFuncStatusRequest
   * @returns GetServiceFuncStatusResponse
   */
  async getServiceFuncStatus(request: $_model.GetServiceFuncStatusRequest): Promise<$_model.GetServiceFuncStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceFuncStatusWithOptions(request, headers, runtime);
  }

  /**
   * Queries the execution status and diagnostic results of a task based on the task ID.
   * 
   * @param request - GetVmcoreDiagnosisTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVmcoreDiagnosisTaskResponse
   */
  async getVmcoreDiagnosisTaskWithOptions(request: $_model.GetVmcoreDiagnosisTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetVmcoreDiagnosisTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVmcoreDiagnosisTask",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/crashAgent/diagnosis/queryTask`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVmcoreDiagnosisTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetVmcoreDiagnosisTaskResponse({}));
  }

  /**
   * Queries the execution status and diagnostic results of a task based on the task ID.
   * 
   * @param request - GetVmcoreDiagnosisTaskRequest
   * @returns GetVmcoreDiagnosisTaskResponse
   */
  async getVmcoreDiagnosisTask(request: $_model.GetVmcoreDiagnosisTaskRequest): Promise<$_model.GetVmcoreDiagnosisTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getVmcoreDiagnosisTaskWithOptions(request, headers, runtime);
  }

  /**
   * Initializes SysOM to ensure that the service-linked role exists.
   * 
   * @remarks
   * Some SysOM API operations require role assumption based on the `AliyunServiceRoleForSysom` service-linked role. Therefore, you must call this operation to perform initialization and ensure that the service-linked role is created before you use SysOM features.
   * - `check_only`: If this parameter is set to true, the operation only checks whether the service-linked role exists and does not create it. If this parameter is set to false or left empty, the operation performs automatic creation of the service-linked role if it does not exist.
   * > 
   * > Note: When you initialize the role by calling the API operation, you are deemed to have agreed to the user agreement of the operating system console by default. For more information, refer to [Operating system console overview](https://www.alibabacloud.com/help/en/alinux/product-overview/os-console-overview) and [Alibaba Cloud service trial terms](https://terms.aliyun.com/legal-agreement/terms/suit_bu1_ali_cloud/suit_bu1_ali_cloud202001091714_51956.html).
   * 
   * @param request - InitialSysomRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitialSysomResponse
   */
  async initialSysomWithOptions(request: $_model.InitialSysomRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InitialSysomResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checkOnly)) {
      body["check_only"] = request.checkOnly;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitialSysom",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/initial`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitialSysomResponse>(await this.callApi(params, req, runtime), new $_model.InitialSysomResponse({}));
  }

  /**
   * Initializes SysOM to ensure that the service-linked role exists.
   * 
   * @remarks
   * Some SysOM API operations require role assumption based on the `AliyunServiceRoleForSysom` service-linked role. Therefore, you must call this operation to perform initialization and ensure that the service-linked role is created before you use SysOM features.
   * - `check_only`: If this parameter is set to true, the operation only checks whether the service-linked role exists and does not create it. If this parameter is set to false or left empty, the operation performs automatic creation of the service-linked role if it does not exist.
   * > 
   * > Note: When you initialize the role by calling the API operation, you are deemed to have agreed to the user agreement of the operating system console by default. For more information, refer to [Operating system console overview](https://www.alibabacloud.com/help/en/alinux/product-overview/os-console-overview) and [Alibaba Cloud service trial terms](https://terms.aliyun.com/legal-agreement/terms/suit_bu1_ali_cloud/suit_bu1_ali_cloud202001091714_51956.html).
   * 
   * @param request - InitialSysomRequest
   * @returns InitialSysomResponse
   */
  async initialSysom(request: $_model.InitialSysomRequest): Promise<$_model.InitialSysomResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.initialSysomWithOptions(request, headers, runtime);
  }

  /**
   * Installs an agent on specified instances.
   * 
   * @remarks
   * Calling this API operation to install an agent is asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - InstallAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallAgentResponse
   */
  async installAgentWithOptions(request: $_model.InstallAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.installType)) {
      body["install_type"] = request.installType;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallAgent",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/install_agent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallAgentResponse>(await this.callApi(params, req, runtime), new $_model.InstallAgentResponse({}));
  }

  /**
   * Installs an agent on specified instances.
   * 
   * @remarks
   * Calling this API operation to install an agent is asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - InstallAgentRequest
   * @returns InstallAgentResponse
   */
  async installAgent(request: $_model.InstallAgentRequest): Promise<$_model.InstallAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installAgentWithOptions(request, headers, runtime);
  }

  /**
   * Installs a component for a cluster.
   * 
   * @remarks
   * After you install a component for a target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - InstallAgentForClusterRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallAgentForClusterResponse
   */
  async installAgentForClusterWithOptions(request: $_model.InstallAgentForClusterRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallAgentForClusterResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.clusterId)) {
      body["cluster_id"] = request.clusterId;
    }

    if (!$dara.isNull(request.configId)) {
      body["config_id"] = request.configId;
    }

    if (!$dara.isNull(request.grayscaleConfig)) {
      body["grayscale_config"] = request.grayscaleConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallAgentForCluster",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/install_agent_by_cluster`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallAgentForClusterResponse>(await this.callApi(params, req, runtime), new $_model.InstallAgentForClusterResponse({}));
  }

  /**
   * Installs a component for a cluster.
   * 
   * @remarks
   * After you install a component for a target ACK cluster:
   * 1. When the cluster is managed for the first time, the component is installed on all existing ECS instances in the cluster. If the cluster has more than 50 nodes, the component is installed on only 50 nodes in the first batch.
   * 2. The operating system console periodically checks the scaling status of the managed cluster. When a new ECS instance is added to the cluster, the operating system console automatically installs the component on the instance without user intervention.
   * 
   * @param request - InstallAgentForClusterRequest
   * @returns InstallAgentForClusterResponse
   */
  async installAgentForCluster(request: $_model.InstallAgentForClusterRequest): Promise<$_model.InstallAgentForClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installAgentForClusterWithOptions(request, headers, runtime);
  }

  /**
   * Installs an agent on a specified instance.
   * 
   * @remarks
   * Installs an agent asynchronously. After the operation is called, a task ID is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - InstallAgentWithTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallAgentWithTypeResponse
   */
  async installAgentWithTypeWithOptions(request: $_model.InstallAgentWithTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallAgentWithTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tag)) {
      body["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.configId)) {
      body["configId"] = request.configId;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["instanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallAgentWithType",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/installAgent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallAgentWithTypeResponse>(await this.callApi(params, req, runtime), new $_model.InstallAgentWithTypeResponse({}));
  }

  /**
   * Installs an agent on a specified instance.
   * 
   * @remarks
   * Installs an agent asynchronously. After the operation is called, a task ID is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - InstallAgentWithTypeRequest
   * @returns InstallAgentWithTypeResponse
   */
  async installAgentWithType(request: $_model.InstallAgentWithTypeRequest): Promise<$_model.InstallAgentWithTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installAgentWithTypeWithOptions(request, headers, runtime);
  }

  /**
   * Installs CVE hotfixes asynchronously on specified instances.
   * 
   * @remarks
   * The call to this API operation to install the agent is asynchronous. After the call, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the execution status of the task.
   * 
   * @param request - InstallHotfixRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallHotfixResponse
   */
  async installHotfixWithOptions(request: $_model.InstallHotfixRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallHotfixResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cveId)) {
      body["cveId"] = request.cveId;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallHotfix",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/hotfix_manager/hotfix/install`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallHotfixResponse>(await this.callApi(params, req, runtime), new $_model.InstallHotfixResponse({}));
  }

  /**
   * Installs CVE hotfixes asynchronously on specified instances.
   * 
   * @remarks
   * The call to this API operation to install the agent is asynchronous. After the call, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the execution status of the task.
   * 
   * @param request - InstallHotfixRequest
   * @returns InstallHotfixResponse
   */
  async installHotfix(request: $_model.InstallHotfixRequest): Promise<$_model.InstallHotfixResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installHotfixWithOptions(request, headers, runtime);
  }

  /**
   * Initiates diagnostics for exception items.
   * 
   * @param request - InvokeAnomalyDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeAnomalyDiagnosisResponse
   */
  async invokeAnomalyDiagnosisWithOptions(request: $_model.InvokeAnomalyDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InvokeAnomalyDiagnosisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeAnomalyDiagnosis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/diagnosis/invoke_anomaly_diagnose`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvokeAnomalyDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.InvokeAnomalyDiagnosisResponse({}));
  }

  /**
   * Initiates diagnostics for exception items.
   * 
   * @param request - InvokeAnomalyDiagnosisRequest
   * @returns InvokeAnomalyDiagnosisResponse
   */
  async invokeAnomalyDiagnosis(request: $_model.InvokeAnomalyDiagnosisRequest): Promise<$_model.InvokeAnomalyDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.invokeAnomalyDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Initiates a diagnosis.
   * 
   * @remarks
   * The following requirements apply to diagnosing a target ECS instance:
   * - The target ECS instance must be in the Running state.
   * - Cloud Assistant must be installed on the target ECS instance. If it is not installed, refer to [Install the Cloud Assistant Agent](https://www.alibabacloud.com/help/en/ecs/user-guide/install-the-cloud-assistant-agent) to install it.
   * - You must call the AuthDiagnosis operation to authorize SysOM to diagnose the target ECS instance. If authorization is not granted, this operation directly fails.
   * - This operation depends on the SysOM service-linked role (AliyunServiceRoleForSysom) being created. This operation does not automatically create the service-linked role. If the role does not exist, you must first call AuthDiagnosis to grant authorization, which creates the service-linked role.
   * 
   * @param request - InvokeDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeDiagnosisResponse
   */
  async invokeDiagnosisWithOptions(request: $_model.InvokeDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InvokeDiagnosisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    if (!$dara.isNull(request.serviceName)) {
      body["service_name"] = request.serviceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeDiagnosis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/diagnosis/invoke_diagnosis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvokeDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.InvokeDiagnosisResponse({}));
  }

  /**
   * Initiates a diagnosis.
   * 
   * @remarks
   * The following requirements apply to diagnosing a target ECS instance:
   * - The target ECS instance must be in the Running state.
   * - Cloud Assistant must be installed on the target ECS instance. If it is not installed, refer to [Install the Cloud Assistant Agent](https://www.alibabacloud.com/help/en/ecs/user-guide/install-the-cloud-assistant-agent) to install it.
   * - You must call the AuthDiagnosis operation to authorize SysOM to diagnose the target ECS instance. If authorization is not granted, this operation directly fails.
   * - This operation depends on the SysOM service-linked role (AliyunServiceRoleForSysom) being created. This operation does not automatically create the service-linked role. If the role does not exist, you must first call AuthDiagnosis to grant authorization, which creates the service-linked role.
   * 
   * @param request - InvokeDiagnosisRequest
   * @returns InvokeDiagnosisResponse
   */
  async invokeDiagnosis(request: $_model.InvokeDiagnosisRequest): Promise<$_model.InvokeDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.invokeDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the anomaly event information of a cluster, node, or Pod within a specified time period.
   * 
   * @param request - ListAbnormalyEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAbnormalyEventsResponse
   */
  async listAbnormalyEventsWithOptions(request: $_model.ListAbnormalyEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAbnormalyEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.event)) {
      query["event"] = request.event;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.level)) {
      query["level"] = request.level;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pod)) {
      query["pod"] = request.pod;
    }

    if (!$dara.isNull(request.showPod)) {
      query["showPod"] = request.showPod;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAbnormalyEvents",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/abnormaly_events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAbnormalyEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListAbnormalyEventsResponse({}));
  }

  /**
   * Retrieves the anomaly event information of a cluster, node, or Pod within a specified time period.
   * 
   * @param request - ListAbnormalyEventsRequest
   * @returns ListAbnormalyEventsResponse
   */
  async listAbnormalyEvents(request: $_model.ListAbnormalyEventsRequest): Promise<$_model.ListAbnormalyEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAbnormalyEventsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the installation records of agents.
   * 
   * @param request - ListAgentInstallRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentInstallRecordsResponse
   */
  async listAgentInstallRecordsWithOptions(request: $_model.ListAgentInstallRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentInstallRecordsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instance_id"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["plugin_id"] = request.pluginId;
    }

    if (!$dara.isNull(request.pluginVersion)) {
      query["plugin_version"] = request.pluginVersion;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentInstallRecords",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/list_agent_install_list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentInstallRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentInstallRecordsResponse({}));
  }

  /**
   * Lists the installation records of agents.
   * 
   * @param request - ListAgentInstallRecordsRequest
   * @returns ListAgentInstallRecordsResponse
   */
  async listAgentInstallRecords(request: $_model.ListAgentInstallRecordsRequest): Promise<$_model.ListAgentInstallRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentInstallRecordsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of agents.
   * 
   * @param request - ListAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentsResponse
   */
  async listAgentsWithOptions(request: $_model.ListAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgents",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/list_agents`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentsResponse({}));
  }

  /**
   * Retrieves a list of agents.
   * 
   * @param request - ListAgentsRequest
   * @returns ListAgentsResponse
   */
  async listAgents(request: $_model.ListAgentsRequest): Promise<$_model.ListAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of diagnostic tasks.
   * 
   * @remarks
   * This operation retrieves a list of regions where the current user has machines managed by SysOM. If a user has ECS instances in a region but they are not managed by SysOM, the region will not appear in the API response.
   * 
   * @param request - ListAifgJobsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAifgJobsResponse
   */
  async listAifgJobsWithOptions(request: $_model.ListAifgJobsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAifgJobsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["serviceName"] = request.serviceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAifgJobs",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aifg/listAifgJobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAifgJobsResponse>(await this.callApi(params, req, runtime), new $_model.ListAifgJobsResponse({}));
  }

  /**
   * Queries a list of diagnostic tasks.
   * 
   * @remarks
   * This operation retrieves a list of regions where the current user has machines managed by SysOM. If a user has ECS instances in a region but they are not managed by SysOM, the region will not appear in the API response.
   * 
   * @param request - ListAifgJobsRequest
   * @returns ListAifgJobsResponse
   */
  async listAifgJobs(request: $_model.ListAifgJobsRequest): Promise<$_model.ListAifgJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAifgJobsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of alert contacts.
   * 
   * @param request - ListAlertDestinationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertDestinationsResponse
   */
  async listAlertDestinationsWithOptions(request: $_model.ListAlertDestinationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertDestinationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertDestinations",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/listDestinations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertDestinationsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertDestinationsResponse({}));
  }

  /**
   * Retrieves the list of alert contacts.
   * 
   * @param request - ListAlertDestinationsRequest
   * @returns ListAlertDestinationsResponse
   */
  async listAlertDestinations(request: $_model.ListAlertDestinationsRequest): Promise<$_model.ListAlertDestinationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertDestinationsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves all alert metrics.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertItemsResponse
   */
  async listAlertItemsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertItemsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertItems",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/listItems`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertItemsResponse({}));
  }

  /**
   * Retrieves all alert metrics.
   * @returns ListAlertItemsResponse
   */
  async listAlertItems(): Promise<$_model.ListAlertItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertItemsWithOptions(headers, runtime);
  }

  /**
   * Retrieves all alert notification policies for the user.
   * 
   * @param request - ListAlertStrategiesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertStrategiesResponse
   */
  async listAlertStrategiesWithOptions(request: $_model.ListAlertStrategiesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertStrategiesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertStrategies",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/listStrategies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertStrategiesResponse({}));
  }

  /**
   * Retrieves all alert notification policies for the user.
   * 
   * @param request - ListAlertStrategiesRequest
   * @returns ListAlertStrategiesResponse
   */
  async listAlertStrategies(request: $_model.ListAlertStrategiesRequest): Promise<$_model.ListAlertStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertStrategiesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of managed and unmanaged instances along with their details.
   * 
   * @param request - ListAllInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAllInstancesResponse
   */
  async listAllInstancesWithOptions(request: $_model.ListAllInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAllInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.filters)) {
      query["filters"] = request.filters;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["instanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.managedType)) {
      query["managedType"] = request.managedType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["pluginId"] = request.pluginId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAllInstances",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/listAllInstances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAllInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListAllInstancesResponse({}));
  }

  /**
   * Retrieves a list of managed and unmanaged instances along with their details.
   * 
   * @param request - ListAllInstancesRequest
   * @returns ListAllInstancesResponse
   */
  async listAllInstances(request: $_model.ListAllInstancesRequest): Promise<$_model.ListAllInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAllInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the installation records of cluster components.
   * 
   * @param request - ListClusterAgentInstallRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListClusterAgentInstallRecordsResponse
   */
  async listClusterAgentInstallRecordsWithOptions(request: $_model.ListClusterAgentInstallRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListClusterAgentInstallRecordsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentConfigId)) {
      query["agent_config_id"] = request.agentConfigId;
    }

    if (!$dara.isNull(request.clusterId)) {
      query["cluster_id"] = request.clusterId;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["plugin_id"] = request.pluginId;
    }

    if (!$dara.isNull(request.pluginVersion)) {
      query["plugin_version"] = request.pluginVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListClusterAgentInstallRecords",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/list_cluster_agent_install_list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListClusterAgentInstallRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListClusterAgentInstallRecordsResponse({}));
  }

  /**
   * Retrieves the installation records of cluster components.
   * 
   * @param request - ListClusterAgentInstallRecordsRequest
   * @returns ListClusterAgentInstallRecordsResponse
   */
  async listClusterAgentInstallRecords(request: $_model.ListClusterAgentInstallRecordsRequest): Promise<$_model.ListClusterAgentInstallRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listClusterAgentInstallRecordsWithOptions(request, headers, runtime);
  }

  /**
   * Queries all managed clusters of the current user.
   * 
   * @param request - ListClustersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListClustersResponse
   */
  async listClustersWithOptions(request: $_model.ListClustersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListClustersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      query["cluster_id"] = request.clusterId;
    }

    if (!$dara.isNull(request.clusterStatus)) {
      query["cluster_status"] = request.clusterStatus;
    }

    if (!$dara.isNull(request.clusterType)) {
      query["cluster_type"] = request.clusterType;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListClusters",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/cluster/list_clusters`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListClustersResponse>(await this.callApi(params, req, runtime), new $_model.ListClustersResponse({}));
  }

  /**
   * Queries all managed clusters of the current user.
   * 
   * @param request - ListClustersRequest
   * @returns ListClustersResponse
   */
  async listClusters(request: $_model.ListClustersRequest): Promise<$_model.ListClustersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listClustersWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the persisted historical messages and events in a specified session.
   * 
   * @remarks
   * - Only sessions of the current user are supported.
   * - The history is returned in chronological order of events. A record may be a user message, text chunk, thought, or an event to invoke a tool, and does not necessarily correspond to a complete chat message.
   * 
   * @param request - ListCopilotSessionMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCopilotSessionMessagesResponse
   */
  async listCopilotSessionMessagesWithOptions(request: $_model.ListCopilotSessionMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCopilotSessionMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.offset)) {
      query["offset"] = request.offset;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCopilotSessionMessages",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/session-messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCopilotSessionMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListCopilotSessionMessagesResponse({}));
  }

  /**
   * Performs a paging query for the persisted historical messages and events in a specified session.
   * 
   * @remarks
   * - Only sessions of the current user are supported.
   * - The history is returned in chronological order of events. A record may be a user message, text chunk, thought, or an event to invoke a tool, and does not necessarily correspond to a complete chat message.
   * 
   * @param request - ListCopilotSessionMessagesRequest
   * @returns ListCopilotSessionMessagesResponse
   */
  async listCopilotSessionMessages(request: $_model.ListCopilotSessionMessagesRequest): Promise<$_model.ListCopilotSessionMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCopilotSessionMessagesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the sessions of the current user, and supports filtering by session source or scheduled task.
   * 
   * @remarks
   * - Sessions are returned in descending order of update time. If the update time is the same, sessions are returned in descending order of session ID.
   * - If agentId is not specified, the system queries the aggregated sessions of the current user.
   * - Filters are applied before pagination. When you change the filters, clear nextToken and query the first page again.
   * - The status of a session indicates whether it is archived. To determine whether a session has an active execution, read activeTurn.
   * - Each trigger of a scheduled task creates an independent session. You can use scheduledTask.taskId to associate the session with the task, and use scheduledTask.runId to distinguish each trigger.
   * 
   * @param request - ListCopilotSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCopilotSessionsResponse
   */
  async listCopilotSessionsWithOptions(request: $_model.ListCopilotSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCopilotSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.scheduledTaskId)) {
      query["scheduledTaskId"] = request.scheduledTaskId;
    }

    if (!$dara.isNull(request.sessionType)) {
      query["sessionType"] = request.sessionType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCopilotSessions",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCopilotSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListCopilotSessionsResponse({}));
  }

  /**
   * Queries the sessions of the current user, and supports filtering by session source or scheduled task.
   * 
   * @remarks
   * - Sessions are returned in descending order of update time. If the update time is the same, sessions are returned in descending order of session ID.
   * - If agentId is not specified, the system queries the aggregated sessions of the current user.
   * - Filters are applied before pagination. When you change the filters, clear nextToken and query the first page again.
   * - The status of a session indicates whether it is archived. To determine whether a session has an active execution, read activeTurn.
   * - Each trigger of a scheduled task creates an independent session. You can use scheduledTask.taskId to associate the session with the task, and use scheduledTask.runId to distinguish each trigger.
   * 
   * @param request - ListCopilotSessionsRequest
   * @returns ListCopilotSessionsResponse
   */
  async listCopilotSessions(request: $_model.ListCopilotSessionsRequest): Promise<$_model.ListCopilotSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCopilotSessionsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of diagnostic history records.
   * 
   * @param request - ListDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDiagnosisResponse
   */
  async listDiagnosisWithOptions(request: $_model.ListDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDiagnosisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.params)) {
      query["params"] = request.params;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["service_name"] = request.serviceName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDiagnosis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/diagnosis/list_diagnosis`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.ListDiagnosisResponse({}));
  }

  /**
   * Retrieves a list of diagnostic history records.
   * 
   * @param request - ListDiagnosisRequest
   * @returns ListDiagnosisResponse
   */
  async listDiagnosis(request: $_model.ListDiagnosisRequest): Promise<$_model.ListDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the health status list of cluster nodes and pods within a specified time period.
   * 
   * @param request - ListInstanceHealthRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceHealthResponse
   */
  async listInstanceHealthWithOptions(request: $_model.ListInstanceHealthRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceHealthResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cluster)) {
      query["cluster"] = request.cluster;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstanceHealth",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/cluster_health/range/instance_health_list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceHealthResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceHealthResponse({}));
  }

  /**
   * Retrieves the health status list of cluster nodes and pods within a specified time period.
   * 
   * @param request - ListInstanceHealthRequest
   * @returns ListInstanceHealthResponse
   */
  async listInstanceHealth(request: $_model.ListInstanceHealthRequest): Promise<$_model.ListInstanceHealthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceHealthWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves all values of a specified instance information type.
   * 
   * @param request - ListInstanceInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceInfoResponse
   */
  async listInstanceInfoWithOptions(request: $_model.ListInstanceInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.infoType)) {
      query["infoType"] = request.infoType;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["instanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.managedType)) {
      query["managedType"] = request.managedType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["pluginId"] = request.pluginId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstanceInfo",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/listInstanceInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceInfoResponse({}));
  }

  /**
   * Retrieves all values of a specified instance information type.
   * 
   * @param request - ListInstanceInfoRequest
   * @returns ListInstanceInfoResponse
   */
  async listInstanceInfo(request: $_model.ListInstanceInfoRequest): Promise<$_model.ListInstanceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceInfoWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the instance status.
   * 
   * @remarks
   * This operation retrieves the list of machines managed by SysOM.
   * 
   * @param request - ListInstanceStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceStatusResponse
   */
  async listInstanceStatusWithOptions(request: $_model.ListInstanceStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceStatusResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstanceStatus",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/list_instance_status`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceStatusResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceStatusResponse({}));
  }

  /**
   * Retrieves the instance status.
   * 
   * @remarks
   * This operation retrieves the list of machines managed by SysOM.
   * 
   * @param request - ListInstanceStatusRequest
   * @returns ListInstanceStatusResponse
   */
  async listInstanceStatus(request: $_model.ListInstanceStatusRequest): Promise<$_model.ListInstanceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceStatusWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of instances.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesResponse
   */
  async listInstancesWithOptions(request: $_model.ListInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      query["cluster_id"] = request.clusterId;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstances",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/list_instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesResponse({}));
  }

  /**
   * Retrieves a list of instances.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListInstancesRequest
   * @returns ListInstancesResponse
   */
  async listInstances(request: $_model.ListInstancesRequest): Promise<$_model.ListInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of ECS information, such as tags and public IP addresses.
   * 
   * @remarks
   * The instance list retrieved by this API operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListInstancesEcsInfoListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesEcsInfoListResponse
   */
  async listInstancesEcsInfoListWithOptions(request: $_model.ListInstancesEcsInfoListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesEcsInfoListResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.infoType)) {
      query["info_type"] = request.infoType;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instance_id"] = request.instanceId;
    }

    if (!$dara.isNull(request.managedType)) {
      query["managed_type"] = request.managedType;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["plugin_id"] = request.pluginId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstancesEcsInfoList",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/listInstancesEcsInfoList`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesEcsInfoListResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesEcsInfoListResponse({}));
  }

  /**
   * Retrieves a list of ECS information, such as tags and public IP addresses.
   * 
   * @remarks
   * The instance list retrieved by this API operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListInstancesEcsInfoListRequest
   * @returns ListInstancesEcsInfoListResponse
   */
  async listInstancesEcsInfoList(request: $_model.ListInstancesEcsInfoListRequest): Promise<$_model.ListInstancesEcsInfoListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstancesEcsInfoListWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves information about managed and unmanaged instances, including ECS instance details.
   * 
   * @remarks
   * The instance list retrieved by this API contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @deprecated OpenAPI ListInstancesWithEcsInfo is deprecated
   * 
   * @param tmpReq - ListInstancesWithEcsInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesWithEcsInfoResponse
   */
  async listInstancesWithEcsInfoWithOptions(tmpReq: $_model.ListInstancesWithEcsInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesWithEcsInfoResponse> {
    tmpReq.validate();
    let request = new $_model.ListInstancesWithEcsInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceTag)) {
      request.instanceTagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceTag, "instance_tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.healthStatus)) {
      query["health_status"] = request.healthStatus;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instance_id"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceIdName)) {
      query["instance_id_name"] = request.instanceIdName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["instance_name"] = request.instanceName;
    }

    if (!$dara.isNull(request.instanceTagShrink)) {
      query["instance_tag"] = request.instanceTagShrink;
    }

    if (!$dara.isNull(request.isManaged)) {
      query["is_managed"] = request.isManaged;
    }

    if (!$dara.isNull(request.osName)) {
      query["os_name"] = request.osName;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.privateIp)) {
      query["private_ip"] = request.privateIp;
    }

    if (!$dara.isNull(request.publicIp)) {
      query["public_ip"] = request.publicIp;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resource_group_id"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceGroupIdName)) {
      query["resource_group_id_name"] = request.resourceGroupIdName;
    }

    if (!$dara.isNull(request.resourceGroupName)) {
      query["resource_group_name"] = request.resourceGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstancesWithEcsInfo",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/listInstancesWithEcsInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesWithEcsInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesWithEcsInfoResponse({}));
  }

  /**
   * Retrieves information about managed and unmanaged instances, including ECS instance details.
   * 
   * @remarks
   * The instance list retrieved by this API contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @deprecated OpenAPI ListInstancesWithEcsInfo is deprecated
   * 
   * @param request - ListInstancesWithEcsInfoRequest
   * @returns ListInstancesWithEcsInfoResponse
   */
  // Deprecated
  async listInstancesWithEcsInfo(request: $_model.ListInstancesWithEcsInfoRequest): Promise<$_model.ListInstancesWithEcsInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstancesWithEcsInfoWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of instances for plugin installation, update, or uninstallation.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListPluginsInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginsInstancesResponse
   */
  async listPluginsInstancesWithOptions(request: $_model.ListPluginsInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginsInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.instanceIdName)) {
      query["instance_id_name"] = request.instanceIdName;
    }

    if (!$dara.isNull(request.instanceTag)) {
      query["instance_tag"] = request.instanceTag;
    }

    if (!$dara.isNull(request.operationType)) {
      query["operation_type"] = request.operationType;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["plugin_id"] = request.pluginId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPluginsInstances",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/listPluginsInstances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginsInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginsInstancesResponse({}));
  }

  /**
   * Queries the list of instances for plugin installation, update, or uninstallation.
   * 
   * @remarks
   * The instance list retrieved by this operation contains only machines managed by SysOM. If an ECS instance exists but is not managed by SysOM, it does not appear in the list.
   * 
   * @param request - ListPluginsInstancesRequest
   * @returns ListPluginsInstancesResponse
   */
  async listPluginsInstances(request: $_model.ListPluginsInstancesRequest): Promise<$_model.ListPluginsInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginsInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the pods in a cluster or an instance.
   * 
   * @param request - ListPodsOfInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPodsOfInstanceResponse
   */
  async listPodsOfInstanceWithOptions(request: $_model.ListPodsOfInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPodsOfInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      query["cluster_id"] = request.clusterId;
    }

    if (!$dara.isNull(request.current)) {
      query["current"] = request.current;
    }

    if (!$dara.isNull(request.instance)) {
      query["instance"] = request.instance;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPodsOfInstance",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/list_pod_of_instance`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPodsOfInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ListPodsOfInstanceResponse({}));
  }

  /**
   * Queries the pods in a cluster or an instance.
   * 
   * @param request - ListPodsOfInstanceRequest
   * @returns ListPodsOfInstanceResponse
   */
  async listPodsOfInstance(request: $_model.ListPodsOfInstanceRequest): Promise<$_model.ListPodsOfInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPodsOfInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Lists all regions with managed instances.
   * 
   * @remarks
   * This operation retrieves a list of regions where the current user has instances managed by SysOM. If the user has ECS instances in a region but they are not managed by SysOM, the region is not included in the response.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegionsResponse
   */
  async listRegionsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegions",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/instance/list_regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListRegionsResponse({}));
  }

  /**
   * Lists all regions with managed instances.
   * 
   * @remarks
   * This operation retrieves a list of regions where the current user has instances managed by SysOM. If the user has ECS instances in a region but they are not managed by SysOM, the region is not included in the response.
   * @returns ListRegionsResponse
   */
  async listRegions(): Promise<$_model.ListRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRegionsWithOptions(headers, runtime);
  }

  /**
   * Queries the list of historical downtime diagnostics.
   * 
   * @param request - ListVmcoreDiagnosisTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVmcoreDiagnosisTaskResponse
   */
  async listVmcoreDiagnosisTaskWithOptions(request: $_model.ListVmcoreDiagnosisTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListVmcoreDiagnosisTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.days)) {
      query["days"] = request.days;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVmcoreDiagnosisTask",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/crashAgent/diagnosis/queryTaskList`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVmcoreDiagnosisTaskResponse>(await this.callApi(params, req, runtime), new $_model.ListVmcoreDiagnosisTaskResponse({}));
  }

  /**
   * Queries the list of historical downtime diagnostics.
   * 
   * @param request - ListVmcoreDiagnosisTaskRequest
   * @returns ListVmcoreDiagnosisTaskResponse
   */
  async listVmcoreDiagnosisTask(request: $_model.ListVmcoreDiagnosisTaskRequest): Promise<$_model.ListVmcoreDiagnosisTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listVmcoreDiagnosisTaskWithOptions(request, headers, runtime);
  }

  /**
   * Asynchronously queries the CVE hotfix status on the specified instances.
   * 
   * @remarks
   * Calling this API operation to install the agent is asynchronous. After the operation is called, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the execution status of the task.
   * 
   * @param request - QueryHotfixStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryHotfixStatusResponse
   */
  async queryHotfixStatusWithOptions(request: $_model.QueryHotfixStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryHotfixStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cveId)) {
      body["cveId"] = request.cveId;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryHotfixStatus",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/hotfix_manager/hotfix/query_status`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryHotfixStatusResponse>(await this.callApi(params, req, runtime), new $_model.QueryHotfixStatusResponse({}));
  }

  /**
   * Asynchronously queries the CVE hotfix status on the specified instances.
   * 
   * @remarks
   * Calling this API operation to install the agent is asynchronous. After the operation is called, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the execution status of the task.
   * 
   * @param request - QueryHotfixStatusRequest
   * @returns QueryHotfixStatusResponse
   */
  async queryHotfixStatus(request: $_model.QueryHotfixStatusRequest): Promise<$_model.QueryHotfixStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryHotfixStatusWithOptions(request, headers, runtime);
  }

  /**
   * Starts AI job analysis.
   * 
   * @param request - StartAIAnalysisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartAIAnalysisResponse
   */
  async startAIAnalysisWithOptions(request: $_model.StartAIAnalysisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartAIAnalysisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analysisTool)) {
      body["analysisTool"] = request.analysisTool;
    }

    if (!$dara.isNull(request.analysisParams)) {
      body["analysis_params"] = request.analysisParams;
    }

    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.comms)) {
      body["comms"] = request.comms;
    }

    if (!$dara.isNull(request.createdBy)) {
      body["created_by"] = request.createdBy;
    }

    if (!$dara.isNull(request.instance)) {
      body["instance"] = request.instance;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["instance_type"] = request.instanceType;
    }

    if (!$dara.isNull(request.iterationFunc)) {
      body["iteration_func"] = request.iterationFunc;
    }

    if (!$dara.isNull(request.iterationMod)) {
      body["iteration_mod"] = request.iterationMod;
    }

    if (!$dara.isNull(request.iterationRange)) {
      body["iteration_range"] = request.iterationRange;
    }

    if (!$dara.isNull(request.pids)) {
      body["pids"] = request.pids;
    }

    if (!$dara.isNull(request.region)) {
      body["region"] = request.region;
    }

    if (!$dara.isNull(request.timeout)) {
      body["timeout"] = request.timeout;
    }

    if (!$dara.isNull(request.uid)) {
      body["uid"] = request.uid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartAIAnalysis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/start_ai_analysis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartAIAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.StartAIAnalysisResponse({}));
  }

  /**
   * Starts AI job analysis.
   * 
   * @param request - StartAIAnalysisRequest
   * @returns StartAIAnalysisResponse
   */
  async startAIAnalysis(request: $_model.StartAIAnalysisRequest): Promise<$_model.StartAIAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startAIAnalysisWithOptions(request, headers, runtime);
  }

  /**
   * Initiates AI Infra differential analysis.
   * 
   * @remarks
   * Currently supports comparative analysis of the same process ID across different steps within a single AI Infra analysis record.
   * 
   * @param request - StartAIDiffAnalysisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartAIDiffAnalysisResponse
   */
  async startAIDiffAnalysisWithOptions(request: $_model.StartAIDiffAnalysisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartAIDiffAnalysisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.task1)) {
      body["task1"] = request.task1;
    }

    if (!$dara.isNull(request.task2)) {
      body["task2"] = request.task2;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartAIDiffAnalysis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/appObserv/aiAnalysis/diffAnalysis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartAIDiffAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.StartAIDiffAnalysisResponse({}));
  }

  /**
   * Initiates AI Infra differential analysis.
   * 
   * @remarks
   * Currently supports comparative analysis of the same process ID across different steps within a single AI Infra analysis record.
   * 
   * @param request - StartAIDiffAnalysisRequest
   * @returns StartAIDiffAnalysisResponse
   */
  async startAIDiffAnalysis(request: $_model.StartAIDiffAnalysisRequest): Promise<$_model.StartAIDiffAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startAIDiffAnalysisWithOptions(request, headers, runtime);
  }

  /**
   * Triggers AI application diagnostics.
   * 
   * @remarks
   * Currently, only comparative analysis of the same PID across different steps under the same AI Infra analysis record is supported.
   * 
   * @param request - StartAifgAnalysisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartAifgAnalysisResponse
   */
  async startAifgAnalysisWithOptions(request: $_model.StartAifgAnalysisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartAifgAnalysisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    if (!$dara.isNull(request.region)) {
      body["region"] = request.region;
    }

    if (!$dara.isNull(request.serviceName)) {
      body["serviceName"] = request.serviceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartAifgAnalysis",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/aifg/startAifgAnalysis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartAifgAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.StartAifgAnalysisResponse({}));
  }

  /**
   * Triggers AI application diagnostics.
   * 
   * @remarks
   * Currently, only comparative analysis of the same PID across different steps under the same AI Infra analysis record is supported.
   * 
   * @param request - StartAifgAnalysisRequest
   * @returns StartAifgAnalysisResponse
   */
  async startAifgAnalysis(request: $_model.StartAifgAnalysisRequest): Promise<$_model.StartAifgAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startAifgAnalysisWithOptions(request, headers, runtime);
  }

  /**
   * Uninstalls a component of a specified version.
   * 
   * @remarks
   * Calling this API operation to uninstall an agent is an asynchronous process. After the call, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UninstallAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallAgentResponse
   */
  async uninstallAgentWithOptions(request: $_model.UninstallAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallAgent",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/uninstall_agent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallAgentResponse>(await this.callApi(params, req, runtime), new $_model.UninstallAgentResponse({}));
  }

  /**
   * Uninstalls a component of a specified version.
   * 
   * @remarks
   * Calling this API operation to uninstall an agent is an asynchronous process. After the call, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UninstallAgentRequest
   * @returns UninstallAgentResponse
   */
  async uninstallAgent(request: $_model.UninstallAgentRequest): Promise<$_model.UninstallAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uninstallAgentWithOptions(request, headers, runtime);
  }

  /**
   * Uninstalls a component from a cluster.
   * 
   * @param request - UninstallAgentForClusterRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallAgentForClusterResponse
   */
  async uninstallAgentForClusterWithOptions(request: $_model.UninstallAgentForClusterRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallAgentForClusterResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.clusterId)) {
      body["cluster_id"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallAgentForCluster",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/uninstall_agent_by_cluster`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallAgentForClusterResponse>(await this.callApi(params, req, runtime), new $_model.UninstallAgentForClusterResponse({}));
  }

  /**
   * Uninstalls a component from a cluster.
   * 
   * @param request - UninstallAgentForClusterRequest
   * @returns UninstallAgentForClusterResponse
   */
  async uninstallAgentForCluster(request: $_model.UninstallAgentForClusterRequest): Promise<$_model.UninstallAgentForClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uninstallAgentForClusterWithOptions(request, headers, runtime);
  }

  /**
   * Uninstalls the specified version of a component.
   * 
   * @remarks
   * Uninstalling an agent by calling this operation is asynchronous. A task ID is returned after the call. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UninstallAgentWithTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallAgentWithTypeResponse
   */
  async uninstallAgentWithTypeWithOptions(request: $_model.UninstallAgentWithTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallAgentWithTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["instanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallAgentWithType",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/uninstallAgent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallAgentWithTypeResponse>(await this.callApi(params, req, runtime), new $_model.UninstallAgentWithTypeResponse({}));
  }

  /**
   * Uninstalls the specified version of a component.
   * 
   * @remarks
   * Uninstalling an agent by calling this operation is asynchronous. A task ID is returned after the call. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UninstallAgentWithTypeRequest
   * @returns UninstallAgentWithTypeResponse
   */
  async uninstallAgentWithType(request: $_model.UninstallAgentWithTypeRequest): Promise<$_model.UninstallAgentWithTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uninstallAgentWithTypeWithOptions(request, headers, runtime);
  }

  /**
   * Asynchronously uninstalls CVE hotfixes from specified instances.
   * 
   * @remarks
   * Calls to this API operation to install the agent are asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the task execution status.
   * 
   * @param request - UninstallHotfixRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallHotfixResponse
   */
  async uninstallHotfixWithOptions(request: $_model.UninstallHotfixRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallHotfixResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cveId)) {
      body["cveId"] = request.cveId;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallHotfix",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/hotfix_manager/hotfix/uninstall`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallHotfixResponse>(await this.callApi(params, req, runtime), new $_model.UninstallHotfixResponse({}));
  }

  /**
   * Asynchronously uninstalls CVE hotfixes from specified instances.
   * 
   * @remarks
   * Calls to this API operation to install the agent are asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetHotfixTask operation to query the task execution status.
   * 
   * @param request - UninstallHotfixRequest
   * @returns UninstallHotfixResponse
   */
  async uninstallHotfix(request: $_model.UninstallHotfixRequest): Promise<$_model.UninstallHotfixResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uninstallHotfixWithOptions(request, headers, runtime);
  }

  /**
   * Updates the component configuration.
   * 
   * @remarks
   * After the configuration is updated, the new configuration is delivered to all resources that use this configuration.
   * 
   * @param request - UpdateAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentConfigResponse
   */
  async updateAgentConfigWithOptions(request: $_model.UpdateAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.configId)) {
      body["configId"] = request.configId;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/updateAgentConfig`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentConfigResponse({}));
  }

  /**
   * Updates the component configuration.
   * 
   * @remarks
   * After the configuration is updated, the new configuration is delivered to all resources that use this configuration.
   * 
   * @param request - UpdateAgentConfigRequest
   * @returns UpdateAgentConfigResponse
   */
  async updateAgentConfig(request: $_model.UpdateAgentConfigRequest): Promise<$_model.UpdateAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Updates an alert contact.
   * 
   * @remarks
   * 、
   * 
   * @param request - UpdateAlertDestinationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertDestinationResponse
   */
  async updateAlertDestinationWithOptions(request: $_model.UpdateAlertDestinationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertDestinationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["app_id"] = request.appId;
    }

    if (!$dara.isNull(request.appSecret)) {
      body["app_secret"] = request.appSecret;
    }

    if (!$dara.isNull(request.groupId)) {
      body["group_id"] = request.groupId;
    }

    if (!$dara.isNull(request.id)) {
      body["id"] = request.id;
    }

    if (!$dara.isNull(request.imbot)) {
      body["imbot"] = request.imbot;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    if (!$dara.isNull(request.target)) {
      body["target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertDestination",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/updateDestination`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertDestinationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertDestinationResponse({}));
  }

  /**
   * Updates an alert contact.
   * 
   * @remarks
   * 、
   * 
   * @param request - UpdateAlertDestinationRequest
   * @returns UpdateAlertDestinationResponse
   */
  async updateAlertDestination(request: $_model.UpdateAlertDestinationRequest): Promise<$_model.UpdateAlertDestinationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertDestinationWithOptions(request, headers, runtime);
  }

  /**
   * Updates the status of an alert push policy.
   * 
   * @param request - UpdateAlertEnabledRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertEnabledResponse
   */
  async updateAlertEnabledWithOptions(request: $_model.UpdateAlertEnabledRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertEnabledResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.id)) {
      body["id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertEnabled",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/updateEnabled`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertEnabledResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertEnabledResponse({}));
  }

  /**
   * Updates the status of an alert push policy.
   * 
   * @param request - UpdateAlertEnabledRequest
   * @returns UpdateAlertEnabledResponse
   */
  async updateAlertEnabled(request: $_model.UpdateAlertEnabledRequest): Promise<$_model.UpdateAlertEnabledResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertEnabledWithOptions(request, headers, runtime);
  }

  /**
   * Updates a push alert policy.
   * 
   * @param request - UpdateAlertStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertStrategyResponse
   */
  async updateAlertStrategyWithOptions(request: $_model.UpdateAlertStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.id)) {
      body["id"] = request.id;
    }

    if (!$dara.isNull(request.k8sLabel)) {
      body["k8sLabel"] = request.k8sLabel;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.strategy)) {
      body["strategy"] = request.strategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertStrategy",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/alertPusher/alert/updateStrategy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertStrategyResponse({}));
  }

  /**
   * Updates a push alert policy.
   * 
   * @param request - UpdateAlertStrategyRequest
   * @returns UpdateAlertStrategyResponse
   */
  async updateAlertStrategy(request: $_model.UpdateAlertStrategyRequest): Promise<$_model.UpdateAlertStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Updates the component configuration of a cluster.
   * 
   * @param request - UpdateClusterAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateClusterAgentConfigResponse
   */
  async updateClusterAgentConfigWithOptions(request: $_model.UpdateClusterAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateClusterAgentConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.clusterId)) {
      body["clusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.configId)) {
      body["configId"] = request.configId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateClusterAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/updateClusterAgentConfig`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateClusterAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateClusterAgentConfigResponse({}));
  }

  /**
   * Updates the component configuration of a cluster.
   * 
   * @param request - UpdateClusterAgentConfigRequest
   * @returns UpdateClusterAgentConfigResponse
   */
  async updateClusterAgentConfig(request: $_model.UpdateClusterAgentConfigRequest): Promise<$_model.UpdateClusterAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateClusterAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Updates the title or archive status of a specified session.
   * 
   * @remarks
   * - Only sessions of the current user can be modified.
   * - You must provide a non-null value for at least one of the name and status parameters. Fields that are not provided remain unchanged.
   * - You can modify the title when an active execution is in progress, but you cannot modify the session status.
   * - Archiving retains the history. After a session is restored, you can continue to send messages.
   * 
   * @param request - UpdateCopilotSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCopilotSessionResponse
   */
  async updateCopilotSessionWithOptions(sessionId: string, request: $_model.UpdateCopilotSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCopilotSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCopilotSession",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/copilot/sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCopilotSessionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCopilotSessionResponse({}));
  }

  /**
   * Updates the title or archive status of a specified session.
   * 
   * @remarks
   * - Only sessions of the current user can be modified.
   * - You must provide a non-null value for at least one of the name and status parameters. Fields that are not provided remain unchanged.
   * - You can modify the title when an active execution is in progress, but you cannot modify the session status.
   * - Archiving retains the history. After a session is restored, you can continue to send messages.
   * 
   * @param request - UpdateCopilotSessionRequest
   * @returns UpdateCopilotSessionResponse
   */
  async updateCopilotSession(sessionId: string, request: $_model.UpdateCopilotSessionRequest): Promise<$_model.UpdateCopilotSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCopilotSessionWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Updates the attention level of an anomaly item to adjust the sensitivity of the anomaly detection algorithm.
   * 
   * @param request - UpdateEventsAttentionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEventsAttentionResponse
   */
  async updateEventsAttentionWithOptions(request: $_model.UpdateEventsAttentionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEventsAttentionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mode)) {
      body["mode"] = request.mode;
    }

    if (!$dara.isNull(request.range)) {
      body["range"] = request.range;
    }

    if (!$dara.isNull(request.uuid)) {
      body["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEventsAttention",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/openapi/proxy/post/cluster_update_events_attention`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEventsAttentionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEventsAttentionResponse({}));
  }

  /**
   * Updates the attention level of an anomaly item to adjust the sensitivity of the anomaly detection algorithm.
   * 
   * @param request - UpdateEventsAttentionRequest
   * @returns UpdateEventsAttentionResponse
   */
  async updateEventsAttention(request: $_model.UpdateEventsAttentionRequest): Promise<$_model.UpdateEventsAttentionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEventsAttentionWithOptions(request, headers, runtime);
  }

  /**
   * Updates the configuration of a service feature module.
   * 
   * @remarks
   * - Populate the parameters according to the input parameters of the general LLM service, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the return format of the general LLM service.
   * 
   * @param tmpReq - UpdateFuncSwitchRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFuncSwitchRecordResponse
   */
  async updateFuncSwitchRecordWithOptions(tmpReq: $_model.UpdateFuncSwitchRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFuncSwitchRecordResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateFuncSwitchRecordShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.params)) {
      request.paramsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.params, "params", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.paramsShrink)) {
      query["params"] = request.paramsShrink;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["service_name"] = request.serviceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFuncSwitchRecord",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/func-switch/update-service-func-switch`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFuncSwitchRecordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFuncSwitchRecordResponse({}));
  }

  /**
   * Updates the configuration of a service feature module.
   * 
   * @remarks
   * - Populate the parameters according to the input parameters of the general LLM service, convert them to a string, and assign the string to llmParamString.
   * - Convert the returned string data to a dictionary before use. Refer to the return format of the general LLM service.
   * 
   * @param request - UpdateFuncSwitchRecordRequest
   * @returns UpdateFuncSwitchRecordResponse
   */
  async updateFuncSwitchRecord(request: $_model.UpdateFuncSwitchRecordRequest): Promise<$_model.UpdateFuncSwitchRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateFuncSwitchRecordWithOptions(request, headers, runtime);
  }

  /**
   * Updates the component configuration of an instance.
   * 
   * @param request - UpdateInstanceAgentConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateInstanceAgentConfigResponse
   */
  async updateInstanceAgentConfigWithOptions(request: $_model.UpdateInstanceAgentConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateInstanceAgentConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.configId)) {
      body["configId"] = request.configId;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateInstanceAgentConfig",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/updateInstanceAgentConfig`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateInstanceAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateInstanceAgentConfigResponse({}));
  }

  /**
   * Updates the component configuration of an instance.
   * 
   * @param request - UpdateInstanceAgentConfigRequest
   * @returns UpdateInstanceAgentConfigResponse
   */
  async updateInstanceAgentConfig(request: $_model.UpdateInstanceAgentConfigRequest): Promise<$_model.UpdateInstanceAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateInstanceAgentConfigWithOptions(request, headers, runtime);
  }

  /**
   * Updates the version of an installed component to a specified version.
   * 
   * @remarks
   * Calls to this API operation to update an agent are asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the task execution status.
   * 
   * @param request - UpgradeAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeAgentResponse
   */
  async upgradeAgentWithOptions(request: $_model.UpgradeAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeAgent",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/upgrade_agent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeAgentResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeAgentResponse({}));
  }

  /**
   * Updates the version of an installed component to a specified version.
   * 
   * @remarks
   * Calls to this API operation to update an agent are asynchronous. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the task execution status.
   * 
   * @param request - UpgradeAgentRequest
   * @returns UpgradeAgentResponse
   */
  async upgradeAgent(request: $_model.UpgradeAgentRequest): Promise<$_model.UpgradeAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upgradeAgentWithOptions(request, headers, runtime);
  }

  /**
   * Updates a component for a cluster.
   * 
   * @param request - UpgradeAgentForClusterRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeAgentForClusterResponse
   */
  async upgradeAgentForClusterWithOptions(request: $_model.UpgradeAgentForClusterRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeAgentForClusterResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agent_id"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agent_version"] = request.agentVersion;
    }

    if (!$dara.isNull(request.clusterId)) {
      body["cluster_id"] = request.clusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeAgentForCluster",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/upgrade_agent_by_cluster`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeAgentForClusterResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeAgentForClusterResponse({}));
  }

  /**
   * Updates a component for a cluster.
   * 
   * @param request - UpgradeAgentForClusterRequest
   * @returns UpgradeAgentForClusterResponse
   */
  async upgradeAgentForCluster(request: $_model.UpgradeAgentForClusterRequest): Promise<$_model.UpgradeAgentForClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upgradeAgentForClusterWithOptions(request, headers, runtime);
  }

  /**
   * Updates the version of an installed component to the specified version.
   * 
   * @remarks
   * This API operation updates an agent asynchronously. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UpgradeAgentWithTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeAgentWithTypeResponse
   */
  async upgradeAgentWithTypeWithOptions(request: $_model.UpgradeAgentWithTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeAgentWithTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      body["agentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["instanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeAgentWithType",
      version: "2023-12-30",
      protocol: "HTTPS",
      pathname: `/api/v1/am/agent/upgradeAgent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeAgentWithTypeResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeAgentWithTypeResponse({}));
  }

  /**
   * Updates the version of an installed component to the specified version.
   * 
   * @remarks
   * This API operation updates an agent asynchronously. After you call this operation, a task_id is returned. You can use this ID to call the GetAgentTask operation to query the execution status of the task.
   * 
   * @param request - UpgradeAgentWithTypeRequest
   * @returns UpgradeAgentWithTypeResponse
   */
  async upgradeAgentWithType(request: $_model.UpgradeAgentWithTypeRequest): Promise<$_model.UpgradeAgentWithTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upgradeAgentWithTypeWithOptions(request, headers, runtime);
  }

}
