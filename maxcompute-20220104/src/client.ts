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
   * Calls this API to use the MaxAgent intelligent service, which provides features such as product consultation, business data query, and job diagnostics for MaxCompute. The API streams the agent\\"s reasoning process, reply messages, and artifact events by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context.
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
   * Calls this API to use the MaxAgent intelligent service, which provides features such as product consultation, business data query, and job diagnostics for MaxCompute. The API streams the agent\\"s reasoning process, reply messages, and artifact events by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context.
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
   * Calls this API to use the MaxAgent intelligent service, which provides features such as product consultation, business data query, and job diagnostics for MaxCompute. The API streams the agent\\"s reasoning process, reply messages, and artifact events by using Server-Sent Events (SSE). Multiple calls with the same chatId share the same conversation context.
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
   * Performs a paging query to retrieve the message history of a specified session, including reply content, execution process blocks, and timelines, and optionally refreshes the status of analysis runs.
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
   * Performs a paging query to retrieve the message history of a specified session, including reply content, execution process blocks, and timelines, and optionally refreshes the status of analysis runs.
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
   * Obtains the running state data of jobs that are in the running state in a specified period of time.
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
   * Obtains the running state data of jobs that are in the running state in a specified period of time.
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
   * Performs a paging query on the list of analysis artifacts for the current account. You can filter the results by session and artifact type.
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
   * Performs a paging query on the list of analysis artifacts for the current account. You can filter the results by session and artifact type.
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
