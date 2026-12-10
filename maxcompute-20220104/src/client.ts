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
    this._productId = "MaxCompute";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-1': "maxcompute.aliyuncs.com",
      'ap-northeast-2-pop': "maxcompute.aliyuncs.com",
      'ap-south-1': "maxcompute.aliyuncs.com",
      'ap-southeast-1': "maxcompute.aliyuncs.com",
      'ap-southeast-2': "maxcompute.aliyuncs.com",
      'ap-southeast-3': "maxcompute.aliyuncs.com",
      'ap-southeast-5': "maxcompute.aliyuncs.com",
      'cn-beijing': "maxcompute.aliyuncs.com",
      'cn-beijing-finance-1': "maxcompute.aliyuncs.com",
      'cn-beijing-finance-pop': "maxcompute.aliyuncs.com",
      'cn-beijing-gov-1': "maxcompute.aliyuncs.com",
      'cn-beijing-nu16-b01': "maxcompute.aliyuncs.com",
      'cn-chengdu': "maxcompute.aliyuncs.com",
      'cn-edge-1': "maxcompute.aliyuncs.com",
      'cn-fujian': "maxcompute.aliyuncs.com",
      'cn-haidian-cm12-c01': "maxcompute.aliyuncs.com",
      'cn-hangzhou': "maxcompute.aliyuncs.com",
      'cn-hangzhou-bj-b01': "maxcompute.aliyuncs.com",
      'cn-hangzhou-finance': "maxcompute.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "maxcompute.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "maxcompute.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "maxcompute.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "maxcompute.aliyuncs.com",
      'cn-hangzhou-test-306': "maxcompute.aliyuncs.com",
      'cn-hongkong': "maxcompute.aliyuncs.com",
      'cn-hongkong-finance-pop': "maxcompute.aliyuncs.com",
      'cn-huhehaote': "maxcompute.aliyuncs.com",
      'cn-north-2-gov-1': "maxcompute.aliyuncs.com",
      'cn-qingdao': "maxcompute.aliyuncs.com",
      'cn-qingdao-nebula': "maxcompute.aliyuncs.com",
      'cn-shanghai': "maxcompute.aliyuncs.com",
      'cn-shanghai-et15-b01': "maxcompute.aliyuncs.com",
      'cn-shanghai-et2-b01': "maxcompute.aliyuncs.com",
      'cn-shanghai-finance-1': "maxcompute.aliyuncs.com",
      'cn-shanghai-inner': "maxcompute.aliyuncs.com",
      'cn-shanghai-internal-test-1': "maxcompute.aliyuncs.com",
      'cn-shenzhen': "maxcompute.aliyuncs.com",
      'cn-shenzhen-finance-1': "maxcompute.aliyuncs.com",
      'cn-shenzhen-inner': "maxcompute.aliyuncs.com",
      'cn-shenzhen-st4-d01': "maxcompute.aliyuncs.com",
      'cn-shenzhen-su18-b01': "maxcompute.aliyuncs.com",
      'cn-wuhan': "maxcompute.aliyuncs.com",
      'cn-yushanfang': "maxcompute.aliyuncs.com",
      'cn-zhangbei-na61-b01': "maxcompute.aliyuncs.com",
      'cn-zhangjiakou': "maxcompute.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "maxcompute.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "maxcompute.aliyuncs.com",
      'eu-central-1': "maxcompute.aliyuncs.com",
      'eu-west-1': "maxcompute.aliyuncs.com",
      'eu-west-1-oxs': "maxcompute.aliyuncs.com",
      'me-east-1': "maxcompute.aliyuncs.com",
      'rus-west-1-pop': "maxcompute.aliyuncs.com",
      'us-east-1': "maxcompute.aliyuncs.com",
      'us-west-1': "maxcompute.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("maxcompute", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds a custom image from Container Registry. You can call GetImage to query the initialization status.
   * 
   * @param request - AddImageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddImageResponse
   */
  async addImageWithOptions(request: $_model.AddImageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddImageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "AddImage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/images`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddImageResponse>(await this.callApi(params, req, runtime), new $_model.AddImageResponse({}));
  }

  /**
   * Adds a custom image from Container Registry. You can call GetImage to query the initialization status.
   * 
   * @param request - AddImageRequest
   * @returns AddImageResponse
   */
  async addImage(request: $_model.AddImageRequest): Promise<$_model.AddImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addImageWithOptions(request, headers, runtime);
  }

  /**
   * Adds a specified MaxCompute project or quota to the focus list of the current caller. The server retrieves the caller identity and the associated tenant from the call context. Call ListMyFocusResource to view the focused resources and RemoveMyFocusResource to remove resources from the focus list.
   * 
   * @param request - AddMyFocusResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMyFocusResourceResponse
   */
  async addMyFocusResourceWithOptions(request: $_model.AddMyFocusResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddMyFocusResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resExt)) {
      body["resExt"] = request.resExt;
    }

    if (!$dara.isNull(request.resName)) {
      body["resName"] = request.resName;
    }

    if (!$dara.isNull(request.resType)) {
      body["resType"] = request.resType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMyFocusResource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/myFocusResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMyFocusResourceResponse>(await this.callApi(params, req, runtime), new $_model.AddMyFocusResourceResponse({}));
  }

  /**
   * Adds a specified MaxCompute project or quota to the focus list of the current caller. The server retrieves the caller identity and the associated tenant from the call context. Call ListMyFocusResource to view the focused resources and RemoveMyFocusResource to remove resources from the focus list.
   * 
   * @param request - AddMyFocusResourceRequest
   * @returns AddMyFocusResourceResponse
   */
  async addMyFocusResource(request: $_model.AddMyFocusResourceRequest): Promise<$_model.AddMyFocusResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addMyFocusResourceWithOptions(request, headers, runtime);
  }

  /**
   * Adds multiple users to a specified MaxCompute tenant and optionally grants existing tenant roles to the added users.
   * 
   * @param request - AddTenantUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTenantUsersResponse
   */
  async addTenantUsersWithOptions(request: $_model.AddTenantUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddTenantUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTenantUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/users`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTenantUsersResponse>(await this.callApi(params, req, runtime), new $_model.AddTenantUsersResponse({}));
  }

  /**
   * Adds multiple users to a specified MaxCompute tenant and optionally grants existing tenant roles to the added users.
   * 
   * @param request - AddTenantUsersRequest
   * @returns AddTenantUsersResponse
   */
  async addTenantUsers(request: $_model.AddTenantUsersRequest): Promise<$_model.AddTenantUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addTenantUsersWithOptions(request, headers, runtime);
  }

  /**
   * Applies the clustering suggestions for a specified analysis batch. Only partitioned tables are supported. You can call GetAutoClusterSuggestion to view the recommended configurations and table modification SQL statements before calling this operation. This operation returns a response after the table modification is successfully executed.
   * 
   * @param request - ApplyAutoClusterRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyAutoClusterResponse
   */
  async applyAutoClusterWithOptions(project: string, table: string, request: $_model.ApplyAutoClusterRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyAutoClusterResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyAutoCluster",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/autoCluster`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyAutoClusterResponse>(await this.callApi(params, req, runtime), new $_model.ApplyAutoClusterResponse({}));
  }

  /**
   * Applies the clustering suggestions for a specified analysis batch. Only partitioned tables are supported. You can call GetAutoClusterSuggestion to view the recommended configurations and table modification SQL statements before calling this operation. This operation returns a response after the table modification is successfully executed.
   * 
   * @param request - ApplyAutoClusterRequest
   * @returns ApplyAutoClusterResponse
   */
  async applyAutoCluster(project: string, table: string, request: $_model.ApplyAutoClusterRequest): Promise<$_model.ApplyAutoClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.applyAutoClusterWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Immediately activates a quota plan.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyComputeQuotaPlanResponse
   */
  async applyComputeQuotaPlanWithOptions(nickname: string, planName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyComputeQuotaPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan/${$dara.URL.percentEncode(planName)}/apply`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.ApplyComputeQuotaPlanResponse({}));
  }

  /**
   * Immediately activates a quota plan.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * @returns ApplyComputeQuotaPlanResponse
   */
  async applyComputeQuotaPlan(nickname: string, planName: string): Promise<$_model.ApplyComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.applyComputeQuotaPlanWithOptions(nickname, planName, headers, runtime);
  }

  /**
   * Stops the ongoing agent generation in a specified conversation and clears pending confirmation operations.
   * 
   * @param request - CancelAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelAgentChatResponse
   */
  async cancelAgentChatWithOptions(request: $_model.CancelAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CancelAgentChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentType)) {
      body["agentType"] = request.agentType;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.expectedTurnId)) {
      body["expectedTurnId"] = request.expectedTurnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelAgentChat",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/chat/cancel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelAgentChatResponse>(await this.callApi(params, req, runtime), new $_model.CancelAgentChatResponse({}));
  }

  /**
   * Stops the ongoing agent generation in a specified conversation and clears pending confirmation operations.
   * 
   * @param request - CancelAgentChatRequest
   * @returns CancelAgentChatResponse
   */
  async cancelAgentChat(request: $_model.CancelAgentChatRequest): Promise<$_model.CancelAgentChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cancelAgentChatWithOptions(request, headers, runtime);
  }

  /**
   * Provides the public endpoint for the MaxAgent service.
   * 
   * @remarks
   * Invokes the MaxAgent intelligent service, which provides features such as product consultation, business data queries, and job diagnostics for MaxCompute. The API streams the infer procedure, reply messages, and artifact events of the agent by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context. You can trigger Solutions workflows by using preset commands and commit structured confirmation information for trial runs or full execute by using workflowRequest.
   * 
   * @param request - ChatSseRequest
   * @param headers - ChatSseHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatSseResponse
   */
  async *chatSseWithSSE(request: $_model.ChatSseRequest, headers: $_model.ChatSseHeaders, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ChatSseResponse, any, unknown> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentType)) {
      query["agentType"] = request.agentType;
    }

    if (!$dara.isNull(request.analysisMode)) {
      query["analysisMode"] = request.analysisMode;
    }

    if (!$dara.isNull(request.analysisRunId)) {
      query["analysisRunId"] = request.analysisRunId;
    }

    if (!$dara.isNull(request.chatId)) {
      query["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.commandId)) {
      query["commandId"] = request.commandId;
    }

    if (!$dara.isNull(request.dashboardContext)) {
      query["dashboardContext"] = request.dashboardContext;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.projectSchemaModel)) {
      query["projectSchemaModel"] = request.projectSchemaModel;
    }

    if (!$dara.isNull(request.prompt)) {
      query["prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.reportOnCompletion)) {
      query["reportOnCompletion"] = request.reportOnCompletion;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.semanticPackId)) {
      query["semanticPackId"] = request.semanticPackId;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.workflowRequest)) {
      query["workflowRequest"] = request.workflowRequest;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.akProven)) {
      realHeaders["AkProven"] = String(headers.akProven);
    }

    if (!$dara.isNull(headers.xAcsAcceptLanguage)) {
      realHeaders["x-acs-accept-language"] = String(headers.xAcsAcceptLanguage);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChatSse",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/chat/sse`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.ChatSseResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.ChatSseResponse({}));
      }

    }
  }

  /**
   * Provides the public endpoint for the MaxAgent service.
   * 
   * @remarks
   * Invokes the MaxAgent intelligent service, which provides features such as product consultation, business data queries, and job diagnostics for MaxCompute. The API streams the infer procedure, reply messages, and artifact events of the agent by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context. You can trigger Solutions workflows by using preset commands and commit structured confirmation information for trial runs or full execute by using workflowRequest.
   * 
   * @param request - ChatSseRequest
   * @param headers - ChatSseHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatSseResponse
   */
  async chatSseWithOptions(request: $_model.ChatSseRequest, headers: $_model.ChatSseHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ChatSseResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentType)) {
      query["agentType"] = request.agentType;
    }

    if (!$dara.isNull(request.analysisMode)) {
      query["analysisMode"] = request.analysisMode;
    }

    if (!$dara.isNull(request.analysisRunId)) {
      query["analysisRunId"] = request.analysisRunId;
    }

    if (!$dara.isNull(request.chatId)) {
      query["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.commandId)) {
      query["commandId"] = request.commandId;
    }

    if (!$dara.isNull(request.dashboardContext)) {
      query["dashboardContext"] = request.dashboardContext;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.projectSchemaModel)) {
      query["projectSchemaModel"] = request.projectSchemaModel;
    }

    if (!$dara.isNull(request.prompt)) {
      query["prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.reportOnCompletion)) {
      query["reportOnCompletion"] = request.reportOnCompletion;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.semanticPackId)) {
      query["semanticPackId"] = request.semanticPackId;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.workflowRequest)) {
      query["workflowRequest"] = request.workflowRequest;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.akProven)) {
      realHeaders["AkProven"] = String(headers.akProven);
    }

    if (!$dara.isNull(headers.xAcsAcceptLanguage)) {
      realHeaders["x-acs-accept-language"] = String(headers.xAcsAcceptLanguage);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChatSse",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/chat/sse`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    return $dara.cast<$_model.ChatSseResponse>(await this.callApi(params, req, runtime), new $_model.ChatSseResponse({}));
  }

  /**
   * Provides the public endpoint for the MaxAgent service.
   * 
   * @remarks
   * Invokes the MaxAgent intelligent service, which provides features such as product consultation, business data queries, and job diagnostics for MaxCompute. The API streams the infer procedure, reply messages, and artifact events of the agent by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context. You can trigger Solutions workflows by using preset commands and commit structured confirmation information for trial runs or full execute by using workflowRequest.
   * 
   * @param request - ChatSseRequest
   * @returns ChatSseResponse
   */
  async chatSse(request: $_model.ChatSseRequest): Promise<$_model.ChatSseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ChatSseHeaders({ });
    return await this.chatSseWithOptions(request, headers, runtime);
  }

  /**
   * Checks whether a specified Resource Access Management (RAM) role under the current account can be assumed by MaxCompute.
   * 
   * @param request - CheckRamRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckRamRoleResponse
   */
  async checkRamRoleWithOptions(roleName: string, request: $_model.CheckRamRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckRamRoleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.check)) {
      query["check"] = request.check;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckRamRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ramRole/${$dara.URL.percentEncode(roleName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckRamRoleResponse>(await this.callApi(params, req, runtime), new $_model.CheckRamRoleResponse({}));
  }

  /**
   * Checks whether a specified Resource Access Management (RAM) role under the current account can be assumed by MaxCompute.
   * 
   * @param request - CheckRamRoleRequest
   * @returns CheckRamRoleResponse
   */
  async checkRamRole(roleName: string, request: $_model.CheckRamRoleRequest): Promise<$_model.CheckRamRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkRamRoleWithOptions(roleName, request, headers, runtime);
  }

  /**
   * Queries whether Tunnel overlay quota is enabled for the current tenant.
   * 
   * @param request - CheckTunnelAdditionalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckTunnelAdditionalResponse
   */
  async checkTunnelAdditionalWithOptions(request: $_model.CheckTunnelAdditionalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckTunnelAdditionalResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckTunnelAdditional",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tunnel/additional/check`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckTunnelAdditionalResponse>(await this.callApi(params, req, runtime), new $_model.CheckTunnelAdditionalResponse({}));
  }

  /**
   * Queries whether Tunnel overlay quota is enabled for the current tenant.
   * 
   * @param request - CheckTunnelAdditionalRequest
   * @returns CheckTunnelAdditionalResponse
   */
  async checkTunnelAdditional(request: $_model.CheckTunnelAdditionalRequest): Promise<$_model.CheckTunnelAdditionalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkTunnelAdditionalWithOptions(request, headers, runtime);
  }

  /**
   * Creates a named plan for an existing compute level-1 quota to save the compute unit (CU) allocation for the level-1 quota and all existing level-2 quotas. After the plan is created, you can use the associated scheduling operation to configure the execution time.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of elastic reserved CUs in MaxCompute.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The level-2 quota CU configuration in the request failed validation.
   * **Solution** The sum of `minCU` for all level-2 quotas must equal the `minCU` of the level-1 quota, and the `maxCU` of each level-2 quota must be greater than or equal to its `minCU`. Modify the request based on the specific values in the `Message` and try again.
   * ### `QUOTA_PLAN_DUPLICATE` (HTTP 400)
   * **Cause** The sub-quota configuration of the plan to be created duplicates an existing plan.
   * **Solution** The `Message` provides the names of the existing plan and the plan to be created. Call `ListComputeQuotaPlan` to query the plans under the same quota and compare the corresponding sub-quota configurations. If an existing plan meets your requirements, you can reuse it. Changing only the plan name does not resolve the configuration duplication. After using `UpdateComputeSubQuota`, re-query the Default plan and compare again.
   * 
   * @param request - CreateComputeQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateComputeQuotaPlanResponse
   */
  async createComputeQuotaPlanWithOptions(nickname: string, request: $_model.CreateComputeQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateComputeQuotaPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.quota)) {
      body["quota"] = request.quota;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateComputeQuotaPlanResponse({}));
  }

  /**
   * Creates a named plan for an existing compute level-1 quota to save the compute unit (CU) allocation for the level-1 quota and all existing level-2 quotas. After the plan is created, you can use the associated scheduling operation to configure the execution time.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of elastic reserved CUs in MaxCompute.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The level-2 quota CU configuration in the request failed validation.
   * **Solution** The sum of `minCU` for all level-2 quotas must equal the `minCU` of the level-1 quota, and the `maxCU` of each level-2 quota must be greater than or equal to its `minCU`. Modify the request based on the specific values in the `Message` and try again.
   * ### `QUOTA_PLAN_DUPLICATE` (HTTP 400)
   * **Cause** The sub-quota configuration of the plan to be created duplicates an existing plan.
   * **Solution** The `Message` provides the names of the existing plan and the plan to be created. Call `ListComputeQuotaPlan` to query the plans under the same quota and compare the corresponding sub-quota configurations. If an existing plan meets your requirements, you can reuse it. Changing only the plan name does not resolve the configuration duplication. After using `UpdateComputeSubQuota`, re-query the Default plan and compare again.
   * 
   * @param request - CreateComputeQuotaPlanRequest
   * @returns CreateComputeQuotaPlanResponse
   */
  async createComputeQuotaPlan(nickname: string, request: $_model.CreateComputeQuotaPlanRequest): Promise<$_model.CreateComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createComputeQuotaPlanWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Creates a cross-region replication task for a specified MaxCompute project and returns the task ID upon success. Each project can have at most one cross-region replication task. The backup region must be different from the source region, and the current tenant must have an available secondary quota in the backup region. Before creating the task, call ListAvailableReplicationRegions to query the available destination regions for the project.
   * 
   * @param request - CreateCrossRegionReplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCrossRegionReplicationResponse
   */
  async createCrossRegionReplicationWithOptions(request: $_model.CreateCrossRegionReplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCrossRegionReplicationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backupRegion)) {
      body["backupRegion"] = request.backupRegion;
    }

    if (!$dara.isNull(request.projectName)) {
      body["projectName"] = request.projectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCrossRegionReplication",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCrossRegionReplicationResponse>(await this.callApi(params, req, runtime), new $_model.CreateCrossRegionReplicationResponse({}));
  }

  /**
   * Creates a cross-region replication task for a specified MaxCompute project and returns the task ID upon success. Each project can have at most one cross-region replication task. The backup region must be different from the source region, and the current tenant must have an available secondary quota in the backup region. Before creating the task, call ListAvailableReplicationRegions to query the available destination regions for the project.
   * 
   * @param request - CreateCrossRegionReplicationRequest
   * @returns CreateCrossRegionReplicationResponse
   */
  async createCrossRegionReplication(request: $_model.CreateCrossRegionReplicationRequest): Promise<$_model.CreateCrossRegionReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCrossRegionReplicationWithOptions(request, headers, runtime);
  }

  /**
   * Creates a zone-disaster recovery configuration for a specified MaxCompute project, enables disaster recovery, and returns the configuration ID. After the creation succeeds, you can call GetDisasterRecovery to query the disaster recovery status of the project.
   * 
   * @param request - CreateDisasterRecoveryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDisasterRecoveryResponse
   */
  async createDisasterRecoveryWithOptions(request: $_model.CreateDisasterRecoveryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDisasterRecoveryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.projectName)) {
      body["projectName"] = request.projectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDisasterRecovery",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDisasterRecoveryResponse>(await this.callApi(params, req, runtime), new $_model.CreateDisasterRecoveryResponse({}));
  }

  /**
   * Creates a zone-disaster recovery configuration for a specified MaxCompute project, enables disaster recovery, and returns the configuration ID. After the creation succeeds, you can call GetDisasterRecovery to query the disaster recovery status of the project.
   * 
   * @param request - CreateDisasterRecoveryRequest
   * @returns CreateDisasterRecoveryResponse
   */
  async createDisasterRecovery(request: $_model.CreateDisasterRecoveryRequest): Promise<$_model.CreateDisasterRecoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDisasterRecoveryWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Livy server asynchronously in a specified MaxCompute project. After the creation request is returned, call GetLivyServer to query the status and wait for the server to enter the Running state.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * 
   * @param request - CreateLivyServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLivyServerResponse
   */
  async createLivyServerWithOptions(request: $_model.CreateLivyServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLivyServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.projectName)) {
      body["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.quotaNickName)) {
      body["quotaNickName"] = request.quotaNickName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLivyServer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLivyServerResponse>(await this.callApi(params, req, runtime), new $_model.CreateLivyServerResponse({}));
  }

  /**
   * Creates a Livy server asynchronously in a specified MaxCompute project. After the creation request is returned, call GetLivyServer to query the status and wait for the server to enter the Running state.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * 
   * @param request - CreateLivyServerRequest
   * @returns CreateLivyServerResponse
   */
  async createLivyServer(request: $_model.CreateLivyServerRequest): Promise<$_model.CreateLivyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLivyServerWithOptions(request, headers, runtime);
  }

  /**
   * Creates a materialized view based on recommendations in a specified project and returns the instance ID of the creation job. You can call GetMaterializedViewStatus to query the creation progress.
   * 
   * @param request - CreateMaterializedViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMaterializedViewResponse
   */
  async createMaterializedViewWithOptions(projectName: string, request: $_model.CreateMaterializedViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMaterializedViewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMaterializedView",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViews`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMaterializedViewResponse>(await this.callApi(params, req, runtime), new $_model.CreateMaterializedViewResponse({}));
  }

  /**
   * Creates a materialized view based on recommendations in a specified project and returns the instance ID of the creation job. You can call GetMaterializedViewStatus to query the creation progress.
   * 
   * @param request - CreateMaterializedViewRequest
   * @returns CreateMaterializedViewResponse
   */
  async createMaterializedView(projectName: string, request: $_model.CreateMaterializedViewRequest): Promise<$_model.CreateMaterializedViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMaterializedViewWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Creates a data source for data migration from the data source to MaxCompute by using MMA.
   * 
   * @param request - CreateMmsDataSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMmsDataSourceResponse
   */
  async createMmsDataSourceWithOptions(request: $_model.CreateMmsDataSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMmsDataSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.networklink)) {
      body["networklink"] = request.networklink;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMmsDataSource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMmsDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateMmsDataSourceResponse({}));
  }

  /**
   * Creates a data source for data migration from the data source to MaxCompute by using MMA.
   * 
   * @param request - CreateMmsDataSourceRequest
   * @returns CreateMmsDataSourceResponse
   */
  async createMmsDataSource(request: $_model.CreateMmsDataSourceRequest): Promise<$_model.CreateMmsDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMmsDataSourceWithOptions(request, headers, runtime);
  }

  /**
   * Pulls the metadata of a data source.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The JSON request body is missing or fails validation.
   * **Solution** Send a JSON object. If you do not need to limit the scan scope, use an empty object `{}`. If you specify `dbName` or `tableNames`, make sure that the former is a string and the latter is an array of strings.
   * 
   * @param request - CreateMmsFetchMetadataJobRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMmsFetchMetadataJobResponse
   */
  async createMmsFetchMetadataJobWithOptions(sourceId: string, request: $_model.CreateMmsFetchMetadataJobRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMmsFetchMetadataJobResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbName)) {
      body["dbName"] = request.dbName;
    }

    if (!$dara.isNull(request.tableNames)) {
      body["tableNames"] = request.tableNames;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMmsFetchMetadataJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/scans`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMmsFetchMetadataJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateMmsFetchMetadataJobResponse({}));
  }

  /**
   * Pulls the metadata of a data source.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The JSON request body is missing or fails validation.
   * **Solution** Send a JSON object. If you do not need to limit the scan scope, use an empty object `{}`. If you specify `dbName` or `tableNames`, make sure that the former is a string and the latter is an array of strings.
   * 
   * @param request - CreateMmsFetchMetadataJobRequest
   * @returns CreateMmsFetchMetadataJobResponse
   */
  async createMmsFetchMetadataJob(sourceId: string, request: $_model.CreateMmsFetchMetadataJobRequest): Promise<$_model.CreateMmsFetchMetadataJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMmsFetchMetadataJobWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Creates a data migration task.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The migration job parameters failed validation. For example, the source objects referenced in `srcDbName` or `tables` are not within the visible scope of the current data source.
   * **Solution** If `Message` is a JSON string, parse the `errors` field to view the specific fields and causes. Verify the databases and tables based on `sourceId`. If necessary, use `ListMmsDbs` and `ListMmsTables` to query the currently visible objects, correct the parameters, and retry.
   * 
   * @param request - CreateMmsJobRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMmsJobResponse
   */
  async createMmsJobWithOptions(sourceId: string, request: $_model.CreateMmsJobRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMmsJobResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.columnMapping)) {
      body["columnMapping"] = request.columnMapping;
    }

    if (!$dara.isNull(request.dstDbName)) {
      body["dstDbName"] = request.dstDbName;
    }

    if (!$dara.isNull(request.dstSchemaName)) {
      body["dstSchemaName"] = request.dstSchemaName;
    }

    if (!$dara.isNull(request.enableDataMigration)) {
      body["enableDataMigration"] = request.enableDataMigration;
    }

    if (!$dara.isNull(request.enableSchemaMigration)) {
      body["enableSchemaMigration"] = request.enableSchemaMigration;
    }

    if (!$dara.isNull(request.enableVerification)) {
      body["enableVerification"] = request.enableVerification;
    }

    if (!$dara.isNull(request.eta)) {
      body["eta"] = request.eta;
    }

    if (!$dara.isNull(request.increment)) {
      body["increment"] = request.increment;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.others)) {
      body["others"] = request.others;
    }

    if (!$dara.isNull(request.partitionFilters)) {
      body["partitionFilters"] = request.partitionFilters;
    }

    if (!$dara.isNull(request.partitions)) {
      body["partitions"] = request.partitions;
    }

    if (!$dara.isNull(request.schemaOnly)) {
      body["schemaOnly"] = request.schemaOnly;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    if (!$dara.isNull(request.srcDbName)) {
      body["srcDbName"] = request.srcDbName;
    }

    if (!$dara.isNull(request.srcSchemaName)) {
      body["srcSchemaName"] = request.srcSchemaName;
    }

    if (!$dara.isNull(request.tableBlackList)) {
      body["tableBlackList"] = request.tableBlackList;
    }

    if (!$dara.isNull(request.tableMapping)) {
      body["tableMapping"] = request.tableMapping;
    }

    if (!$dara.isNull(request.tableWhiteList)) {
      body["tableWhiteList"] = request.tableWhiteList;
    }

    if (!$dara.isNull(request.tables)) {
      body["tables"] = request.tables;
    }

    if (!$dara.isNull(request.taskType)) {
      body["taskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateMmsJobResponse({}));
  }

  /**
   * Creates a data migration task.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The migration job parameters failed validation. For example, the source objects referenced in `srcDbName` or `tables` are not within the visible scope of the current data source.
   * **Solution** If `Message` is a JSON string, parse the `errors` field to view the specific fields and causes. Verify the databases and tables based on `sourceId`. If necessary, use `ListMmsDbs` and `ListMmsTables` to query the currently visible objects, correct the parameters, and retry.
   * 
   * @param request - CreateMmsJobRequest
   * @returns CreateMmsJobResponse
   */
  async createMmsJob(sourceId: string, request: $_model.CreateMmsJobRequest): Promise<$_model.CreateMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMmsJobWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Creates a scheduled task for data migration.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * ## Prerequisites
   * `srcDbName` must be the name of a database that has been imported under the data source `sourceId`. First, call UpdateMmsDataSource (`action=START`) to start the data source. Then, call CreateMmsFetchMetadataJob to trigger a metadata scan, and use GetMmsFetchMetadataJob to confirm that the scan is complete. After the scan results are imported, call ListMmsDbs to obtain the available `srcDbName`.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The parameters of the scheduled migration task failed validation. For example, `srcDbName` is missing, or the referenced database or table cannot be found in the specified data source.
   * **Solution** If `Message` is a JSON string, parse the `errors` field to locate the specific field. Check whether the database and table referenced by `srcDbName` have completed metadata import based on the preceding prerequisites, and then retry.
   * 
   * @param request - CreateMmsTimerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMmsTimerResponse
   */
  async createMmsTimerWithOptions(sourceId: string, request: $_model.CreateMmsTimerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMmsTimerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.columnMapping)) {
      body["columnMapping"] = request.columnMapping;
    }

    if (!$dara.isNull(request.enableDataMigration)) {
      body["enableDataMigration"] = request.enableDataMigration;
    }

    if (!$dara.isNull(request.enableSchemaMigration)) {
      body["enableSchemaMigration"] = request.enableSchemaMigration;
    }

    if (!$dara.isNull(request.enableVerification)) {
      body["enableVerification"] = request.enableVerification;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.others)) {
      body["others"] = request.others;
    }

    if (!$dara.isNull(request.partitionFilters)) {
      body["partitionFilters"] = request.partitionFilters;
    }

    if (!$dara.isNull(request.partitions)) {
      body["partitions"] = request.partitions;
    }

    if (!$dara.isNull(request.scheduleType)) {
      body["scheduleType"] = request.scheduleType;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.srcDbName)) {
      body["srcDbName"] = request.srcDbName;
    }

    if (!$dara.isNull(request.tableBlackList)) {
      body["tableBlackList"] = request.tableBlackList;
    }

    if (!$dara.isNull(request.tableMapping)) {
      body["tableMapping"] = request.tableMapping;
    }

    if (!$dara.isNull(request.tableWhiteList)) {
      body["tableWhiteList"] = request.tableWhiteList;
    }

    if (!$dara.isNull(request.tables)) {
      body["tables"] = request.tables;
    }

    if (!$dara.isNull(request.value)) {
      body["value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMmsTimer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMmsTimerResponse>(await this.callApi(params, req, runtime), new $_model.CreateMmsTimerResponse({}));
  }

  /**
   * Creates a scheduled task for data migration.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * ## Prerequisites
   * `srcDbName` must be the name of a database that has been imported under the data source `sourceId`. First, call UpdateMmsDataSource (`action=START`) to start the data source. Then, call CreateMmsFetchMetadataJob to trigger a metadata scan, and use GetMmsFetchMetadataJob to confirm that the scan is complete. After the scan results are imported, call ListMmsDbs to obtain the available `srcDbName`.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The parameters of the scheduled migration task failed validation. For example, `srcDbName` is missing, or the referenced database or table cannot be found in the specified data source.
   * **Solution** If `Message` is a JSON string, parse the `errors` field to locate the specific field. Check whether the database and table referenced by `srcDbName` have completed metadata import based on the preceding prerequisites, and then retry.
   * 
   * @param request - CreateMmsTimerRequest
   * @returns CreateMmsTimerResponse
   */
  async createMmsTimer(sourceId: string, request: $_model.CreateMmsTimerRequest): Promise<$_model.CreateMmsTimerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMmsTimerWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Creates network connectivity of a specified type for the current MaxCompute tenant. You can invoke GetNetworkLink to query the connectivity status.
   * 
   * @param request - CreateNetworkLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkLinkResponse
   */
  async createNetworkLinkWithOptions(request: $_model.CreateNetworkLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkLink",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/networklinks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkLinkResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkLinkResponse({}));
  }

  /**
   * Creates network connectivity of a specified type for the current MaxCompute tenant. You can invoke GetNetworkLink to query the connectivity status.
   * 
   * @param request - CreateNetworkLinkRequest
   * @returns CreateNetworkLinkResponse
   */
  async createNetworkLink(request: $_model.CreateNetworkLinkRequest): Promise<$_model.CreateNetworkLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createNetworkLinkWithOptions(request, headers, runtime);
  }

  /**
   * Creates a package.
   * 
   * @param request - CreatePackageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePackageResponse
   */
  async createPackageWithOptions(projectName: string, request: $_model.CreatePackageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePackageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isInstall)) {
      query["isInstall"] = request.isInstall;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePackage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/packages`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePackageResponse>(await this.callApi(params, req, runtime), new $_model.CreatePackageResponse({}));
  }

  /**
   * Creates a package.
   * 
   * @param request - CreatePackageRequest
   * @returns CreatePackageResponse
   */
  async createPackage(projectName: string, request: $_model.CreatePackageRequest): Promise<$_model.CreatePackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPackageWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Creates a MaxCompute project.
   * 
   * @param request - CreateProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProjectResponse
   */
  async createProjectWithOptions(request: $_model.CreateProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProjectResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProjectResponse>(await this.callApi(params, req, runtime), new $_model.CreateProjectResponse({}));
  }

  /**
   * Creates a MaxCompute project.
   * 
   * @param request - CreateProjectRequest
   * @returns CreateProjectResponse
   */
  async createProject(request: $_model.CreateProjectRequest): Promise<$_model.CreateProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createProjectWithOptions(request, headers, runtime);
  }

  /**
   * Creates a quota. When you activate MaxCompute for the first time, you must first create a pay-as-you-go quota. If you create a subscription quota, fees are automatically deducted.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/product/maxcompute/pricing?spm=5176.30275541.J_ZGek9Blx07Hclc3Ddt9dg.2.19502f3dPPfezu&scm=20140722.S_card@@%E4%BA%A7%E5%93%81@@143540.S_new~UND~card.ID_card@@%E4%BA%A7%E5%93%81@@143540-RL_MaxCompute-LOC_2024SPSearchCard-OR_ser-PAR1_213c994b17738148516424527d0d07-V_4-RE_new9-P0_0-P1_0) of MaxCompute.**
   * 
   * @param request - CreateQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateQuotaResponse
   */
  async createQuotaWithOptions(request: $_model.CreateQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      query["chargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.commodityCode)) {
      query["commodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.commodityData)) {
      query["commodityData"] = request.commodityData;
    }

    if (!$dara.isNull(request.partNickName)) {
      query["partNickName"] = request.partNickName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateQuotaResponse>(await this.callApi(params, req, runtime), new $_model.CreateQuotaResponse({}));
  }

  /**
   * Creates a quota. When you activate MaxCompute for the first time, you must first create a pay-as-you-go quota. If you create a subscription quota, fees are automatically deducted.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/product/maxcompute/pricing?spm=5176.30275541.J_ZGek9Blx07Hclc3Ddt9dg.2.19502f3dPPfezu&scm=20140722.S_card@@%E4%BA%A7%E5%93%81@@143540.S_new~UND~card.ID_card@@%E4%BA%A7%E5%93%81@@143540-RL_MaxCompute-LOC_2024SPSearchCard-OR_ser-PAR1_213c994b17738148516424527d0d07-V_4-RE_new9-P0_0-P1_0) of MaxCompute.**
   * 
   * @param request - CreateQuotaRequest
   * @returns CreateQuotaResponse
   */
  async createQuota(request: $_model.CreateQuotaRequest): Promise<$_model.CreateQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Creates a quota plan.
   * 
   * @param request - CreateQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateQuotaPlanResponse
   */
  async createQuotaPlanWithOptions(nickname: string, request: $_model.CreateQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateQuotaPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/plans`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateQuotaPlanResponse({}));
  }

  /**
   * Creates a quota plan.
   * 
   * @param request - CreateQuotaPlanRequest
   * @returns CreateQuotaPlanResponse
   */
  async createQuotaPlan(nickname: string, request: $_model.CreateQuotaPlanRequest): Promise<$_model.CreateQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createQuotaPlanWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Creates a routing rule under a specified sub-quota. The rule name must be unique within the sub-quota.
   * 
   * @param request - CreateQuotaRoutingRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateQuotaRoutingRuleResponse
   */
  async createQuotaRoutingRuleWithOptions(request: $_model.CreateQuotaRoutingRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateQuotaRoutingRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pathType)) {
      query["pathType"] = request.pathType;
    }

    if (!$dara.isNull(request.quotaPath)) {
      query["quotaPath"] = request.quotaPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateQuotaRoutingRule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotaRoutingRules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateQuotaRoutingRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateQuotaRoutingRuleResponse({}));
  }

  /**
   * Creates a routing rule under a specified sub-quota. The rule name must be unique within the sub-quota.
   * 
   * @param request - CreateQuotaRoutingRuleRequest
   * @returns CreateQuotaRoutingRuleResponse
   */
  async createQuotaRoutingRule(request: $_model.CreateQuotaRoutingRuleRequest): Promise<$_model.CreateQuotaRoutingRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createQuotaRoutingRuleWithOptions(request, headers, runtime);
  }

  /**
   * Creates a project-level role in MaxCompute.
   * 
   * @param request - CreateRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRoleResponse
   */
  async createRoleWithOptions(projectName: string, request: $_model.CreateRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRoleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRoleResponse>(await this.callApi(params, req, runtime), new $_model.CreateRoleResponse({}));
  }

  /**
   * Creates a project-level role in MaxCompute.
   * 
   * @param request - CreateRoleRequest
   * @returns CreateRoleResponse
   */
  async createRole(projectName: string, request: $_model.CreateRoleRequest): Promise<$_model.CreateRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createRoleWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Creates a schema in a specified MaxCompute project. You can add a comment to the schema.
   * 
   * @param request - CreateSchemaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSchemaResponse
   */
  async createSchemaWithOptions(projectName: string, schemaName: string, request: $_model.CreateSchemaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSchemaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      query["comment"] = request.comment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSchema",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/schemas/${$dara.URL.percentEncode(schemaName)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSchemaResponse>(await this.callApi(params, req, runtime), new $_model.CreateSchemaResponse({}));
  }

  /**
   * Creates a schema in a specified MaxCompute project. You can add a comment to the schema.
   * 
   * @param request - CreateSchemaRequest
   * @returns CreateSchemaResponse
   */
  async createSchema(projectName: string, schemaName: string, request: $_model.CreateSchemaRequest): Promise<$_model.CreateSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSchemaWithOptions(projectName, schemaName, request, headers, runtime);
  }

  /**
   * Creates a Spark session asynchronously in a specified MaxCompute project. The service binds a specified Livy server based on the request or matches an available server from the pool. Call GetSparkSession with the returned ticketId to query the result.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/product/maxcompute/pricing?spm=5176.30275541.J_ZGek9Blx07Hclc3Ddt9dg.2.19502f3dPPfezu&scm=20140722.S_card@@%E4%BA%A7%E5%93%81@@143540.S_new~UND~card.ID_card@@%E4%BA%A7%E5%93%81@@143540-RL_MaxCompute-LOC_2024SPSearchCard-OR_ser-PAR1_213c994b17738148516424527d0d07-V_4-RE_new9-P0_0-P1_0) of MaxCompute before you use this operation.**
   * 
   * @param request - CreateSparkSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSparkSessionResponse
   */
  async createSparkSessionWithOptions(request: $_model.CreateSparkSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSparkSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.livyConfig)) {
      body["livyConfig"] = request.livyConfig;
    }

    if (!$dara.isNull(request.livyName)) {
      body["livyName"] = request.livyName;
    }

    if (!$dara.isNull(request.projectName)) {
      body["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.quotaNickName)) {
      body["quotaNickName"] = request.quotaNickName;
    }

    if (!$dara.isNull(request.sparkConfig)) {
      body["sparkConfig"] = request.sparkConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSparkSession",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/sparksessions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSparkSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSparkSessionResponse({}));
  }

  /**
   * Creates a Spark session asynchronously in a specified MaxCompute project. The service binds a specified Livy server based on the request or matches an available server from the pool. Call GetSparkSession with the returned ticketId to query the result.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/product/maxcompute/pricing?spm=5176.30275541.J_ZGek9Blx07Hclc3Ddt9dg.2.19502f3dPPfezu&scm=20140722.S_card@@%E4%BA%A7%E5%93%81@@143540.S_new~UND~card.ID_card@@%E4%BA%A7%E5%93%81@@143540-RL_MaxCompute-LOC_2024SPSearchCard-OR_ser-PAR1_213c994b17738148516424527d0d07-V_4-RE_new9-P0_0-P1_0) of MaxCompute before you use this operation.**
   * 
   * @param request - CreateSparkSessionRequest
   * @returns CreateSparkSessionResponse
   */
  async createSparkSession(request: $_model.CreateSparkSessionRequest): Promise<$_model.CreateSparkSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSparkSessionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a role in a specified MaxCompute tenant and optionally attaches a policy to the role.
   * 
   * @param request - CreateTenantRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTenantRoleResponse
   */
  async createTenantRoleWithOptions(request: $_model.CreateTenantRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTenantRoleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTenantRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/roles/`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTenantRoleResponse>(await this.callApi(params, req, runtime), new $_model.CreateTenantRoleResponse({}));
  }

  /**
   * Creates a role in a specified MaxCompute tenant and optionally attaches a policy to the role.
   * 
   * @param request - CreateTenantRoleRequest
   * @returns CreateTenantRoleResponse
   */
  async createTenantRole(request: $_model.CreateTenantRoleRequest): Promise<$_model.CreateTenantRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTenantRoleWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a MaxCompute compute quota plan.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteComputeQuotaPlanResponse
   */
  async deleteComputeQuotaPlanWithOptions(nickname: string, planName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteComputeQuotaPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan/${$dara.URL.percentEncode(planName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteComputeQuotaPlanResponse({}));
  }

  /**
   * Deletes a MaxCompute compute quota plan.
   * @returns DeleteComputeQuotaPlanResponse
   */
  async deleteComputeQuotaPlan(nickname: string, planName: string): Promise<$_model.DeleteComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteComputeQuotaPlanWithOptions(nickname, planName, headers, runtime);
  }

  /**
   * Deletes the cross-region replication task for a specified MaxCompute project. The call still returns a success response if the project does not have a replication task.
   * 
   * @param request - DeleteCrossRegionReplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCrossRegionReplicationResponse
   */
  async deleteCrossRegionReplicationWithOptions(projectName: string, request: $_model.DeleteCrossRegionReplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCrossRegionReplicationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCrossRegionReplication",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications/${$dara.URL.percentEncode(projectName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCrossRegionReplicationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCrossRegionReplicationResponse({}));
  }

  /**
   * Deletes the cross-region replication task for a specified MaxCompute project. The call still returns a success response if the project does not have a replication task.
   * 
   * @param request - DeleteCrossRegionReplicationRequest
   * @returns DeleteCrossRegionReplicationResponse
   */
  async deleteCrossRegionReplication(projectName: string, request: $_model.DeleteCrossRegionReplicationRequest): Promise<$_model.DeleteCrossRegionReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCrossRegionReplicationWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Disables zone-disaster recovery for a specified MaxCompute project. If the project passes the tenant ownership check and has no disaster recovery configuration, the API operation returns a success response directly. If disaster recovery is being initialized, wait until the initialization is complete before calling this operation. After the API operation returns a success response, background cleanup may still be in progress.
   * 
   * @param request - DeleteDisasterRecoveryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDisasterRecoveryResponse
   */
  async deleteDisasterRecoveryWithOptions(projectName: string, request: $_model.DeleteDisasterRecoveryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDisasterRecoveryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDisasterRecovery",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries/${$dara.URL.percentEncode(projectName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDisasterRecoveryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDisasterRecoveryResponse({}));
  }

  /**
   * Disables zone-disaster recovery for a specified MaxCompute project. If the project passes the tenant ownership check and has no disaster recovery configuration, the API operation returns a success response directly. If disaster recovery is being initialized, wait until the initialization is complete before calling this operation. After the API operation returns a success response, background cleanup may still be in progress.
   * 
   * @param request - DeleteDisasterRecoveryRequest
   * @returns DeleteDisasterRecoveryResponse
   */
  async deleteDisasterRecovery(projectName: string, request: $_model.DeleteDisasterRecoveryRequest): Promise<$_model.DeleteDisasterRecoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDisasterRecoveryWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Deletes Livy server records that are in the Terminated or Failed state. For a running server, call UpdateLivyServer to stop the server first, and then delete the record after you confirm that the state is Terminated.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups for Data Transmission Service and elastic reserved compute resources.
   * 
   * @param request - DeleteLivyServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLivyServerResponse
   */
  async deleteLivyServerWithOptions(livyServerName: string, request: $_model.DeleteLivyServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLivyServerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLivyServer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/${$dara.URL.percentEncode(livyServerName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLivyServerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLivyServerResponse({}));
  }

  /**
   * Deletes Livy server records that are in the Terminated or Failed state. For a running server, call UpdateLivyServer to stop the server first, and then delete the record after you confirm that the state is Terminated.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups for Data Transmission Service and elastic reserved compute resources.
   * 
   * @param request - DeleteLivyServerRequest
   * @returns DeleteLivyServerResponse
   */
  async deleteLivyServer(livyServerName: string, request: $_model.DeleteLivyServerRequest): Promise<$_model.DeleteLivyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteLivyServerWithOptions(livyServerName, request, headers, runtime);
  }

  /**
   * Deletes a materialized view from a specified project and schema, and removes the corresponding creation record.
   * 
   * @param request - DeleteMaterializedViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMaterializedViewResponse
   */
  async deleteMaterializedViewWithOptions(projectName: string, name: string, request: $_model.DeleteMaterializedViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMaterializedViewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMaterializedView",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViews/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMaterializedViewResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMaterializedViewResponse({}));
  }

  /**
   * Deletes a materialized view from a specified project and schema, and removes the corresponding creation record.
   * 
   * @param request - DeleteMaterializedViewRequest
   * @returns DeleteMaterializedViewResponse
   */
  async deleteMaterializedView(projectName: string, name: string, request: $_model.DeleteMaterializedViewRequest): Promise<$_model.DeleteMaterializedViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMaterializedViewWithOptions(projectName, name, request, headers, runtime);
  }

  /**
   * Deletes an MMA data source, including its migration plans and metadata.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMmsDataSourceResponse
   */
  async deleteMmsDataSourceWithOptions(sourceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMmsDataSourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMmsDataSource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMmsDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMmsDataSourceResponse({}));
  }

  /**
   * Deletes an MMA data source, including its migration plans and metadata.
   * @returns DeleteMmsDataSourceResponse
   */
  async deleteMmsDataSource(sourceId: string): Promise<$_model.DeleteMmsDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMmsDataSourceWithOptions(sourceId, headers, runtime);
  }

  /**
   * Deletes an MMA data migration plan.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMmsJobResponse
   */
  async deleteMmsJobWithOptions(sourceId: string, jobId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMmsJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs/${$dara.URL.percentEncode(jobId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMmsJobResponse({}));
  }

  /**
   * Deletes an MMA data migration plan.
   * @returns DeleteMmsJobResponse
   */
  async deleteMmsJob(sourceId: string, jobId: string): Promise<$_model.DeleteMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMmsJobWithOptions(sourceId, jobId, headers, runtime);
  }

  /**
   * Deletes a scheduled task.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMmsTimerResponse
   */
  async deleteMmsTimerWithOptions(sourceId: string, timerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMmsTimerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMmsTimer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers/${$dara.URL.percentEncode(timerId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMmsTimerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMmsTimerResponse({}));
  }

  /**
   * Deletes a scheduled task.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission.
   * @returns DeleteMmsTimerResponse
   */
  async deleteMmsTimer(sourceId: string, timerId: string): Promise<$_model.DeleteMmsTimerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMmsTimerWithOptions(sourceId, timerId, headers, runtime);
  }

  /**
   * Deletes a MaxCompute project. This operation is irreversible. Use caution when calling this API.
   * 
   * @param request - DeleteProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProjectResponse
   */
  async deleteProjectWithOptions(projectName: string, request: $_model.DeleteProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isLogical)) {
      query["isLogical"] = request.isLogical;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProjectResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProjectResponse({}));
  }

  /**
   * Deletes a MaxCompute project. This operation is irreversible. Use caution when calling this API.
   * 
   * @param request - DeleteProjectRequest
   * @returns DeleteProjectResponse
   */
  async deleteProject(projectName: string, request: $_model.DeleteProjectRequest): Promise<$_model.DeleteProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Deletes a quota plan.
   * 
   * @param request - DeleteQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQuotaPlanResponse
   */
  async deleteQuotaPlanWithOptions(nickname: string, planName: string, request: $_model.DeleteQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQuotaPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/plans/${$dara.URL.percentEncode(planName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQuotaPlanResponse({}));
  }

  /**
   * Deletes a quota plan.
   * 
   * @param request - DeleteQuotaPlanRequest
   * @returns DeleteQuotaPlanResponse
   */
  async deleteQuotaPlan(nickname: string, planName: string, request: $_model.DeleteQuotaPlanRequest): Promise<$_model.DeleteQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteQuotaPlanWithOptions(nickname, planName, request, headers, runtime);
  }

  /**
   * Deletes a project-level role in MaxCompute.
   * 
   * @param request - DeleteRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRoleResponse
   */
  async deleteRoleWithOptions(projectName: string, roleName: string, request: $_model.DeleteRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRoleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRoleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRoleResponse({}));
  }

  /**
   * Deletes a project-level role in MaxCompute.
   * 
   * @param request - DeleteRoleRequest
   * @returns DeleteRoleResponse
   */
  async deleteRole(projectName: string, roleName: string, request: $_model.DeleteRoleRequest): Promise<$_model.DeleteRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteRoleWithOptions(projectName, roleName, request, headers, runtime);
  }

  /**
   * Deletes a schema in a specified MaxCompute project. The project name and schema name are used to locate the resource.
   * 
   * @param request - DeleteSchemaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSchemaResponse
   */
  async deleteSchemaWithOptions(projectName: string, schemaName: string, request: $_model.DeleteSchemaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSchemaResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSchema",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/schemas/${$dara.URL.percentEncode(schemaName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSchemaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSchemaResponse({}));
  }

  /**
   * Deletes a schema in a specified MaxCompute project. The project name and schema name are used to locate the resource.
   * 
   * @param request - DeleteSchemaRequest
   * @returns DeleteSchemaResponse
   */
  async deleteSchema(projectName: string, schemaName: string, request: $_model.DeleteSchemaRequest): Promise<$_model.DeleteSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSchemaWithOptions(projectName, schemaName, request, headers, runtime);
  }

  /**
   * Queries the list of MaxCompute regions to retrieve region IDs, display names, and endpoints. The response varies based on the account used to invoke the API and the requested language.
   * 
   * @param request - DescribeRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/spi/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the list of MaxCompute regions to retrieve region IDs, display names, and endpoints. The response varies based on the account used to invoke the API and the requested language.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRegionsWithOptions(request, headers, runtime);
  }

  /**
   * Checks whether the account that initiates the current call already has an instance of the specified commodity in the current region based on the commodity code.
   * 
   * @param request - ExistLxResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExistLxResourcesResponse
   */
  async existLxResourcesWithOptions(commodityCode: string, request: $_model.ExistLxResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExistLxResourcesResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ExistLxResources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/lxResources/${$dara.URL.percentEncode(commodityCode)}/exist`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExistLxResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ExistLxResourcesResponse({}));
  }

  /**
   * Checks whether the account that initiates the current call already has an instance of the specified commodity in the current region based on the commodity code.
   * 
   * @param request - ExistLxResourcesRequest
   * @returns ExistLxResourcesResponse
   */
  async existLxResources(commodityCode: string, request: $_model.ExistLxResourcesRequest): Promise<$_model.ExistLxResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.existLxResourcesWithOptions(commodityCode, request, headers, runtime);
  }

  /**
   * Checks whether the current caller identity has the ACL permissions for a specified operation on a group of objects of the same type in a specified project. Returns the check result for each object.
   * 
   * @param request - GetAclAuthInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAclAuthInfoResponse
   */
  async getAclAuthInfoWithOptions(projectName: string, request: $_model.GetAclAuthInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAclAuthInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.actionType)) {
      query["actionType"] = request.actionType;
    }

    if (!$dara.isNull(request.objectType)) {
      query["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAclAuthInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/auth`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAclAuthInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetAclAuthInfoResponse({}));
  }

  /**
   * Checks whether the current caller identity has the ACL permissions for a specified operation on a group of objects of the same type in a specified project. Returns the check result for each object.
   * 
   * @param request - GetAclAuthInfoRequest
   * @returns GetAclAuthInfoResponse
   */
  async getAclAuthInfo(projectName: string, request: $_model.GetAclAuthInfoRequest): Promise<$_model.GetAclAuthInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAclAuthInfoWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the estimated benefits of auto-clustering for the current tenant in the current region, summarizing the number of benefiting jobs and the estimated volume of saved shuffle data by analysis batch.
   * 
   * @param request - GetAutoClusterEstimatedUtilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterEstimatedUtilityResponse
   */
  async getAutoClusterEstimatedUtilityWithOptions(request: $_model.GetAutoClusterEstimatedUtilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterEstimatedUtilityResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterEstimatedUtility",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/autoCluster/estimatedUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterEstimatedUtilityResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterEstimatedUtilityResponse({}));
  }

  /**
   * Queries the estimated benefits of auto-clustering for the current tenant in the current region, summarizing the number of benefiting jobs and the estimated volume of saved shuffle data by analysis batch.
   * 
   * @param request - GetAutoClusterEstimatedUtilityRequest
   * @returns GetAutoClusterEstimatedUtilityResponse
   */
  async getAutoClusterEstimatedUtility(request: $_model.GetAutoClusterEstimatedUtilityRequest): Promise<$_model.GetAutoClusterEstimatedUtilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterEstimatedUtilityWithOptions(request, headers, runtime);
  }

  /**
   * Queries the number of optimizable jobs and the estimated volume of saved shuffle data for a project in a specified analysis batch. You can filter the results by schema and table.
   * 
   * @param request - GetAutoClusterEstimatedUtilityByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterEstimatedUtilityByProjectResponse
   */
  async getAutoClusterEstimatedUtilityByProjectWithOptions(project: string, request: $_model.GetAutoClusterEstimatedUtilityByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterEstimatedUtilityByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterEstimatedUtilityByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/autoCluster/estimatedUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterEstimatedUtilityByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterEstimatedUtilityByProjectResponse({}));
  }

  /**
   * Queries the number of optimizable jobs and the estimated volume of saved shuffle data for a project in a specified analysis batch. You can filter the results by schema and table.
   * 
   * @param request - GetAutoClusterEstimatedUtilityByProjectRequest
   * @returns GetAutoClusterEstimatedUtilityByProjectResponse
   */
  async getAutoClusterEstimatedUtilityByProject(project: string, request: $_model.GetAutoClusterEstimatedUtilityByProjectRequest): Promise<$_model.GetAutoClusterEstimatedUtilityByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterEstimatedUtilityByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Queries the current clustering configuration and actual benefits of a table, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. Returns the current configuration of the table even if no benefit records exist.
   * 
   * @param request - GetAutoClusterInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterInfoResponse
   */
  async getAutoClusterInfoWithOptions(project: string, table: string, request: $_model.GetAutoClusterInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/autoCluster/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterInfoResponse({}));
  }

  /**
   * Queries the current clustering configuration and actual benefits of a table, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. Returns the current configuration of the table even if no benefit records exist.
   * 
   * @param request - GetAutoClusterInfoRequest
   * @returns GetAutoClusterInfoResponse
   */
  async getAutoClusterInfo(project: string, table: string, request: $_model.GetAutoClusterInfoRequest): Promise<$_model.GetAutoClusterInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterInfoWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Queries the current clustering configuration, recommended configuration, and estimated shuffle benefits of a specified table. You can view the corresponding table modification SQL statement when a recommendation is available.
   * 
   * @param request - GetAutoClusterSuggestionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterSuggestionResponse
   */
  async getAutoClusterSuggestionWithOptions(project: string, table: string, request: $_model.GetAutoClusterSuggestionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterSuggestionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterSuggestion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/autoCluster/suggestion`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterSuggestionResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterSuggestionResponse({}));
  }

  /**
   * Queries the current clustering configuration, recommended configuration, and estimated shuffle benefits of a specified table. You can view the corresponding table modification SQL statement when a recommendation is available.
   * 
   * @param request - GetAutoClusterSuggestionRequest
   * @returns GetAutoClusterSuggestionResponse
   */
  async getAutoClusterSuggestion(project: string, table: string, request: $_model.GetAutoClusterSuggestionRequest): Promise<$_model.GetAutoClusterSuggestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterSuggestionWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Summarizes the actual benefits of clustering for the current tenant in the current region, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. Retrieves the benefits for the last day or the cumulative benefits since clustering was applied.
   * 
   * @param request - GetAutoClusterUtilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterUtilityResponse
   */
  async getAutoClusterUtilityWithOptions(request: $_model.GetAutoClusterUtilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterUtilityResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterUtility",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/autoCluster/utility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterUtilityResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterUtilityResponse({}));
  }

  /**
   * Summarizes the actual benefits of clustering for the current tenant in the current region, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. Retrieves the benefits for the last day or the cumulative benefits since clustering was applied.
   * 
   * @param request - GetAutoClusterUtilityRequest
   * @returns GetAutoClusterUtilityResponse
   */
  async getAutoClusterUtility(request: $_model.GetAutoClusterUtilityRequest): Promise<$_model.GetAutoClusterUtilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterUtilityWithOptions(request, headers, runtime);
  }

  /**
   * Summarizes the actual benefits of auto-clustering for a project, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. You can filter the results by schema and table.
   * 
   * @param request - GetAutoClusterUtilityByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoClusterUtilityByProjectResponse
   */
  async getAutoClusterUtilityByProjectWithOptions(project: string, request: $_model.GetAutoClusterUtilityByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoClusterUtilityByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoClusterUtilityByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/autoCluster/utility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoClusterUtilityByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoClusterUtilityByProjectResponse({}));
  }

  /**
   * Summarizes the actual benefits of auto-clustering for a project, including the number of benefited jobs, saved compute unit (CU) hours, and shuffle data volume. You can filter the results by schema and table.
   * 
   * @param request - GetAutoClusterUtilityByProjectRequest
   * @returns GetAutoClusterUtilityByProjectResponse
   */
  async getAutoClusterUtilityByProject(project: string, request: $_model.GetAutoClusterUtilityByProjectRequest): Promise<$_model.GetAutoClusterUtilityByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoClusterUtilityByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Queries the latest statistics information of an automatic materialized view in a specified project, including the definition, storage size, and row count.
   * 
   * @param request - GetAutoMvDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoMvDetailResponse
   */
  async getAutoMvDetailWithOptions(project: string, name: string, request: $_model.GetAutoMvDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoMvDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoMvDetail",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(project)}/autoMv/${$dara.URL.percentEncode(name)}/detail`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoMvDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoMvDetailResponse({}));
  }

  /**
   * Queries the latest statistics information of an automatic materialized view in a specified project, including the definition, storage size, and row count.
   * 
   * @param request - GetAutoMvDetailRequest
   * @returns GetAutoMvDetailResponse
   */
  async getAutoMvDetail(project: string, name: string, request: $_model.GetAutoMvDetailRequest): Promise<$_model.GetAutoMvDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoMvDetailWithOptions(project, name, request, headers, runtime);
  }

  /**
   * Summarizes the benefits and average storage usage of automatic materialized views for the current tenant within a specified date range.
   * 
   * @param request - GetAutoMvUtilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoMvUtilityResponse
   */
  async getAutoMvUtilityWithOptions(request: $_model.GetAutoMvUtilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoMvUtilityResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoMvUtility",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/autoMv/utility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoMvUtilityResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoMvUtilityResponse({}));
  }

  /**
   * Summarizes the benefits and average storage usage of automatic materialized views for the current tenant within a specified date range.
   * 
   * @param request - GetAutoMvUtilityRequest
   * @returns GetAutoMvUtilityResponse
   */
  async getAutoMvUtility(request: $_model.GetAutoMvUtilityRequest): Promise<$_model.GetAutoMvUtilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoMvUtilityWithOptions(request, headers, runtime);
  }

  /**
   * Summarizes the benefits and average storage usage of automatic materialized views for a specified project within a specified date range.
   * 
   * @param request - GetAutoMvUtilityByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoMvUtilityByProjectResponse
   */
  async getAutoMvUtilityByProjectWithOptions(project: string, request: $_model.GetAutoMvUtilityByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoMvUtilityByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoMvUtilityByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(project)}/autoMv/utility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoMvUtilityByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoMvUtilityByProjectResponse({}));
  }

  /**
   * Summarizes the benefits and average storage usage of automatic materialized views for a specified project within a specified date range.
   * 
   * @param request - GetAutoMvUtilityByProjectRequest
   * @returns GetAutoMvUtilityByProjectResponse
   */
  async getAutoMvUtilityByProject(project: string, request: $_model.GetAutoMvUtilityByProjectRequest): Promise<$_model.GetAutoMvUtilityByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoMvUtilityByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Queries the daily statistics of automatic materialized view metrics for the current tenant within a specified date range. You can view daily or cumulative values.
   * 
   * @param request - GetAutoMvUtilityTrendRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoMvUtilityTrendResponse
   */
  async getAutoMvUtilityTrendWithOptions(request: $_model.GetAutoMvUtilityTrendRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoMvUtilityTrendResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.isAccumulate)) {
      query["isAccumulate"] = request.isAccumulate;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoMvUtilityTrend",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/autoMv/trend`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoMvUtilityTrendResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoMvUtilityTrendResponse({}));
  }

  /**
   * Queries the daily statistics of automatic materialized view metrics for the current tenant within a specified date range. You can view daily or cumulative values.
   * 
   * @param request - GetAutoMvUtilityTrendRequest
   * @returns GetAutoMvUtilityTrendResponse
   */
  async getAutoMvUtilityTrend(request: $_model.GetAutoMvUtilityTrendRequest): Promise<$_model.GetAutoMvUtilityTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoMvUtilityTrendWithOptions(request, headers, runtime);
  }

  /**
   * Queries the daily automatic materialized view metrics for a specified project within a specified date range, supporting both daily and cumulative values.
   * 
   * @param request - GetAutoMvUtilityTrendByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoMvUtilityTrendByProjectResponse
   */
  async getAutoMvUtilityTrendByProjectWithOptions(project: string, request: $_model.GetAutoMvUtilityTrendByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoMvUtilityTrendByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.isAccumulate)) {
      query["isAccumulate"] = request.isAccumulate;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoMvUtilityTrendByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(project)}/autoMv/trend`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoMvUtilityTrendByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoMvUtilityTrendByProjectResponse({}));
  }

  /**
   * Queries the daily automatic materialized view metrics for a specified project within a specified date range, supporting both daily and cumulative values.
   * 
   * @param request - GetAutoMvUtilityTrendByProjectRequest
   * @returns GetAutoMvUtilityTrendByProjectResponse
   */
  async getAutoMvUtilityTrendByProject(project: string, request: $_model.GetAutoMvUtilityTrendByProjectRequest): Promise<$_model.GetAutoMvUtilityTrendByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAutoMvUtilityTrendByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Retrieves the active compute quota plan.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetComputeEffectivePlanResponse
   */
  async getComputeEffectivePlanWithOptions(nickname: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetComputeEffectivePlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetComputeEffectivePlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeEffectivePlan/`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetComputeEffectivePlanResponse>(await this.callApi(params, req, runtime), new $_model.GetComputeEffectivePlanResponse({}));
  }

  /**
   * Retrieves the active compute quota plan.
   * @returns GetComputeEffectivePlanResponse
   */
  async getComputeEffectivePlan(nickname: string): Promise<$_model.GetComputeEffectivePlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getComputeEffectivePlanWithOptions(nickname, headers, runtime);
  }

  /**
   * Queries the details of a single compute quota plan.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetComputeQuotaPlanResponse
   */
  async getComputeQuotaPlanWithOptions(nickname: string, planName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetComputeQuotaPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan/${$dara.URL.percentEncode(planName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.GetComputeQuotaPlanResponse({}));
  }

  /**
   * Queries the details of a single compute quota plan.
   * @returns GetComputeQuotaPlanResponse
   */
  async getComputeQuotaPlan(nickname: string, planName: string): Promise<$_model.GetComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getComputeQuotaPlanWithOptions(nickname, planName, headers, runtime);
  }

  /**
   * Displays the time-specific configuration of compute quota.
   * 
   * @param request - GetComputeQuotaScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetComputeQuotaScheduleResponse
   */
  async getComputeQuotaScheduleWithOptions(nickname: string, request: $_model.GetComputeQuotaScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetComputeQuotaScheduleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayTimezone)) {
      query["displayTimezone"] = request.displayTimezone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetComputeQuotaSchedule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaSchedule`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetComputeQuotaScheduleResponse>(await this.callApi(params, req, runtime), new $_model.GetComputeQuotaScheduleResponse({}));
  }

  /**
   * Displays the time-specific configuration of compute quota.
   * 
   * @param request - GetComputeQuotaScheduleRequest
   * @returns GetComputeQuotaScheduleResponse
   */
  async getComputeQuotaSchedule(nickname: string, request: $_model.GetComputeQuotaScheduleRequest): Promise<$_model.GetComputeQuotaScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getComputeQuotaScheduleWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries the message history of a specified session by using paging, including reply content, execution process blocks, timelines, workflow plans, and execution results, and optionally refreshes the status of analysis runs.
   * 
   * @param request - GetConversationMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConversationMessagesResponse
   */
  async getConversationMessagesWithOptions(conversationId: string, request: $_model.GetConversationMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConversationMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.refreshRuns)) {
      query["refreshRuns"] = request.refreshRuns;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConversationMessages",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/conversations/${$dara.URL.percentEncode(conversationId)}/messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConversationMessagesResponse>(await this.callApi(params, req, runtime), new $_model.GetConversationMessagesResponse({}));
  }

  /**
   * Queries the message history of a specified session by using paging, including reply content, execution process blocks, timelines, workflow plans, and execution results, and optionally refreshes the status of analysis runs.
   * 
   * @param request - GetConversationMessagesRequest
   * @returns GetConversationMessagesResponse
   */
  async getConversationMessages(conversationId: string, request: $_model.GetConversationMessagesRequest): Promise<$_model.GetConversationMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConversationMessagesWithOptions(conversationId, request, headers, runtime);
  }

  /**
   * Queries the daily cross-region replication trends of a specified MaxCompute project. This operation retrieves the data volume of the source project, the volume of replicated data, and the daily replication traffic. You must specify the backup region, start date, and end date. If no matching replication tasks are found, an empty list is returned.
   * 
   * @param request - GetCrossRegionReplicationTrendsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCrossRegionReplicationTrendsResponse
   */
  async getCrossRegionReplicationTrendsWithOptions(projectName: string, request: $_model.GetCrossRegionReplicationTrendsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCrossRegionReplicationTrendsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backupRegion)) {
      query["backupRegion"] = request.backupRegion;
    }

    if (!$dara.isNull(request.endDate)) {
      query["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCrossRegionReplicationTrends",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications/${$dara.URL.percentEncode(projectName)}/repTrends`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCrossRegionReplicationTrendsResponse>(await this.callApi(params, req, runtime), new $_model.GetCrossRegionReplicationTrendsResponse({}));
  }

  /**
   * Queries the daily cross-region replication trends of a specified MaxCompute project. This operation retrieves the data volume of the source project, the volume of replicated data, and the daily replication traffic. You must specify the backup region, start date, and end date. If no matching replication tasks are found, an empty list is returned.
   * 
   * @param request - GetCrossRegionReplicationTrendsRequest
   * @returns GetCrossRegionReplicationTrendsResponse
   */
  async getCrossRegionReplicationTrends(projectName: string, request: $_model.GetCrossRegionReplicationTrendsRequest): Promise<$_model.GetCrossRegionReplicationTrendsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCrossRegionReplicationTrendsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Retrieves the number of diagnostic tasks.
   * 
   * @param request - GetDiagnosisCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDiagnosisCountResponse
   */
  async getDiagnosisCountWithOptions(request: $_model.GetDiagnosisCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDiagnosisCountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDiagnosisCount",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobinsight/count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDiagnosisCountResponse>(await this.callApi(params, req, runtime), new $_model.GetDiagnosisCountResponse({}));
  }

  /**
   * Retrieves the number of diagnostic tasks.
   * 
   * @param request - GetDiagnosisCountRequest
   * @returns GetDiagnosisCountResponse
   */
  async getDiagnosisCount(request: $_model.GetDiagnosisCountRequest): Promise<$_model.GetDiagnosisCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDiagnosisCountWithOptions(request, headers, runtime);
  }

  /**
   * Queries the zone-disaster recovery details of a specified MaxCompute project, including the storage disaster recovery status of the project, the storage and compute disaster recovery status of each zone, and the disaster recovery creation time. If the project has no disaster recovery registration records, the data field is empty.
   * 
   * @param request - GetDisasterRecoveryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDisasterRecoveryResponse
   */
  async getDisasterRecoveryWithOptions(projectName: string, request: $_model.GetDisasterRecoveryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDisasterRecoveryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDisasterRecovery",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries/${$dara.URL.percentEncode(projectName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDisasterRecoveryResponse>(await this.callApi(params, req, runtime), new $_model.GetDisasterRecoveryResponse({}));
  }

  /**
   * Queries the zone-disaster recovery details of a specified MaxCompute project, including the storage disaster recovery status of the project, the storage and compute disaster recovery status of each zone, and the disaster recovery creation time. If the project has no disaster recovery registration records, the data field is empty.
   * 
   * @param request - GetDisasterRecoveryRequest
   * @returns GetDisasterRecoveryResponse
   */
  async getDisasterRecovery(projectName: string, request: $_model.GetDisasterRecoveryRequest): Promise<$_model.GetDisasterRecoveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDisasterRecoveryWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the planned and actual resource usage of Elastic Compute Service (ECS) quotas for the tenant and region of the current call. You can aggregate CPU and memory metrics by average or maximum value. The maximum query time range is 7 days.
   * 
   * @param request - GetEcsQuotaUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEcsQuotaUsageResponse
   */
  async getEcsQuotaUsageWithOptions(nickname: string, request: $_model.GetEcsQuotaUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEcsQuotaUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aggMethod)) {
      query["aggMethod"] = request.aggMethod;
    }

    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.subQuotaNickname)) {
      query["subQuotaNickname"] = request.subQuotaNickname;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEcsQuotaUsage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/ecs/${$dara.URL.percentEncode(nickname)}/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEcsQuotaUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetEcsQuotaUsageResponse({}));
  }

  /**
   * Queries the planned and actual resource usage of Elastic Compute Service (ECS) quotas for the tenant and region of the current call. You can aggregate CPU and memory metrics by average or maximum value. The maximum query time range is 7 days.
   * 
   * @param request - GetEcsQuotaUsageRequest
   * @returns GetEcsQuotaUsageResponse
   */
  async getEcsQuotaUsage(nickname: string, request: $_model.GetEcsQuotaUsageRequest): Promise<$_model.GetEcsQuotaUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEcsQuotaUsageWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries the active plan for a specified MaxCompute quota and returns the plan name and quota group configurations. The result includes sub-quota configurations if sub-quotas exist.
   * 
   * @param request - GetEffectivePlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEffectivePlanResponse
   */
  async getEffectivePlanWithOptions(nickname: string, request: $_model.GetEffectivePlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEffectivePlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEffectivePlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/effectivePlan/`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEffectivePlanResponse>(await this.callApi(params, req, runtime), new $_model.GetEffectivePlanResponse({}));
  }

  /**
   * Queries the active plan for a specified MaxCompute quota and returns the plan name and quota group configurations. The result includes sub-quota configurations if sub-quotas exist.
   * 
   * @param request - GetEffectivePlanRequest
   * @returns GetEffectivePlanResponse
   */
  async getEffectivePlan(nickname: string, request: $_model.GetEffectivePlanRequest): Promise<$_model.GetEffectivePlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEffectivePlanWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Retrieves the fault information of a job.
   * 
   * @param tmpReq - GetErrorMsgRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetErrorMsgResponse
   */
  async getErrorMsgWithOptions(project: string, instance: string, tmpReq: $_model.GetErrorMsgRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetErrorMsgResponse> {
    tmpReq.validate();
    let request = new $_model.GetErrorMsgShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetErrorMsg",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/errorMsg`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetErrorMsgResponse>(await this.callApi(params, req, runtime), new $_model.GetErrorMsgResponse({}));
  }

  /**
   * Retrieves the fault information of a job.
   * 
   * @param request - GetErrorMsgRequest
   * @returns GetErrorMsgResponse
   */
  async getErrorMsg(project: string, instance: string, request: $_model.GetErrorMsgRequest): Promise<$_model.GetErrorMsgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getErrorMsgWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Returns a deduplicated list of regions where the current account has MaxCompute user resources. The list can be filtered by billing method and region.
   * 
   * @param request - GetExistUserResourceRegionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExistUserResourceRegionResponse
   */
  async getExistUserResourceRegionWithOptions(request: $_model.GetExistUserResourceRegionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetExistUserResourceRegionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingMethod)) {
      query["billingMethod"] = request.billingMethod;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExistUserResourceRegion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/userResources/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExistUserResourceRegionResponse>(await this.callApi(params, req, runtime), new $_model.GetExistUserResourceRegionResponse({}));
  }

  /**
   * Returns a deduplicated list of regions where the current account has MaxCompute user resources. The list can be filtered by billing method and region.
   * 
   * @param request - GetExistUserResourceRegionRequest
   * @returns GetExistUserResourceRegionResponse
   */
  async getExistUserResourceRegion(request: $_model.GetExistUserResourceRegionRequest): Promise<$_model.GetExistUserResourceRegionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getExistUserResourceRegionWithOptions(request, headers, runtime);
  }

  /**
   * Queries the metadata of a function based on the project, schema, and function name, including the implementation class, referenced resources, owner, and creation time.
   * 
   * @param request - GetFunctionInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFunctionInfoResponse
   */
  async getFunctionInfoWithOptions(projectName: string, functionName: string, request: $_model.GetFunctionInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetFunctionInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFunctionInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/functions/${$dara.URL.percentEncode(functionName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFunctionInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetFunctionInfoResponse({}));
  }

  /**
   * Queries the metadata of a function based on the project, schema, and function name, including the implementation class, referenced resources, owner, and creation time.
   * 
   * @param request - GetFunctionInfoRequest
   * @returns GetFunctionInfoResponse
   */
  async getFunctionInfo(projectName: string, functionName: string, request: $_model.GetFunctionInfoRequest): Promise<$_model.GetFunctionInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getFunctionInfoWithOptions(projectName, functionName, request, headers, runtime);
  }

  /**
   * Queries the Fuxi Sensor data of a specified job instance by log ID and time range.
   * 
   * @param tmpReq - GetFuxiSensorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFuxiSensorResponse
   */
  async getFuxiSensorWithOptions(project: string, instance: string, tmpReq: $_model.GetFuxiSensorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetFuxiSensorResponse> {
    tmpReq.validate();
    let request = new $_model.GetFuxiSensorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFuxiSensor",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/fuxisensor`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFuxiSensorResponse>(await this.callApi(params, req, runtime), new $_model.GetFuxiSensorResponse({}));
  }

  /**
   * Queries the Fuxi Sensor data of a specified job instance by log ID and time range.
   * 
   * @param request - GetFuxiSensorRequest
   * @returns GetFuxiSensorResponse
   */
  async getFuxiSensor(project: string, instance: string, request: $_model.GetFuxiSensorRequest): Promise<$_model.GetFuxiSensorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getFuxiSensorWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Queries whether the current tenant supports creating multi-zone MaxCompute projects in the requested region.
   * 
   * @param request - GetIfSupportMultiAzRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIfSupportMultiAzResponse
   */
  async getIfSupportMultiAzWithOptions(request: $_model.GetIfSupportMultiAzRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIfSupportMultiAzResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIfSupportMultiAz",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/multiAz/support`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIfSupportMultiAzResponse>(await this.callApi(params, req, runtime), new $_model.GetIfSupportMultiAzResponse({}));
  }

  /**
   * Queries whether the current tenant supports creating multi-zone MaxCompute projects in the requested region.
   * 
   * @param request - GetIfSupportMultiAzRequest
   * @returns GetIfSupportMultiAzResponse
   */
  async getIfSupportMultiAz(request: $_model.GetIfSupportMultiAzRequest): Promise<$_model.GetIfSupportMultiAzResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIfSupportMultiAzWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of an image by name and type. You can view the status and source for custom images, and the version and labels for built-in images.
   * 
   * @param request - GetImageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageResponse
   */
  async getImageWithOptions(name: string, request: $_model.GetImageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/images/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageResponse>(await this.callApi(params, req, runtime), new $_model.GetImageResponse({}));
  }

  /**
   * Queries the details of an image by name and type. You can view the status and source for custom images, and the version and labels for built-in images.
   * 
   * @param request - GetImageRequest
   * @returns GetImageResponse
   */
  async getImage(name: string, request: $_model.GetImageRequest): Promise<$_model.GetImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getImageWithOptions(name, request, headers, runtime);
  }

  /**
   * @param request - GetJobAnalyzeQuotaDistributionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobAnalyzeQuotaDistributionResponse
   */
  async getJobAnalyzeQuotaDistributionWithOptions(request: $_model.GetJobAnalyzeQuotaDistributionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobAnalyzeQuotaDistributionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.project)) {
      query["project"] = request.project;
    }

    if (!$dara.isNull(request.quotaNickname)) {
      query["quotaNickname"] = request.quotaNickname;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.timestamp)) {
      query["timestamp"] = request.timestamp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobAnalyzeQuotaDistribution",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/analyze/quota/distribution`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobAnalyzeQuotaDistributionResponse>(await this.callApi(params, req, runtime), new $_model.GetJobAnalyzeQuotaDistributionResponse({}));
  }

  /**
   * @param request - GetJobAnalyzeQuotaDistributionRequest
   * @returns GetJobAnalyzeQuotaDistributionResponse
   */
  async getJobAnalyzeQuotaDistribution(request: $_model.GetJobAnalyzeQuotaDistributionRequest): Promise<$_model.GetJobAnalyzeQuotaDistributionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobAnalyzeQuotaDistributionWithOptions(request, headers, runtime);
  }

  /**
   * @param request - GetJobAnalyzeQuotaUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobAnalyzeQuotaUsageResponse
   */
  async getJobAnalyzeQuotaUsageWithOptions(request: $_model.GetJobAnalyzeQuotaUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobAnalyzeQuotaUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.project)) {
      query["project"] = request.project;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobAnalyzeQuotaUsage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/analyze/quota/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobAnalyzeQuotaUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetJobAnalyzeQuotaUsageResponse({}));
  }

  /**
   * @param request - GetJobAnalyzeQuotaUsageRequest
   * @returns GetJobAnalyzeQuotaUsageResponse
   */
  async getJobAnalyzeQuotaUsage(request: $_model.GetJobAnalyzeQuotaUsageRequest): Promise<$_model.GetJobAnalyzeQuotaUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobAnalyzeQuotaUsageWithOptions(request, headers, runtime);
  }

  /**
   * @param request - GetJobCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobCountResponse
   */
  async getJobCountWithOptions(request: $_model.GetJobCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobCountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobCount",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobCountResponse>(await this.callApi(params, req, runtime), new $_model.GetJobCountResponse({}));
  }

  /**
   * @param request - GetJobCountRequest
   * @returns GetJobCountResponse
   */
  async getJobCount(request: $_model.GetJobCountRequest): Promise<$_model.GetJobCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobCountWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the basic information of a single job.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobInfoResponse
   */
  async getJobInfoWithOptions(instanceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/${$dara.URL.percentEncode(instanceId)}/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetJobInfoResponse({}));
  }

  /**
   * Retrieves the basic information of a single job.
   * @returns GetJobInfoResponse
   */
  async getJobInfo(instanceId: string): Promise<$_model.GetJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobInfoWithOptions(instanceId, headers, runtime);
  }

  /**
   * @param request - GetJobLogViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobLogViewResponse
   */
  async getJobLogViewWithOptions(instanceId: string, request: $_model.GetJobLogViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobLogViewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobLogView",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/${$dara.URL.percentEncode(instanceId)}/logView`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobLogViewResponse>(await this.callApi(params, req, runtime), new $_model.GetJobLogViewResponse({}));
  }

  /**
   * @param request - GetJobLogViewRequest
   * @returns GetJobLogViewResponse
   */
  async getJobLogView(instanceId: string, request: $_model.GetJobLogViewRequest): Promise<$_model.GetJobLogViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobLogViewWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Performs statistics on all jobs that are complete on a specified day and obtains the total resource usage of each job executor on a daily basis.
   * 
   * @param tmpReq - GetJobResourceUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobResourceUsageResponse
   */
  async getJobResourceUsageWithOptions(tmpReq: $_model.GetJobResourceUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobResourceUsageResponse> {
    tmpReq.validate();
    let request = new $_model.GetJobResourceUsageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.jobOwnerList)) {
      request.jobOwnerListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.jobOwnerList, "jobOwnerList", "simple");
    }

    if (!$dara.isNull(tmpReq.quotaNicknameList)) {
      request.quotaNicknameListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.quotaNicknameList, "quotaNicknameList", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.jobOwnerListShrink)) {
      query["jobOwnerList"] = request.jobOwnerListShrink;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.quotaNicknameListShrink)) {
      query["quotaNicknameList"] = request.quotaNicknameListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobResourceUsage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/resourceUsage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobResourceUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetJobResourceUsageResponse({}));
  }

  /**
   * Performs statistics on all jobs that are complete on a specified day and obtains the total resource usage of each job executor on a daily basis.
   * 
   * @param request - GetJobResourceUsageRequest
   * @returns GetJobResourceUsageResponse
   */
  async getJobResourceUsage(request: $_model.GetJobResourceUsageRequest): Promise<$_model.GetJobResourceUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobResourceUsageWithOptions(request, headers, runtime);
  }

  /**
   * @param request - GetJobSummaryByPreComputeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobSummaryByPreComputeResponse
   */
  async getJobSummaryByPreComputeWithOptions(request: $_model.GetJobSummaryByPreComputeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobSummaryByPreComputeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobSummaryByPreCompute",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/summarizeByPreCompute`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobSummaryByPreComputeResponse>(await this.callApi(params, req, runtime), new $_model.GetJobSummaryByPreComputeResponse({}));
  }

  /**
   * @param request - GetJobSummaryByPreComputeRequest
   * @returns GetJobSummaryByPreComputeResponse
   */
  async getJobSummaryByPreCompute(request: $_model.GetJobSummaryByPreComputeRequest): Promise<$_model.GetJobSummaryByPreComputeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobSummaryByPreComputeWithOptions(request, headers, runtime);
  }

  /**
   * Queries the running status and configuration of a Livy server by name, or refreshes the access token.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the billing methods and pricing of exclusive resource groups and elastic reserved compute resources for data transfer <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing).
   * 
   * @param request - GetLivyServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLivyServerResponse
   */
  async getLivyServerWithOptions(livyServerName: string, request: $_model.GetLivyServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLivyServerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.refreshToken)) {
      query["refresh_token"] = request.refreshToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLivyServer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/${$dara.URL.percentEncode(livyServerName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLivyServerResponse>(await this.callApi(params, req, runtime), new $_model.GetLivyServerResponse({}));
  }

  /**
   * Queries the running status and configuration of a Livy server by name, or refreshes the access token.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the billing methods and pricing of exclusive resource groups and elastic reserved compute resources for data transfer <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing).
   * 
   * @param request - GetLivyServerRequest
   * @returns GetLivyServerResponse
   */
  async getLivyServer(livyServerName: string, request: $_model.GetLivyServerRequest): Promise<$_model.GetLivyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLivyServerWithOptions(livyServerName, request, headers, runtime);
  }

  /**
   * Retrieves the download link for the offline Logview file of an instance in a specified MaxCompute project. The link is valid for 10 minutes from the time of generation.
   * 
   * @remarks
   * Generates an offline Logview file for a specified MaxCompute instance and returns a presigned Object Storage Service (OSS) download URL.
   * ## Procedure
   * 1. Specify the project name by using the project path parameter, and specify the instance ID in the project by using the instance parameter.
   * 2. Set useVpcEndpoint based on the download environment. If this parameter is not specified or is set to false, the default OSS endpoint is used. If it is set to true, the OSS VPC endpoint configured on the server is used. The download client must have network access to the selected endpoint.
   * 3. Obtain the URL from the data field in the success response, and download the file within the validity period of the URL. The URL expires 10 minutes after it is generated. If the URL expires, call this operation again to obtain a new URL.
   * ## File and usage instructions
   * - The downloaded file is named logview_detail_{project}_{instance}.txt, and the file content is offline Logview data in UTF-8 encoded JSON format. The specific data varies based on the instance task type and available information, and is not guaranteed to include execution results.
   * - Each call rebuilds and uploads the offline Logview data. The same file object path is used for the same project and instance, and a subsequent upload overwrites the previous content.
   * - This operation returns a download URL upon success and does not directly return a file stream. A success response identifies the request by using requestId and returns the download URL in data. httpCode, errorCode, and errorMsg are common response fields. These fields are not assigned values when this operation is successfully processed, but they are not guaranteed to be omitted from the response.
   * - If useVpcEndpoint is set to true and the server does not have an OSS VPC endpoint configured, URL generation fails and does not automatically fall back to the default endpoint.
   * - The sample URL in data is masked and is used only to illustrate the format. It cannot be used for actual downloads.
   * 
   * @param request - GetLogviewDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLogviewDownloadUrlResponse
   */
  async getLogviewDownloadUrlWithOptions(project: string, instance: string, request: $_model.GetLogviewDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLogviewDownloadUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.useVpcEndpoint)) {
      query["useVpcEndpoint"] = request.useVpcEndpoint;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLogviewDownloadUrl",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/downloadUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLogviewDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetLogviewDownloadUrlResponse({}));
  }

  /**
   * Retrieves the download link for the offline Logview file of an instance in a specified MaxCompute project. The link is valid for 10 minutes from the time of generation.
   * 
   * @remarks
   * Generates an offline Logview file for a specified MaxCompute instance and returns a presigned Object Storage Service (OSS) download URL.
   * ## Procedure
   * 1. Specify the project name by using the project path parameter, and specify the instance ID in the project by using the instance parameter.
   * 2. Set useVpcEndpoint based on the download environment. If this parameter is not specified or is set to false, the default OSS endpoint is used. If it is set to true, the OSS VPC endpoint configured on the server is used. The download client must have network access to the selected endpoint.
   * 3. Obtain the URL from the data field in the success response, and download the file within the validity period of the URL. The URL expires 10 minutes after it is generated. If the URL expires, call this operation again to obtain a new URL.
   * ## File and usage instructions
   * - The downloaded file is named logview_detail_{project}_{instance}.txt, and the file content is offline Logview data in UTF-8 encoded JSON format. The specific data varies based on the instance task type and available information, and is not guaranteed to include execution results.
   * - Each call rebuilds and uploads the offline Logview data. The same file object path is used for the same project and instance, and a subsequent upload overwrites the previous content.
   * - This operation returns a download URL upon success and does not directly return a file stream. A success response identifies the request by using requestId and returns the download URL in data. httpCode, errorCode, and errorMsg are common response fields. These fields are not assigned values when this operation is successfully processed, but they are not guaranteed to be omitted from the response.
   * - If useVpcEndpoint is set to true and the server does not have an OSS VPC endpoint configured, URL generation fails and does not automatically fall back to the default endpoint.
   * - The sample URL in data is masked and is used only to illustrate the format. It cannot be used for actual downloads.
   * 
   * @param request - GetLogviewDownloadUrlRequest
   * @returns GetLogviewDownloadUrlResponse
   */
  async getLogviewDownloadUrl(project: string, instance: string, request: $_model.GetLogviewDownloadUrlRequest): Promise<$_model.GetLogviewDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLogviewDownloadUrlWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Retrieves the download link for the LogView table.
   * 
   * @param request - GetLogviewTableDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLogviewTableDownloadUrlResponse
   */
  async getLogviewTableDownloadUrlWithOptions(project: string, instance: string, request: $_model.GetLogviewTableDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLogviewTableDownloadUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extendParams)) {
      query["extendParams"] = request.extendParams;
    }

    if (!$dara.isNull(request.useVpcEndpoint)) {
      query["useVpcEndpoint"] = request.useVpcEndpoint;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLogviewTableDownloadUrl",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/logviewTable/downloadUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLogviewTableDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetLogviewTableDownloadUrlResponse({}));
  }

  /**
   * Retrieves the download link for the LogView table.
   * 
   * @param request - GetLogviewTableDownloadUrlRequest
   * @returns GetLogviewTableDownloadUrlResponse
   */
  async getLogviewTableDownloadUrl(project: string, instance: string, request: $_model.GetLogviewTableDownloadUrlRequest): Promise<$_model.GetLogviewTableDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLogviewTableDownloadUrlWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Queries the definition, cumulative benefits, refresh configuration, and refresh history of a specified materialized view.
   * 
   * @param request - GetMaterializedViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMaterializedViewResponse
   */
  async getMaterializedViewWithOptions(projectName: string, name: string, request: $_model.GetMaterializedViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMaterializedViewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMaterializedView",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViews/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMaterializedViewResponse>(await this.callApi(params, req, runtime), new $_model.GetMaterializedViewResponse({}));
  }

  /**
   * Queries the definition, cumulative benefits, refresh configuration, and refresh history of a specified materialized view.
   * 
   * @param request - GetMaterializedViewRequest
   * @returns GetMaterializedViewResponse
   */
  async getMaterializedView(projectName: string, name: string, request: $_model.GetMaterializedViewRequest): Promise<$_model.GetMaterializedViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMaterializedViewWithOptions(projectName, name, request, headers, runtime);
  }

  /**
   * Summarizes the usage count, saved computing duration, and resource usage of materialized views for the current tenant in a specified region, along with the estimated computing cost savings.
   * 
   * @param request - GetMaterializedViewsUtilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMaterializedViewsUtilityResponse
   */
  async getMaterializedViewsUtilityWithOptions(request: $_model.GetMaterializedViewsUtilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMaterializedViewsUtilityResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMaterializedViewsUtility",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/materializedViewsUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMaterializedViewsUtilityResponse>(await this.callApi(params, req, runtime), new $_model.GetMaterializedViewsUtilityResponse({}));
  }

  /**
   * Summarizes the usage count, saved computing duration, and resource usage of materialized views for the current tenant in a specified region, along with the estimated computing cost savings.
   * 
   * @param request - GetMaterializedViewsUtilityRequest
   * @returns GetMaterializedViewsUtilityResponse
   */
  async getMaterializedViewsUtility(request: $_model.GetMaterializedViewsUtilityRequest): Promise<$_model.GetMaterializedViewsUtilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMaterializedViewsUtilityWithOptions(request, headers, runtime);
  }

  /**
   * Summarizes the usage count, saved compute resource usage, saved duration, and estimated computing costs of materialized views in a specified project.
   * 
   * @param request - GetMaterializedViewsUtilityByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMaterializedViewsUtilityByProjectResponse
   */
  async getMaterializedViewsUtilityByProjectWithOptions(projectName: string, request: $_model.GetMaterializedViewsUtilityByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMaterializedViewsUtilityByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMaterializedViewsUtilityByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViewsUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMaterializedViewsUtilityByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetMaterializedViewsUtilityByProjectResponse({}));
  }

  /**
   * Summarizes the usage count, saved compute resource usage, saved duration, and estimated computing costs of materialized views in a specified project.
   * 
   * @param request - GetMaterializedViewsUtilityByProjectRequest
   * @returns GetMaterializedViewsUtilityByProjectResponse
   */
  async getMaterializedViewsUtilityByProject(projectName: string, request: $_model.GetMaterializedViewsUtilityByProjectRequest): Promise<$_model.GetMaterializedViewsUtilityByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMaterializedViewsUtilityByProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries a single LogView data item of a job instance by using a specified parser. The returned content is determined by the data item.
   * 
   * @param tmpReq - GetMatrixByParserTypeAndIdRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMatrixByParserTypeAndIdResponse
   */
  async getMatrixByParserTypeAndIdWithOptions(project: string, instance: string, parserType: string, matrixItem: string, tmpReq: $_model.GetMatrixByParserTypeAndIdRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMatrixByParserTypeAndIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetMatrixByParserTypeAndIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMatrixByParserTypeAndId",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/type/${$dara.URL.percentEncode(parserType)}/matrix/${$dara.URL.percentEncode(matrixItem)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMatrixByParserTypeAndIdResponse>(await this.callApi(params, req, runtime), new $_model.GetMatrixByParserTypeAndIdResponse({}));
  }

  /**
   * Queries a single LogView data item of a job instance by using a specified parser. The returned content is determined by the data item.
   * 
   * @param request - GetMatrixByParserTypeAndIdRequest
   * @returns GetMatrixByParserTypeAndIdResponse
   */
  async getMatrixByParserTypeAndId(project: string, instance: string, parserType: string, matrixItem: string, request: $_model.GetMatrixByParserTypeAndIdRequest): Promise<$_model.GetMatrixByParserTypeAndIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMatrixByParserTypeAndIdWithOptions(project, instance, parserType, matrixItem, request, headers, runtime);
  }

  /**
   * @param request - GetMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMetricResponse
   */
  async getMetricWithOptions(category: string, metric: string, request: $_model.GetMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.period)) {
      query["period"] = request.period;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.selectInfo)) {
      query["selectInfo"] = request.selectInfo;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/metric/${$dara.URL.percentEncode(category)}/${$dara.URL.percentEncode(metric)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMetricResponse>(await this.callApi(params, req, runtime), new $_model.GetMetricResponse({}));
  }

  /**
   * @param request - GetMetricRequest
   * @returns GetMetricResponse
   */
  async getMetric(category: string, metric: string, request: $_model.GetMetricRequest): Promise<$_model.GetMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMetricWithOptions(category, metric, request, headers, runtime);
  }

  /**
   * Retrieves a single MMA asynchronous task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsAsyncTaskResponse
   */
  async getMmsAsyncTaskWithOptions(sourceId: string, asyncTaskId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsAsyncTaskResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsAsyncTask",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/asyncTasks/${$dara.URL.percentEncode(asyncTaskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsAsyncTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsAsyncTaskResponse({}));
  }

  /**
   * Retrieves a single MMA asynchronous task.
   * @returns GetMmsAsyncTaskResponse
   */
  async getMmsAsyncTask(sourceId: string, asyncTaskId: string): Promise<$_model.GetMmsAsyncTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsAsyncTaskWithOptions(sourceId, asyncTaskId, headers, runtime);
  }

  /**
   * Retrieves the details of a single MMA data source.
   * 
   * @param request - GetMmsDataSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsDataSourceResponse
   */
  async getMmsDataSourceWithOptions(sourceId: string, request: $_model.GetMmsDataSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsDataSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.withConfig)) {
      query["withConfig"] = request.withConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsDataSource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsDataSourceResponse({}));
  }

  /**
   * Retrieves the details of a single MMA data source.
   * 
   * @param request - GetMmsDataSourceRequest
   * @returns GetMmsDataSourceResponse
   */
  async getMmsDataSource(sourceId: string, request: $_model.GetMmsDataSourceRequest): Promise<$_model.GetMmsDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsDataSourceWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Retrieves a database in an MMA data source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsDbResponse
   */
  async getMmsDbWithOptions(sourceId: string, dbId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsDbResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsDb",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/dbs/${$dara.URL.percentEncode(dbId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsDbResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsDbResponse({}));
  }

  /**
   * Retrieves a database in an MMA data source.
   * @returns GetMmsDbResponse
   */
  async getMmsDb(sourceId: string, dbId: string): Promise<$_model.GetMmsDbResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsDbWithOptions(sourceId, dbId, headers, runtime);
  }

  /**
   * Retrieves the details of a single MMA metadata retrieval task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsFetchMetadataJobResponse
   */
  async getMmsFetchMetadataJobWithOptions(sourceId: string, scanId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsFetchMetadataJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsFetchMetadataJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/scans/${$dara.URL.percentEncode(scanId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsFetchMetadataJobResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsFetchMetadataJobResponse({}));
  }

  /**
   * Retrieves the details of a single MMA metadata retrieval task.
   * @returns GetMmsFetchMetadataJobResponse
   */
  async getMmsFetchMetadataJob(sourceId: string, scanId: string): Promise<$_model.GetMmsFetchMetadataJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsFetchMetadataJobWithOptions(sourceId, scanId, headers, runtime);
  }

  /**
   * Retrieves the details of a single MMA migration plan.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The requested migration job is not found under the specified data source, or the job is not visible to the current caller.
   * **Solution** Verify the sourceId, and then call ListMmsJobs to query the visible jobs under the data source. Correct the jobId based on the job ID in the Message and retry.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsJobResponse
   */
  async getMmsJobWithOptions(sourceId: string, jobId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs/${$dara.URL.percentEncode(jobId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsJobResponse({}));
  }

  /**
   * Retrieves the details of a single MMA migration plan.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The requested migration job is not found under the specified data source, or the job is not visible to the current caller.
   * **Solution** Verify the sourceId, and then call ListMmsJobs to query the visible jobs under the data source. Correct the jobId based on the job ID in the Message and retry.
   * @returns GetMmsJobResponse
   */
  async getMmsJob(sourceId: string, jobId: string): Promise<$_model.GetMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsJobWithOptions(sourceId, jobId, headers, runtime);
  }

  /**
   * Queries the average bandwidth, per-minute bandwidth details, and effective maximum bandwidth of a specified NetworkLink for the current user within a given time range.
   * 
   * @param request - GetMmsNetworkBandwidthRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsNetworkBandwidthResponse
   */
  async getMmsNetworkBandwidthWithOptions(request: $_model.GetMmsNetworkBandwidthRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsNetworkBandwidthResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.networklink)) {
      query["networklink"] = request.networklink;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsNetworkBandwidth",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/observation/networkBandwidth`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsNetworkBandwidthResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsNetworkBandwidthResponse({}));
  }

  /**
   * Queries the average bandwidth, per-minute bandwidth details, and effective maximum bandwidth of a specified NetworkLink for the current user within a given time range.
   * 
   * @param request - GetMmsNetworkBandwidthRequest
   * @returns GetMmsNetworkBandwidthResponse
   */
  async getMmsNetworkBandwidth(request: $_model.GetMmsNetworkBandwidthRequest): Promise<$_model.GetMmsNetworkBandwidthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsNetworkBandwidthWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a partition in an MMA data source.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The requested partition is not found under the specified data source, or the partition is invisible to the current caller.
   * **Solution** Verify the `sourceId` and `partitionId` values. Call `ListMmsPartitions` under the corresponding table to query visible partitions, and confirm the partition ID before querying.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsPartitionResponse
   */
  async getMmsPartitionWithOptions(sourceId: string, partitionId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsPartitionResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsPartition",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/partitions/${$dara.URL.percentEncode(partitionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsPartitionResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsPartitionResponse({}));
  }

  /**
   * Retrieves a partition in an MMA data source.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The requested partition is not found under the specified data source, or the partition is invisible to the current caller.
   * **Solution** Verify the `sourceId` and `partitionId` values. Call `ListMmsPartitions` under the corresponding table to query visible partitions, and confirm the partition ID before querying.
   * @returns GetMmsPartitionResponse
   */
  async getMmsPartition(sourceId: string, partitionId: string): Promise<$_model.GetMmsPartitionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsPartitionWithOptions(sourceId, partitionId, headers, runtime);
  }

  /**
   * Retrieves a specific table in an MMA data source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsTableResponse
   */
  async getMmsTableWithOptions(sourceId: string, tableId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsTableResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsTable",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tables/${$dara.URL.percentEncode(tableId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsTableResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsTableResponse({}));
  }

  /**
   * Retrieves a specific table in an MMA data source.
   * @returns GetMmsTableResponse
   */
  async getMmsTable(sourceId: string, tableId: string): Promise<$_model.GetMmsTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsTableWithOptions(sourceId, tableId, headers, runtime);
  }

  /**
   * Retrieves the details of a single migration task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsTaskResponse
   */
  async getMmsTaskWithOptions(sourceId: string, taskId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsTaskResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsTask",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsTaskResponse({}));
  }

  /**
   * Retrieves the details of a single migration task.
   * @returns GetMmsTaskResponse
   */
  async getMmsTask(sourceId: string, taskId: string): Promise<$_model.GetMmsTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsTaskWithOptions(sourceId, taskId, headers, runtime);
  }

  /**
   * Queries the configuration and status of a specified data migration scheduled task.
   * 
   * @remarks
   * Before calling this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or scheduled task cannot be found in the current call scope.
   * **Solution** First, check Message to determine whether the missing item is a data source or a scheduled task. Use ListMmsDataSources to verify sourceId, and then use ListMmsTimers to verify timerId under the data source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMmsTimerResponse
   */
  async getMmsTimerWithOptions(sourceId: string, timerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMmsTimerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMmsTimer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers/${$dara.URL.percentEncode(timerId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMmsTimerResponse>(await this.callApi(params, req, runtime), new $_model.GetMmsTimerResponse({}));
  }

  /**
   * Queries the configuration and status of a specified data migration scheduled task.
   * 
   * @remarks
   * Before calling this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or scheduled task cannot be found in the current call scope.
   * **Solution** First, check Message to determine whether the missing item is a data source or a scheduled task. Use ListMmsDataSources to verify sourceId, and then use ListMmsTimers to verify timerId under the data source.
   * @returns GetMmsTimerResponse
   */
  async getMmsTimer(sourceId: string, timerId: string): Promise<$_model.GetMmsTimerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMmsTimerWithOptions(sourceId, timerId, headers, runtime);
  }

  /**
   * Performs a paging query on the materialized view recommendation records associated with the current tenant based on the recommendation ID.
   * 
   * @param request - GetMvRecommendationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMvRecommendationResponse
   */
  async getMvRecommendationWithOptions(id: string, request: $_model.GetMvRecommendationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMvRecommendationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMvRecommendation",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/mvRecommendations/${$dara.URL.percentEncode(id)}/projects`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMvRecommendationResponse>(await this.callApi(params, req, runtime), new $_model.GetMvRecommendationResponse({}));
  }

  /**
   * Performs a paging query on the materialized view recommendation records associated with the current tenant based on the recommendation ID.
   * 
   * @param request - GetMvRecommendationRequest
   * @returns GetMvRecommendationResponse
   */
  async getMvRecommendation(id: string, request: $_model.GetMvRecommendationRequest): Promise<$_model.GetMvRecommendationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMvRecommendationWithOptions(id, request, headers, runtime);
  }

  /**
   * Queries the latest daily recommendation statistics for the current tenant, including the proportion of potentially benefiting jobs and their compute resource usage, and the estimated compute volume for creating recommended materialized views.
   * 
   * @param request - GetMvRecommendationsUtilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMvRecommendationsUtilityResponse
   */
  async getMvRecommendationsUtilityWithOptions(request: $_model.GetMvRecommendationsUtilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMvRecommendationsUtilityResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMvRecommendationsUtility",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/mvRecommendationsUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMvRecommendationsUtilityResponse>(await this.callApi(params, req, runtime), new $_model.GetMvRecommendationsUtilityResponse({}));
  }

  /**
   * Queries the latest daily recommendation statistics for the current tenant, including the proportion of potentially benefiting jobs and their compute resource usage, and the estimated compute volume for creating recommended materialized views.
   * 
   * @param request - GetMvRecommendationsUtilityRequest
   * @returns GetMvRecommendationsUtilityResponse
   */
  async getMvRecommendationsUtility(request: $_model.GetMvRecommendationsUtilityRequest): Promise<$_model.GetMvRecommendationsUtilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMvRecommendationsUtilityWithOptions(request, headers, runtime);
  }

  /**
   * Queries the recommendation statistics for the latest day of a specified project, including the proportion of jobs that may benefit and their compute resource usage, and the estimated compute volume for creating recommended materialized views.
   * 
   * @param request - GetMvRecommendationsUtilityByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMvRecommendationsUtilityByProjectResponse
   */
  async getMvRecommendationsUtilityByProjectWithOptions(projectName: string, request: $_model.GetMvRecommendationsUtilityByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMvRecommendationsUtilityByProjectResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMvRecommendationsUtilityByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/mvRecommendationsUtility`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMvRecommendationsUtilityByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetMvRecommendationsUtilityByProjectResponse({}));
  }

  /**
   * Queries the recommendation statistics for the latest day of a specified project, including the proportion of jobs that may benefit and their compute resource usage, and the estimated compute volume for creating recommended materialized views.
   * 
   * @param request - GetMvRecommendationsUtilityByProjectRequest
   * @returns GetMvRecommendationsUtilityByProjectResponse
   */
  async getMvRecommendationsUtilityByProject(projectName: string, request: $_model.GetMvRecommendationsUtilityByProjectRequest): Promise<$_model.GetMvRecommendationsUtilityByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMvRecommendationsUtilityByProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the network connectivity in the current tenant by name and returns the connection status, associated VPC, and network configurations of the corresponding type.
   * 
   * @param request - GetNetworkLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNetworkLinkResponse
   */
  async getNetworkLinkWithOptions(networkLinkName: string, request: $_model.GetNetworkLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetNetworkLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNetworkLink",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/networklinks/${$dara.URL.percentEncode(networkLinkName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNetworkLinkResponse>(await this.callApi(params, req, runtime), new $_model.GetNetworkLinkResponse({}));
  }

  /**
   * Queries the network connectivity in the current tenant by name and returns the connection status, associated VPC, and network configurations of the corresponding type.
   * 
   * @param request - GetNetworkLinkRequest
   * @returns GetNetworkLinkResponse
   */
  async getNetworkLink(networkLinkName: string, request: $_model.GetNetworkLinkRequest): Promise<$_model.GetNetworkLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getNetworkLinkWithOptions(networkLinkName, request, headers, runtime);
  }

  /**
   * Queries the operation records of a specified job instance, including the operator, operation description, and timestamp.
   * 
   * @param tmpReq - GetOperationHistoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOperationHistoryResponse
   */
  async getOperationHistoryWithOptions(project: string, instance: string, tmpReq: $_model.GetOperationHistoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOperationHistoryResponse> {
    tmpReq.validate();
    let request = new $_model.GetOperationHistoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOperationHistory",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/operationHistory`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOperationHistoryResponse>(await this.callApi(params, req, runtime), new $_model.GetOperationHistoryResponse({}));
  }

  /**
   * Queries the operation records of a specified job instance, including the operator, operation description, and timestamp.
   * 
   * @param request - GetOperationHistoryRequest
   * @returns GetOperationHistoryResponse
   */
  async getOperationHistory(project: string, instance: string, request: $_model.GetOperationHistoryRequest): Promise<$_model.GetOperationHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOperationHistoryWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Obtains the information about a package.
   * 
   * @param request - GetPackageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPackageResponse
   */
  async getPackageWithOptions(projectName: string, packageName: string, request: $_model.GetPackageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPackageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceProject)) {
      query["sourceProject"] = request.sourceProject;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPackage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/packages/${$dara.URL.percentEncode(packageName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPackageResponse>(await this.callApi(params, req, runtime), new $_model.GetPackageResponse({}));
  }

  /**
   * Obtains the information about a package.
   * 
   * @param request - GetPackageRequest
   * @returns GetPackageResponse
   */
  async getPackage(projectName: string, packageName: string, request: $_model.GetPackageRequest): Promise<$_model.GetPackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPackageWithOptions(projectName, packageName, request, headers, runtime);
  }

  /**
   * 查看周期性任务详情
   * 
   * @param request - GetPeriodicTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPeriodicTaskResponse
   */
  async getPeriodicTaskWithOptions(project: string, name: string, request: $_model.GetPeriodicTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPeriodicTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPeriodicTask",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/periodicTasks/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPeriodicTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetPeriodicTaskResponse({}));
  }

  /**
   * 查看周期性任务详情
   * 
   * @param request - GetPeriodicTaskRequest
   * @returns GetPeriodicTaskResponse
   */
  async getPeriodicTask(project: string, name: string, request: $_model.GetPeriodicTaskRequest): Promise<$_model.GetPeriodicTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPeriodicTaskWithOptions(project, name, request, headers, runtime);
  }

  /**
   * Queries the migration partitions, data volume, and node progress for each data source of the current user in the current region by using paging.
   * 
   * @param request - GetProgressRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProgressResponse
   */
  async getProgressWithOptions(request: $_model.GetProgressRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProgressResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProgress",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/observation/progress`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProgressResponse>(await this.callApi(params, req, runtime), new $_model.GetProgressResponse({}));
  }

  /**
   * Queries the migration partitions, data volume, and node progress for each data source of the current user in the current region by using paging.
   * 
   * @param request - GetProgressRequest
   * @returns GetProgressResponse
   */
  async getProgress(request: $_model.GetProgressRequest): Promise<$_model.GetProgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProgressWithOptions(request, headers, runtime);
  }

  /**
   * Queries the basic information of a MaxCompute project.
   * 
   * @param request - GetProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProjectResponse
   */
  async getProjectWithOptions(projectName: string, request: $_model.GetProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.verbose)) {
      query["verbose"] = request.verbose;
    }

    if (!$dara.isNull(request.withQuotaProductType)) {
      query["withQuotaProductType"] = request.withQuotaProductType;
    }

    if (!$dara.isNull(request.withStorageTierInfo)) {
      query["withStorageTierInfo"] = request.withStorageTierInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetProjectResponse({}));
  }

  /**
   * Queries the basic information of a MaxCompute project.
   * 
   * @param request - GetProjectRequest
   * @returns GetProjectResponse
   */
  async getProject(projectName: string, request: $_model.GetProjectRequest): Promise<$_model.GetProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the information of a specified first-level quota group. Note: This API operation will be retired on July 31, 2024. The QueryQuota API operation will be provided as a replacement, with identical request parameters, response elements, and features.
   * 
   * @param request - GetQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQuotaResponse
   */
  async getQuotaWithOptions(nickname: string, request: $_model.GetQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.akProven)) {
      query["AkProven"] = request.akProven;
    }

    if (!$dara.isNull(request.mock)) {
      query["mock"] = request.mock;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetQuotaResponse({}));
  }

  /**
   * Queries the information of a specified first-level quota group. Note: This API operation will be retired on July 31, 2024. The QueryQuota API operation will be provided as a replacement, with identical request parameters, response elements, and features.
   * 
   * @param request - GetQuotaRequest
   * @returns GetQuotaResponse
   */
  async getQuota(nickname: string, request: $_model.GetQuotaRequest): Promise<$_model.GetQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQuotaWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Retrieves quota plan information.
   * 
   * @param request - GetQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQuotaPlanResponse
   */
  async getQuotaPlanWithOptions(nickname: string, planName: string, request: $_model.GetQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQuotaPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/plans/${$dara.URL.percentEncode(planName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.GetQuotaPlanResponse({}));
  }

  /**
   * Retrieves quota plan information.
   * 
   * @param request - GetQuotaPlanRequest
   * @returns GetQuotaPlanResponse
   */
  async getQuotaPlan(nickname: string, planName: string, request: $_model.GetQuotaPlanRequest): Promise<$_model.GetQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQuotaPlanWithOptions(nickname, planName, request, headers, runtime);
  }

  /**
   * Queries the routing rule configurations under a specified sub-quota, including matching conditions, routing modes, and additional settings.
   * 
   * @param request - GetQuotaRoutingRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQuotaRoutingRuleResponse
   */
  async getQuotaRoutingRuleWithOptions(ruleName: string, request: $_model.GetQuotaRoutingRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQuotaRoutingRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pathType)) {
      query["pathType"] = request.pathType;
    }

    if (!$dara.isNull(request.quotaPath)) {
      query["quotaPath"] = request.quotaPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuotaRoutingRule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotaRoutingRules/${$dara.URL.percentEncode(ruleName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQuotaRoutingRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetQuotaRoutingRuleResponse({}));
  }

  /**
   * Queries the routing rule configurations under a specified sub-quota, including matching conditions, routing modes, and additional settings.
   * 
   * @param request - GetQuotaRoutingRuleRequest
   * @returns GetQuotaRoutingRuleResponse
   */
  async getQuotaRoutingRule(ruleName: string, request: $_model.GetQuotaRoutingRuleRequest): Promise<$_model.GetQuotaRoutingRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQuotaRoutingRuleWithOptions(ruleName, request, headers, runtime);
  }

  /**
   * Obtains the scheduling plan for a quota plan.
   * 
   * @param request - GetQuotaScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQuotaScheduleResponse
   */
  async getQuotaScheduleWithOptions(nickname: string, request: $_model.GetQuotaScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQuotaScheduleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayTimezone)) {
      query["displayTimezone"] = request.displayTimezone;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuotaSchedule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/schedule`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQuotaScheduleResponse>(await this.callApi(params, req, runtime), new $_model.GetQuotaScheduleResponse({}));
  }

  /**
   * Obtains the scheduling plan for a quota plan.
   * 
   * @param request - GetQuotaScheduleRequest
   * @returns GetQuotaScheduleResponse
   */
  async getQuotaSchedule(nickname: string, request: $_model.GetQuotaScheduleRequest): Promise<$_model.GetQuotaScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQuotaScheduleWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries quota resource consumption information.
   * 
   * @param tmpReq - GetQuotaUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQuotaUsageResponse
   */
  async getQuotaUsageWithOptions(nickname: string, tmpReq: $_model.GetQuotaUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQuotaUsageResponse> {
    tmpReq.validate();
    let request = new $_model.GetQuotaUsageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.plotTypes)) {
      request.plotTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.plotTypes, "plotTypes", "simple");
    }

    if (!$dara.isNull(tmpReq.yAxisTypes)) {
      request.yAxisTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.yAxisTypes, "yAxisTypes", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aggMethod)) {
      query["aggMethod"] = request.aggMethod;
    }

    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.plotTypesShrink)) {
      query["plotTypes"] = request.plotTypesShrink;
    }

    if (!$dara.isNull(request.productId)) {
      query["productId"] = request.productId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.subQuotaNickname)) {
      query["subQuotaNickname"] = request.subQuotaNickname;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.yAxisTypesShrink)) {
      query["yAxisTypes"] = request.yAxisTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuotaUsage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQuotaUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetQuotaUsageResponse({}));
  }

  /**
   * Queries quota resource consumption information.
   * 
   * @param request - GetQuotaUsageRequest
   * @returns GetQuotaUsageResponse
   */
  async getQuotaUsage(nickname: string, request: $_model.GetQuotaUsageRequest): Promise<$_model.GetQuotaUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQuotaUsageWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries the metadata of a MaxCompute resource based on the project, schema, and resource name, including the resource type, size, and owner.
   * 
   * @param request - GetResourceInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceInfoResponse
   */
  async getResourceInfoWithOptions(projectName: string, resourceName: string, request: $_model.GetResourceInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/resources/${$dara.URL.percentEncode(resourceName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceInfoResponse({}));
  }

  /**
   * Queries the metadata of a MaxCompute resource based on the project, schema, and resource name, including the resource type, size, and owner.
   * 
   * @param request - GetResourceInfoRequest
   * @returns GetResourceInfoResponse
   */
  async getResourceInfo(projectName: string, resourceName: string, request: $_model.GetResourceInfoRequest): Promise<$_model.GetResourceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getResourceInfoWithOptions(projectName, resourceName, request, headers, runtime);
  }

  /**
   * Obtains the ACL-based permissions that is granted to a project-level role.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRoleAclResponse
   */
  async getRoleAclWithOptions(projectName: string, roleName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRoleAclResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRoleAcl",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}/roleAcl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRoleAclResponse>(await this.callApi(params, req, runtime), new $_model.GetRoleAclResponse({}));
  }

  /**
   * Obtains the ACL-based permissions that is granted to a project-level role.
   * @returns GetRoleAclResponse
   */
  async getRoleAcl(projectName: string, roleName: string): Promise<$_model.GetRoleAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRoleAclWithOptions(projectName, roleName, headers, runtime);
  }

  /**
   * Obtains ACL-based permissions on an object that are granted to a project-level role.
   * 
   * @param request - GetRoleAclOnObjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRoleAclOnObjectResponse
   */
  async getRoleAclOnObjectWithOptions(projectName: string, roleName: string, request: $_model.GetRoleAclOnObjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRoleAclOnObjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.objectName)) {
      query["objectName"] = request.objectName;
    }

    if (!$dara.isNull(request.objectType)) {
      query["objectType"] = request.objectType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRoleAclOnObject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}/acl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRoleAclOnObjectResponse>(await this.callApi(params, req, runtime), new $_model.GetRoleAclOnObjectResponse({}));
  }

  /**
   * Obtains ACL-based permissions on an object that are granted to a project-level role.
   * 
   * @param request - GetRoleAclOnObjectRequest
   * @returns GetRoleAclOnObjectResponse
   */
  async getRoleAclOnObject(projectName: string, roleName: string, request: $_model.GetRoleAclOnObjectRequest): Promise<$_model.GetRoleAclOnObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRoleAclOnObjectWithOptions(projectName, roleName, request, headers, runtime);
  }

  /**
   * Retrieves the policy authorization content of a project-level role.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRolePolicyResponse
   */
  async getRolePolicyWithOptions(projectName: string, roleName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRolePolicyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRolePolicy",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}/policy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRolePolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetRolePolicyResponse({}));
  }

  /**
   * Retrieves the policy authorization content of a project-level role.
   * @returns GetRolePolicyResponse
   */
  async getRolePolicy(projectName: string, roleName: string): Promise<$_model.GetRolePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRolePolicyWithOptions(projectName, roleName, headers, runtime);
  }

  /**
   * Queries the runtime data of all running jobs within a specified time range.
   * 
   * @param tmpReq - GetRunningJobsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRunningJobsResponse
   */
  async getRunningJobsWithOptions(tmpReq: $_model.GetRunningJobsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRunningJobsResponse> {
    tmpReq.validate();
    let request = new $_model.GetRunningJobsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.jobOwnerList)) {
      request.jobOwnerListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.jobOwnerList, "jobOwnerList", "simple");
    }

    if (!$dara.isNull(tmpReq.quotaNicknameList)) {
      request.quotaNicknameListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.quotaNicknameList, "quotaNicknameList", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.jobOwnerListShrink)) {
      query["jobOwnerList"] = request.jobOwnerListShrink;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.quotaNicknameListShrink)) {
      query["quotaNicknameList"] = request.quotaNicknameListShrink;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRunningJobs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/runningJobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRunningJobsResponse>(await this.callApi(params, req, runtime), new $_model.GetRunningJobsResponse({}));
  }

  /**
   * Queries the runtime data of all running jobs within a specified time range.
   * 
   * @param request - GetRunningJobsRequest
   * @returns GetRunningJobsResponse
   */
  async getRunningJobs(request: $_model.GetRunningJobsRequest): Promise<$_model.GetRunningJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRunningJobsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the diagnostic results of a SQL job. You can query by using the real-time diagnostic task ID, or by specifying both the project name and the job instance ID.
   * 
   * @param request - GetSQLJobDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSQLJobDiagnosisResponse
   */
  async getSQLJobDiagnosisWithOptions(request: $_model.GetSQLJobDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSQLJobDiagnosisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.jobInsightId)) {
      query["jobInsightId"] = request.jobInsightId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSQLJobDiagnosis",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobinsight/sql`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSQLJobDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.GetSQLJobDiagnosisResponse({}));
  }

  /**
   * Queries the diagnostic results of a SQL job. You can query by using the real-time diagnostic task ID, or by specifying both the project name and the job instance ID.
   * 
   * @param request - GetSQLJobDiagnosisRequest
   * @returns GetSQLJobDiagnosisResponse
   */
  async getSQLJobDiagnosis(request: $_model.GetSQLJobDiagnosisRequest): Promise<$_model.GetSQLJobDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSQLJobDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Queries the creation status by using the ticket ID returned by CreateSparkSession. After the creation is complete, the response includes the Spark session ID and returns the associated Livy server and Spark session information.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service before you call this API operation.
   * 
   * @param request - GetSparkSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSparkSessionResponse
   */
  async getSparkSessionWithOptions(ticketId: string, request: $_model.GetSparkSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSparkSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSparkSession",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/sparksessions/${$dara.URL.percentEncode(ticketId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSparkSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetSparkSessionResponse({}));
  }

  /**
   * Queries the creation status by using the ticket ID returned by CreateSparkSession. After the creation is complete, the response includes the Spark session ID and returns the associated Livy server and Spark session information.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service before you call this API operation.
   * 
   * @param request - GetSparkSessionRequest
   * @returns GetSparkSessionResponse
   */
  async getSparkSession(ticketId: string, request: $_model.GetSparkSessionRequest): Promise<$_model.GetSparkSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSparkSessionWithOptions(ticketId, request, headers, runtime);
  }

  /**
   * Queries the statistics on the data volume of completed migration tasks for each data source in the current region by day or hour.
   * 
   * @param request - GetSpeedRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSpeedResponse
   */
  async getSpeedWithOptions(request: $_model.GetSpeedRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSpeedResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.end)) {
      query["end"] = request.end;
    }

    if (!$dara.isNull(request.interval)) {
      query["interval"] = request.interval;
    }

    if (!$dara.isNull(request.start)) {
      query["start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSpeed",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/observation/speed`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSpeedResponse>(await this.callApi(params, req, runtime), new $_model.GetSpeedResponse({}));
  }

  /**
   * Queries the statistics on the data volume of completed migration tasks for each data source in the current region by day or hour.
   * 
   * @param request - GetSpeedRequest
   * @returns GetSpeedResponse
   */
  async getSpeed(request: $_model.GetSpeedRequest): Promise<$_model.GetSpeedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSpeedWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the total storage information.
   * 
   * @param request - GetStorageAmountSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageAmountSummaryResponse
   */
  async getStorageAmountSummaryWithOptions(request: $_model.GetStorageAmountSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageAmountSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageAmountSummary",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/amount`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageAmountSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageAmountSummaryResponse({}));
  }

  /**
   * Retrieves the total storage information.
   * 
   * @param request - GetStorageAmountSummaryRequest
   * @returns GetStorageAmountSummaryResponse
   */
  async getStorageAmountSummary(request: $_model.GetStorageAmountSummaryRequest): Promise<$_model.GetStorageAmountSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageAmountSummaryWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves storage usage information.
   * 
   * @param request - GetStorageSizeSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSizeSummaryResponse
   */
  async getStorageSizeSummaryWithOptions(request: $_model.GetStorageSizeSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSizeSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSizeSummary",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/size`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSizeSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSizeSummaryResponse({}));
  }

  /**
   * Retrieves storage usage information.
   * 
   * @param request - GetStorageSizeSummaryRequest
   * @returns GetStorageSizeSummaryResponse
   */
  async getStorageSizeSummary(request: $_model.GetStorageSizeSummaryRequest): Promise<$_model.GetStorageSizeSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSizeSummaryWithOptions(request, headers, runtime);
  }

  /**
   * Uses paging to perform a paged query on tiered storage suggestions for the current tenant by project, and compares the current billing of each project with the estimated billing after implementing the suggestions.
   * 
   * @param request - GetStorageSuggestionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionResponse
   */
  async getStorageSuggestionWithOptions(request: $_model.GetStorageSuggestionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectPrefix)) {
      query["projectPrefix"] = request.projectPrefix;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionResponse({}));
  }

  /**
   * Uses paging to perform a paged query on tiered storage suggestions for the current tenant by project, and compares the current billing of each project with the estimated billing after implementing the suggestions.
   * 
   * @param request - GetStorageSuggestionRequest
   * @returns GetStorageSuggestionResponse
   */
  async getStorageSuggestion(request: $_model.GetStorageSuggestionRequest): Promise<$_model.GetStorageSuggestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionWithOptions(request, headers, runtime);
  }

  /**
   * Queries storage optimization suggestions for tables or partitions in a specified project. You can filter the results by storage type and paginate the response.
   * 
   * @param request - GetStorageSuggestionByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionByProjectResponse
   */
  async getStorageSuggestionByProjectWithOptions(project: string, request: $_model.GetStorageSuggestionByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partition)) {
      query["partition"] = request.partition;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.suggestType)) {
      query["suggestType"] = request.suggestType;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/${$dara.URL.percentEncode(project)}/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionByProjectResponse({}));
  }

  /**
   * Queries storage optimization suggestions for tables or partitions in a specified project. You can filter the results by storage type and paginate the response.
   * 
   * @param request - GetStorageSuggestionByProjectRequest
   * @returns GetStorageSuggestionByProjectResponse
   */
  async getStorageSuggestionByProject(project: string, request: $_model.GetStorageSuggestionByProjectRequest): Promise<$_model.GetStorageSuggestionByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Exports tiered storage suggestions that meet the specified conditions within a project. If both thresholds are set to -1, platform suggestions are exported. Otherwise, the estimated results of the custom plan are exported. The file is generated asynchronously.
   * 
   * @param request - GetStorageSuggestionDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionDownloadUrlResponse
   */
  async getStorageSuggestionDownloadUrlWithOptions(project: string, request: $_model.GetStorageSuggestionDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionDownloadUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.dayToLongTerm)) {
      query["dayToLongTerm"] = request.dayToLongTerm;
    }

    if (!$dara.isNull(request.dayToLowFrequency)) {
      query["dayToLowFrequency"] = request.dayToLowFrequency;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.partition)) {
      query["partition"] = request.partition;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.suggestType)) {
      query["suggestType"] = request.suggestType;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.useVpcEndpoint)) {
      query["useVpcEndpoint"] = request.useVpcEndpoint;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionDownloadUrl",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/${$dara.URL.percentEncode(project)}/downloadUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionDownloadUrlResponse({}));
  }

  /**
   * Exports tiered storage suggestions that meet the specified conditions within a project. If both thresholds are set to -1, platform suggestions are exported. Otherwise, the estimated results of the custom plan are exported. The file is generated asynchronously.
   * 
   * @param request - GetStorageSuggestionDownloadUrlRequest
   * @returns GetStorageSuggestionDownloadUrlResponse
   */
  async getStorageSuggestionDownloadUrl(project: string, request: $_model.GetStorageSuggestionDownloadUrlRequest): Promise<$_model.GetStorageSuggestionDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionDownloadUrlWithOptions(project, request, headers, runtime);
  }

  /**
   * Estimates the cost changes of tables and partitions in a project based on custom infrequent access and long-term storage thresholds. The first query may trigger a calculation.
   * 
   * @param request - GetStorageSuggestionEstimateInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionEstimateInfoResponse
   */
  async getStorageSuggestionEstimateInfoWithOptions(project: string, request: $_model.GetStorageSuggestionEstimateInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionEstimateInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.dayToLongTerm)) {
      query["dayToLongTerm"] = request.dayToLongTerm;
    }

    if (!$dara.isNull(request.dayToLowFrequency)) {
      query["dayToLowFrequency"] = request.dayToLowFrequency;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partition)) {
      query["partition"] = request.partition;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.suggestType)) {
      query["suggestType"] = request.suggestType;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionEstimateInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/${$dara.URL.percentEncode(project)}/estimateInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionEstimateInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionEstimateInfoResponse({}));
  }

  /**
   * Estimates the cost changes of tables and partitions in a project based on custom infrequent access and long-term storage thresholds. The first query may trigger a calculation.
   * 
   * @param request - GetStorageSuggestionEstimateInfoRequest
   * @returns GetStorageSuggestionEstimateInfoResponse
   */
  async getStorageSuggestionEstimateInfo(project: string, request: $_model.GetStorageSuggestionEstimateInfoRequest): Promise<$_model.GetStorageSuggestionEstimateInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionEstimateInfoWithOptions(project, request, headers, runtime);
  }

  /**
   * Estimates the storage and access costs of a project based on custom thresholds for infrequent access and long-term storage. The first query may trigger computation.
   * 
   * @param request - GetStorageSuggestionEstimateSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionEstimateSummaryResponse
   */
  async getStorageSuggestionEstimateSummaryWithOptions(project: string, request: $_model.GetStorageSuggestionEstimateSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionEstimateSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dayToLongTerm)) {
      query["dayToLongTerm"] = request.dayToLongTerm;
    }

    if (!$dara.isNull(request.dayToLowFrequency)) {
      query["dayToLowFrequency"] = request.dayToLowFrequency;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionEstimateSummary",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/${$dara.URL.percentEncode(project)}/estimateSummary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionEstimateSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionEstimateSummaryResponse({}));
  }

  /**
   * Estimates the storage and access costs of a project based on custom thresholds for infrequent access and long-term storage. The first query may trigger computation.
   * 
   * @param request - GetStorageSuggestionEstimateSummaryRequest
   * @returns GetStorageSuggestionEstimateSummaryResponse
   */
  async getStorageSuggestionEstimateSummary(project: string, request: $_model.GetStorageSuggestionEstimateSummaryRequest): Promise<$_model.GetStorageSuggestionEstimateSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionEstimateSummaryWithOptions(project, request, headers, runtime);
  }

  /**
   * Queries the tiered storage recommendation summary for the current tenant in a specified region, including the storage volume and costs for each storage type and the overall total.
   * 
   * @param request - GetStorageSuggestionSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionSummaryResponse
   */
  async getStorageSuggestionSummaryWithOptions(request: $_model.GetStorageSuggestionSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionSummary",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionSummaryResponse({}));
  }

  /**
   * Queries the tiered storage recommendation summary for the current tenant in a specified region, including the storage volume and costs for each storage type and the overall total.
   * 
   * @param request - GetStorageSuggestionSummaryRequest
   * @returns GetStorageSuggestionSummaryResponse
   */
  async getStorageSuggestionSummary(request: $_model.GetStorageSuggestionSummaryRequest): Promise<$_model.GetStorageSuggestionSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionSummaryWithOptions(request, headers, runtime);
  }

  /**
   * Queries the tiered storage suggestion summary for a specified project and compares the current storage volume and costs with the estimated results of the suggested plan.
   * 
   * @param request - GetStorageSuggestionSummaryByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSuggestionSummaryByProjectResponse
   */
  async getStorageSuggestionSummaryByProjectWithOptions(project: string, request: $_model.GetStorageSuggestionSummaryByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSuggestionSummaryByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSuggestionSummaryByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/cost/${$dara.URL.percentEncode(project)}/summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSuggestionSummaryByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSuggestionSummaryByProjectResponse({}));
  }

  /**
   * Queries the tiered storage suggestion summary for a specified project and compares the current storage volume and costs with the estimated results of the suggested plan.
   * 
   * @param request - GetStorageSuggestionSummaryByProjectRequest
   * @returns GetStorageSuggestionSummaryByProjectResponse
   */
  async getStorageSuggestionSummaryByProject(project: string, request: $_model.GetStorageSuggestionSummaryByProjectRequest): Promise<$_model.GetStorageSuggestionSummaryByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSuggestionSummaryByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Retrieves the year-over-year changes in storage trends.
   * 
   * @param tmpReq - GetStorageSummaryComparedRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStorageSummaryComparedResponse
   */
  async getStorageSummaryComparedWithOptions(type: string, tmpReq: $_model.GetStorageSummaryComparedRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetStorageSummaryComparedResponse> {
    tmpReq.validate();
    let request = new $_model.GetStorageSummaryComparedShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.projects)) {
      request.projectsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.projects, "projects", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.beginDate)) {
      query["beginDate"] = request.beginDate;
    }

    if (!$dara.isNull(request.endDate)) {
      query["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectsShrink)) {
      query["projects"] = request.projectsShrink;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStorageSummaryCompared",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/${$dara.URL.percentEncode(type)}/compared`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStorageSummaryComparedResponse>(await this.callApi(params, req, runtime), new $_model.GetStorageSummaryComparedResponse({}));
  }

  /**
   * Retrieves the year-over-year changes in storage trends.
   * 
   * @param request - GetStorageSummaryComparedRequest
   * @returns GetStorageSummaryComparedResponse
   */
  async getStorageSummaryCompared(type: string, request: $_model.GetStorageSummaryComparedRequest): Promise<$_model.GetStorageSummaryComparedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getStorageSummaryComparedWithOptions(type, request, headers, runtime);
  }

  /**
   * Queries the sub-statuses of a specified job instance to help you understand the execution process of the instance.
   * 
   * @param tmpReq - GetSubStatusHistoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubStatusHistoryResponse
   */
  async getSubStatusHistoryWithOptions(project: string, instance: string, tmpReq: $_model.GetSubStatusHistoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubStatusHistoryResponse> {
    tmpReq.validate();
    let request = new $_model.GetSubStatusHistoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubStatusHistory",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/subStatusHistory`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubStatusHistoryResponse>(await this.callApi(params, req, runtime), new $_model.GetSubStatusHistoryResponse({}));
  }

  /**
   * Queries the sub-statuses of a specified job instance to help you understand the execution process of the instance.
   * 
   * @param request - GetSubStatusHistoryRequest
   * @returns GetSubStatusHistoryResponse
   */
  async getSubStatusHistory(project: string, instance: string, request: $_model.GetSubStatusHistoryRequest): Promise<$_model.GetSubStatusHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSubStatusHistoryWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Retrieves information about MaxCompute internal tables, views, external tables, clustered tables, or transactional tables.
   * 
   * @param request - GetTableInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableInfoResponse
   */
  async getTableInfoWithOptions(projectName: string, tableName: string, request: $_model.GetTableInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/tables/${$dara.URL.percentEncode(tableName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetTableInfoResponse({}));
  }

  /**
   * Retrieves information about MaxCompute internal tables, views, external tables, clustered tables, or transactional tables.
   * 
   * @param request - GetTableInfoRequest
   * @returns GetTableInfoResponse
   */
  async getTableInfo(projectName: string, tableName: string, request: $_model.GetTableInfoRequest): Promise<$_model.GetTableInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableInfoWithOptions(projectName, tableName, request, headers, runtime);
  }

  /**
   * Queries the task type of a specified job instance. For MaxFrame tasks, the return value consists of the task type, an underscore, and the execution command.
   * 
   * @param tmpReq - GetTaskTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTaskTypeResponse
   */
  async getTaskTypeWithOptions(project: string, instance: string, tmpReq: $_model.GetTaskTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTaskTypeResponse> {
    tmpReq.validate();
    let request = new $_model.GetTaskTypeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTaskType",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/taskType`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTaskTypeResponse>(await this.callApi(params, req, runtime), new $_model.GetTaskTypeResponse({}));
  }

  /**
   * Queries the task type of a specified job instance. For MaxFrame tasks, the return value consists of the task type, an underscore, and the execution command.
   * 
   * @param request - GetTaskTypeRequest
   * @returns GetTaskTypeResponse
   */
  async getTaskType(project: string, instance: string, request: $_model.GetTaskTypeRequest): Promise<$_model.GetTaskTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTaskTypeWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Queries the MaxCompute tenant ID and the settings for a specified region.
   * 
   * @param request - GetTenantRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantResponse
   */
  async getTenantWithOptions(request: $_model.GetTenantRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenant",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantResponse({}));
  }

  /**
   * Queries the MaxCompute tenant ID and the settings for a specified region.
   * 
   * @param request - GetTenantRequest
   * @returns GetTenantResponse
   */
  async getTenant(request: $_model.GetTenantRequest): Promise<$_model.GetTenantResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTenantWithOptions(request, headers, runtime);
  }

  /**
   * Queries the policy of a specified tenant role. Returns an empty policy document if no policy is set.
   * 
   * @param request - GetTenantRolePolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantRolePolicyResponse
   */
  async getTenantRolePolicyWithOptions(roleName: string, request: $_model.GetTenantRolePolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantRolePolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenantRolePolicy",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/roles/${$dara.URL.percentEncode(roleName)}/policy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantRolePolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantRolePolicyResponse({}));
  }

  /**
   * Queries the policy of a specified tenant role. Returns an empty policy document if no policy is set.
   * 
   * @param request - GetTenantRolePolicyRequest
   * @returns GetTenantRolePolicyResponse
   */
  async getTenantRolePolicy(roleName: string, request: $_model.GetTenantRolePolicyRequest): Promise<$_model.GetTenantRolePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTenantRolePolicyWithOptions(roleName, request, headers, runtime);
  }

  /**
   * Queries the setting switches for a specified MaxCompute tenant and region.
   * 
   * @param request - GetTenantSettingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantSettingResponse
   */
  async getTenantSettingWithOptions(request: $_model.GetTenantSettingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantSettingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenantSetting",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/settings`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantSettingResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantSettingResponse({}));
  }

  /**
   * Queries the setting switches for a specified MaxCompute tenant and region.
   * 
   * @param request - GetTenantSettingRequest
   * @returns GetTenantSettingResponse
   */
  async getTenantSetting(request: $_model.GetTenantSettingRequest): Promise<$_model.GetTenantSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTenantSettingWithOptions(request, headers, runtime);
  }

  /**
   * Queries a user in the current tenant by account ID and returns the account information and associated tenant roles.
   * 
   * @param request - GetTenantUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantUserResponse
   */
  async getTenantUserWithOptions(request: $_model.GetTenantUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantUserResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountId)) {
      query["accountId"] = request.accountId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenantUser",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/user`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantUserResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantUserResponse({}));
  }

  /**
   * Queries a user in the current tenant by account ID and returns the account information and associated tenant roles.
   * 
   * @param request - GetTenantUserRequest
   * @returns GetTenantUserResponse
   */
  async getTenantUser(request: $_model.GetTenantUserRequest): Promise<$_model.GetTenantUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTenantUserWithOptions(request, headers, runtime);
  }

  /**
   * Obtains the trusted projects of the current project.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTrustedProjectsResponse
   */
  async getTrustedProjectsWithOptions(projectName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTrustedProjectsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTrustedProjects",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/trustedProjects`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTrustedProjectsResponse>(await this.callApi(params, req, runtime), new $_model.GetTrustedProjectsResponse({}));
  }

  /**
   * Obtains the trusted projects of the current project.
   * @returns GetTrustedProjectsResponse
   */
  async getTrustedProjects(projectName: string): Promise<$_model.GetTrustedProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTrustedProjectsWithOptions(projectName, headers, runtime);
  }

  /**
   * Queries the name and security level of a single project member based on the project name and user ID.
   * 
   * @param request - GetUserInfoByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserInfoByProjectResponse
   */
  async getUserInfoByProjectWithOptions(projectName: string, userId: string, request: $_model.GetUserInfoByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserInfoByProjectResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserInfoByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/usersInfo/${$dara.URL.percentEncode(userId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserInfoByProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetUserInfoByProjectResponse({}));
  }

  /**
   * Queries the name and security level of a single project member based on the project name and user ID.
   * 
   * @param request - GetUserInfoByProjectRequest
   * @returns GetUserInfoByProjectResponse
   */
  async getUserInfoByProject(projectName: string, userId: string, request: $_model.GetUserInfoByProjectRequest): Promise<$_model.GetUserInfoByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserInfoByProjectWithOptions(projectName, userId, request, headers, runtime);
  }

  /**
   * Stops multiple specified MaxCompute job instances in batches. Each item requires both the instance ID and the project name. Multiple instances in a single request are processed independently. If one item fails, other instances may have already been stopped.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause**: The `instanceId` in the request did not pass the MaxQA job validation.
   * **Solution**: If you receive `invalid MaxQA job`, use `ListJobInfos` to verify the `instanceId` and job status. Confirm that the job to be stopped is the target job and is still running before you retry.
   * 
   * @param request - KillJobsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns KillJobsResponse
   */
  async killJobsWithOptions(request: $_model.KillJobsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.KillJobsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "KillJobs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/kill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.KillJobsResponse>(await this.callApi(params, req, runtime), new $_model.KillJobsResponse({}));
  }

  /**
   * Stops multiple specified MaxCompute job instances in batches. Each item requires both the instance ID and the project name. Multiple instances in a single request are processed independently. If one item fails, other instances may have already been stopped.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause**: The `instanceId` in the request did not pass the MaxQA job validation.
   * **Solution**: If you receive `invalid MaxQA job`, use `ListJobInfos` to verify the `instanceId` and job status. Confirm that the job to be stopped is the target job and is still running before you retry.
   * 
   * @param request - KillJobsRequest
   * @returns KillJobsResponse
   */
  async killJobs(request: $_model.KillJobsRequest): Promise<$_model.KillJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.killJobsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the names and types of roles under a specified MaxCompute tenant. You can query role policies by calling GetTenantRolePolicy.
   * 
   * @param request - ListAllTenantRolesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAllTenantRolesResponse
   */
  async listAllTenantRolesWithOptions(request: $_model.ListAllTenantRolesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAllTenantRolesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAllTenantRoles",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/roles`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAllTenantRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListAllTenantRolesResponse({}));
  }

  /**
   * Lists the names and types of roles under a specified MaxCompute tenant. You can query role policies by calling GetTenantRolePolicy.
   * 
   * @param request - ListAllTenantRolesRequest
   * @returns ListAllTenantRolesResponse
   */
  async listAllTenantRoles(request: $_model.ListAllTenantRolesRequest): Promise<$_model.ListAllTenantRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAllTenantRolesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the list of analysis artifacts for the current account. Supports filtering by session and artifact type.
   * 
   * @param request - ListArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListArtifactsResponse
   */
  async listArtifactsWithOptions(request: $_model.ListArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.archived)) {
      query["archived"] = request.archived;
    }

    if (!$dara.isNull(request.conversationId)) {
      query["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.managedOnly)) {
      query["managedOnly"] = request.managedOnly;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.reportPath)) {
      query["reportPath"] = request.reportPath;
    }

    if (!$dara.isNull(request.search)) {
      query["search"] = request.search;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListArtifacts",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListArtifactsResponse({}));
  }

  /**
   * Performs a paging query to retrieve the list of analysis artifacts for the current account. Supports filtering by session and artifact type.
   * 
   * @param request - ListArtifactsRequest
   * @returns ListArtifactsResponse
   */
  async listArtifacts(request: $_model.ListArtifactsRequest): Promise<$_model.ListArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listArtifactsWithOptions(request, headers, runtime);
  }

  /**
   * Queries tables with automatic clustering benefit records for the current tenant in the current region by using paging to view the number of benefited jobs, saved compute resources, and shuffle data volume for each table.
   * 
   * @param request - ListAutoClusterInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterInfoResponse
   */
  async listAutoClusterInfoWithOptions(request: $_model.ListAutoClusterInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/autoCluster/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterInfoResponse({}));
  }

  /**
   * Queries tables with automatic clustering benefit records for the current tenant in the current region by using paging to view the number of benefited jobs, saved compute resources, and shuffle data volume for each table.
   * 
   * @param request - ListAutoClusterInfoRequest
   * @returns ListAutoClusterInfoResponse
   */
  async listAutoClusterInfo(request: $_model.ListAutoClusterInfoRequest): Promise<$_model.ListAutoClusterInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterInfoWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for tables that have actual benefit records of auto-clustering in a project, and returns the clustering application dates and actual benefits. You can filter the results by schema and table, or call GetAutoClusterInfo to view the current clustering configuration of a table.
   * 
   * @param request - ListAutoClusterInfoByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterInfoByProjectResponse
   */
  async listAutoClusterInfoByProjectWithOptions(project: string, request: $_model.ListAutoClusterInfoByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterInfoByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterInfoByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/autoCluster/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterInfoByProjectResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterInfoByProjectResponse({}));
  }

  /**
   * Performs a paging query for tables that have actual benefit records of auto-clustering in a project, and returns the clustering application dates and actual benefits. You can filter the results by schema and table, or call GetAutoClusterInfo to view the current clustering configuration of a table.
   * 
   * @param request - ListAutoClusterInfoByProjectRequest
   * @returns ListAutoClusterInfoByProjectResponse
   */
  async listAutoClusterInfoByProject(project: string, request: $_model.ListAutoClusterInfoByProjectRequest): Promise<$_model.ListAutoClusterInfoByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterInfoByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Performs a paged query on the actual benefits of auto-clustering for a specified table. The paging records are aggregated by job signature and include saved CU hours, shuffle data volume, and job duration.
   * 
   * @param request - ListAutoClusterJobInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterJobInfoResponse
   */
  async listAutoClusterJobInfoWithOptions(project: string, table: string, request: $_model.ListAutoClusterJobInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterJobInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sinceCreated)) {
      query["sinceCreated"] = request.sinceCreated;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/autoCluster/jobInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterJobInfoResponse({}));
  }

  /**
   * Performs a paged query on the actual benefits of auto-clustering for a specified table. The paging records are aggregated by job signature and include saved CU hours, shuffle data volume, and job duration.
   * 
   * @param request - ListAutoClusterJobInfoRequest
   * @returns ListAutoClusterJobInfoResponse
   */
  async listAutoClusterJobInfo(project: string, table: string, request: $_model.ListAutoClusterJobInfoRequest): Promise<$_model.ListAutoClusterJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterJobInfoWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the clustering suggestions for tables of the current tenant in the current region. The paging results include the recommended cluster keys, bucketing count, recommendation score, and estimated shuffle data volume to be saved.
   * 
   * @param request - ListAutoClusterSuggestionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterSuggestionResponse
   */
  async listAutoClusterSuggestionWithOptions(request: $_model.ListAutoClusterSuggestionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterSuggestionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterSuggestion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/autoCluster/suggestion`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterSuggestionResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterSuggestionResponse({}));
  }

  /**
   * Performs a paged query to retrieve the clustering suggestions for tables of the current tenant in the current region. The paging results include the recommended cluster keys, bucketing count, recommendation score, and estimated shuffle data volume to be saved.
   * 
   * @param request - ListAutoClusterSuggestionRequest
   * @returns ListAutoClusterSuggestionResponse
   */
  async listAutoClusterSuggestion(request: $_model.ListAutoClusterSuggestionRequest): Promise<$_model.ListAutoClusterSuggestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterSuggestionWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the auto-clustering recommendations for a project in a specified analysis batch, and returns the recommended configurations, recommendation scores, and estimated Shuffle data savings. The results can be filtered by schema and table.
   * 
   * @param request - ListAutoClusterSuggestionByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterSuggestionByProjectResponse
   */
  async listAutoClusterSuggestionByProjectWithOptions(project: string, request: $_model.ListAutoClusterSuggestionByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterSuggestionByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterSuggestionByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/autoCluster/suggestion`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterSuggestionByProjectResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterSuggestionByProjectResponse({}));
  }

  /**
   * Performs a paging query for the auto-clustering recommendations for a project in a specified analysis batch, and returns the recommended configurations, recommendation scores, and estimated Shuffle data savings. The results can be filtered by schema and table.
   * 
   * @param request - ListAutoClusterSuggestionByProjectRequest
   * @returns ListAutoClusterSuggestionByProjectResponse
   */
  async listAutoClusterSuggestionByProject(project: string, request: $_model.ListAutoClusterSuggestionByProjectRequest): Promise<$_model.ListAutoClusterSuggestionByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterSuggestionByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the job instances that can benefit from the specified table in a selected analysis batch and the estimated shuffle data volume that can be saved for each instance.
   * 
   * @param request - ListAutoClusterSuggestionJobInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoClusterSuggestionJobInfoResponse
   */
  async listAutoClusterSuggestionJobInfoWithOptions(project: string, table: string, request: $_model.ListAutoClusterSuggestionJobInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoClusterSuggestionJobInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoClusterSuggestionJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/autoCluster/suggestion/jobInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoClusterSuggestionJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoClusterSuggestionJobInfoResponse({}));
  }

  /**
   * Performs a paging query to retrieve the job instances that can benefit from the specified table in a selected analysis batch and the estimated shuffle data volume that can be saved for each instance.
   * 
   * @param request - ListAutoClusterSuggestionJobInfoRequest
   * @returns ListAutoClusterSuggestionJobInfoResponse
   */
  async listAutoClusterSuggestionJobInfo(project: string, table: string, request: $_model.ListAutoClusterSuggestionJobInfoRequest): Promise<$_model.ListAutoClusterSuggestionJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoClusterSuggestionJobInfoWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the automatic materialized view benefit records for the current tenant within a specified date range, and supports paging and sorting by metrics such as the hit count.
   * 
   * @param request - ListAutoMvRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoMvResponse
   */
  async listAutoMvWithOptions(request: $_model.ListAutoMvRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoMvResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoMv",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/autoMv/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoMvResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoMvResponse({}));
  }

  /**
   * Performs a paged query to retrieve the automatic materialized view benefit records for the current tenant within a specified date range, and supports paging and sorting by metrics such as the hit count.
   * 
   * @param request - ListAutoMvRequest
   * @returns ListAutoMvResponse
   */
  async listAutoMv(request: $_model.ListAutoMvRequest): Promise<$_model.ListAutoMvResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoMvWithOptions(request, headers, runtime);
  }

  /**
   * Queries the benefit records of automatic materialized views for a specified project within a specified date range by using paging. The records support sorting by metrics such as the hit count.
   * 
   * @param request - ListAutoMvByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoMvByProjectResponse
   */
  async listAutoMvByProjectWithOptions(project: string, request: $_model.ListAutoMvByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoMvByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoMvByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(project)}/autoMv/info`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoMvByProjectResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoMvByProjectResponse({}));
  }

  /**
   * Queries the benefit records of automatic materialized views for a specified project within a specified date range by using paging. The records support sorting by metrics such as the hit count.
   * 
   * @param request - ListAutoMvByProjectRequest
   * @returns ListAutoMvByProjectResponse
   */
  async listAutoMvByProject(project: string, request: $_model.ListAutoMvByProjectRequest): Promise<$_model.ListAutoMvByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoMvByProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Lists the automatic materialized view settings and storage quotas for projects of the current tenant by page.
   * 
   * @param request - ListAutoMvProjectsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoMvProjectsResponse
   */
  async listAutoMvProjectsWithOptions(request: $_model.ListAutoMvProjectsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoMvProjectsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoMvProjects",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/autoMv/properties`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoMvProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoMvProjectsResponse({}));
  }

  /**
   * Lists the automatic materialized view settings and storage quotas for projects of the current tenant by page.
   * 
   * @param request - ListAutoMvProjectsRequest
   * @returns ListAutoMvProjectsResponse
   */
  async listAutoMvProjects(request: $_model.ListAutoMvProjectsRequest): Promise<$_model.ListAutoMvProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAutoMvProjectsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the destination regions available for cross-region replication for a specified MaxCompute project and returns a list of region IDs. You can call this operation before configuring cross-region replication for a project to confirm the available destination regions. This operation is free of charge.
   * 
   * @param request - ListAvailableReplicationRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAvailableReplicationRegionsResponse
   */
  async listAvailableReplicationRegionsWithOptions(projectName: string, request: $_model.ListAvailableReplicationRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAvailableReplicationRegionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAvailableReplicationRegions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications/${$dara.URL.percentEncode(projectName)}/availableReplicationRegions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAvailableReplicationRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAvailableReplicationRegionsResponse({}));
  }

  /**
   * Queries the destination regions available for cross-region replication for a specified MaxCompute project and returns a list of region IDs. You can call this operation before configuring cross-region replication for a project to confirm the available destination regions. This operation is free of charge.
   * 
   * @param request - ListAvailableReplicationRegionsRequest
   * @returns ListAvailableReplicationRegionsResponse
   */
  async listAvailableReplicationRegions(projectName: string, request: $_model.ListAvailableReplicationRegionsRequest): Promise<$_model.ListAvailableReplicationRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAvailableReplicationRegionsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Lists job compute usage at the instance level.
   * 
   * @param request - ListComputeMetricsByInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListComputeMetricsByInstanceResponse
   */
  async listComputeMetricsByInstanceWithOptions(request: $_model.ListComputeMetricsByInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListComputeMetricsByInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.jobOwner)) {
      body["jobOwner"] = request.jobOwner;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.signature)) {
      body["signature"] = request.signature;
    }

    if (!$dara.isNull(request.specCodes)) {
      body["specCodes"] = request.specCodes;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.types)) {
      body["types"] = request.types;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListComputeMetricsByInstance",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/computeMetrics/listByInstance`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListComputeMetricsByInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ListComputeMetricsByInstanceResponse({}));
  }

  /**
   * Lists job compute usage at the instance level.
   * 
   * @param request - ListComputeMetricsByInstanceRequest
   * @returns ListComputeMetricsByInstanceResponse
   */
  async listComputeMetricsByInstance(request: $_model.ListComputeMetricsByInstanceRequest): Promise<$_model.ListComputeMetricsByInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listComputeMetricsByInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of job compute usage by signature.
   * 
   * @remarks
   * Queries the details of jobs by signature.
   * 
   * @param request - ListComputeMetricsBySignatureRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListComputeMetricsBySignatureResponse
   */
  async listComputeMetricsBySignatureWithOptions(request: $_model.ListComputeMetricsBySignatureRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListComputeMetricsBySignatureResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.jobOwner)) {
      body["jobOwner"] = request.jobOwner;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.signature)) {
      body["signature"] = request.signature;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.types)) {
      body["types"] = request.types;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListComputeMetricsBySignature",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/computeMetrics/listBySignature`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListComputeMetricsBySignatureResponse>(await this.callApi(params, req, runtime), new $_model.ListComputeMetricsBySignatureResponse({}));
  }

  /**
   * Queries the details of job compute usage by signature.
   * 
   * @remarks
   * Queries the details of jobs by signature.
   * 
   * @param request - ListComputeMetricsBySignatureRequest
   * @returns ListComputeMetricsBySignatureResponse
   */
  async listComputeMetricsBySignature(request: $_model.ListComputeMetricsBySignatureRequest): Promise<$_model.ListComputeMetricsBySignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listComputeMetricsBySignatureWithOptions(request, headers, runtime);
  }

  /**
   * Lists compute quota plans.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListComputeQuotaPlanResponse
   */
  async listComputeQuotaPlanWithOptions(nickname: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListComputeQuotaPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.ListComputeQuotaPlanResponse({}));
  }

  /**
   * Lists compute quota plans.
   * @returns ListComputeQuotaPlanResponse
   */
  async listComputeQuotaPlan(nickname: string): Promise<$_model.ListComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listComputeQuotaPlanWithOptions(nickname, headers, runtime);
  }

  /**
   * Performs a paging query on the agent session list for the current account. You can filter the results by status, agent type, keyword, and session ID.
   * 
   * @param request - ListConversationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConversationsResponse
   */
  async listConversationsWithOptions(request: $_model.ListConversationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConversationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentType)) {
      query["agentType"] = request.agentType;
    }

    if (!$dara.isNull(request.conversationId)) {
      query["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConversations",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/conversations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConversationsResponse>(await this.callApi(params, req, runtime), new $_model.ListConversationsResponse({}));
  }

  /**
   * Performs a paging query on the agent session list for the current account. You can filter the results by status, agent type, keyword, and session ID.
   * 
   * @param request - ListConversationsRequest
   * @returns ListConversationsResponse
   */
  async listConversations(request: $_model.ListConversationsRequest): Promise<$_model.ListConversationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConversationsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the internal table replication status of a specified project in the backup region by using a paged query. The results include the primary and secondary data version times, version time difference, and consistency. You can filter the results by exact schema name and table name. If no matching replication nodes are found, an empty table list is returned and paging information is omitted.
   * 
   * @param request - ListCrossRegionRepTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCrossRegionRepTablesResponse
   */
  async listCrossRegionRepTablesWithOptions(projectName: string, request: $_model.ListCrossRegionRepTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCrossRegionRepTablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backupRegion)) {
      query["backupRegion"] = request.backupRegion;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.tableName)) {
      query["tableName"] = request.tableName;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCrossRegionRepTables",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications/${$dara.URL.percentEncode(projectName)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCrossRegionRepTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListCrossRegionRepTablesResponse({}));
  }

  /**
   * Queries the internal table replication status of a specified project in the backup region by using a paged query. The results include the primary and secondary data version times, version time difference, and consistency. You can filter the results by exact schema name and table name. If no matching replication nodes are found, an empty table list is returned and paging information is omitted.
   * 
   * @param request - ListCrossRegionRepTablesRequest
   * @returns ListCrossRegionRepTablesResponse
   */
  async listCrossRegionRepTables(projectName: string, request: $_model.ListCrossRegionRepTablesRequest): Promise<$_model.ListCrossRegionRepTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCrossRegionRepTablesWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Performs a paging query for cross-region replication tasks for which no primary/secondary switchover has been executed. The results can be filtered by source project name and backup region. The results are sorted by task ID in ascending order and include the source region, backup region, replicated data volume, and the time of the most recent security snapshot.
   * 
   * @param request - ListCrossRegionReplicationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCrossRegionReplicationsResponse
   */
  async listCrossRegionReplicationsWithOptions(request: $_model.ListCrossRegionReplicationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCrossRegionReplicationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backupRegion)) {
      query["backupRegion"] = request.backupRegion;
    }

    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCrossRegionReplications",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCrossRegionReplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListCrossRegionReplicationsResponse({}));
  }

  /**
   * Performs a paging query for cross-region replication tasks for which no primary/secondary switchover has been executed. The results can be filtered by source project name and backup region. The results are sorted by task ID in ascending order and include the source region, backup region, replicated data volume, and the time of the most recent security snapshot.
   * 
   * @param request - ListCrossRegionReplicationsRequest
   * @returns ListCrossRegionReplicationsResponse
   */
  async listCrossRegionReplications(request: $_model.ListCrossRegionReplicationsRequest): Promise<$_model.ListCrossRegionReplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCrossRegionReplicationsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on zone-disaster recovery projects in a specified region by using paging. Supports fuzzy filtering by project name and returns the storage disaster recovery status, active zone status, and disaster recovery registration time of each project.
   * 
   * @param request - ListDisasterRecoveriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveriesResponse
   */
  async listDisasterRecoveriesWithOptions(request: $_model.ListDisasterRecoveriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDisasterRecoveries",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveriesResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveriesResponse({}));
  }

  /**
   * Performs a paged query on zone-disaster recovery projects in a specified region by using paging. Supports fuzzy filtering by project name and returns the storage disaster recovery status, active zone status, and disaster recovery registration time of each project.
   * 
   * @param request - ListDisasterRecoveriesRequest
   * @returns ListDisasterRecoveriesResponse
   */
  async listDisasterRecoveries(request: $_model.ListDisasterRecoveriesRequest): Promise<$_model.ListDisasterRecoveriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveriesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the zones configured for zone-disaster recovery in a specified MaxCompute project, and retrieves the storage readiness and compute disaster recovery status of each zone. Compute quota information is also returned for the zones where the source and disaster recovery clusters reside.
   * 
   * @param request - ListDisasterRecoveryAzRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryAzResponse
   */
  async listDisasterRecoveryAzWithOptions(projectName: string, request: $_model.ListDisasterRecoveryAzRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryAzResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDisasterRecoveryAz",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries/${$dara.URL.percentEncode(projectName)}/az`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryAzResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryAzResponse({}));
  }

  /**
   * Queries the zones configured for zone-disaster recovery in a specified MaxCompute project, and retrieves the storage readiness and compute disaster recovery status of each zone. Compute quota information is also returned for the zones where the source and disaster recovery clusters reside.
   * 
   * @param request - ListDisasterRecoveryAzRequest
   * @returns ListDisasterRecoveryAzResponse
   */
  async listDisasterRecoveryAz(projectName: string, request: $_model.ListDisasterRecoveryAzRequest): Promise<$_model.ListDisasterRecoveryAzResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryAzWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Performs a paged query on the zone-disaster recovery status of partitions in a specified MaxCompute project and table. Supports paging and exact filtering by schema name and partition name. The response includes the partition name, logical data volume, disaster recovery readiness status, and last modified time.
   * 
   * @param request - ListDisasterRecoveryPartitionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryPartitionsResponse
   */
  async listDisasterRecoveryPartitionsWithOptions(projectName: string, tableName: string, request: $_model.ListDisasterRecoveryPartitionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryPartitionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partitionName)) {
      query["partitionName"] = request.partitionName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDisasterRecoveryPartitions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries/${$dara.URL.percentEncode(projectName)}/tables/${$dara.URL.percentEncode(tableName)}/partitions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryPartitionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryPartitionsResponse({}));
  }

  /**
   * Performs a paged query on the zone-disaster recovery status of partitions in a specified MaxCompute project and table. Supports paging and exact filtering by schema name and partition name. The response includes the partition name, logical data volume, disaster recovery readiness status, and last modified time.
   * 
   * @param request - ListDisasterRecoveryPartitionsRequest
   * @returns ListDisasterRecoveryPartitionsResponse
   */
  async listDisasterRecoveryPartitions(projectName: string, tableName: string, request: $_model.ListDisasterRecoveryPartitionsRequest): Promise<$_model.ListDisasterRecoveryPartitionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryPartitionsWithOptions(projectName, tableName, request, headers, runtime);
  }

  /**
   * Queries the zone-disaster recovery status of tables in a specified MaxCompute project using paging, and supports exact filtering by schema name and table name. The returned information includes whether a table is partitioned, the logical data size, the disaster recovery coverage ratio, and the last modified time.
   * 
   * @param request - ListDisasterRecoveryTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryTablesResponse
   */
  async listDisasterRecoveryTablesWithOptions(projectName: string, request: $_model.ListDisasterRecoveryTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryTablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.tableName)) {
      query["tableName"] = request.tableName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDisasterRecoveryTables",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveries/${$dara.URL.percentEncode(projectName)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryTablesResponse({}));
  }

  /**
   * Queries the zone-disaster recovery status of tables in a specified MaxCompute project using paging, and supports exact filtering by schema name and table name. The returned information includes whether a table is partitioned, the logical data size, the disaster recovery coverage ratio, and the last modified time.
   * 
   * @param request - ListDisasterRecoveryTablesRequest
   * @returns ListDisasterRecoveryTablesResponse
   */
  async listDisasterRecoveryTables(projectName: string, request: $_model.ListDisasterRecoveryTablesRequest): Promise<$_model.ListDisasterRecoveryTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryTablesWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the supported MaxCompute service endpoints and Tunnel data transfer endpoints in a specified region. Results are grouped by Internet, VPC, and Alibaba Cloud product interconnect network. Only configured network types for the region are returned.
   * 
   * @param request - ListEndpointByRegionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEndpointByRegionResponse
   */
  async listEndpointByRegionWithOptions(request: $_model.ListEndpointByRegionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEndpointByRegionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEndpointByRegion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/endpoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEndpointByRegionResponse>(await this.callApi(params, req, runtime), new $_model.ListEndpointByRegionResponse({}));
  }

  /**
   * Queries the supported MaxCompute service endpoints and Tunnel data transfer endpoints in a specified region. Results are grouped by Internet, VPC, and Alibaba Cloud product interconnect network. Only configured network types for the region are returned.
   * 
   * @param request - ListEndpointByRegionRequest
   * @returns ListEndpointByRegionResponse
   */
  async listEndpointByRegion(request: $_model.ListEndpointByRegionRequest): Promise<$_model.ListEndpointByRegionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEndpointByRegionWithOptions(request, headers, runtime);
  }

  /**
   * Obtains functions in a MaxCompute project.
   * 
   * @param request - ListFunctionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFunctionsResponse
   */
  async listFunctionsWithOptions(projectName: string, request: $_model.ListFunctionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListFunctionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFunctions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/functions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFunctionsResponse>(await this.callApi(params, req, runtime), new $_model.ListFunctionsResponse({}));
  }

  /**
   * Obtains functions in a MaxCompute project.
   * 
   * @param request - ListFunctionsRequest
   * @returns ListFunctionsResponse
   */
  async listFunctions(projectName: string, request: $_model.ListFunctionsRequest): Promise<$_model.ListFunctionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listFunctionsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Performs a paging query for images by image type and name prefix.
   * 
   * @param request - ListImagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImagesResponse
   */
  async listImagesWithOptions(request: $_model.ListImagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListImagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListImages",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/images`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImagesResponse>(await this.callApi(params, req, runtime), new $_model.ListImagesResponse({}));
  }

  /**
   * Performs a paging query for images by image type and name prefix.
   * 
   * @param request - ListImagesRequest
   * @returns ListImagesResponse
   */
  async listImages(request: $_model.ListImagesRequest): Promise<$_model.ListImagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listImagesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of instances that require cost analysis for a specific time period.
   * 
   * @remarks
   * Retrieves the projects that require cost analysis.
   * 
   * @param request - ListInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesResponse
   */
  async listInstancesWithOptions(request: $_model.ListInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      query["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["startDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstances",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/bills/instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesResponse({}));
  }

  /**
   * Retrieves the list of instances that require cost analysis for a specific time period.
   * 
   * @remarks
   * Retrieves the projects that require cost analysis.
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
   * Queries a list of jobs.
   * 
   * @param request - ListJobInfosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobInfosResponse
   */
  async listJobInfosWithOptions(request: $_model.ListJobInfosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobInfosResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extNodeIdList)) {
      body["extNodeIdList"] = request.extNodeIdList;
    }

    if (!$dara.isNull(request.extNodeNameList)) {
      body["extNodeNameList"] = request.extNodeNameList;
    }

    if (!$dara.isNull(request.from)) {
      body["from"] = request.from;
    }

    if (!$dara.isNull(request.instanceIdList)) {
      body["instanceIdList"] = request.instanceIdList;
    }

    if (!$dara.isNull(request.jobOwnerList)) {
      body["jobOwnerList"] = request.jobOwnerList;
    }

    if (!$dara.isNull(request.priorityList)) {
      body["priorityList"] = request.priorityList;
    }

    if (!$dara.isNull(request.projectList)) {
      body["projectList"] = request.projectList;
    }

    if (!$dara.isNull(request.quotaNickname)) {
      body["quotaNickname"] = request.quotaNickname;
    }

    if (!$dara.isNull(request.sceneTagList)) {
      body["sceneTagList"] = request.sceneTagList;
    }

    if (!$dara.isNull(request.signatureList)) {
      body["signatureList"] = request.signatureList;
    }

    if (!$dara.isNull(request.sortByList)) {
      body["sortByList"] = request.sortByList;
    }

    if (!$dara.isNull(request.sortOrderList)) {
      body["sortOrderList"] = request.sortOrderList;
    }

    if (!$dara.isNull(request.statusList)) {
      body["statusList"] = request.statusList;
    }

    if (!$dara.isNull(request.taskNameList)) {
      body["taskNameList"] = request.taskNameList;
    }

    if (!$dara.isNull(request.to)) {
      body["to"] = request.to;
    }

    if (!$dara.isNull(request.typeList)) {
      body["typeList"] = request.typeList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJobInfos",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobInfosResponse>(await this.callApi(params, req, runtime), new $_model.ListJobInfosResponse({}));
  }

  /**
   * Queries a list of jobs.
   * 
   * @param request - ListJobInfosRequest
   * @returns ListJobInfosResponse
   */
  async listJobInfos(request: $_model.ListJobInfosRequest): Promise<$_model.ListJobInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listJobInfosWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the performance metrics of completed jobs.
   * 
   * @param request - ListJobMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobMetricResponse
   */
  async listJobMetricWithOptions(request: $_model.ListJobMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.group)) {
      body["group"] = request.group;
    }

    if (!$dara.isNull(request.metric)) {
      body["metric"] = request.metric;
    }

    if (!$dara.isNull(request.period)) {
      body["period"] = request.period;
    }

    if (!$dara.isNull(request.project)) {
      body["project"] = request.project;
    }

    if (!$dara.isNull(request.quota)) {
      body["quota"] = request.quota;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJobMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/metric`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobMetricResponse>(await this.callApi(params, req, runtime), new $_model.ListJobMetricResponse({}));
  }

  /**
   * Retrieves the performance metrics of completed jobs.
   * 
   * @param request - ListJobMetricRequest
   * @returns ListJobMetricResponse
   */
  async listJobMetric(request: $_model.ListJobMetricRequest): Promise<$_model.ListJobMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listJobMetricWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves job snapshot data at a specific point in time.
   * 
   * @param request - ListJobSnapshotInfosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobSnapshotInfosResponse
   */
  async listJobSnapshotInfosWithOptions(request: $_model.ListJobSnapshotInfosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobSnapshotInfosResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extNodeIdList)) {
      body["extNodeIdList"] = request.extNodeIdList;
    }

    if (!$dara.isNull(request.from)) {
      body["from"] = request.from;
    }

    if (!$dara.isNull(request.instanceIdList)) {
      body["instanceIdList"] = request.instanceIdList;
    }

    if (!$dara.isNull(request.jobOwnerList)) {
      body["jobOwnerList"] = request.jobOwnerList;
    }

    if (!$dara.isNull(request.priorityList)) {
      body["priorityList"] = request.priorityList;
    }

    if (!$dara.isNull(request.projectList)) {
      body["projectList"] = request.projectList;
    }

    if (!$dara.isNull(request.quotaNickname)) {
      body["quotaNickname"] = request.quotaNickname;
    }

    if (!$dara.isNull(request.signatureList)) {
      body["signatureList"] = request.signatureList;
    }

    if (!$dara.isNull(request.sortByList)) {
      body["sortByList"] = request.sortByList;
    }

    if (!$dara.isNull(request.sortOrderList)) {
      body["sortOrderList"] = request.sortOrderList;
    }

    if (!$dara.isNull(request.statusList)) {
      body["statusList"] = request.statusList;
    }

    if (!$dara.isNull(request.to)) {
      body["to"] = request.to;
    }

    if (!$dara.isNull(request.typeList)) {
      body["typeList"] = request.typeList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJobSnapshotInfos",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/snapshot`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobSnapshotInfosResponse>(await this.callApi(params, req, runtime), new $_model.ListJobSnapshotInfosResponse({}));
  }

  /**
   * Retrieves job snapshot data at a specific point in time.
   * 
   * @param request - ListJobSnapshotInfosRequest
   * @returns ListJobSnapshotInfosResponse
   */
  async listJobSnapshotInfos(request: $_model.ListJobSnapshotInfosRequest): Promise<$_model.ListJobSnapshotInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listJobSnapshotInfosWithOptions(request, headers, runtime);
  }

  /**
   * Lists the Livy servers of the current caller. Supports filtering by status, project, compute quota, image type, and configuration.
   * 
   * @param request - ListLivyServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLivyServerResponse
   */
  async listLivyServerWithOptions(request: $_model.ListLivyServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListLivyServerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageType)) {
      query["imageType"] = request.imageType;
    }

    if (!$dara.isNull(request.livyConfig)) {
      query["livyConfig"] = request.livyConfig;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.quotaNickName)) {
      query["quotaNickName"] = request.quotaNickName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLivyServer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLivyServerResponse>(await this.callApi(params, req, runtime), new $_model.ListLivyServerResponse({}));
  }

  /**
   * Lists the Livy servers of the current caller. Supports filtering by status, project, compute quota, image type, and configuration.
   * 
   * @param request - ListLivyServerRequest
   * @returns ListLivyServerResponse
   */
  async listLivyServer(request: $_model.ListLivyServerRequest): Promise<$_model.ListLivyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listLivyServerWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query on the jobs that use a specified materialized view, and the compute resources consumed and saved by using the view.
   * 
   * @param request - ListMaterializedViewJobInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMaterializedViewJobInfoResponse
   */
  async listMaterializedViewJobInfoWithOptions(projectName: string, name: string, request: $_model.ListMaterializedViewJobInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMaterializedViewJobInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMaterializedViewJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViews/${$dara.URL.percentEncode(name)}/jobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMaterializedViewJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListMaterializedViewJobInfoResponse({}));
  }

  /**
   * Performs a paging query on the jobs that use a specified materialized view, and the compute resources consumed and saved by using the view.
   * 
   * @param request - ListMaterializedViewJobInfoRequest
   * @returns ListMaterializedViewJobInfoResponse
   */
  async listMaterializedViewJobInfo(projectName: string, name: string, request: $_model.ListMaterializedViewJobInfoRequest): Promise<$_model.ListMaterializedViewJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMaterializedViewJobInfoWithOptions(projectName, name, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve materialized views, creation statuses, and benefit statistics in a specified project. You can filter the results by name prefix, owner, or status during paging.
   * 
   * @param request - ListMaterializedViewsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMaterializedViewsResponse
   */
  async listMaterializedViewsWithOptions(projectName: string, request: $_model.ListMaterializedViewsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMaterializedViewsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    if (!$dara.isNull(request.mvFilter)) {
      query["mvFilter"] = request.mvFilter;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.owner)) {
      query["owner"] = request.owner;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMaterializedViews",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/materializedViews`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMaterializedViewsResponse>(await this.callApi(params, req, runtime), new $_model.ListMaterializedViewsResponse({}));
  }

  /**
   * Performs a paged query to retrieve materialized views, creation statuses, and benefit statistics in a specified project. You can filter the results by name prefix, owner, or status during paging.
   * 
   * @param request - ListMaterializedViewsRequest
   * @returns ListMaterializedViewsResponse
   */
  async listMaterializedViews(projectName: string, request: $_model.ListMaterializedViewsRequest): Promise<$_model.ListMaterializedViewsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMaterializedViewsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Lists the configuration items for a specified data source type.
   * 
   * @remarks
   * Before calling this API operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * 
   * @param request - ListMmsDataSourceConfigItemsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsDataSourceConfigItemsResponse
   */
  async listMmsDataSourceConfigItemsWithOptions(request: $_model.ListMmsDataSourceConfigItemsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsDataSourceConfigItemsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsDataSourceConfigItems",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/configItems`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsDataSourceConfigItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsDataSourceConfigItemsResponse({}));
  }

  /**
   * Lists the configuration items for a specified data source type.
   * 
   * @remarks
   * Before calling this API operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * 
   * @param request - ListMmsDataSourceConfigItemsRequest
   * @returns ListMmsDataSourceConfigItemsResponse
   */
  async listMmsDataSourceConfigItems(request: $_model.ListMmsDataSourceConfigItemsRequest): Promise<$_model.ListMmsDataSourceConfigItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsDataSourceConfigItemsWithOptions(request, headers, runtime);
  }

  /**
   * Lists MMA data sources.
   * 
   * @param request - ListMmsDataSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsDataSourcesResponse
   */
  async listMmsDataSourcesWithOptions(request: $_model.ListMmsDataSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsDataSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsDataSources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsDataSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsDataSourcesResponse({}));
  }

  /**
   * Lists MMA data sources.
   * 
   * @param request - ListMmsDataSourcesRequest
   * @returns ListMmsDataSourcesResponse
   */
  async listMmsDataSources(request: $_model.ListMmsDataSourcesRequest): Promise<$_model.ListMmsDataSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsDataSourcesWithOptions(request, headers, runtime);
  }

  /**
   * Lists the databases in an MMA data source.
   * 
   * @param tmpReq - ListMmsDbsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsDbsResponse
   */
  async listMmsDbsWithOptions(sourceId: string, tmpReq: $_model.ListMmsDbsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsDbsResponse> {
    tmpReq.validate();
    let request = new $_model.ListMmsDbsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sorter)) {
      request.sorterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sorter, "sorter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sorterShrink)) {
      query["sorter"] = request.sorterShrink;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsDbs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/dbs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsDbsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsDbsResponse({}));
  }

  /**
   * Lists the databases in an MMA data source.
   * 
   * @param request - ListMmsDbsRequest
   * @returns ListMmsDbsResponse
   */
  async listMmsDbs(sourceId: string, request: $_model.ListMmsDbsRequest): Promise<$_model.ListMmsDbsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsDbsWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Queries the list of migration jobs.
   * 
   * @param request - ListMmsJobsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsJobsResponse
   */
  async listMmsJobsWithOptions(sourceId: string, request: $_model.ListMmsJobsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsJobsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dstDbName)) {
      query["dstDbName"] = request.dstDbName;
    }

    if (!$dara.isNull(request.dstTableName)) {
      query["dstTableName"] = request.dstTableName;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.srcDbName)) {
      query["srcDbName"] = request.srcDbName;
    }

    if (!$dara.isNull(request.srcTableName)) {
      query["srcTableName"] = request.srcTableName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.stopped)) {
      query["stopped"] = request.stopped;
    }

    if (!$dara.isNull(request.timerId)) {
      query["timerId"] = request.timerId;
    }

    if (!$dara.isNull(request.sorter)) {
      query["sorter"] = request.sorter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsJobs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsJobsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsJobsResponse({}));
  }

  /**
   * Queries the list of migration jobs.
   * 
   * @param request - ListMmsJobsRequest
   * @returns ListMmsJobsResponse
   */
  async listMmsJobs(sourceId: string, request: $_model.ListMmsJobsRequest): Promise<$_model.ListMmsJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsJobsWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Lists the partitions in an MMA data source.
   * 
   * @param tmpReq - ListMmsPartitionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsPartitionsResponse
   */
  async listMmsPartitionsWithOptions(sourceId: string, tmpReq: $_model.ListMmsPartitionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsPartitionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListMmsPartitionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.status)) {
      request.statusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.status, "status", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbId)) {
      query["dbId"] = request.dbId;
    }

    if (!$dara.isNull(request.dbName)) {
      query["dbName"] = request.dbName;
    }

    if (!$dara.isNull(request.lastDdlTimeEnd)) {
      query["lastDdlTimeEnd"] = request.lastDdlTimeEnd;
    }

    if (!$dara.isNull(request.lastDdlTimeStart)) {
      query["lastDdlTimeStart"] = request.lastDdlTimeStart;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.statusShrink)) {
      query["status"] = request.statusShrink;
    }

    if (!$dara.isNull(request.tableId)) {
      query["tableId"] = request.tableId;
    }

    if (!$dara.isNull(request.tableName)) {
      query["tableName"] = request.tableName;
    }

    if (!$dara.isNull(request.updated)) {
      query["updated"] = request.updated;
    }

    if (!$dara.isNull(request.value)) {
      query["value"] = request.value;
    }

    if (!$dara.isNull(request.sorter)) {
      query["sorter"] = request.sorter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsPartitions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/partitions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsPartitionsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsPartitionsResponse({}));
  }

  /**
   * Lists the partitions in an MMA data source.
   * 
   * @param request - ListMmsPartitionsRequest
   * @returns ListMmsPartitionsResponse
   */
  async listMmsPartitions(sourceId: string, request: $_model.ListMmsPartitionsRequest): Promise<$_model.ListMmsPartitionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsPartitionsWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Lists the tables in a MaxCompute Migration Assist (MMA) data source.
   * 
   * @param tmpReq - ListMmsTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsTablesResponse
   */
  async listMmsTablesWithOptions(sourceId: string, tmpReq: $_model.ListMmsTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsTablesResponse> {
    tmpReq.validate();
    let request = new $_model.ListMmsTablesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.status)) {
      request.statusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.status, "status", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbId)) {
      query["dbId"] = request.dbId;
    }

    if (!$dara.isNull(request.dbName)) {
      query["dbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dstName)) {
      query["dstName"] = request.dstName;
    }

    if (!$dara.isNull(request.dstProjectName)) {
      query["dstProjectName"] = request.dstProjectName;
    }

    if (!$dara.isNull(request.dstSchemaName)) {
      query["dstSchemaName"] = request.dstSchemaName;
    }

    if (!$dara.isNull(request.hasPartitions)) {
      query["hasPartitions"] = request.hasPartitions;
    }

    if (!$dara.isNull(request.lastDdlTimeEnd)) {
      query["lastDdlTimeEnd"] = request.lastDdlTimeEnd;
    }

    if (!$dara.isNull(request.lastDdlTimeStart)) {
      query["lastDdlTimeStart"] = request.lastDdlTimeStart;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.onlyName)) {
      query["onlyName"] = request.onlyName;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.statusShrink)) {
      query["status"] = request.statusShrink;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.sorter)) {
      query["sorter"] = request.sorter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsTables",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsTablesResponse({}));
  }

  /**
   * Lists the tables in a MaxCompute Migration Assist (MMA) data source.
   * 
   * @param request - ListMmsTablesRequest
   * @returns ListMmsTablesResponse
   */
  async listMmsTables(sourceId: string, request: $_model.ListMmsTablesRequest): Promise<$_model.ListMmsTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsTablesWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Lists the execution logs for a single migration task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsTaskLogsResponse
   */
  async listMmsTaskLogsWithOptions(sourceId: string, taskId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsTaskLogsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsTaskLogs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tasks/${$dara.URL.percentEncode(taskId)}/logs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsTaskLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsTaskLogsResponse({}));
  }

  /**
   * Lists the execution logs for a single migration task.
   * @returns ListMmsTaskLogsResponse
   */
  async listMmsTaskLogs(sourceId: string, taskId: string): Promise<$_model.ListMmsTaskLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsTaskLogsWithOptions(sourceId, taskId, headers, runtime);
  }

  /**
   * Retrieves a list of migration tasks.
   * 
   * @param request - ListMmsTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsTasksResponse
   */
  async listMmsTasksWithOptions(sourceId: string, request: $_model.ListMmsTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dstDbName)) {
      query["dstDbName"] = request.dstDbName;
    }

    if (!$dara.isNull(request.dstTableName)) {
      query["dstTableName"] = request.dstTableName;
    }

    if (!$dara.isNull(request.jobId)) {
      query["jobId"] = request.jobId;
    }

    if (!$dara.isNull(request.jobName)) {
      query["jobName"] = request.jobName;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partition)) {
      query["partition"] = request.partition;
    }

    if (!$dara.isNull(request.srcDbName)) {
      query["srcDbName"] = request.srcDbName;
    }

    if (!$dara.isNull(request.srcTableName)) {
      query["srcTableName"] = request.srcTableName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.sorter)) {
      query["sorter"] = request.sorter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsTasks",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsTasksResponse({}));
  }

  /**
   * Retrieves a list of migration tasks.
   * 
   * @param request - ListMmsTasksRequest
   * @returns ListMmsTasksResponse
   */
  async listMmsTasks(sourceId: string, request: $_model.ListMmsTasksRequest): Promise<$_model.ListMmsTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsTasksWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * ListMmsTimerLogs
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for data transfer.
   * 
   * @param request - ListMmsTimerLogsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsTimerLogsResponse
   */
  async listMmsTimerLogsWithOptions(sourceId: string, timerId: string, request: $_model.ListMmsTimerLogsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsTimerLogsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsTimerLogs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers/${$dara.URL.percentEncode(timerId)}/logs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsTimerLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsTimerLogsResponse({}));
  }

  /**
   * ListMmsTimerLogs
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for data transfer.
   * 
   * @param request - ListMmsTimerLogsRequest
   * @returns ListMmsTimerLogsResponse
   */
  async listMmsTimerLogs(sourceId: string, timerId: string, request: $_model.ListMmsTimerLogsRequest): Promise<$_model.ListMmsTimerLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsTimerLogsWithOptions(sourceId, timerId, request, headers, runtime);
  }

  /**
   * ListMmsTimers
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for the data transmission service.
   * 
   * @param request - ListMmsTimersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmsTimersResponse
   */
  async listMmsTimersWithOptions(sourceId: string, request: $_model.ListMmsTimersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmsTimersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["pageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.srcDbName)) {
      query["srcDbName"] = request.srcDbName;
    }

    if (!$dara.isNull(request.srcTableName)) {
      query["srcTableName"] = request.srcTableName;
    }

    if (!$dara.isNull(request.stopped)) {
      query["stopped"] = request.stopped;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMmsTimers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmsTimersResponse>(await this.callApi(params, req, runtime), new $_model.ListMmsTimersResponse({}));
  }

  /**
   * ListMmsTimers
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for the data transmission service.
   * 
   * @param request - ListMmsTimersRequest
   * @returns ListMmsTimersResponse
   */
  async listMmsTimers(sourceId: string, request: $_model.ListMmsTimersRequest): Promise<$_model.ListMmsTimersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMmsTimersWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Queries the job instances in a specified project that may benefit from the materialized view recommendation by using paging.
   * 
   * @param request - ListMvRecommendationJobInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMvRecommendationJobInfoResponse
   */
  async listMvRecommendationJobInfoWithOptions(projectName: string, id: string, request: $_model.ListMvRecommendationJobInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMvRecommendationJobInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMvRecommendationJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/mvRecommendations/${$dara.URL.percentEncode(id)}/jobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMvRecommendationJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListMvRecommendationJobInfoResponse({}));
  }

  /**
   * Queries the job instances in a specified project that may benefit from the materialized view recommendation by using paging.
   * 
   * @param request - ListMvRecommendationJobInfoRequest
   * @returns ListMvRecommendationJobInfoResponse
   */
  async listMvRecommendationJobInfo(projectName: string, id: string, request: $_model.ListMvRecommendationJobInfoRequest): Promise<$_model.ListMvRecommendationJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMvRecommendationJobInfoWithOptions(projectName, id, request, headers, runtime);
  }

  /**
   * Queries the materialized view recommendations for the current tenant by using paging. You can filter the results by analysis date and query operation type.
   * 
   * @param request - ListMvRecommendationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMvRecommendationsResponse
   */
  async listMvRecommendationsWithOptions(request: $_model.ListMvRecommendationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMvRecommendationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMvRecommendations",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/mvRecommendations/projects`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMvRecommendationsResponse>(await this.callApi(params, req, runtime), new $_model.ListMvRecommendationsResponse({}));
  }

  /**
   * Queries the materialized view recommendations for the current tenant by using paging. You can filter the results by analysis date and query operation type.
   * 
   * @param request - ListMvRecommendationsRequest
   * @returns ListMvRecommendationsResponse
   */
  async listMvRecommendations(request: $_model.ListMvRecommendationsRequest): Promise<$_model.ListMvRecommendationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMvRecommendationsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on the materialized view recommendations associated with a specified project. You can filter the paging results by analysis date and query operation type.
   * 
   * @param request - ListMvRecommendationsByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMvRecommendationsByProjectResponse
   */
  async listMvRecommendationsByProjectWithOptions(projectName: string, request: $_model.ListMvRecommendationsByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMvRecommendationsByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMvRecommendationsByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/mvRecommendations/projects/${$dara.URL.percentEncode(projectName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMvRecommendationsByProjectResponse>(await this.callApi(params, req, runtime), new $_model.ListMvRecommendationsByProjectResponse({}));
  }

  /**
   * Performs a paged query on the materialized view recommendations associated with a specified project. You can filter the paging results by analysis date and query operation type.
   * 
   * @param request - ListMvRecommendationsByProjectRequest
   * @returns ListMvRecommendationsByProjectResponse
   */
  async listMvRecommendationsByProject(projectName: string, request: $_model.ListMvRecommendationsByProjectRequest): Promise<$_model.ListMvRecommendationsByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMvRecommendationsByProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the watchlist of the current caller. You can filter the results by resource type. If no watched resources match the filter conditions, an empty list is returned.
   * 
   * @param tmpReq - ListMyFocusResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMyFocusResourceResponse
   */
  async listMyFocusResourceWithOptions(tmpReq: $_model.ListMyFocusResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMyFocusResourceResponse> {
    tmpReq.validate();
    let request = new $_model.ListMyFocusResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resTypes)) {
      request.resTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resTypes, "resTypes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resTypesShrink)) {
      query["resTypes"] = request.resTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMyFocusResource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/myFocusResource`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMyFocusResourceResponse>(await this.callApi(params, req, runtime), new $_model.ListMyFocusResourceResponse({}));
  }

  /**
   * Queries the watchlist of the current caller. You can filter the results by resource type. If no watched resources match the filter conditions, an empty list is returned.
   * 
   * @param request - ListMyFocusResourceRequest
   * @returns ListMyFocusResourceResponse
   */
  async listMyFocusResource(request: $_model.ListMyFocusResourceRequest): Promise<$_model.ListMyFocusResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMyFocusResourceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the network connectivity of the current tenant in a specified region and returns the connectivity name, type, status, and associated VPC. To retrieve the connectivity configuration, invoke GetNetworkLink.
   * 
   * @param request - ListNetworkLinksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNetworkLinksResponse
   */
  async listNetworkLinksWithOptions(request: $_model.ListNetworkLinksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListNetworkLinksResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNetworkLinks",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/networklinks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNetworkLinksResponse>(await this.callApi(params, req, runtime), new $_model.ListNetworkLinksResponse({}));
  }

  /**
   * Queries the network connectivity of the current tenant in a specified region and returns the connectivity name, type, status, and associated VPC. To retrieve the connectivity configuration, invoke GetNetworkLink.
   * 
   * @param request - ListNetworkLinksRequest
   * @returns ListNetworkLinksResponse
   */
  async listNetworkLinks(request: $_model.ListNetworkLinksRequest): Promise<$_model.ListNetworkLinksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listNetworkLinksWithOptions(request, headers, runtime);
  }

  /**
   * Queries the accessible internet addresses configured for a specified MaxCompute project.
   * 
   * @param request - ListOutboundInternetAddressRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOutboundInternetAddressResponse
   */
  async listOutboundInternetAddressWithOptions(projectName: string, request: $_model.ListOutboundInternetAddressRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOutboundInternetAddressResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOutboundInternetAddress",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/outboundInternetAddress`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOutboundInternetAddressResponse>(await this.callApi(params, req, runtime), new $_model.ListOutboundInternetAddressResponse({}));
  }

  /**
   * Queries the accessible internet addresses configured for a specified MaxCompute project.
   * 
   * @param request - ListOutboundInternetAddressRequest
   * @returns ListOutboundInternetAddressResponse
   */
  async listOutboundInternetAddress(projectName: string, request: $_model.ListOutboundInternetAddressRequest): Promise<$_model.ListOutboundInternetAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOutboundInternetAddressWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Retrieves the list of packages in a MaxCompute project.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPackagesResponse
   */
  async listPackagesWithOptions(projectName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPackagesResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPackages",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/packages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPackagesResponse>(await this.callApi(params, req, runtime), new $_model.ListPackagesResponse({}));
  }

  /**
   * Retrieves the list of packages in a MaxCompute project.
   * @returns ListPackagesResponse
   */
  async listPackages(projectName: string): Promise<$_model.ListPackagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPackagesWithOptions(projectName, headers, runtime);
  }

  /**
   * 查看周期性任务作业列表
   * 
   * @param request - ListPeriodicTaskJobsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPeriodicTaskJobsResponse
   */
  async listPeriodicTaskJobsWithOptions(project: string, name: string, request: $_model.ListPeriodicTaskJobsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPeriodicTaskJobsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPeriodicTaskJobs",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/periodicTasks/${$dara.URL.percentEncode(name)}/jobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPeriodicTaskJobsResponse>(await this.callApi(params, req, runtime), new $_model.ListPeriodicTaskJobsResponse({}));
  }

  /**
   * 查看周期性任务作业列表
   * 
   * @param request - ListPeriodicTaskJobsRequest
   * @returns ListPeriodicTaskJobsResponse
   */
  async listPeriodicTaskJobs(project: string, name: string, request: $_model.ListPeriodicTaskJobsRequest): Promise<$_model.ListPeriodicTaskJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPeriodicTaskJobsWithOptions(project, name, request, headers, runtime);
  }

  /**
   * 查看周期性任务列表
   * 
   * @param request - ListPeriodicTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPeriodicTasksResponse
   */
  async listPeriodicTasksWithOptions(project: string, request: $_model.ListPeriodicTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPeriodicTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.taskNamePrefix)) {
      query["taskNamePrefix"] = request.taskNamePrefix;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPeriodicTasks",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(project)}/periodicTasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPeriodicTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListPeriodicTasksResponse({}));
  }

  /**
   * 查看周期性任务列表
   * 
   * @param request - ListPeriodicTasksRequest
   * @returns ListPeriodicTasksResponse
   */
  async listPeriodicTasks(project: string, request: $_model.ListPeriodicTasksRequest): Promise<$_model.ListPeriodicTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPeriodicTasksWithOptions(project, request, headers, runtime);
  }

  /**
   * Lists the disaster recovery transition progress of disaster recovery projects.
   * 
   * @param request - ListProjectDrProgressRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectDrProgressResponse
   */
  async listProjectDrProgressWithOptions(request: $_model.ListProjectDrProgressRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectDrProgressResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjectDrProgress",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/disasterRecoveriesProgress`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectDrProgressResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectDrProgressResponse({}));
  }

  /**
   * Lists the disaster recovery transition progress of disaster recovery projects.
   * 
   * @param request - ListProjectDrProgressRequest
   * @returns ListProjectDrProgressResponse
   */
  async listProjectDrProgress(request: $_model.ListProjectDrProgressRequest): Promise<$_model.ListProjectDrProgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProjectDrProgressWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for materialized view recommendations in a specified project. You can further filter the paging results by the source tables involved in the recommended queries.
   * 
   * @param request - ListProjectMvRecommendationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectMvRecommendationsResponse
   */
  async listProjectMvRecommendationsWithOptions(projectName: string, request: $_model.ListProjectMvRecommendationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectMvRecommendationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      query["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.tableName)) {
      query["tableName"] = request.tableName;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjectMvRecommendations",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(projectName)}/mvRecommendations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectMvRecommendationsResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectMvRecommendationsResponse({}));
  }

  /**
   * Performs a paged query for materialized view recommendations in a specified project. You can further filter the paging results by the source tables involved in the recommended queries.
   * 
   * @param request - ListProjectMvRecommendationsRequest
   * @returns ListProjectMvRecommendationsResponse
   */
  async listProjectMvRecommendations(projectName: string, request: $_model.ListProjectMvRecommendationsRequest): Promise<$_model.ListProjectMvRecommendationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProjectMvRecommendationsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Retrieves the list of users in a project.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectUsersResponse
   */
  async listProjectUsersWithOptions(projectName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectUsersResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjectUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectUsersResponse({}));
  }

  /**
   * Retrieves the list of users in a project.
   * @returns ListProjectUsersResponse
   */
  async listProjectUsers(projectName: string): Promise<$_model.ListProjectUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProjectUsersWithOptions(projectName, headers, runtime);
  }

  /**
   * Retrieves a list of MaxCompute projects.
   * 
   * @param request - ListProjectsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectsResponse
   */
  async listProjectsWithOptions(request: $_model.ListProjectsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listSystemCatalog)) {
      query["listSystemCatalog"] = request.listSystemCatalog;
    }

    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.quotaName)) {
      query["quotaName"] = request.quotaName;
    }

    if (!$dara.isNull(request.quotaNickName)) {
      query["quotaNickName"] = request.quotaNickName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.saleTags)) {
      query["saleTags"] = request.saleTags;
    }

    if (!$dara.isNull(request.sortBy)) {
      query["sortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjects",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectsResponse({}));
  }

  /**
   * Retrieves a list of MaxCompute projects.
   * 
   * @param request - ListProjectsRequest
   * @returns ListProjectsResponse
   */
  async listProjects(request: $_model.ListProjectsRequest): Promise<$_model.ListProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProjectsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the names of the routing rules configured for a specified sub-quota of the current tenant in the requested region.
   * 
   * @param request - ListQuotaRoutingRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQuotaRoutingRulesResponse
   */
  async listQuotaRoutingRulesWithOptions(request: $_model.ListQuotaRoutingRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListQuotaRoutingRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pathType)) {
      query["pathType"] = request.pathType;
    }

    if (!$dara.isNull(request.quotaPath)) {
      query["quotaPath"] = request.quotaPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQuotaRoutingRules",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotaRoutingRules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQuotaRoutingRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListQuotaRoutingRulesResponse({}));
  }

  /**
   * Queries the names of the routing rules configured for a specified sub-quota of the current tenant in the requested region.
   * 
   * @param request - ListQuotaRoutingRulesRequest
   * @returns ListQuotaRoutingRulesResponse
   */
  async listQuotaRoutingRules(request: $_model.ListQuotaRoutingRulesRequest): Promise<$_model.ListQuotaRoutingRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listQuotaRoutingRulesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of quotas.
   * 
   * @param request - ListQuotasRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQuotasResponse
   */
  async listQuotasWithOptions(request: $_model.ListQuotasRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListQuotasResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingType)) {
      query["billingType"] = request.billingType;
    }

    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.productId)) {
      query["productId"] = request.productId;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.saleTags)) {
      query["saleTags"] = request.saleTags;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQuotas",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQuotasResponse>(await this.callApi(params, req, runtime), new $_model.ListQuotasResponse({}));
  }

  /**
   * Retrieves a list of quotas.
   * 
   * @param request - ListQuotasRequest
   * @returns ListQuotasResponse
   */
  async listQuotas(request: $_model.ListQuotasRequest): Promise<$_model.ListQuotasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listQuotasWithOptions(request, headers, runtime);
  }

  /**
   * Queries existing plans under a specified quota and returns the plan names, creation time, and quota configurations. You can use the returned plan names to update plans or configure scheduling.
   * 
   * @param request - ListQuotasPlansRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQuotasPlansResponse
   */
  async listQuotasPlansWithOptions(nickname: string, request: $_model.ListQuotasPlansRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListQuotasPlansResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQuotasPlans",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/plans`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQuotasPlansResponse>(await this.callApi(params, req, runtime), new $_model.ListQuotasPlansResponse({}));
  }

  /**
   * Queries existing plans under a specified quota and returns the plan names, creation time, and quota configurations. You can use the returned plan names to update plans or configure scheduling.
   * 
   * @param request - ListQuotasPlansRequest
   * @returns ListQuotasPlansResponse
   */
  async listQuotasPlans(nickname: string, request: $_model.ListQuotasPlansRequest): Promise<$_model.ListQuotasPlansResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listQuotasPlansWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries the MaxCompute resource plans and the instance status of resource plan instances that belong to the current Alibaba Cloud account.
   * 
   * @param request - ListResourcePackageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourcePackageResponse
   */
  async listResourcePackageWithOptions(request: $_model.ListResourcePackageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourcePackageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourcePackage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/resourcePackages/`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourcePackageResponse>(await this.callApi(params, req, runtime), new $_model.ListResourcePackageResponse({}));
  }

  /**
   * Queries the MaxCompute resource plans and the instance status of resource plan instances that belong to the current Alibaba Cloud account.
   * 
   * @param request - ListResourcePackageRequest
   * @returns ListResourcePackageResponse
   */
  async listResourcePackage(request: $_model.ListResourcePackageRequest): Promise<$_model.ListResourcePackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourcePackageWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of resources in a MaxCompute project.
   * 
   * @param request - ListResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourcesResponse
   */
  async listResourcesWithOptions(projectName: string, request: $_model.ListResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListResourcesResponse({}));
  }

  /**
   * Retrieves a list of resources in a MaxCompute project.
   * 
   * @param request - ListResourcesRequest
   * @returns ListResourcesResponse
   */
  async listResources(projectName: string, request: $_model.ListResourcesRequest): Promise<$_model.ListResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourcesWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Retrieves the list of project-level roles in a MaxCompute project.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRolesResponse
   */
  async listRolesWithOptions(projectName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRolesResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRoles",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListRolesResponse({}));
  }

  /**
   * Retrieves the list of project-level roles in a MaxCompute project.
   * @returns ListRolesResponse
   */
  async listRoles(projectName: string): Promise<$_model.ListRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRolesWithOptions(projectName, headers, runtime);
  }

  /**
   * Queries a list of schemas in a project. You can filter the schemas by name prefix and use a pagination cursor to retrieve subsequent results.
   * 
   * @param request - ListSchemasRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSchemasResponse
   */
  async listSchemasWithOptions(projectName: string, request: $_model.ListSchemasRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSchemasResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSchemas",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/schemas`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSchemasResponse>(await this.callApi(params, req, runtime), new $_model.ListSchemasResponse({}));
  }

  /**
   * Queries a list of schemas in a project. You can filter the schemas by name prefix and use a pagination cursor to retrieve subsequent results.
   * 
   * @param request - ListSchemasRequest
   * @returns ListSchemasResponse
   */
  async listSchemas(projectName: string, request: $_model.ListSchemasRequest): Promise<$_model.ListSchemasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSchemasWithOptions(projectName, request, headers, runtime);
  }

  /**
   * 查看相似性作业列表
   * 
   * @param request - ListSimilarJobInfosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSimilarJobInfosResponse
   */
  async listSimilarJobInfosWithOptions(request: $_model.ListSimilarJobInfosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSimilarJobInfosResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSimilarJobInfos",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobs/similarJobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSimilarJobInfosResponse>(await this.callApi(params, req, runtime), new $_model.ListSimilarJobInfosResponse({}));
  }

  /**
   * 查看相似性作业列表
   * 
   * @param request - ListSimilarJobInfosRequest
   * @returns ListSimilarJobInfosResponse
   */
  async listSimilarJobInfos(request: $_model.ListSimilarJobInfosRequest): Promise<$_model.ListSimilarJobInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSimilarJobInfosWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the storage details of each partition in a partitioned table within a specified MaxCompute project.
   * 
   * @param tmpReq - ListStoragePartitionsInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStoragePartitionsInfoResponse
   */
  async listStoragePartitionsInfoWithOptions(project: string, table: string, tmpReq: $_model.ListStoragePartitionsInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListStoragePartitionsInfoResponse> {
    tmpReq.validate();
    let request = new $_model.ListStoragePartitionsInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.types)) {
      request.typesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.types, "types", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partitionPrefix)) {
      query["partitionPrefix"] = request.partitionPrefix;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.typesShrink)) {
      query["types"] = request.typesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStoragePartitionsInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/projects/${$dara.URL.percentEncode(project)}/tables/${$dara.URL.percentEncode(table)}/partitionsInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStoragePartitionsInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListStoragePartitionsInfoResponse({}));
  }

  /**
   * Retrieves the storage details of each partition in a partitioned table within a specified MaxCompute project.
   * 
   * @param request - ListStoragePartitionsInfoRequest
   * @returns ListStoragePartitionsInfoResponse
   */
  async listStoragePartitionsInfo(project: string, table: string, request: $_model.ListStoragePartitionsInfoRequest): Promise<$_model.ListStoragePartitionsInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listStoragePartitionsInfoWithOptions(project, table, request, headers, runtime);
  }

  /**
   * Retrieves the storage details of a project.
   * 
   * @param request - ListStorageProjectsInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStorageProjectsInfoResponse
   */
  async listStorageProjectsInfoWithOptions(request: $_model.ListStorageProjectsInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListStorageProjectsInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectPrefix)) {
      query["projectPrefix"] = request.projectPrefix;
    }

    if (!$dara.isNull(request.recentDays)) {
      query["recentDays"] = request.recentDays;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStorageProjectsInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/projectsInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStorageProjectsInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListStorageProjectsInfoResponse({}));
  }

  /**
   * Retrieves the storage details of a project.
   * 
   * @param request - ListStorageProjectsInfoRequest
   * @returns ListStorageProjectsInfoResponse
   */
  async listStorageProjectsInfo(request: $_model.ListStorageProjectsInfoRequest): Promise<$_model.ListStorageProjectsInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listStorageProjectsInfoWithOptions(request, headers, runtime);
  }

  /**
   * Queries the table storage details within a MaxCompute project and schema for a specified statistical date. Supports filtering by table name and storage type, and returns paginated results. The response includes storage usage, file count, access volume, and the storage change rate compared to historical snapshots.
   * 
   * @param tmpReq - ListStorageTablesInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStorageTablesInfoResponse
   */
  async listStorageTablesInfoWithOptions(project: string, tmpReq: $_model.ListStorageTablesInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListStorageTablesInfoResponse> {
    tmpReq.validate();
    let request = new $_model.ListStorageTablesInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.types)) {
      request.typesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.types, "types", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      query["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.orderColumn)) {
      query["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.recentDays)) {
      query["recentDays"] = request.recentDays;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.schema)) {
      query["schema"] = request.schema;
    }

    if (!$dara.isNull(request.tablePrefix)) {
      query["tablePrefix"] = request.tablePrefix;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.typesShrink)) {
      query["types"] = request.typesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStorageTablesInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/storage/projects/${$dara.URL.percentEncode(project)}/tablesInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStorageTablesInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListStorageTablesInfoResponse({}));
  }

  /**
   * Queries the table storage details within a MaxCompute project and schema for a specified statistical date. Supports filtering by table name and storage type, and returns paginated results. The response includes storage usage, file count, access volume, and the storage change rate compared to historical snapshots.
   * 
   * @param request - ListStorageTablesInfoRequest
   * @returns ListStorageTablesInfoResponse
   */
  async listStorageTablesInfo(project: string, request: $_model.ListStorageTablesInfoRequest): Promise<$_model.ListStorageTablesInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listStorageTablesInfoWithOptions(project, request, headers, runtime);
  }

  /**
   * Queries the partitions of a specified table. You can filter results by partition specification and use a pagination cursor to retrieve subsequent results.
   * 
   * @param request - ListTablePartitionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTablePartitionsResponse
   */
  async listTablePartitionsWithOptions(projectName: string, tableName: string, request: $_model.ListTablePartitionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTablePartitionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.partitionSpec)) {
      query["partitionSpec"] = request.partitionSpec;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTablePartitions",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/tables/${$dara.URL.percentEncode(tableName)}/partitions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTablePartitionsResponse>(await this.callApi(params, req, runtime), new $_model.ListTablePartitionsResponse({}));
  }

  /**
   * Queries the partitions of a specified table. You can filter results by partition specification and use a pagination cursor to retrieve subsequent results.
   * 
   * @param request - ListTablePartitionsRequest
   * @returns ListTablePartitionsResponse
   */
  async listTablePartitions(projectName: string, tableName: string, request: $_model.ListTablePartitionsRequest): Promise<$_model.ListTablePartitionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTablePartitionsWithOptions(projectName, tableName, request, headers, runtime);
  }

  /**
   * Retrieves a list of tables in a MaxCompute project.
   * 
   * @param request - ListTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTablesResponse
   */
  async listTablesWithOptions(projectName: string, request: $_model.ListTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTables",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListTablesResponse({}));
  }

  /**
   * Retrieves a list of tables in a MaxCompute project.
   * 
   * @param request - ListTablesRequest
   * @returns ListTablesResponse
   */
  async listTables(projectName: string, request: $_model.ListTablesRequest): Promise<$_model.ListTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTablesWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the tag bindings of MaxCompute resources by region and resource type. You can filter the results by resource ID or tag, and use NextToken to query the next page.
   * 
   * @param tmpReq - ListTagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(tmpReq: $_model.ListTagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "ResourceId", "simple");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "Tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["ResourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["Tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries the tag bindings of MaxCompute resources by region and resource type. You can filter the results by resource ID or tag, and use NextToken to query the next page.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Queries resources bound to a project, or projects bound to a tenant resource. The server reads association details in parallel and returns the current page of results in a single call.
   * 
   * @param request - ListTenantObjectBindingsByAsyncRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantObjectBindingsByAsyncResponse
   */
  async listTenantObjectBindingsByAsyncWithOptions(request: $_model.ListTenantObjectBindingsByAsyncRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantObjectBindingsByAsyncResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.key)) {
      query["key"] = request.key;
    }

    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantObjectBindingsByAsync",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/objectBindingsByAsync`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantObjectBindingsByAsyncResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantObjectBindingsByAsyncResponse({}));
  }

  /**
   * Queries resources bound to a project, or projects bound to a tenant resource. The server reads association details in parallel and returns the current page of results in a single call.
   * 
   * @param request - ListTenantObjectBindingsByAsyncRequest
   * @returns ListTenantObjectBindingsByAsyncResponse
   */
  async listTenantObjectBindingsByAsync(request: $_model.ListTenantObjectBindingsByAsyncRequest): Promise<$_model.ListTenantObjectBindingsByAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTenantObjectBindingsByAsyncWithOptions(request, headers, runtime);
  }

  /**
   * Queries the users and their granted tenant roles in a specified MaxCompute tenant.
   * 
   * @param request - ListTenantUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantUsersResponse
   */
  async listTenantUsersWithOptions(request: $_model.ListTenantUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantUsersResponse({}));
  }

  /**
   * Queries the users and their granted tenant roles in a specified MaxCompute tenant.
   * 
   * @param request - ListTenantUsersRequest
   * @returns ListTenantUsersResponse
   */
  async listTenantUsers(request: $_model.ListTenantUsersRequest): Promise<$_model.ListTenantUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTenantUsersWithOptions(request, headers, runtime);
  }

  /**
   * @param tmpReq - ListTopJobInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTopJobInfoResponse
   */
  async listTopJobInfoWithOptions(metric: string, tmpReq: $_model.ListTopJobInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTopJobInfoResponse> {
    tmpReq.validate();
    let request = new $_model.ListTopJobInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.projectList)) {
      request.projectListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.projectList, "projectList", "simple");
    }

    if (!$dara.isNull(tmpReq.quotaNicknameList)) {
      request.quotaNicknameListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.quotaNicknameList, "quotaNicknameList", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.jobInfoType)) {
      query["jobInfoType"] = request.jobInfoType;
    }

    if (!$dara.isNull(request.projectListShrink)) {
      query["projectList"] = request.projectListShrink;
    }

    if (!$dara.isNull(request.quotaNicknameListShrink)) {
      query["quotaNicknameList"] = request.quotaNicknameListShrink;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.topN)) {
      query["topN"] = request.topN;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTopJobInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/analysis/job/${$dara.URL.percentEncode(metric)}/topN`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTopJobInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListTopJobInfoResponse({}));
  }

  /**
   * @param request - ListTopJobInfoRequest
   * @returns ListTopJobInfoResponse
   */
  async listTopJobInfo(metric: string, request: $_model.ListTopJobInfoRequest): Promise<$_model.ListTopJobInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTopJobInfoWithOptions(metric, request, headers, runtime);
  }

  /**
   * Queries the MaxCompute user resources of the current account. You can filter the resources by billing method and region ID.
   * 
   * @param request - ListUserResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserResourceResponse
   */
  async listUserResourceWithOptions(request: $_model.ListUserResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingMethod)) {
      query["billingMethod"] = request.billingMethod;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserResource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/userResources/`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserResourceResponse>(await this.callApi(params, req, runtime), new $_model.ListUserResourceResponse({}));
  }

  /**
   * Queries the MaxCompute user resources of the current account. You can filter the resources by billing method and region ID.
   * 
   * @param request - ListUserResourceRequest
   * @returns ListUserResourceResponse
   */
  async listUserResource(request: $_model.ListUserResourceRequest): Promise<$_model.ListUserResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserResourceWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves all users under a tenant.
   * 
   * @param request - ListUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(request: $_model.ListUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Retrieves all users under a tenant.
   * 
   * @param request - ListUsersRequest
   * @returns ListUsersResponse
   */
  async listUsers(request: $_model.ListUsersRequest): Promise<$_model.ListUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUsersWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of users bound to a project-level role.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersByRoleResponse
   */
  async listUsersByRoleWithOptions(projectName: string, roleName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersByRoleResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsersByRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersByRoleResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersByRoleResponse({}));
  }

  /**
   * Retrieves the list of users bound to a project-level role.
   * @returns ListUsersByRoleResponse
   */
  async listUsersByRole(projectName: string, roleName: string): Promise<$_model.ListUsersByRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUsersByRoleWithOptions(projectName, roleName, headers, runtime);
  }

  /**
   * Queries the members of a project along with their user IDs and names. To filter by user conditions and paginate the results, use PageQueryProjectUserInfo.
   * 
   * @param request - ListUsersInfoByProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersInfoByProjectResponse
   */
  async listUsersInfoByProjectWithOptions(projectName: string, request: $_model.ListUsersInfoByProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersInfoByProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.marker)) {
      query["marker"] = request.marker;
    }

    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsersInfoByProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/usersInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersInfoByProjectResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersInfoByProjectResponse({}));
  }

  /**
   * Queries the members of a project along with their user IDs and names. To filter by user conditions and paginate the results, use PageQueryProjectUserInfo.
   * 
   * @param request - ListUsersInfoByProjectRequest
   * @returns ListUsersInfoByProjectResponse
   */
  async listUsersInfoByProject(projectName: string, request: $_model.ListUsersInfoByProjectRequest): Promise<$_model.ListUsersInfoByProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUsersInfoByProjectWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries the vSwitch zones supported in a specified region for configuring external server networks. If the region is omitted, the region of the current request is used.
   * 
   * @param request - ListVswZonesByRegionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVswZonesByRegionResponse
   */
  async listVswZonesByRegionWithOptions(request: $_model.ListVswZonesByRegionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListVswZonesByRegionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVswZonesByRegion",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/listVswZonesByRegion`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVswZonesByRegionResponse>(await this.callApi(params, req, runtime), new $_model.ListVswZonesByRegionResponse({}));
  }

  /**
   * Queries the vSwitch zones supported in a specified region for configuring external server networks. If the region is omitted, the region of the current request is used.
   * 
   * @param request - ListVswZonesByRegionRequest
   * @returns ListVswZonesByRegionResponse
   */
  async listVswZonesByRegion(request: $_model.ListVswZonesByRegionRequest): Promise<$_model.ListVswZonesByRegionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listVswZonesByRegionWithOptions(request, headers, runtime);
  }

  /**
   * Forwards supported requests to a Livy server in the Running state for the current calling user. Determines the result of the Livy request based on the data.code field in the response.
   * 
   * @remarks
   * Retrieves instances that require cost analysis.
   * 
   * @param request - LivyProxyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LivyProxyResponse
   */
  async livyProxyWithOptions(livyServerName: string, request: $_model.LivyProxyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.LivyProxyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      body["body"] = request.body;
    }

    if (!$dara.isNull(request.headers)) {
      body["headers"] = request.headers;
    }

    if (!$dara.isNull(request.method)) {
      body["method"] = request.method;
    }

    if (!$dara.isNull(request.uri)) {
      body["uri"] = request.uri;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LivyProxy",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/${$dara.URL.percentEncode(livyServerName)}/livy-proxy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.LivyProxyResponse>(await this.callApi(params, req, runtime), new $_model.LivyProxyResponse({}));
  }

  /**
   * Forwards supported requests to a Livy server in the Running state for the current calling user. Determines the result of the Livy request based on the data.code field in the response.
   * 
   * @remarks
   * Retrieves instances that require cost analysis.
   * 
   * @param request - LivyProxyRequest
   * @returns LivyProxyResponse
   */
  async livyProxy(livyServerName: string, request: $_model.LivyProxyRequest): Promise<$_model.LivyProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.livyProxyWithOptions(livyServerName, request, headers, runtime);
  }

  /**
   * Queries job rerun prompts. Returns prompt messages and help links when a job falls back from MaxCompute SQL 2.0 to 1.0.
   * 
   * @param tmpReq - MessageInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MessageInfoResponse
   */
  async messageInfoWithOptions(project: string, instance: string, tmpReq: $_model.MessageInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MessageInfoResponse> {
    tmpReq.validate();
    let request = new $_model.MessageInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MessageInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/message`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MessageInfoResponse>(await this.callApi(params, req, runtime), new $_model.MessageInfoResponse({}));
  }

  /**
   * Queries job rerun prompts. Returns prompt messages and help links when a job falls back from MaxCompute SQL 2.0 to 1.0.
   * 
   * @param request - MessageInfoRequest
   * @returns MessageInfoResponse
   */
  async messageInfo(project: string, instance: string, request: $_model.MessageInfoRequest): Promise<$_model.MessageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.messageInfoWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Forwards a request with the specified method, path, and parameters to MaxCompute Catalog and returns the catalog response. This operation can be used for semantic models, data scanning, and connections.
   * 
   * @param request - OperateOdpsCatalogRequest
   * @param headers - OperateOdpsCatalogHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OperateOdpsCatalogResponse
   */
  async operateOdpsCatalogWithOptions(request: $_model.OperateOdpsCatalogRequest, headers: $_model.OperateOdpsCatalogHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.OperateOdpsCatalogResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      body["body"] = request.body;
    }

    if (!$dara.isNull(request.headers)) {
      body["headers"] = request.headers;
    }

    if (!$dara.isNull(request.method)) {
      body["method"] = request.method;
    }

    if (!$dara.isNull(request.pathName)) {
      body["pathName"] = request.pathName;
    }

    if (!$dara.isNull(request.searchParams)) {
      body["searchParams"] = request.searchParams;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.akProven)) {
      realHeaders["AkProven"] = String(headers.akProven);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OperateOdpsCatalog",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/odpsCatalogs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OperateOdpsCatalogResponse>(await this.callApi(params, req, runtime), new $_model.OperateOdpsCatalogResponse({}));
  }

  /**
   * Forwards a request with the specified method, path, and parameters to MaxCompute Catalog and returns the catalog response. This operation can be used for semantic models, data scanning, and connections.
   * 
   * @param request - OperateOdpsCatalogRequest
   * @returns OperateOdpsCatalogResponse
   */
  async operateOdpsCatalog(request: $_model.OperateOdpsCatalogRequest): Promise<$_model.OperateOdpsCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.OperateOdpsCatalogHeaders({ });
    return await this.operateOdpsCatalogWithOptions(request, headers, runtime);
  }

  /**
   * Filters project members by name or user ID, sorts them by username, and returns a specified page. If both filter conditions are specified, members matching either condition are returned.
   * 
   * @param request - PageQueryProjectUserInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PageQueryProjectUserInfoResponse
   */
  async pageQueryProjectUserInfoWithOptions(projectName: string, request: $_model.PageQueryProjectUserInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PageQueryProjectUserInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    if (!$dara.isNull(request.userName)) {
      query["userName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PageQueryProjectUserInfo",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/userInfo/pageQuery`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PageQueryProjectUserInfoResponse>(await this.callApi(params, req, runtime), new $_model.PageQueryProjectUserInfoResponse({}));
  }

  /**
   * Filters project members by name or user ID, sorts them by username, and returns a specified page. If both filter conditions are specified, members matching either condition are returned.
   * 
   * @param request - PageQueryProjectUserInfoRequest
   * @returns PageQueryProjectUserInfoResponse
   */
  async pageQueryProjectUserInfo(projectName: string, request: $_model.PageQueryProjectUserInfoRequest): Promise<$_model.PageQueryProjectUserInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.pageQueryProjectUserInfoWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Queries partial data and column information of a specified table to view the table structure and sample results. You can specify the maximum number of rows to return.
   * 
   * @param request - PreviewTableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewTableResponse
   */
  async previewTableWithOptions(projectName: string, tableName: string, request: $_model.PreviewTableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewTableResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxItem)) {
      query["maxItem"] = request.maxItem;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["schemaName"] = request.schemaName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewTable",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/tables/${$dara.URL.percentEncode(tableName)}/rows`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewTableResponse>(await this.callApi(params, req, runtime), new $_model.PreviewTableResponse({}));
  }

  /**
   * Queries partial data and column information of a specified table to view the table structure and sample results. You can specify the maximum number of rows to return.
   * 
   * @param request - PreviewTableRequest
   * @returns PreviewTableResponse
   */
  async previewTable(projectName: string, tableName: string, request: $_model.PreviewTableRequest): Promise<$_model.PreviewTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewTableWithOptions(projectName, tableName, request, headers, runtime);
  }

  /**
   * Queries the data analytics graph. If the operation parameter is not specified, the full graph is returned based on the data source. If the operation parameter is specified, the corresponding incremental graph operation is executed, such as business domain query, node expansion, search, and data source directory.
   * 
   * @param request - QueryDataAnalysisGraphRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDataAnalysisGraphResponse
   */
  async queryDataAnalysisGraphWithOptions(request: $_model.QueryDataAnalysisGraphRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDataAnalysisGraphResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasourceId)) {
      body["datasourceId"] = request.datasourceId;
    }

    if (!$dara.isNull(request.datasourceName)) {
      body["datasourceName"] = request.datasourceName;
    }

    if (!$dara.isNull(request.datasourceType)) {
      body["datasourceType"] = request.datasourceType;
    }

    if (!$dara.isNull(request.direction)) {
      body["direction"] = request.direction;
    }

    if (!$dara.isNull(request.domain)) {
      body["domain"] = request.domain;
    }

    if (!$dara.isNull(request.domainRootsOnly)) {
      body["domainRootsOnly"] = request.domainRootsOnly;
    }

    if (!$dara.isNull(request.hops)) {
      body["hops"] = request.hops;
    }

    if (!$dara.isNull(request.key)) {
      body["key"] = request.key;
    }

    if (!$dara.isNull(request.label)) {
      body["label"] = request.label;
    }

    if (!$dara.isNull(request.limit)) {
      body["limit"] = request.limit;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["matchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.maxEdges)) {
      body["maxEdges"] = request.maxEdges;
    }

    if (!$dara.isNull(request.maxNodes)) {
      body["maxNodes"] = request.maxNodes;
    }

    if (!$dara.isNull(request.maxTaskRoots)) {
      body["maxTaskRoots"] = request.maxTaskRoots;
    }

    if (!$dara.isNull(request.operation)) {
      body["operation"] = request.operation;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.relationType)) {
      body["relationType"] = request.relationType;
    }

    if (!$dara.isNull(request.scope)) {
      body["scope"] = request.scope;
    }

    if (!$dara.isNull(request.size)) {
      body["size"] = request.size;
    }

    if (!$dara.isNull(request.skeleton)) {
      body["skeleton"] = request.skeleton;
    }

    if (!$dara.isNull(request.sourceKey)) {
      body["sourceKey"] = request.sourceKey;
    }

    if (!$dara.isNull(request.targetKey)) {
      body["targetKey"] = request.targetKey;
    }

    if (!$dara.isNull(request.taskRoots)) {
      body["taskRoots"] = request.taskRoots;
    }

    if (!$dara.isNull(request.usageFilter)) {
      body["usageFilter"] = request.usageFilter;
    }

    if (!$dara.isNull(request.view)) {
      body["view"] = request.view;
    }

    if (!$dara.isNull(request.zone)) {
      body["zone"] = request.zone;
    }

    if (!$dara.isNull(request.zoneMode)) {
      body["zoneMode"] = request.zoneMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDataAnalysisGraph",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/data-graphs/global-graph`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDataAnalysisGraphResponse>(await this.callApi(params, req, runtime), new $_model.QueryDataAnalysisGraphResponse({}));
  }

  /**
   * Queries the data analytics graph. If the operation parameter is not specified, the full graph is returned based on the data source. If the operation parameter is specified, the corresponding incremental graph operation is executed, such as business domain query, node expansion, search, and data source directory.
   * 
   * @param request - QueryDataAnalysisGraphRequest
   * @returns QueryDataAnalysisGraphResponse
   */
  async queryDataAnalysisGraph(request: $_model.QueryDataAnalysisGraphRequest): Promise<$_model.QueryDataAnalysisGraphResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryDataAnalysisGraphWithOptions(request, headers, runtime);
  }

  /**
   * Queries the level-1 Tunnel slot usage or limit for the current tenant in the requested region, and returns a time-sampled metric series. The request body must contain at least an empty object.
   * 
   * @param request - QueryParentTunnelMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryParentTunnelMetricResponse
   */
  async queryParentTunnelMetricWithOptions(metric: string, request: $_model.QueryParentTunnelMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryParentTunnelMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.strategy)) {
      query["strategy"] = request.strategy;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupList)) {
      body["groupList"] = request.groupList;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.parentQuotaNickname)) {
      body["parentQuotaNickname"] = request.parentQuotaNickname;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryParentTunnelMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/tunnel/${$dara.URL.percentEncode(metric)}/forParent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryParentTunnelMetricResponse>(await this.callApi(params, req, runtime), new $_model.QueryParentTunnelMetricResponse({}));
  }

  /**
   * Queries the level-1 Tunnel slot usage or limit for the current tenant in the requested region, and returns a time-sampled metric series. The request body must contain at least an empty object.
   * 
   * @param request - QueryParentTunnelMetricRequest
   * @returns QueryParentTunnelMetricResponse
   */
  async queryParentTunnelMetric(metric: string, request: $_model.QueryParentTunnelMetricRequest): Promise<$_model.QueryParentTunnelMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryParentTunnelMetricWithOptions(metric, request, headers, runtime);
  }

  /**
   * Queries the information about a specified level-1 quota group.
   * 
   * @param request - QueryQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryQuotaResponse
   */
  async queryQuotaWithOptions(nickname: string, request: $_model.QueryQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.akProven)) {
      query["AkProven"] = request.akProven;
    }

    if (!$dara.isNull(request.mock)) {
      query["mock"] = request.mock;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/query`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryQuotaResponse>(await this.callApi(params, req, runtime), new $_model.QueryQuotaResponse({}));
  }

  /**
   * Queries the information about a specified level-1 quota group.
   * 
   * @param request - QueryQuotaRequest
   * @returns QueryQuotaResponse
   */
  async queryQuota(nickname: string, request: $_model.QueryQuotaRequest): Promise<$_model.QueryQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryQuotaWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Queries the time series information of quota resource consumption.
   * 
   * @param request - QueryQuotaMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryQuotaMetricResponse
   */
  async queryQuotaMetricWithOptions(metric: string, request: $_model.QueryQuotaMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryQuotaMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.strategy)) {
      query["strategy"] = request.strategy;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.nickname)) {
      body["nickname"] = request.nickname;
    }

    if (!$dara.isNull(request.subMetric)) {
      body["subMetric"] = request.subMetric;
    }

    if (!$dara.isNull(request.subQuotaNickname)) {
      body["subQuotaNickname"] = request.subQuotaNickname;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryQuotaMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/quota/${$dara.URL.percentEncode(metric)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryQuotaMetricResponse>(await this.callApi(params, req, runtime), new $_model.QueryQuotaMetricResponse({}));
  }

  /**
   * Queries the time series information of quota resource consumption.
   * 
   * @param request - QueryQuotaMetricRequest
   * @returns QueryQuotaMetricResponse
   */
  async queryQuotaMetric(metric: string, request: $_model.QueryQuotaMetricRequest): Promise<$_model.QueryQuotaMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryQuotaMetricWithOptions(metric, request, headers, runtime);
  }

  /**
   * Retrieves the time series metrics for storage data.
   * 
   * @param request - QueryStorageMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryStorageMetricResponse
   */
  async queryStorageMetricWithOptions(metric: string, request: $_model.QueryStorageMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryStorageMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.projectList)) {
      body["projectList"] = request.projectList;
    }

    if (!$dara.isNull(request.typeList)) {
      body["typeList"] = request.typeList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryStorageMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/storage/${$dara.URL.percentEncode(metric)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryStorageMetricResponse>(await this.callApi(params, req, runtime), new $_model.QueryStorageMetricResponse({}));
  }

  /**
   * Retrieves the time series metrics for storage data.
   * 
   * @param request - QueryStorageMetricRequest
   * @returns QueryStorageMetricResponse
   */
  async queryStorageMetric(metric: string, request: $_model.QueryStorageMetricRequest): Promise<$_model.QueryStorageMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryStorageMetricWithOptions(metric, request, headers, runtime);
  }

  /**
   * Queries the metric data of the Tunnel data transfer service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This API supports querying various Tunnel metrics, including slot usage (slot_usage), maximum slot limit (slot_max), throughput (throughput), throughput speed (throughput_speed), and request count (request).
   * - startTime and endTime are required parameters, representing the start and end timestamps (in seconds) of the query time range, respectively.
   * - The metric parameter is also required and is used to specify the exact metric type to query.
   * - Depending on the metric value, additional filter parameters such as quotaNickname, project, tableList, operationList, codeList, groupList, and topN may be required to further refine the query conditions.
   * - Note that for certain specific metric values (for example, when groupList includes table or ip), you must specify the related project (project) and other required parameters, and the system will forcibly return the Top N results.
   * - The strategy parameter defines the data aggregation logic when the adaptive step size exceeds 60 seconds over a long time range. The default value is max.
   * - Make sure all provided parameters meet the requirements listed in the documentation to avoid request failures.
   * 
   * @param request - QueryTunnelMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTunnelMetricResponse
   */
  async queryTunnelMetricWithOptions(metric: string, request: $_model.QueryTunnelMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTunnelMetricResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.strategy)) {
      query["strategy"] = request.strategy;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.codeList)) {
      body["codeList"] = request.codeList;
    }

    if (!$dara.isNull(request.groupList)) {
      body["groupList"] = request.groupList;
    }

    if (!$dara.isNull(request.operationList)) {
      body["operationList"] = request.operationList;
    }

    if (!$dara.isNull(request.project)) {
      body["project"] = request.project;
    }

    if (!$dara.isNull(request.quotaNickname)) {
      body["quotaNickname"] = request.quotaNickname;
    }

    if (!$dara.isNull(request.tableList)) {
      body["tableList"] = request.tableList;
    }

    if (!$dara.isNull(request.topN)) {
      body["topN"] = request.topN;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTunnelMetric",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/tunnel/${$dara.URL.percentEncode(metric)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTunnelMetricResponse>(await this.callApi(params, req, runtime), new $_model.QueryTunnelMetricResponse({}));
  }

  /**
   * Queries the metric data of the Tunnel data transfer service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This API supports querying various Tunnel metrics, including slot usage (slot_usage), maximum slot limit (slot_max), throughput (throughput), throughput speed (throughput_speed), and request count (request).
   * - startTime and endTime are required parameters, representing the start and end timestamps (in seconds) of the query time range, respectively.
   * - The metric parameter is also required and is used to specify the exact metric type to query.
   * - Depending on the metric value, additional filter parameters such as quotaNickname, project, tableList, operationList, codeList, groupList, and topN may be required to further refine the query conditions.
   * - Note that for certain specific metric values (for example, when groupList includes table or ip), you must specify the related project (project) and other required parameters, and the system will forcibly return the Top N results.
   * - The strategy parameter defines the data aggregation logic when the adaptive step size exceeds 60 seconds over a long time range. The default value is max.
   * - Make sure all provided parameters meet the requirements listed in the documentation to avoid request failures.
   * 
   * @param request - QueryTunnelMetricRequest
   * @returns QueryTunnelMetricResponse
   */
  async queryTunnelMetric(metric: string, request: $_model.QueryTunnelMetricRequest): Promise<$_model.QueryTunnelMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryTunnelMetricWithOptions(metric, request, headers, runtime);
  }

  /**
   * Queries the detailed data of the Tunnel data transfer service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This API supports querying various Tunnel metrics, including slot usage details (`slot_usage_detail`), throughput details (`throughput_detail`), and throughput summary (`throughput_summary`).
   * - The `quotaNickname` and `project` parameters cannot be empty at the same time.
   * - When `groupList` contains `table` or `ip`, the `project` parameter must be specified. If it contains `ip`, the `tableList` parameter must also be specified.
   * - `orderColumn` supports `maxValue`, `minValue`, `avgValue`, and `sumValue` (only applicable to `throughput_summary`). The default value is empty, which means no sorting is applied.
   * - The default value of `ascOrder` is `false`, which indicates descending order.
   * - The `limit` parameter defines the maximum number of returned results. The default value is 10, and the maximum value is 100.
   * 
   * @param request - QueryTunnelMetricDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTunnelMetricDetailResponse
   */
  async queryTunnelMetricDetailWithOptions(metric: string, request: $_model.QueryTunnelMetricDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTunnelMetricDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascOrder)) {
      body["ascOrder"] = request.ascOrder;
    }

    if (!$dara.isNull(request.codeList)) {
      body["codeList"] = request.codeList;
    }

    if (!$dara.isNull(request.groupList)) {
      body["groupList"] = request.groupList;
    }

    if (!$dara.isNull(request.limit)) {
      body["limit"] = request.limit;
    }

    if (!$dara.isNull(request.operationList)) {
      body["operationList"] = request.operationList;
    }

    if (!$dara.isNull(request.orderColumn)) {
      body["orderColumn"] = request.orderColumn;
    }

    if (!$dara.isNull(request.project)) {
      body["project"] = request.project;
    }

    if (!$dara.isNull(request.quotaNickname)) {
      body["quotaNickname"] = request.quotaNickname;
    }

    if (!$dara.isNull(request.tableList)) {
      body["tableList"] = request.tableList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTunnelMetricDetail",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/observations/tunnel/${$dara.URL.percentEncode(metric)}/detail`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTunnelMetricDetailResponse>(await this.callApi(params, req, runtime), new $_model.QueryTunnelMetricDetailResponse({}));
  }

  /**
   * Queries the detailed data of the Tunnel data transfer service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This API supports querying various Tunnel metrics, including slot usage details (`slot_usage_detail`), throughput details (`throughput_detail`), and throughput summary (`throughput_summary`).
   * - The `quotaNickname` and `project` parameters cannot be empty at the same time.
   * - When `groupList` contains `table` or `ip`, the `project` parameter must be specified. If it contains `ip`, the `tableList` parameter must also be specified.
   * - `orderColumn` supports `maxValue`, `minValue`, `avgValue`, and `sumValue` (only applicable to `throughput_summary`). The default value is empty, which means no sorting is applied.
   * - The default value of `ascOrder` is `false`, which indicates descending order.
   * - The `limit` parameter defines the maximum number of returned results. The default value is 10, and the maximum value is 100.
   * 
   * @param request - QueryTunnelMetricDetailRequest
   * @returns QueryTunnelMetricDetailResponse
   */
  async queryTunnelMetricDetail(metric: string, request: $_model.QueryTunnelMetricDetailRequest): Promise<$_model.QueryTunnelMetricDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryTunnelMetricDetailWithOptions(metric, request, headers, runtime);
  }

  /**
   * Synchronizes the RAM user information of the current Alibaba Cloud account to the MaxCompute tenant. You can call this operation after adding new RAM users to the tenant.
   * 
   * @param request - RefreshSubUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshSubUsersResponse
   */
  async refreshSubUsersWithOptions(request: $_model.RefreshSubUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshSubUsersResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshSubUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/user/refreshSubUsers`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RefreshSubUsersResponse>(await this.callApi(params, req, runtime), new $_model.RefreshSubUsersResponse({}));
  }

  /**
   * Synchronizes the RAM user information of the current Alibaba Cloud account to the MaxCompute tenant. You can call this operation after adding new RAM users to the tenant.
   * 
   * @param request - RefreshSubUsersRequest
   * @returns RefreshSubUsersResponse
   */
  async refreshSubUsers(request: $_model.RefreshSubUsersRequest): Promise<$_model.RefreshSubUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshSubUsersWithOptions(request, headers, runtime);
  }

  /**
   * Removes a custom image registered by the current tenant in MaxCompute by name.
   * 
   * @param request - RemoveImageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveImageResponse
   */
  async removeImageWithOptions(name: string, request: $_model.RemoveImageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveImageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveImage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/images/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveImageResponse>(await this.callApi(params, req, runtime), new $_model.RemoveImageResponse({}));
  }

  /**
   * Removes a custom image registered by the current tenant in MaxCompute by name.
   * 
   * @param request - RemoveImageRequest
   * @returns RemoveImageResponse
   */
  async removeImage(name: string, request: $_model.RemoveImageRequest): Promise<$_model.RemoveImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeImageWithOptions(name, request, headers, runtime);
  }

  /**
   * Removes a specified project or quota from the watchlist of the current caller. It locates the watchlist entry based on the resource type and resource name without deleting the actual resource.
   * 
   * @param request - RemoveMyFocusResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveMyFocusResourceResponse
   */
  async removeMyFocusResourceWithOptions(request: $_model.RemoveMyFocusResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveMyFocusResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resName)) {
      query["resName"] = request.resName;
    }

    if (!$dara.isNull(request.resType)) {
      query["resType"] = request.resType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveMyFocusResource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/myFocusResource`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveMyFocusResourceResponse>(await this.callApi(params, req, runtime), new $_model.RemoveMyFocusResourceResponse({}));
  }

  /**
   * Removes a specified project or quota from the watchlist of the current caller. It locates the watchlist entry based on the resource type and resource name without deleting the actual resource.
   * 
   * @param request - RemoveMyFocusResourceRequest
   * @returns RemoveMyFocusResourceResponse
   */
  async removeMyFocusResource(request: $_model.RemoveMyFocusResourceRequest): Promise<$_model.RemoveMyFocusResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeMyFocusResourceWithOptions(request, headers, runtime);
  }

  /**
   * Removes the network connectivity of the current tenant by name. Before you delete the network connectivity, you can call GetNetworkLink to verify the target network connectivity.
   * 
   * @param request - RemoveNetworkLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveNetworkLinkResponse
   */
  async removeNetworkLinkWithOptions(networkLinkName: string, request: $_model.RemoveNetworkLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveNetworkLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveNetworkLink",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/networklinks/${$dara.URL.percentEncode(networkLinkName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveNetworkLinkResponse>(await this.callApi(params, req, runtime), new $_model.RemoveNetworkLinkResponse({}));
  }

  /**
   * Removes the network connectivity of the current tenant by name. Before you delete the network connectivity, you can call GetNetworkLink to verify the target network connectivity.
   * 
   * @param request - RemoveNetworkLinkRequest
   * @returns RemoveNetworkLinkResponse
   */
  async removeNetworkLink(networkLinkName: string, request: $_model.RemoveNetworkLinkRequest): Promise<$_model.RemoveNetworkLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeNetworkLinkWithOptions(networkLinkName, request, headers, runtime);
  }

  /**
   * Deletes a specified routing rule based on the sub-quota path and rule name.
   * 
   * @param request - RemoveQuotaRoutingRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveQuotaRoutingRuleResponse
   */
  async removeQuotaRoutingRuleWithOptions(ruleName: string, request: $_model.RemoveQuotaRoutingRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveQuotaRoutingRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pathType)) {
      query["pathType"] = request.pathType;
    }

    if (!$dara.isNull(request.quotaPath)) {
      query["quotaPath"] = request.quotaPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveQuotaRoutingRule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotaRoutingRules/${$dara.URL.percentEncode(ruleName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveQuotaRoutingRuleResponse>(await this.callApi(params, req, runtime), new $_model.RemoveQuotaRoutingRuleResponse({}));
  }

  /**
   * Deletes a specified routing rule based on the sub-quota path and rule name.
   * 
   * @param request - RemoveQuotaRoutingRuleRequest
   * @returns RemoveQuotaRoutingRuleResponse
   */
  async removeQuotaRoutingRule(ruleName: string, request: $_model.RemoveQuotaRoutingRuleRequest): Promise<$_model.RemoveQuotaRoutingRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeQuotaRoutingRuleWithOptions(ruleName, request, headers, runtime);
  }

  /**
   * Removes a specified role from a specified MaxCompute tenant.
   * 
   * @param request - RemoveTenantRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveTenantRoleResponse
   */
  async removeTenantRoleWithOptions(roleName: string, request: $_model.RemoveTenantRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveTenantRoleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveTenantRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/roles/${$dara.URL.percentEncode(roleName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveTenantRoleResponse>(await this.callApi(params, req, runtime), new $_model.RemoveTenantRoleResponse({}));
  }

  /**
   * Removes a specified role from a specified MaxCompute tenant.
   * 
   * @param request - RemoveTenantRoleRequest
   * @returns RemoveTenantRoleResponse
   */
  async removeTenantRole(roleName: string, request: $_model.RemoveTenantRoleRequest): Promise<$_model.RemoveTenantRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeTenantRoleWithOptions(roleName, request, headers, runtime);
  }

  /**
   * Removes users from a specified MaxCompute tenant in batches by account ID.
   * 
   * @param request - RemoveTenantUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveTenantUsersResponse
   */
  async removeTenantUsersWithOptions(request: $_model.RemoveTenantUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveTenantUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveTenantUsers",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/users`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveTenantUsersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveTenantUsersResponse({}));
  }

  /**
   * Removes users from a specified MaxCompute tenant in batches by account ID.
   * 
   * @param request - RemoveTenantUsersRequest
   * @returns RemoveTenantUsersResponse
   */
  async removeTenantUsers(request: $_model.RemoveTenantUsersRequest): Promise<$_model.RemoveTenantUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeTenantUsersWithOptions(request, headers, runtime);
  }

  /**
   * Responds to pending confirmation actions (approvals) or clarification questions generated during an agent run to allow the agent to continue execution.
   * 
   * @param request - RespondAgentActionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RespondAgentActionResponse
   */
  async respondAgentActionWithOptions(request: $_model.RespondAgentActionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RespondAgentActionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.actionId)) {
      body["actionId"] = request.actionId;
    }

    if (!$dara.isNull(request.actionKind)) {
      body["actionKind"] = request.actionKind;
    }

    if (!$dara.isNull(request.agentType)) {
      body["agentType"] = request.agentType;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.decision)) {
      body["decision"] = request.decision;
    }

    if (!$dara.isNull(request.freeText)) {
      body["freeText"] = request.freeText;
    }

    if (!$dara.isNull(request.optionIds)) {
      body["optionIds"] = request.optionIds;
    }

    if (!$dara.isNull(request.responseText)) {
      body["responseText"] = request.responseText;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RespondAgentAction",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/ai/chat/respond`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RespondAgentActionResponse>(await this.callApi(params, req, runtime), new $_model.RespondAgentActionResponse({}));
  }

  /**
   * Responds to pending confirmation actions (approvals) or clarification questions generated during an agent run to allow the agent to continue execution.
   * 
   * @param request - RespondAgentActionRequest
   * @returns RespondAgentActionResponse
   */
  async respondAgentAction(request: $_model.RespondAgentActionRequest): Promise<$_model.RespondAgentActionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.respondAgentActionWithOptions(request, headers, runtime);
  }

  /**
   * Retries a data migration job.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The migration job to be retried is not found under the specified data source, or the job is not visible to the current caller.
   * **Solution** Use `ListMmsJobs` to verify that the `jobId` belongs to the current `sourceId`. Check the job status and destination before calling the retry operation.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryMmsJobResponse
   */
  async retryMmsJobWithOptions(sourceId: string, jobId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryMmsJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs/${$dara.URL.percentEncode(jobId)}/retry`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.RetryMmsJobResponse({}));
  }

  /**
   * Retries a data migration job.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The migration job to be retried is not found under the specified data source, or the job is not visible to the current caller.
   * **Solution** Use `ListMmsJobs` to verify that the `jobId` belongs to the current `sourceId`. Check the job status and destination before calling the retry operation.
   * @returns RetryMmsJobResponse
   */
  async retryMmsJob(sourceId: string, jobId: string): Promise<$_model.RetryMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryMmsJobWithOptions(sourceId, jobId, headers, runtime);
  }

  /**
   * Retries a data migration task.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for the data transmission service.
   * 
   * @param request - RetryMmsTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryMmsTaskResponse
   */
  async retryMmsTaskWithOptions(sourceId: string, taskId: string, request: $_model.RetryMmsTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryMmsTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryMmsTask",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tasks/${$dara.URL.percentEncode(taskId)}/retry`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryMmsTaskResponse>(await this.callApi(params, req, runtime), new $_model.RetryMmsTaskResponse({}));
  }

  /**
   * Retries a data migration task.
   * 
   * @remarks
   * Before calling this operation, ensure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for the data transmission service.
   * 
   * @param request - RetryMmsTaskRequest
   * @returns RetryMmsTaskResponse
   */
  async retryMmsTask(sourceId: string, taskId: string, request: $_model.RetryMmsTaskRequest): Promise<$_model.RetryMmsTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryMmsTaskWithOptions(sourceId, taskId, request, headers, runtime);
  }

  /**
   * Downloads the offline LogView file of a specified job instance. Returns a binary file as an attachment upon success. Save the response body as a file.
   * 
   * @param tmpReq - SaveLogviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveLogviewResponse
   */
  async saveLogviewWithOptions(project: string, instance: string, tmpReq: $_model.SaveLogviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveLogviewResponse> {
    tmpReq.validate();
    let request = new $_model.SaveLogviewShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extendParams)) {
      request.extendParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extendParams, "extendParams", "json");
    }

    if (!$dara.isNull(tmpReq.subkeys)) {
      request.subkeysShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subkeys, "subkeys", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessId)) {
      query["accessId"] = request.accessId;
    }

    if (!$dara.isNull(request.accessKey)) {
      query["accessKey"] = request.accessKey;
    }

    if (!$dara.isNull(request.authType)) {
      query["authType"] = request.authType;
    }

    if (!$dara.isNull(request.extendParamsShrink)) {
      query["extendParams"] = request.extendParamsShrink;
    }

    if (!$dara.isNull(request.h)) {
      query["h"] = request.h;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.subkeysShrink)) {
      query["subkeys"] = request.subkeysShrink;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.yunKp)) {
      query["yunKp"] = request.yunKp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveLogview",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/inner/logview/project/${$dara.URL.percentEncode(project)}/instance/${$dara.URL.percentEncode(instance)}/save`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveLogviewResponse>(await this.callApi(params, req, runtime), new $_model.SaveLogviewResponse({}));
  }

  /**
   * Downloads the offline LogView file of a specified job instance. Returns a binary file as an attachment upon success. Save the response body as a file.
   * 
   * @param request - SaveLogviewRequest
   * @returns SaveLogviewResponse
   */
  async saveLogview(project: string, instance: string, request: $_model.SaveLogviewRequest): Promise<$_model.SaveLogviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveLogviewWithOptions(project, instance, request, headers, runtime);
  }

  /**
   * Sets the storage tiers for tables or partitions in batches within the same project. Returns the tables or partitions that failed to be processed along with the failure reasons. Returns an empty list if all operations succeed.
   * 
   * @param request - SetTableStorageTierRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetTableStorageTierResponse
   */
  async setTableStorageTierWithOptions(projectName: string, request: $_model.SetTableStorageTierRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetTableStorageTierResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.toArray(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetTableStorageTier",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/tables/storageTier`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetTableStorageTierResponse>(await this.callApi(params, req, runtime), new $_model.SetTableStorageTierResponse({}));
  }

  /**
   * Sets the storage tiers for tables or partitions in batches within the same project. Returns the tables or partitions that failed to be processed along with the failure reasons. Returns an empty list if all operations succeed.
   * 
   * @param request - SetTableStorageTierRequest
   * @returns SetTableStorageTierResponse
   */
  async setTableStorageTier(projectName: string, request: $_model.SetTableStorageTierRequest): Promise<$_model.SetTableStorageTierResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setTableStorageTierWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Starts a data migration job.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or the migration job to be started cannot be found in the current call scope.
   * **Solution** Identify the object to check based on the `Message`. First, verify the `sourceId`, and then use `ListMmsJobs` to confirm that the `jobId` belongs to the data source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartMmsJobResponse
   */
  async startMmsJobWithOptions(sourceId: string, jobId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartMmsJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StartMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs/${$dara.URL.percentEncode(jobId)}/start`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.StartMmsJobResponse({}));
  }

  /**
   * Starts a data migration job.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or the migration job to be started cannot be found in the current call scope.
   * **Solution** Identify the object to check based on the `Message`. First, verify the `sourceId`, and then use `ListMmsJobs` to confirm that the `jobId` belongs to the data source.
   * @returns StartMmsJobResponse
   */
  async startMmsJob(sourceId: string, jobId: string): Promise<$_model.StartMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startMmsJobWithOptions(sourceId, jobId, headers, runtime);
  }

  /**
   * Stops a data migration job.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopMmsJobResponse
   */
  async stopMmsJobWithOptions(sourceId: string, jobId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StopMmsJobResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopMmsJob",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/jobs/${$dara.URL.percentEncode(jobId)}/stop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopMmsJobResponse>(await this.callApi(params, req, runtime), new $_model.StopMmsJobResponse({}));
  }

  /**
   * Stops a data migration job.
   * @returns StopMmsJobResponse
   */
  async stopMmsJob(sourceId: string, jobId: string): Promise<$_model.StopMmsJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.stopMmsJobWithOptions(sourceId, jobId, headers, runtime);
  }

  /**
   * Queries cost information by instance or billable item.
   * 
   * @remarks
   * Queries cost information by instance or billable item.
   * 
   * @param request - SumBillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumBillsResponse
   */
  async sumBillsWithOptions(request: $_model.SumBillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumBillsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statsType)) {
      body["statsType"] = request.statsType;
    }

    if (!$dara.isNull(request.topN)) {
      body["topN"] = request.topN;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumBills",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/bills/sum`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumBillsResponse>(await this.callApi(params, req, runtime), new $_model.SumBillsResponse({}));
  }

  /**
   * Queries cost information by instance or billable item.
   * 
   * @remarks
   * Queries cost information by instance or billable item.
   * 
   * @param request - SumBillsRequest
   * @returns SumBillsResponse
   */
  async sumBills(request: $_model.SumBillsRequest): Promise<$_model.SumBillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumBillsWithOptions(request, headers, runtime);
  }

  /**
   * Aggregates daily costs by instance or billing item.
   * 
   * @remarks
   * Aggregates daily costs by instance or billing item.
   * 
   * @param request - SumBillsByDateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumBillsByDateResponse
   */
  async sumBillsByDateWithOptions(request: $_model.SumBillsByDateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumBillsByDateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statsType)) {
      body["statsType"] = request.statsType;
    }

    if (!$dara.isNull(request.topN)) {
      body["topN"] = request.topN;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumBillsByDate",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/bills/sumByDate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumBillsByDateResponse>(await this.callApi(params, req, runtime), new $_model.SumBillsByDateResponse({}));
  }

  /**
   * Aggregates daily costs by instance or billing item.
   * 
   * @remarks
   * Aggregates daily costs by instance or billing item.
   * 
   * @param request - SumBillsByDateRequest
   * @returns SumBillsByDateResponse
   */
  async sumBillsByDate(request: $_model.SumBillsByDateRequest): Promise<$_model.SumBillsByDateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumBillsByDateWithOptions(request, headers, runtime);
  }

  /**
   * Counts the number of usage records.
   * 
   * @remarks
   * Counts the number of usage records.
   * 
   * @param request - SumComputeMetricsByRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumComputeMetricsByRecordResponse
   */
  async sumComputeMetricsByRecordWithOptions(request: $_model.SumComputeMetricsByRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumComputeMetricsByRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumComputeMetricsByRecord",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/computeMetrics/sumByRecord`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumComputeMetricsByRecordResponse>(await this.callApi(params, req, runtime), new $_model.SumComputeMetricsByRecordResponse({}));
  }

  /**
   * Counts the number of usage records.
   * 
   * @remarks
   * Counts the number of usage records.
   * 
   * @param request - SumComputeMetricsByRecordRequest
   * @returns SumComputeMetricsByRecordResponse
   */
  async sumComputeMetricsByRecord(request: $_model.SumComputeMetricsByRecordRequest): Promise<$_model.SumComputeMetricsByRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumComputeMetricsByRecordWithOptions(request, headers, runtime);
  }

  /**
   * Queries the usage statistics of scan-based computing or CU-hour computing.
   * 
   * @remarks
   * Queries the usage statistics of scan-based computing or CU-hour computing.
   * 
   * @param request - SumComputeMetricsByUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumComputeMetricsByUsageResponse
   */
  async sumComputeMetricsByUsageWithOptions(request: $_model.SumComputeMetricsByUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumComputeMetricsByUsageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.usageType)) {
      body["usageType"] = request.usageType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumComputeMetricsByUsage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/computeMetrics/sumByUsage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumComputeMetricsByUsageResponse>(await this.callApi(params, req, runtime), new $_model.SumComputeMetricsByUsageResponse({}));
  }

  /**
   * Queries the usage statistics of scan-based computing or CU-hour computing.
   * 
   * @remarks
   * Queries the usage statistics of scan-based computing or CU-hour computing.
   * 
   * @param request - SumComputeMetricsByUsageRequest
   * @returns SumComputeMetricsByUsageResponse
   */
  async sumComputeMetricsByUsage(request: $_model.SumComputeMetricsByUsageRequest): Promise<$_model.SumComputeMetricsByUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumComputeMetricsByUsageWithOptions(request, headers, runtime);
  }

  /**
   * Queries the daily billing details by instance or billable item.
   * 
   * @remarks
   * Queries the daily billing details by instance or billable item.
   * 
   * @param request - SumDailyBillsByItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumDailyBillsByItemResponse
   */
  async sumDailyBillsByItemWithOptions(request: $_model.SumDailyBillsByItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumDailyBillsByItemResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statsType)) {
      body["statsType"] = request.statsType;
    }

    if (!$dara.isNull(request.types)) {
      body["types"] = request.types;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumDailyBillsByItem",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/dailyBills/sumByItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumDailyBillsByItemResponse>(await this.callApi(params, req, runtime), new $_model.SumDailyBillsByItemResponse({}));
  }

  /**
   * Queries the daily billing details by instance or billable item.
   * 
   * @remarks
   * Queries the daily billing details by instance or billable item.
   * 
   * @param request - SumDailyBillsByItemRequest
   * @returns SumDailyBillsByItemResponse
   */
  async sumDailyBillsByItem(request: $_model.SumDailyBillsByItemRequest): Promise<$_model.SumDailyBillsByItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumDailyBillsByItemWithOptions(request, headers, runtime);
  }

  /**
   * Queries the storage information for each category or project on a specified date.
   * 
   * @param request - SumStorageMetricsByDateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumStorageMetricsByDateResponse
   */
  async sumStorageMetricsByDateWithOptions(request: $_model.SumStorageMetricsByDateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumStorageMetricsByDateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statsType)) {
      body["statsType"] = request.statsType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumStorageMetricsByDate",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/storageMetrics/sumByDate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumStorageMetricsByDateResponse>(await this.callApi(params, req, runtime), new $_model.SumStorageMetricsByDateResponse({}));
  }

  /**
   * Queries the storage information for each category or project on a specified date.
   * 
   * @param request - SumStorageMetricsByDateRequest
   * @returns SumStorageMetricsByDateResponse
   */
  async sumStorageMetricsByDate(request: $_model.SumStorageMetricsByDateRequest): Promise<$_model.SumStorageMetricsByDateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumStorageMetricsByDateWithOptions(request, headers, runtime);
  }

  /**
   * Queries the storage usage by storage type.
   * 
   * @remarks
   * Queries the storage usage by storage type.
   * 
   * @param request - SumStorageMetricsByTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SumStorageMetricsByTypeResponse
   */
  async sumStorageMetricsByTypeWithOptions(request: $_model.SumStorageMetricsByTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SumStorageMetricsByTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      body["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.projectNames)) {
      body["projectNames"] = request.projectNames;
    }

    if (!$dara.isNull(request.startDate)) {
      body["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statsType)) {
      body["statsType"] = request.statsType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SumStorageMetricsByType",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/storageMetrics/sumByType`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SumStorageMetricsByTypeResponse>(await this.callApi(params, req, runtime), new $_model.SumStorageMetricsByTypeResponse({}));
  }

  /**
   * Queries the storage usage by storage type.
   * 
   * @remarks
   * Queries the storage usage by storage type.
   * 
   * @param request - SumStorageMetricsByTypeRequest
   * @returns SumStorageMetricsByTypeResponse
   */
  async sumStorageMetricsByType(request: $_model.SumStorageMetricsByTypeRequest): Promise<$_model.SumStorageMetricsByTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sumStorageMetricsByTypeWithOptions(request, headers, runtime);
  }

  /**
   * Switches the specified MaxCompute project to the backup cluster configured for its cross-region replication tasks and marks the tasks as switched. If the project passes tenant verification and has no replication tasks pending switchover, the API operation directly returns ok. To switch the compute quota, configure the quota of the destination cluster separately.
   * 
   * @param request - SwitchCrossRegionReplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SwitchCrossRegionReplicationResponse
   */
  async switchCrossRegionReplicationWithOptions(projectName: string, request: $_model.SwitchCrossRegionReplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SwitchCrossRegionReplicationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SwitchCrossRegionReplication",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/crossRegionReplications/${$dara.URL.percentEncode(projectName)}/switch`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SwitchCrossRegionReplicationResponse>(await this.callApi(params, req, runtime), new $_model.SwitchCrossRegionReplicationResponse({}));
  }

  /**
   * Switches the specified MaxCompute project to the backup cluster configured for its cross-region replication tasks and marks the tasks as switched. If the project passes tenant verification and has no replication tasks pending switchover, the API operation directly returns ok. To switch the compute quota, configure the quota of the destination cluster separately.
   * 
   * @param request - SwitchCrossRegionReplicationRequest
   * @returns SwitchCrossRegionReplicationResponse
   */
  async switchCrossRegionReplication(projectName: string, request: $_model.SwitchCrossRegionReplicationRequest): Promise<$_model.SwitchCrossRegionReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.switchCrossRegionReplicationWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Attaches tags to multiple MaxCompute resources in a specified region. The request includes the resource type, a list of resource IDs, and tag key-value pairs.
   * 
   * @param request - TagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      body["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Attaches tags to multiple MaxCompute resources in a specified region. The request includes the resource type, a list of resource IDs, and tag key-value pairs.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.tagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Triggers a scheduled data migration task immediately.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or the scheduled task to be triggered cannot be found in the current call scope.
   * **Solution** Verify the `sourceId` based on the `Message`, and then call `ListMmsTimers` to query the visible `timerId` under the data source. Confirm the target task before triggering it.
   * 
   * @param request - TriggerMmsTimerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TriggerMmsTimerResponse
   */
  async triggerMmsTimerWithOptions(sourceId: string, timerId: string, request: $_model.TriggerMmsTimerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TriggerMmsTimerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "TriggerMmsTimer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers/${$dara.URL.percentEncode(timerId)}/trigger`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TriggerMmsTimerResponse>(await this.callApi(params, req, runtime), new $_model.TriggerMmsTimerResponse({}));
  }

  /**
   * Triggers a scheduled data migration task immediately.
   * 
   * @remarks
   * ## Error codes and troubleshooting
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The specified data source or the scheduled task to be triggered cannot be found in the current call scope.
   * **Solution** Verify the `sourceId` based on the `Message`, and then call `ListMmsTimers` to query the visible `timerId` under the data source. Confirm the target task before triggering it.
   * 
   * @param request - TriggerMmsTimerRequest
   * @returns TriggerMmsTimerResponse
   */
  async triggerMmsTimer(sourceId: string, timerId: string, request: $_model.TriggerMmsTimerRequest): Promise<$_model.TriggerMmsTimerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.triggerMmsTimerWithOptions(sourceId, timerId, request, headers, runtime);
  }

  /**
   * Initiates real-time diagnosis for a SQL job instance in a specified MaxCompute project and returns the diagnostic task ID. You can call GetSQLJobDiagnosis to query the diagnosis results.
   * 
   * @param request - TriggerSQLJobDiagnosisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TriggerSQLJobDiagnosisResponse
   */
  async triggerSQLJobDiagnosisWithOptions(request: $_model.TriggerSQLJobDiagnosisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TriggerSQLJobDiagnosisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.projectName)) {
      query["projectName"] = request.projectName;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TriggerSQLJobDiagnosis",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/jobinsight/sql`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TriggerSQLJobDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.TriggerSQLJobDiagnosisResponse({}));
  }

  /**
   * Initiates real-time diagnosis for a SQL job instance in a specified MaxCompute project and returns the diagnostic task ID. You can call GetSQLJobDiagnosis to query the diagnosis results.
   * 
   * @param request - TriggerSQLJobDiagnosisRequest
   * @returns TriggerSQLJobDiagnosisResponse
   */
  async triggerSQLJobDiagnosis(request: $_model.TriggerSQLJobDiagnosisRequest): Promise<$_model.TriggerSQLJobDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.triggerSQLJobDiagnosisWithOptions(request, headers, runtime);
  }

  /**
   * Removes tags from MaxCompute resources of a specified type in a specified region. You can specify tag keys or request to remove all tags from the resources.
   * 
   * @param tmpReq - UntagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(tmpReq: $_model.UntagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.UntagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "ResourceId", "simple");
    }

    if (!$dara.isNull(tmpReq.tagKey)) {
      request.tagKeyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagKey, "TagKey", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["ResourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKeyShrink)) {
      query["TagKey"] = request.tagKeyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes tags from MaxCompute resources of a specified type in a specified region. You can specify tag keys or request to remove all tags from the resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.untagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Configures the automatic materialized view switch for a specified project and updates the storage quota. You can call ListAutoMvProjects to query the configuration results.
   * 
   * @param request - UpdateAutoMvProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAutoMvProjectResponse
   */
  async updateAutoMvProjectWithOptions(project: string, request: $_model.UpdateAutoMvProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAutoMvProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.storageSize)) {
      query["storageSize"] = request.storageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAutoMvProject",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v2/projects/${$dara.URL.percentEncode(project)}/autoMv/properties`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAutoMvProjectResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAutoMvProjectResponse({}));
  }

  /**
   * Configures the automatic materialized view switch for a specified project and updates the storage quota. You can call ListAutoMvProjects to query the configuration results.
   * 
   * @param request - UpdateAutoMvProjectRequest
   * @returns UpdateAutoMvProjectResponse
   */
  async updateAutoMvProject(project: string, request: $_model.UpdateAutoMvProjectRequest): Promise<$_model.UpdateAutoMvProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAutoMvProjectWithOptions(project, request, headers, runtime);
  }

  /**
   * Updates the scheduling configuration of a sub-quota under a pay-as-you-go compute quota, including job priority and the maximum number of compute units (CUs) per job.
   * 
   * @param request - UpdateComputePayAsYouGoQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputePayAsYouGoQuotaResponse
   */
  async updateComputePayAsYouGoQuotaWithOptions(nickname: string, request: $_model.UpdateComputePayAsYouGoQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputePayAsYouGoQuotaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enablePriority)) {
      body["enablePriority"] = request.enablePriority;
    }

    if (!$dara.isNull(request.forceReservedMin)) {
      body["forceReservedMin"] = request.forceReservedMin;
    }

    if (!$dara.isNull(request.nickname)) {
      body["nickname"] = request.nickname;
    }

    if (!$dara.isNull(request.schedulerType)) {
      body["schedulerType"] = request.schedulerType;
    }

    if (!$dara.isNull(request.singleJobCULimit)) {
      body["singleJobCULimit"] = request.singleJobCULimit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputePayAsYouGoQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/PayAsYouGo/${$dara.URL.percentEncode(nickname)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputePayAsYouGoQuotaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputePayAsYouGoQuotaResponse({}));
  }

  /**
   * Updates the scheduling configuration of a sub-quota under a pay-as-you-go compute quota, including job priority and the maximum number of compute units (CUs) per job.
   * 
   * @param request - UpdateComputePayAsYouGoQuotaRequest
   * @returns UpdateComputePayAsYouGoQuotaResponse
   */
  async updateComputePayAsYouGoQuota(nickname: string, request: $_model.UpdateComputePayAsYouGoQuotaRequest): Promise<$_model.UpdateComputePayAsYouGoQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateComputePayAsYouGoQuotaWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Updates a quota plan.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs before you call this operation.
   * 
   * @param request - UpdateComputeQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputeQuotaPlanResponse
   */
  async updateComputeQuotaPlanWithOptions(nickname: string, request: $_model.UpdateComputeQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputeQuotaPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.quota)) {
      body["quota"] = request.quota;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputeQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaPlan`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputeQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputeQuotaPlanResponse({}));
  }

  /**
   * Updates a quota plan.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs before you call this operation.
   * 
   * @param request - UpdateComputeQuotaPlanRequest
   * @returns UpdateComputeQuotaPlanResponse
   */
  async updateComputeQuotaPlan(nickname: string, request: $_model.UpdateComputeQuotaPlanRequest): Promise<$_model.UpdateComputeQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateComputeQuotaPlanWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Updates the time-based plan for a compute quota.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs before you call this operation.
   * 
   * @param request - UpdateComputeQuotaScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputeQuotaScheduleResponse
   */
  async updateComputeQuotaScheduleWithOptions(nickname: string, request: $_model.UpdateComputeQuotaScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputeQuotaScheduleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scheduleTimezone)) {
      query["scheduleTimezone"] = request.scheduleTimezone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.toArray(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputeQuotaSchedule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeQuotaSchedule`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputeQuotaScheduleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputeQuotaScheduleResponse({}));
  }

  /**
   * Updates the time-based plan for a compute quota.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs before you call this operation.
   * 
   * @param request - UpdateComputeQuotaScheduleRequest
   * @returns UpdateComputeQuotaScheduleResponse
   */
  async updateComputeQuotaSchedule(nickname: string, request: $_model.UpdateComputeQuotaScheduleRequest): Promise<$_model.UpdateComputeQuotaScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateComputeQuotaScheduleWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Updates the complete secondary quota configuration under a compute primary quota. This operation supports adding, retaining, modifying, or deleting secondary quotas. Read the current configuration and retain all secondary quotas that are still in use before you submit the request.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * 
   * @param request - UpdateComputeSubQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputeSubQuotaResponse
   */
  async updateComputeSubQuotaWithOptions(nickname: string, request: $_model.UpdateComputeSubQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputeSubQuotaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.subQuotaInfoList)) {
      body["subQuotaInfoList"] = request.subQuotaInfoList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputeSubQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/computeSubQuota`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputeSubQuotaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputeSubQuotaResponse({}));
  }

  /**
   * Updates the complete secondary quota configuration under a compute primary quota. This operation supports adding, retaining, modifying, or deleting secondary quotas. Read the current configuration and retain all secondary quotas that are still in use before you submit the request.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/computing-pricing-1)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/computing-pricing-1) of MaxCompute elastic reserved CUs.
   * 
   * @param request - UpdateComputeSubQuotaRequest
   * @returns UpdateComputeSubQuotaResponse
   */
  async updateComputeSubQuota(nickname: string, request: $_model.UpdateComputeSubQuotaRequest): Promise<$_model.UpdateComputeSubQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateComputeSubQuotaWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Stops or restarts a specified Livy server, or marks the server as failed. Call GetLivyServer to query the status after the operation.
   * 
   * @remarks
   * *Before calling this operation, make sure that you fully understand the <props="china">[pay-as-you-go billing method and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/billing-1)
   * <props="intl">[pay-as-you-go billing method and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/computing-pricing-pay-as-you-go) for Spark jobs.**
   * If you set status to Terminated, this operation stops the Livy server. If you call this operation when the Livy server is in the Running state, the state is updated to Terminating and the system attempts to stop the Livy server asynchronously. If the Livy server is in the Failed, Terminating, or Terminated state, the stop request is ignored. If the Livy server is in any other state, a 400 Bad Request exception is thrown.
   * If you set status to Restarting, this operation restarts the Livy server. If you call this operation when the Livy server is in the Failed or Terminated state, the Livy server is restarted. If the Livy server is in any other state, a 400 Bad Request exception is thrown.
   * 
   * @param request - UpdateLivyServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateLivyServerResponse
   */
  async updateLivyServerWithOptions(livyServerName: string, request: $_model.UpdateLivyServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateLivyServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.errMsg)) {
      body["errMsg"] = request.errMsg;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateLivyServer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/livyserver/${$dara.URL.percentEncode(livyServerName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateLivyServerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateLivyServerResponse({}));
  }

  /**
   * Stops or restarts a specified Livy server, or marks the server as failed. Call GetLivyServer to query the status after the operation.
   * 
   * @remarks
   * *Before calling this operation, make sure that you fully understand the <props="china">[pay-as-you-go billing method and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/billing-1)
   * <props="intl">[pay-as-you-go billing method and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/computing-pricing-pay-as-you-go) for Spark jobs.**
   * If you set status to Terminated, this operation stops the Livy server. If you call this operation when the Livy server is in the Running state, the state is updated to Terminating and the system attempts to stop the Livy server asynchronously. If the Livy server is in the Failed, Terminating, or Terminated state, the stop request is ignored. If the Livy server is in any other state, a 400 Bad Request exception is thrown.
   * If you set status to Restarting, this operation restarts the Livy server. If you call this operation when the Livy server is in the Failed or Terminated state, the Livy server is restarted. If the Livy server is in any other state, a 400 Bad Request exception is thrown.
   * 
   * @param request - UpdateLivyServerRequest
   * @returns UpdateLivyServerResponse
   */
  async updateLivyServer(livyServerName: string, request: $_model.UpdateLivyServerRequest): Promise<$_model.UpdateLivyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateLivyServerWithOptions(livyServerName, request, headers, runtime);
  }

  /**
   * Refetches the metadata of an MMA data source.
   * 
   * @param request - UpdateMmsDataSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmsDataSourceResponse
   */
  async updateMmsDataSourceWithOptions(sourceId: string, request: $_model.UpdateMmsDataSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmsDataSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.test)) {
      body["test"] = request.test;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmsDataSource",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmsDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmsDataSourceResponse({}));
  }

  /**
   * Refetches the metadata of an MMA data source.
   * 
   * @param request - UpdateMmsDataSourceRequest
   * @returns UpdateMmsDataSourceResponse
   */
  async updateMmsDataSource(sourceId: string, request: $_model.UpdateMmsDataSourceRequest): Promise<$_model.UpdateMmsDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMmsDataSourceWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Updates the destination and status of an MMS database.
   * 
   * @remarks
   * Before calling this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transfer.
   * ## Before you begin
   * 1. Call CreateMmsDataSource to create a data source and obtain the `sourceId`.
   * 2. Make sure that the data source is in the `STARTED` state. You can call UpdateMmsDataSource and set `action=START` to start the data source. CreateMmsFetchMetadataJob also automatically starts data sources that are not running when automatic start and stop is enabled.
   * 3. Call CreateMmsFetchMetadataJob to initiate a metadata scan, and wait for the scan to complete by calling GetMmsFetchMetadataJob.
   * 4. Call ListMmsDbs to query the database records generated by the scan and obtain the `dbId`, and then call this operation.
   * MMS does not provide the CreateMmsDb operation. Database records are automatically generated by metadata scans based on the databases in the actual data source.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The database to be updated cannot be found under the specified data source, or the database is not visible to the current caller.
   * **Solution** Verify the `sourceId`. Use `ListMmsDbs` to obtain the IDs of databases visible under this data source, and confirm the `dbId` before updating.
   * 
   * @param request - UpdateMmsDbRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmsDbResponse
   */
  async updateMmsDbWithOptions(sourceId: string, dbId: string, request: $_model.UpdateMmsDbRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmsDbResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dstName)) {
      body["dstName"] = request.dstName;
    }

    if (!$dara.isNull(request.dstProjectName)) {
      body["dstProjectName"] = request.dstProjectName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmsDb",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/dbs/${$dara.URL.percentEncode(dbId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmsDbResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmsDbResponse({}));
  }

  /**
   * Updates the destination and status of an MMS database.
   * 
   * @remarks
   * Before calling this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transfer.
   * ## Before you begin
   * 1. Call CreateMmsDataSource to create a data source and obtain the `sourceId`.
   * 2. Make sure that the data source is in the `STARTED` state. You can call UpdateMmsDataSource and set `action=START` to start the data source. CreateMmsFetchMetadataJob also automatically starts data sources that are not running when automatic start and stop is enabled.
   * 3. Call CreateMmsFetchMetadataJob to initiate a metadata scan, and wait for the scan to complete by calling GetMmsFetchMetadataJob.
   * 4. Call ListMmsDbs to query the database records generated by the scan and obtain the `dbId`, and then call this operation.
   * MMS does not provide the CreateMmsDb operation. Database records are automatically generated by metadata scans based on the databases in the actual data source.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The database to be updated cannot be found under the specified data source, or the database is not visible to the current caller.
   * **Solution** Verify the `sourceId`. Use `ListMmsDbs` to obtain the IDs of databases visible under this data source, and confirm the `dbId` before updating.
   * 
   * @param request - UpdateMmsDbRequest
   * @returns UpdateMmsDbResponse
   */
  async updateMmsDb(sourceId: string, dbId: string, request: $_model.UpdateMmsDbRequest): Promise<$_model.UpdateMmsDbResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMmsDbWithOptions(sourceId, dbId, request, headers, runtime);
  }

  /**
   * Updates table metadata.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups for data transmission and elastic reserved compute resources.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The table to be updated is not found in the specified data source, or the table is invisible to the current caller.
   * **Solution** Check the `sourceId` and use `ListMmsTables` to obtain the visible `tableId`. If the table does not appear in the result, check whether the metadata scan of the corresponding database is complete, and then refresh the list.
   * 
   * @param request - UpdateMmsTableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmsTableResponse
   */
  async updateMmsTableWithOptions(sourceId: string, tableId: string, request: $_model.UpdateMmsTableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmsTableResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dstName)) {
      body["dstName"] = request.dstName;
    }

    if (!$dara.isNull(request.dstProjectName)) {
      body["dstProjectName"] = request.dstProjectName;
    }

    if (!$dara.isNull(request.dstSchemaName)) {
      body["dstSchemaName"] = request.dstSchemaName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmsTable",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tables/${$dara.URL.percentEncode(tableId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmsTableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmsTableResponse({}));
  }

  /**
   * Updates table metadata.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)
   * <props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups for data transmission and elastic reserved compute resources.
   * ## Error codes and troubleshooting.
   * ### `OBJECT_NOT_EXIST` (HTTP 404)
   * **Cause** The table to be updated is not found in the specified data source, or the table is invisible to the current caller.
   * **Solution** Check the `sourceId` and use `ListMmsTables` to obtain the visible `tableId`. If the table does not appear in the result, check whether the metadata scan of the corresponding database is complete, and then refresh the list.
   * 
   * @param request - UpdateMmsTableRequest
   * @returns UpdateMmsTableResponse
   */
  async updateMmsTable(sourceId: string, tableId: string, request: $_model.UpdateMmsTableRequest): Promise<$_model.UpdateMmsTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMmsTableWithOptions(sourceId, tableId, request, headers, runtime);
  }

  /**
   * Updates table metadata.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service before you call this operation.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The structure or fields in the request body for updating tables failed validation.
   * **Solution** Include `dbName`, `tableNames`, and the `status` to be updated in the JSON request body. Check whether `dbName` and `tableNames` are complete, correct the request, and try again.
   * 
   * @param request - UpdateMmsTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmsTablesResponse
   */
  async updateMmsTablesWithOptions(sourceId: string, request: $_model.UpdateMmsTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmsTablesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbName)) {
      body["dbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dstProjectName)) {
      body["dstProjectName"] = request.dstProjectName;
    }

    if (!$dara.isNull(request.dstSchemaName)) {
      body["dstSchemaName"] = request.dstSchemaName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tableNames)) {
      body["tableNames"] = request.tableNames;
    }

    if (!$dara.isNull(request.tables)) {
      body["tables"] = request.tables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmsTables",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/tables`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmsTablesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmsTablesResponse({}));
  }

  /**
   * Updates table metadata.
   * 
   * @remarks
   * Make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/maxcompute/product-overview/data-transfer-fees-hourly-billing) of exclusive resource groups and elastic reserved compute resources for Data Transmission Service before you call this operation.
   * ## Error codes and troubleshooting.
   * ### `ILLEGAL_ARGUMENT` (HTTP 400)
   * **Cause** The structure or fields in the request body for updating tables failed validation.
   * **Solution** Include `dbName`, `tableNames`, and the `status` to be updated in the JSON request body. Check whether `dbName` and `tableNames` are complete, correct the request, and try again.
   * 
   * @param request - UpdateMmsTablesRequest
   * @returns UpdateMmsTablesResponse
   */
  async updateMmsTables(sourceId: string, request: $_model.UpdateMmsTablesRequest): Promise<$_model.UpdateMmsTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMmsTablesWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * UpdateMmsTimer
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of dedicated resource groups and elastic reserved compute resources for Data Transmission Service.
   * 
   * @param request - UpdateMmsTimerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmsTimerResponse
   */
  async updateMmsTimerWithOptions(sourceId: string, timerId: string, request: $_model.UpdateMmsTimerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmsTimerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scheduleType)) {
      body["scheduleType"] = request.scheduleType;
    }

    if (!$dara.isNull(request.stopped)) {
      body["stopped"] = request.stopped;
    }

    if (!$dara.isNull(request.tableBlackList)) {
      body["tableBlackList"] = request.tableBlackList;
    }

    if (!$dara.isNull(request.tableWhiteList)) {
      body["tableWhiteList"] = request.tableWhiteList;
    }

    if (!$dara.isNull(request.value)) {
      body["value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmsTimer",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/mms/datasources/${$dara.URL.percentEncode(sourceId)}/timers/${$dara.URL.percentEncode(timerId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmsTimerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmsTimerResponse({}));
  }

  /**
   * UpdateMmsTimer
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the <props="china">[billing methods and pricing](https://www.alibabacloud.com/help/zh/maxcompute/product-overview/data-transfer-fees-hourly-billing)<props="intl">[billing methods and pricing](https://www.alibabacloud.com/help/en/maxcompute/product-overview/data-transfer-fees-hourly-billing) of dedicated resource groups and elastic reserved compute resources for Data Transmission Service.
   * 
   * @param request - UpdateMmsTimerRequest
   * @returns UpdateMmsTimerResponse
   */
  async updateMmsTimer(sourceId: string, timerId: string, request: $_model.UpdateMmsTimerRequest): Promise<$_model.UpdateMmsTimerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMmsTimerWithOptions(sourceId, timerId, request, headers, runtime);
  }

  /**
   * Updates the outbound internet addresses configured for a specified MaxCompute project. New entries must comply with the outbound internet access rules of the project.
   * 
   * @param request - UpdateOutboundInternetAddressRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOutboundInternetAddressResponse
   */
  async updateOutboundInternetAddressWithOptions(projectName: string, request: $_model.UpdateOutboundInternetAddressRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOutboundInternetAddressResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOutboundInternetAddress",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/outboundInternetAddress`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOutboundInternetAddressResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOutboundInternetAddressResponse({}));
  }

  /**
   * Updates the outbound internet addresses configured for a specified MaxCompute project. New entries must comply with the outbound internet access rules of the project.
   * 
   * @param request - UpdateOutboundInternetAddressRequest
   * @returns UpdateOutboundInternetAddressResponse
   */
  async updateOutboundInternetAddress(projectName: string, request: $_model.UpdateOutboundInternetAddressRequest): Promise<$_model.UpdateOutboundInternetAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOutboundInternetAddressWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the objects in a package and projects in which the package can be installed.
   * 
   * @param request - UpdatePackageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePackageResponse
   */
  async updatePackageWithOptions(projectName: string, packageName: string, request: $_model.UpdatePackageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePackageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePackage",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/packages/${$dara.URL.percentEncode(packageName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePackageResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePackageResponse({}));
  }

  /**
   * Updates the objects in a package and projects in which the package can be installed.
   * 
   * @param request - UpdatePackageRequest
   * @returns UpdatePackageResponse
   */
  async updatePackage(projectName: string, packageName: string, request: $_model.UpdatePackageRequest): Promise<$_model.UpdatePackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePackageWithOptions(projectName, packageName, request, headers, runtime);
  }

  /**
   * Modifies the basic information of a project.
   * 
   * @param request - UpdateProjectBasicMetaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectBasicMetaResponse
   */
  async updateProjectBasicMetaWithOptions(projectName: string, request: $_model.UpdateProjectBasicMetaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectBasicMetaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.properties)) {
      body["properties"] = request.properties;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectBasicMeta",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/meta`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectBasicMetaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectBasicMetaResponse({}));
  }

  /**
   * Modifies the basic information of a project.
   * 
   * @param request - UpdateProjectBasicMetaRequest
   * @returns UpdateProjectBasicMetaResponse
   */
  async updateProjectBasicMeta(projectName: string, request: $_model.UpdateProjectBasicMetaRequest): Promise<$_model.UpdateProjectBasicMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectBasicMetaWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the default computing quota of a project.
   * 
   * @param request - UpdateProjectDefaultQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectDefaultQuotaResponse
   */
  async updateProjectDefaultQuotaWithOptions(projectName: string, request: $_model.UpdateProjectDefaultQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectDefaultQuotaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.quota)) {
      body["quota"] = request.quota;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectDefaultQuota",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/quota`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectDefaultQuotaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectDefaultQuotaResponse({}));
  }

  /**
   * Updates the default computing quota of a project.
   * 
   * @param request - UpdateProjectDefaultQuotaRequest
   * @returns UpdateProjectDefaultQuotaResponse
   */
  async updateProjectDefaultQuota(projectName: string, request: $_model.UpdateProjectDefaultQuotaRequest): Promise<$_model.UpdateProjectDefaultQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectDefaultQuotaWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the IP address whitelist for a MaxCompute project.
   * 
   * @param request - UpdateProjectIpWhiteListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectIpWhiteListResponse
   */
  async updateProjectIpWhiteListWithOptions(projectName: string, request: $_model.UpdateProjectIpWhiteListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectIpWhiteListResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectIpWhiteList",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/ipWhiteList`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectIpWhiteListResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectIpWhiteListResponse({}));
  }

  /**
   * Updates the IP address whitelist for a MaxCompute project.
   * 
   * @param request - UpdateProjectIpWhiteListRequest
   * @returns UpdateProjectIpWhiteListResponse
   */
  async updateProjectIpWhiteList(projectName: string, request: $_model.UpdateProjectIpWhiteListRequest): Promise<$_model.UpdateProjectIpWhiteListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectIpWhiteListWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Upgrades the two-level model of a project to a three-level model.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectModelTierResponse
   */
  async updateProjectModelTierWithOptions(projectName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectModelTierResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectModelTier",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/modelTier`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectModelTierResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectModelTierResponse({}));
  }

  /**
   * Upgrades the two-level model of a project to a three-level model.
   * @returns UpdateProjectModelTierResponse
   */
  async updateProjectModelTier(projectName: string): Promise<$_model.UpdateProjectModelTierResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectModelTierWithOptions(projectName, headers, runtime);
  }

  /**
   * Updates the permission properties of MaxCompute.
   * 
   * @param request - UpdateProjectSecurityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectSecurityResponse
   */
  async updateProjectSecurityWithOptions(projectName: string, request: $_model.UpdateProjectSecurityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectSecurityResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectSecurity",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/security`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectSecurityResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectSecurityResponse({}));
  }

  /**
   * Updates the permission properties of MaxCompute.
   * 
   * @param request - UpdateProjectSecurityRequest
   * @returns UpdateProjectSecurityResponse
   */
  async updateProjectSecurity(projectName: string, request: $_model.UpdateProjectSecurityRequest): Promise<$_model.UpdateProjectSecurityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectSecurityWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the status of a MaxCompute project.
   * 
   * @param request - UpdateProjectStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectStatusResponse
   */
  async updateProjectStatusWithOptions(projectName: string, request: $_model.UpdateProjectStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectStatus",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/status`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectStatusResponse({}));
  }

  /**
   * Updates the status of a MaxCompute project.
   * 
   * @param request - UpdateProjectStatusRequest
   * @returns UpdateProjectStatusResponse
   */
  async updateProjectStatus(projectName: string, request: $_model.UpdateProjectStatusRequest): Promise<$_model.UpdateProjectStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectStatusWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the trust settings of a project, specifically the list of trusted projects for a specified project.
   * 
   * @param request - UpdateProjectTrustedProjectsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectTrustedProjectsResponse
   */
  async updateProjectTrustedProjectsWithOptions(projectName: string, request: $_model.UpdateProjectTrustedProjectsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectTrustedProjectsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectTrustedProjects",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/trustedProjects`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectTrustedProjectsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectTrustedProjectsResponse({}));
  }

  /**
   * Updates the trust settings of a project, specifically the list of trusted projects for a specified project.
   * 
   * @param request - UpdateProjectTrustedProjectsRequest
   * @returns UpdateProjectTrustedProjectsResponse
   */
  async updateProjectTrustedProjects(projectName: string, request: $_model.UpdateProjectTrustedProjectsRequest): Promise<$_model.UpdateProjectTrustedProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProjectTrustedProjectsWithOptions(projectName, request, headers, runtime);
  }

  /**
   * Updates the existing plan for a specified quota, including the compute unit (CU) configurations for the primary quota and secondary quotas. The plan name in the request must match the planName in the path.
   * 
   * @param request - UpdateQuotaPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQuotaPlanResponse
   */
  async updateQuotaPlanWithOptions(nickname: string, planName: string, request: $_model.UpdateQuotaPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQuotaPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQuotaPlan",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/plans/${$dara.URL.percentEncode(planName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQuotaPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQuotaPlanResponse({}));
  }

  /**
   * Updates the existing plan for a specified quota, including the compute unit (CU) configurations for the primary quota and secondary quotas. The plan name in the request must match the planName in the path.
   * 
   * @param request - UpdateQuotaPlanRequest
   * @returns UpdateQuotaPlanResponse
   */
  async updateQuotaPlan(nickname: string, planName: string, request: $_model.UpdateQuotaPlanRequest): Promise<$_model.UpdateQuotaPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateQuotaPlanWithOptions(nickname, planName, request, headers, runtime);
  }

  /**
   * Updates the configuration of a routing rule based on the sub-quota path and the existing rule name. If a different rule name is specified in the request body, the rule is renamed.
   * 
   * @param request - UpdateQuotaRoutingRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQuotaRoutingRuleResponse
   */
  async updateQuotaRoutingRuleWithOptions(ruleName: string, request: $_model.UpdateQuotaRoutingRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQuotaRoutingRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pathType)) {
      query["pathType"] = request.pathType;
    }

    if (!$dara.isNull(request.quotaPath)) {
      query["quotaPath"] = request.quotaPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQuotaRoutingRule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotaRoutingRules/${$dara.URL.percentEncode(ruleName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQuotaRoutingRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQuotaRoutingRuleResponse({}));
  }

  /**
   * Updates the configuration of a routing rule based on the sub-quota path and the existing rule name. If a different rule name is specified in the request body, the rule is renamed.
   * 
   * @param request - UpdateQuotaRoutingRuleRequest
   * @returns UpdateQuotaRoutingRuleResponse
   */
  async updateQuotaRoutingRule(ruleName: string, request: $_model.UpdateQuotaRoutingRuleRequest): Promise<$_model.UpdateQuotaRoutingRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateQuotaRoutingRuleWithOptions(ruleName, request, headers, runtime);
  }

  /**
   * Updates the daily schedule of a quota or triggers a scheduled execution. Use daily for daily schedules and once for manual triggers. Submit the two operations in separate requests.
   * 
   * @param request - UpdateQuotaScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQuotaScheduleResponse
   */
  async updateQuotaScheduleWithOptions(nickname: string, request: $_model.UpdateQuotaScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQuotaScheduleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQuotaSchedule",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/quotas/${$dara.URL.percentEncode(nickname)}/schedule`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQuotaScheduleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQuotaScheduleResponse({}));
  }

  /**
   * Updates the daily schedule of a quota or triggers a scheduled execution. Use daily for daily schedules and once for manual triggers. Submit the two operations in separate requests.
   * 
   * @param request - UpdateQuotaScheduleRequest
   * @returns UpdateQuotaScheduleResponse
   */
  async updateQuotaSchedule(nickname: string, request: $_model.UpdateQuotaScheduleRequest): Promise<$_model.UpdateQuotaScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateQuotaScheduleWithOptions(nickname, request, headers, runtime);
  }

  /**
   * Replaces the policy of a specified tenant role. Set the policy to an empty string or the string {} to clear the policy.
   * 
   * @param request - UpdateTenantRolePolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantRolePolicyResponse
   */
  async updateTenantRolePolicyWithOptions(roleName: string, request: $_model.UpdateTenantRolePolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantRolePolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantRolePolicy",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/roles/${$dara.URL.percentEncode(roleName)}/policy`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantRolePolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantRolePolicyResponse({}));
  }

  /**
   * Replaces the policy of a specified tenant role. Set the policy to an empty string or the string {} to clear the policy.
   * 
   * @param request - UpdateTenantRolePolicyRequest
   * @returns UpdateTenantRolePolicyResponse
   */
  async updateTenantRolePolicy(roleName: string, request: $_model.UpdateTenantRolePolicyRequest): Promise<$_model.UpdateTenantRolePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTenantRolePolicyWithOptions(roleName, request, headers, runtime);
  }

  /**
   * Grants or revokes tenant roles for a specified tenant user. You can specify the roles to grant and revoke in a single call.
   * 
   * @param request - UpdateTenantRolesToUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantRolesToUserResponse
   */
  async updateTenantRolesToUserWithOptions(request: $_model.UpdateTenantRolesToUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantRolesToUserResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantRolesToUser",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/user/roles`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantRolesToUserResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantRolesToUserResponse({}));
  }

  /**
   * Grants or revokes tenant roles for a specified tenant user. You can specify the roles to grant and revoke in a single call.
   * 
   * @param request - UpdateTenantRolesToUserRequest
   * @returns UpdateTenantRolesToUserResponse
   */
  async updateTenantRolesToUser(request: $_model.UpdateTenantRolesToUserRequest): Promise<$_model.UpdateTenantRolesToUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTenantRolesToUserWithOptions(request, headers, runtime);
  }

  /**
   * Enables or disables a setting for a specified tenant and region. You can call GetTenantSetting to query the result.
   * 
   * @param request - UpdateTenantSettingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantSettingResponse
   */
  async updateTenantSettingWithOptions(key: string, request: $_model.UpdateTenantSettingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantSettingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isOpen)) {
      query["isOpen"] = request.isOpen;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantSetting",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/settings/${$dara.URL.percentEncode(key)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantSettingResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantSettingResponse({}));
  }

  /**
   * Enables or disables a setting for a specified tenant and region. You can call GetTenantSetting to query the result.
   * 
   * @param request - UpdateTenantSettingRequest
   * @returns UpdateTenantSettingResponse
   */
  async updateTenantSetting(key: string, request: $_model.UpdateTenantSettingRequest): Promise<$_model.UpdateTenantSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTenantSettingWithOptions(key, request, headers, runtime);
  }

  /**
   * Grants or revokes specified tenant roles for a user in the current tenant by account ID. The request parameters list the roles to be granted and revoked separately. If an eligible account has not joined the tenant, the API adds the user first.
   * 
   * @param request - UpdateTenantUserRolesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantUserRolesResponse
   */
  async updateTenantUserRolesWithOptions(request: $_model.UpdateTenantUserRolesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantUserRolesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountId)) {
      body["accountId"] = request.accountId;
    }

    if (!$dara.isNull(request.grant)) {
      body["grant"] = request.grant;
    }

    if (!$dara.isNull(request.revoke)) {
      body["revoke"] = request.revoke;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantUserRoles",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/tenants/user/roles/new`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantUserRolesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantUserRolesResponse({}));
  }

  /**
   * Grants or revokes specified tenant roles for a user in the current tenant by account ID. The request parameters list the roles to be granted and revoked separately. If an eligible account has not joined the tenant, the API adds the user first.
   * 
   * @param request - UpdateTenantUserRolesRequest
   * @returns UpdateTenantUserRolesResponse
   */
  async updateTenantUserRoles(request: $_model.UpdateTenantUserRolesRequest): Promise<$_model.UpdateTenantUserRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTenantUserRolesWithOptions(request, headers, runtime);
  }

  /**
   * Adds or removes users from a project role.
   * 
   * @param request - UpdateUsersToRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUsersToRoleResponse
   */
  async updateUsersToRoleWithOptions(projectName: string, roleName: string, request: $_model.UpdateUsersToRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUsersToRoleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.add)) {
      body["add"] = request.add;
    }

    if (!$dara.isNull(request.remove)) {
      body["remove"] = request.remove;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUsersToRole",
      version: "2022-01-04",
      protocol: "HTTPS",
      pathname: `/api/v1/projects/${$dara.URL.percentEncode(projectName)}/roles/${$dara.URL.percentEncode(roleName)}/users`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUsersToRoleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUsersToRoleResponse({}));
  }

  /**
   * Adds or removes users from a project role.
   * 
   * @param request - UpdateUsersToRoleRequest
   * @returns UpdateUsersToRoleResponse
   */
  async updateUsersToRole(projectName: string, roleName: string, request: $_model.UpdateUsersToRoleRequest): Promise<$_model.UpdateUsersToRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUsersToRoleWithOptions(projectName, roleName, request, headers, runtime);
  }

}
