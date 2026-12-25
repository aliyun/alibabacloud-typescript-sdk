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
    this._productId = "cloud-siem";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("cloud-siem", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Cancels a specified conversation turn of the security operations agent and returns the turn status after the cancellation request is processed.
   * 
   * @remarks
   * Cancels a specified conversation turn of the security operations agent. Before calling this operation, call CreateCopilotConversation to create a conversation and obtain the ConversationId. Then, call CreateCopilotChat to initiate a streaming conversation and obtain the TurnId from the response.
   * 
   * @param request - CancelCopilotTurnRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelCopilotTurnResponse
   */
  async cancelCopilotTurnWithOptions(request: $_model.CancelCopilotTurnRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelCopilotTurnResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    if (!$dara.isNull(request.turnId)) {
      body["TurnId"] = request.turnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelCopilotTurn",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelCopilotTurnResponse>(await this.callApi(params, req, runtime), new $_model.CancelCopilotTurnResponse({}));
  }

  /**
   * Cancels a specified conversation turn of the security operations agent and returns the turn status after the cancellation request is processed.
   * 
   * @remarks
   * Cancels a specified conversation turn of the security operations agent. Before calling this operation, call CreateCopilotConversation to create a conversation and obtain the ConversationId. Then, call CreateCopilotChat to initiate a streaming conversation and obtain the TurnId from the response.
   * 
   * @param request - CancelCopilotTurnRequest
   * @returns CancelCopilotTurnResponse
   */
  async cancelCopilotTurn(request: $_model.CancelCopilotTurnRequest): Promise<$_model.CancelCopilotTurnResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelCopilotTurnWithOptions(request, runtime);
  }

  /**
   * Checks version upgrade items.
   * 
   * @remarks
   * Checks the execution status of a specified upgrade item. When you call this operation, you must specify the upgrade item ID (UpgradeItemId). The response includes the checkpoint status (CheckStatus) and check result (CheckResult) of the upgrade item.
   * 
   * @param request - CheckUpgradeItemRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckUpgradeItemResponse
   */
  async checkUpgradeItemWithOptions(request: $_model.CheckUpgradeItemRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckUpgradeItemResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.upgradeItemId)) {
      body["UpgradeItemId"] = request.upgradeItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckUpgradeItem",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckUpgradeItemResponse>(await this.callApi(params, req, runtime), new $_model.CheckUpgradeItemResponse({}));
  }

  /**
   * Checks version upgrade items.
   * 
   * @remarks
   * Checks the execution status of a specified upgrade item. When you call this operation, you must specify the upgrade item ID (UpgradeItemId). The response includes the checkpoint status (CheckStatus) and check result (CheckResult) of the upgrade item.
   * 
   * @param request - CheckUpgradeItemRequest
   * @returns CheckUpgradeItemResponse
   */
  async checkUpgradeItem(request: $_model.CheckUpgradeItemRequest): Promise<$_model.CheckUpgradeItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkUpgradeItemWithOptions(request, runtime);
  }

  /**
   * Creates the automatic disposition configuration for users.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. Therefore, we provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateAutoDisposeConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAutoDisposeConfigResponse
   */
  async createAutoDisposeConfigWithOptions(request: $_model.CreateAutoDisposeConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAutoDisposeConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoDecisionStatus)) {
      body["AutoDecisionStatus"] = request.autoDecisionStatus;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productCode)) {
      body["ProductCode"] = request.productCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAutoDisposeConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAutoDisposeConfigResponse>(await this.callApi(params, req, runtime), new $_model.CreateAutoDisposeConfigResponse({}));
  }

  /**
   * Creates the automatic disposition configuration for users.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. Therefore, we provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateAutoDisposeConfigRequest
   * @returns CreateAutoDisposeConfigResponse
   */
  async createAutoDisposeConfig(request: $_model.CreateAutoDisposeConfigRequest): Promise<$_model.CreateAutoDisposeConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAutoDisposeConfigWithOptions(request, runtime);
  }

  /**
   * Sends a message to the security operations agent and returns an event stream through Server-Sent Events (SSE). A conversation can be implicitly created in the same request during the first turn.
   * 
   * @remarks
   * Sends a message to a security operations agent conversation and returns the results as a Server-Sent Events (SSE) event stream.
   * 
   * @param tmpReq - CreateCopilotChatRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCopilotChatResponse
   */
  async *createCopilotChatWithSSE(tmpReq: $_model.CreateCopilotChatRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.CreateCopilotChatResponse, any, unknown> {
    tmpReq.validate();
    let request = new $_model.CreateCopilotChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createConversation)) {
      request.createConversationShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createConversation, "CreateConversation", "json");
    }

    if (!$dara.isNull(tmpReq.messages)) {
      request.messagesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.messages, "Messages", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientConversationId)) {
      body["ClientConversationId"] = request.clientConversationId;
    }

    if (!$dara.isNull(request.clientMessageId)) {
      body["ClientMessageId"] = request.clientMessageId;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.createConversationShrink)) {
      body["CreateConversation"] = request.createConversationShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.messagesShrink)) {
      body["Messages"] = request.messagesShrink;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.planMode)) {
      body["PlanMode"] = request.planMode;
    }

    if (!$dara.isNull(request.projectId)) {
      body["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.replaceTurnId)) {
      body["ReplaceTurnId"] = request.replaceTurnId;
    }

    if (!$dara.isNull(request.routeTarget)) {
      body["RouteTarget"] = request.routeTarget;
    }

    if (!$dara.isNull(request.source)) {
      body["Source"] = request.source;
    }

    if (!$dara.isNull(request.stream)) {
      body["Stream"] = request.stream;
    }

    if (!$dara.isNull(request.thinkingMode)) {
      body["ThinkingMode"] = request.thinkingMode;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCopilotChat",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.CreateCopilotChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.CreateCopilotChatResponse({}));
      }

    }
  }

  /**
   * Sends a message to the security operations agent and returns an event stream through Server-Sent Events (SSE). A conversation can be implicitly created in the same request during the first turn.
   * 
   * @remarks
   * Sends a message to a security operations agent conversation and returns the results as a Server-Sent Events (SSE) event stream.
   * 
   * @param tmpReq - CreateCopilotChatRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCopilotChatResponse
   */
  async createCopilotChatWithOptions(tmpReq: $_model.CreateCopilotChatRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCopilotChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCopilotChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createConversation)) {
      request.createConversationShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createConversation, "CreateConversation", "json");
    }

    if (!$dara.isNull(tmpReq.messages)) {
      request.messagesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.messages, "Messages", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientConversationId)) {
      body["ClientConversationId"] = request.clientConversationId;
    }

    if (!$dara.isNull(request.clientMessageId)) {
      body["ClientMessageId"] = request.clientMessageId;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.createConversationShrink)) {
      body["CreateConversation"] = request.createConversationShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.messagesShrink)) {
      body["Messages"] = request.messagesShrink;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.planMode)) {
      body["PlanMode"] = request.planMode;
    }

    if (!$dara.isNull(request.projectId)) {
      body["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.replaceTurnId)) {
      body["ReplaceTurnId"] = request.replaceTurnId;
    }

    if (!$dara.isNull(request.routeTarget)) {
      body["RouteTarget"] = request.routeTarget;
    }

    if (!$dara.isNull(request.source)) {
      body["Source"] = request.source;
    }

    if (!$dara.isNull(request.stream)) {
      body["Stream"] = request.stream;
    }

    if (!$dara.isNull(request.thinkingMode)) {
      body["ThinkingMode"] = request.thinkingMode;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCopilotChat",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "string",
    });
    return $dara.cast<$_model.CreateCopilotChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateCopilotChatResponse({}));
  }

  /**
   * Sends a message to the security operations agent and returns an event stream through Server-Sent Events (SSE). A conversation can be implicitly created in the same request during the first turn.
   * 
   * @remarks
   * Sends a message to a security operations agent conversation and returns the results as a Server-Sent Events (SSE) event stream.
   * 
   * @param request - CreateCopilotChatRequest
   * @returns CreateCopilotChatResponse
   */
  async createCopilotChat(request: $_model.CreateCopilotChatRequest): Promise<$_model.CreateCopilotChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCopilotChatWithOptions(request, runtime);
  }

  /**
   * Creates a security operations agent session that belongs to the current tenant and owner, and returns the session ID, status, and session configuration.
   * 
   * @remarks
   * Creates a security operations agent session.
   * 
   * @param request - CreateCopilotConversationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCopilotConversationResponse
   */
  async createCopilotConversationWithOptions(request: $_model.CreateCopilotConversationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCopilotConversationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.planMode)) {
      body["PlanMode"] = request.planMode;
    }

    if (!$dara.isNull(request.projectId)) {
      body["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.thinkingMode)) {
      body["ThinkingMode"] = request.thinkingMode;
    }

    if (!$dara.isNull(request.title)) {
      body["Title"] = request.title;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCopilotConversation",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCopilotConversationResponse>(await this.callApi(params, req, runtime), new $_model.CreateCopilotConversationResponse({}));
  }

  /**
   * Creates a security operations agent session that belongs to the current tenant and owner, and returns the session ID, status, and session configuration.
   * 
   * @remarks
   * Creates a security operations agent session.
   * 
   * @param request - CreateCopilotConversationRequest
   * @returns CreateCopilotConversationResponse
   */
  async createCopilotConversation(request: $_model.CreateCopilotConversationRequest): Promise<$_model.CreateCopilotConversationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCopilotConversationWithOptions(request, runtime);
  }

  /**
   * Creates a collector.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - CreateDataConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataConnectorResponse
   */
  async createDataConnectorWithOptions(request: $_model.CreateDataConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authConfigId)) {
      body["AuthConfigId"] = request.authConfigId;
    }

    if (!$dara.isNull(request.authConfigProduct)) {
      body["AuthConfigProduct"] = request.authConfigProduct;
    }

    if (!$dara.isNull(request.authConfigVendor)) {
      body["AuthConfigVendor"] = request.authConfigVendor;
    }

    if (!$dara.isNull(request.dataConnectorConfig)) {
      body["DataConnectorConfig"] = request.dataConnectorConfig;
    }

    if (!$dara.isNull(request.dataConnectorStatus)) {
      body["DataConnectorStatus"] = request.dataConnectorStatus;
    }

    if (!$dara.isNull(request.dataConnectorType)) {
      body["DataConnectorType"] = request.dataConnectorType;
    }

    if (!$dara.isNull(request.destDataSourceId)) {
      body["DestDataSourceId"] = request.destDataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.srcDataType)) {
      body["SrcDataType"] = request.srcDataType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataConnector",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataConnectorResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataConnectorResponse({}));
  }

  /**
   * Creates a collector.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - CreateDataConnectorRequest
   * @returns CreateDataConnectorResponse
   */
  async createDataConnector(request: $_model.CreateDataConnectorRequest): Promise<$_model.CreateDataConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataConnectorWithOptions(request, runtime);
  }

  /**
   * Creates a data ingestion policy.
   * 
   * @remarks
   * Creates a data ingestion policy to ingest log data from data sources into threat analysis.
   * Before you begin:
   * 1. Call the CreateDataSource operation to create a data source and obtain the data source ID (DataSourceId).
   * 2. Call the CreateNormalizationRule operation to create a normalization rule and obtain the normalization rule ID (NormalizationRuleId).
   * 
   * @param request - CreateDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataIngestionResponse
   */
  async createDataIngestionWithOptions(request: $_model.CreateDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.capacityCount)) {
      body["CapacityCount"] = request.capacityCount;
    }

    if (!$dara.isNull(request.dataIngestionMode)) {
      body["DataIngestionMode"] = request.dataIngestionMode;
    }

    if (!$dara.isNull(request.dataIngestionStateCode)) {
      body["DataIngestionStateCode"] = request.dataIngestionStateCode;
    }

    if (!$dara.isNull(request.dataIngestionType)) {
      body["DataIngestionType"] = request.dataIngestionType;
    }

    if (!$dara.isNull(request.dataSourceEditable)) {
      body["DataSourceEditable"] = request.dataSourceEditable;
    }

    if (!$dara.isNull(request.dataSourceId)) {
      body["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleEditable)) {
      body["NormalizationRuleEditable"] = request.normalizationRuleEditable;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.scanDataSourceId)) {
      body["ScanDataSourceId"] = request.scanDataSourceId;
    }

    if (!$dara.isNull(request.streamJobId)) {
      body["StreamJobId"] = request.streamJobId;
    }

    if (!$dara.isNull(request.updateTime)) {
      body["UpdateTime"] = request.updateTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataIngestionResponse({}));
  }

  /**
   * Creates a data ingestion policy.
   * 
   * @remarks
   * Creates a data ingestion policy to ingest log data from data sources into threat analysis.
   * Before you begin:
   * 1. Call the CreateDataSource operation to create a data source and obtain the data source ID (DataSourceId).
   * 2. Call the CreateNormalizationRule operation to create a normalization rule and obtain the normalization rule ID (NormalizationRuleId).
   * 
   * @param request - CreateDataIngestionRequest
   * @returns CreateDataIngestionResponse
   */
  async createDataIngestion(request: $_model.CreateDataIngestionRequest): Promise<$_model.CreateDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataIngestionWithOptions(request, runtime);
  }

  /**
   * Creates a dataset.
   * 
   * @param request - CreateDataSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataSetResponse
   */
  async createDataSetWithOptions(request: $_model.CreateDataSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataSetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetDescription)) {
      body["DataSetDescription"] = request.dataSetDescription;
    }

    if (!$dara.isNull(request.dataSetFieldKeyName)) {
      body["DataSetFieldKeyName"] = request.dataSetFieldKeyName;
    }

    if (!$dara.isNull(request.dataSetFieldNames)) {
      body["DataSetFieldNames"] = request.dataSetFieldNames;
    }

    if (!$dara.isNull(request.dataSetFileName)) {
      body["DataSetFileName"] = request.dataSetFileName;
    }

    if (!$dara.isNull(request.dataSetName)) {
      body["DataSetName"] = request.dataSetName;
    }

    if (!$dara.isNull(request.dataSetStatus)) {
      body["DataSetStatus"] = request.dataSetStatus;
    }

    if (!$dara.isNull(request.dataSetType)) {
      body["DataSetType"] = request.dataSetType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelistRecognizers)) {
      bodyFlat["IpWhitelistRecognizers"] = request.ipWhitelistRecognizers;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataSet",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataSetResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataSetResponse({}));
  }

  /**
   * Creates a dataset.
   * 
   * @param request - CreateDataSetRequest
   * @returns CreateDataSetResponse
   */
  async createDataSet(request: $_model.CreateDataSetRequest): Promise<$_model.CreateDataSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataSetWithOptions(request, runtime);
  }

  /**
   * Creates a record in a specified dataset.
   * 
   * @remarks
   * Creates a record in a specified dataset.
   * 
   * @param request - CreateDataSetRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataSetRecordResponse
   */
  async createDataSetRecordWithOptions(request: $_model.CreateDataSetRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataSetRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetRecordValues)) {
      body["DataSetRecordValues"] = request.dataSetRecordValues;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataSetRecord",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataSetRecordResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataSetRecordResponse({}));
  }

  /**
   * Creates a record in a specified dataset.
   * 
   * @remarks
   * Creates a record in a specified dataset.
   * 
   * @param request - CreateDataSetRecordRequest
   * @returns CreateDataSetRecordResponse
   */
  async createDataSetRecord(request: $_model.CreateDataSetRecordRequest): Promise<$_model.CreateDataSetRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataSetRecordWithOptions(request, runtime);
  }

  /**
   * Creates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves very complex JSON Configurations. We provide a supporting tool class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - CreateDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataSourceResponse
   */
  async createDataSourceWithOptions(tmpReq: $_model.CreateDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataSourceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataSourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataSourceIds)) {
      request.dataSourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSourceIds, "DataSourceIds", "json");
    }

    if (!$dara.isNull(tmpReq.dataSourceReferences)) {
      request.dataSourceReferencesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSourceReferences, "DataSourceReferences", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceFrom)) {
      body["DataSourceFrom"] = request.dataSourceFrom;
    }

    if (!$dara.isNull(request.dataSourceIdsShrink)) {
      body["DataSourceIds"] = request.dataSourceIdsShrink;
    }

    if (!$dara.isNull(request.dataSourceName)) {
      body["DataSourceName"] = request.dataSourceName;
    }

    if (!$dara.isNull(request.dataSourceRecognizeEnabled)) {
      body["DataSourceRecognizeEnabled"] = request.dataSourceRecognizeEnabled;
    }

    if (!$dara.isNull(request.dataSourceRecognizer)) {
      body["DataSourceRecognizer"] = request.dataSourceRecognizer;
    }

    if (!$dara.isNull(request.dataSourceReferencesShrink)) {
      body["DataSourceReferences"] = request.dataSourceReferencesShrink;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceStores)) {
      bodyFlat["DataSourceStores"] = request.dataSourceStores;
    }

    if (!$dara.isNull(request.dataSourceTemplateId)) {
      body["DataSourceTemplateId"] = request.dataSourceTemplateId;
    }

    if (!$dara.isNull(request.dataSourceType)) {
      body["DataSourceType"] = request.dataSourceType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.order)) {
      body["Order"] = request.order;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataSource",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataSourceResponse({}));
  }

  /**
   * Creates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves very complex JSON Configurations. We provide a supporting tool class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateDataSourceRequest
   * @returns CreateDataSourceResponse
   */
  async createDataSource(request: $_model.CreateDataSourceRequest): Promise<$_model.CreateDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataSourceWithOptions(request, runtime);
  }

  /**
   * Creates a detection rule.
   * 
   * @param request - CreateDetectionRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDetectionRuleResponse
   */
  async createDetectionRuleWithOptions(request: $_model.CreateDetectionRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDetectionRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertAttCk)) {
      body["AlertAttCk"] = request.alertAttCk;
    }

    if (!$dara.isNull(request.alertAttCkMapping)) {
      body["AlertAttCkMapping"] = request.alertAttCkMapping;
    }

    if (!$dara.isNull(request.alertDescription)) {
      body["AlertDescription"] = request.alertDescription;
    }

    if (!$dara.isNull(request.alertLevel)) {
      body["AlertLevel"] = request.alertLevel;
    }

    if (!$dara.isNull(request.alertLevelMapping)) {
      body["AlertLevelMapping"] = request.alertLevelMapping;
    }

    if (!$dara.isNull(request.alertName)) {
      body["AlertName"] = request.alertName;
    }

    if (!$dara.isNull(request.alertSchemaId)) {
      body["AlertSchemaId"] = request.alertSchemaId;
    }

    if (!$dara.isNull(request.alertTacticId)) {
      body["AlertTacticId"] = request.alertTacticId;
    }

    if (!$dara.isNull(request.alertThresholdCount)) {
      body["AlertThresholdCount"] = request.alertThresholdCount;
    }

    if (!$dara.isNull(request.alertThresholdGroup)) {
      body["AlertThresholdGroup"] = request.alertThresholdGroup;
    }

    if (!$dara.isNull(request.alertThresholdPeriod)) {
      body["AlertThresholdPeriod"] = request.alertThresholdPeriod;
    }

    if (!$dara.isNull(request.alertType)) {
      body["AlertType"] = request.alertType;
    }

    if (!$dara.isNull(request.alertTypeMapping)) {
      body["AlertTypeMapping"] = request.alertTypeMapping;
    }

    if (!$dara.isNull(request.detectionExpressionContent)) {
      body["DetectionExpressionContent"] = request.detectionExpressionContent;
    }

    if (!$dara.isNull(request.detectionExpressionType)) {
      body["DetectionExpressionType"] = request.detectionExpressionType;
    }

    if (!$dara.isNull(request.detectionRuleDescription)) {
      body["DetectionRuleDescription"] = request.detectionRuleDescription;
    }

    if (!$dara.isNull(request.detectionRuleName)) {
      body["DetectionRuleName"] = request.detectionRuleName;
    }

    if (!$dara.isNull(request.detectionRuleStatus)) {
      body["DetectionRuleStatus"] = request.detectionRuleStatus;
    }

    if (!$dara.isNull(request.detectionRuleTemplateId)) {
      body["DetectionRuleTemplateId"] = request.detectionRuleTemplateId;
    }

    if (!$dara.isNull(request.detectionRuleTemplateVersion)) {
      body["DetectionRuleTemplateVersion"] = request.detectionRuleTemplateVersion;
    }

    if (!$dara.isNull(request.detectionRuleType)) {
      body["DetectionRuleType"] = request.detectionRuleType;
    }

    if (!$dara.isNull(request.detectionRules)) {
      body["DetectionRules"] = request.detectionRules;
    }

    if (!$dara.isNull(request.entityMappings)) {
      body["EntityMappings"] = request.entityMappings;
    }

    if (!$dara.isNull(request.incidentAggregationExpression)) {
      body["IncidentAggregationExpression"] = request.incidentAggregationExpression;
    }

    if (!$dara.isNull(request.incidentAggregationType)) {
      body["IncidentAggregationType"] = request.incidentAggregationType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logCategoryId)) {
      body["LogCategoryId"] = request.logCategoryId;
    }

    if (!$dara.isNull(request.logSchemaId)) {
      body["LogSchemaId"] = request.logSchemaId;
    }

    if (!$dara.isNull(request.playbookParameters)) {
      body["PlaybookParameters"] = request.playbookParameters;
    }

    if (!$dara.isNull(request.playbookUuid)) {
      body["PlaybookUuid"] = request.playbookUuid;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.scheduleBeginTime)) {
      body["ScheduleBeginTime"] = request.scheduleBeginTime;
    }

    if (!$dara.isNull(request.scheduleExpression)) {
      body["ScheduleExpression"] = request.scheduleExpression;
    }

    if (!$dara.isNull(request.scheduleMaxRetries)) {
      body["ScheduleMaxRetries"] = request.scheduleMaxRetries;
    }

    if (!$dara.isNull(request.scheduleMaxTimeout)) {
      body["ScheduleMaxTimeout"] = request.scheduleMaxTimeout;
    }

    if (!$dara.isNull(request.scheduleType)) {
      body["ScheduleType"] = request.scheduleType;
    }

    if (!$dara.isNull(request.scheduleWindow)) {
      body["ScheduleWindow"] = request.scheduleWindow;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDetectionRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDetectionRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateDetectionRuleResponse({}));
  }

  /**
   * Creates a detection rule.
   * 
   * @param request - CreateDetectionRuleRequest
   * @returns CreateDetectionRuleResponse
   */
  async createDetectionRule(request: $_model.CreateDetectionRuleRequest): Promise<$_model.CreateDetectionRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDetectionRuleWithOptions(request, runtime);
  }

  /**
   * Creates an export task.
   * 
   * @param request - CreateExportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExportTaskResponse
   */
  async createExportTaskWithOptions(request: $_model.CreateExportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExportTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.exportTaskParameter)) {
      body["ExportTaskParameter"] = request.exportTaskParameter;
    }

    if (!$dara.isNull(request.exportTaskType)) {
      body["ExportTaskType"] = request.exportTaskType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExportTask",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateExportTaskResponse({}));
  }

  /**
   * Creates an export task.
   * 
   * @param request - CreateExportTaskRequest
   * @returns CreateExportTaskResponse
   */
  async createExportTask(request: $_model.CreateExportTaskRequest): Promise<$_model.CreateExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createExportTaskWithOptions(request, runtime);
  }

  /**
   * Creates restricted user-side storage.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateLogStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLogStoreResponse
   */
  async createLogStoreWithOptions(request: $_model.CreateLogStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLogStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLogStore",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLogStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateLogStoreResponse({}));
  }

  /**
   * Creates restricted user-side storage.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateLogStoreRequest
   * @returns CreateLogStoreResponse
   */
  async createLogStore(request: $_model.CreateLogStoreRequest): Promise<$_model.CreateLogStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createLogStoreWithOptions(request, runtime);
  }

  /**
   * Creates a normalization rule.
   * 
   * @remarks
   * The request parameter JsonConfig is a complex JSON configuration. A supporting utility class is provided to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - CreateNormalizationRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNormalizationRuleResponse
   */
  async createNormalizationRuleWithOptions(tmpReq: $_model.CreateNormalizationRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNormalizationRuleResponse> {
    tmpReq.validate();
    let request = new $_model.CreateNormalizationRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.normalizationRuleIds)) {
      request.normalizationRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.normalizationRuleIds, "NormalizationRuleIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extendContentPacked)) {
      body["ExtendContentPacked"] = request.extendContentPacked;
    }

    if (!$dara.isNull(request.extendFieldStoreMode)) {
      body["ExtendFieldStoreMode"] = request.extendFieldStoreMode;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationRuleDescription)) {
      body["NormalizationRuleDescription"] = request.normalizationRuleDescription;
    }

    if (!$dara.isNull(request.normalizationRuleExpression)) {
      body["NormalizationRuleExpression"] = request.normalizationRuleExpression;
    }

    if (!$dara.isNull(request.normalizationRuleFormat)) {
      body["NormalizationRuleFormat"] = request.normalizationRuleFormat;
    }

    if (!$dara.isNull(request.normalizationRuleIdsShrink)) {
      body["NormalizationRuleIds"] = request.normalizationRuleIdsShrink;
    }

    if (!$dara.isNull(request.normalizationRuleMode)) {
      body["NormalizationRuleMode"] = request.normalizationRuleMode;
    }

    if (!$dara.isNull(request.normalizationRuleName)) {
      body["NormalizationRuleName"] = request.normalizationRuleName;
    }

    if (!$dara.isNull(request.normalizationRuleType)) {
      body["NormalizationRuleType"] = request.normalizationRuleType;
    }

    if (!$dara.isNull(request.normalizationRuleVersion)) {
      body["NormalizationRuleVersion"] = request.normalizationRuleVersion;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNormalizationRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNormalizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateNormalizationRuleResponse({}));
  }

  /**
   * Creates a normalization rule.
   * 
   * @remarks
   * The request parameter JsonConfig is a complex JSON configuration. A supporting utility class is provided to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateNormalizationRuleRequest
   * @returns CreateNormalizationRuleResponse
   */
  async createNormalizationRule(request: $_model.CreateNormalizationRuleRequest): Promise<$_model.CreateNormalizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNormalizationRuleWithOptions(request, runtime);
  }

  /**
   * Creates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON configurations. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateNormalizationSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNormalizationSchemaResponse
   */
  async createNormalizationSchemaWithOptions(request: $_model.CreateNormalizationSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNormalizationSchemaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationFieldSource)) {
      body["NormalizationFieldSource"] = request.normalizationFieldSource;
    }

    if (!$dara.isNull(request.normalizationFields)) {
      body["NormalizationFields"] = request.normalizationFields;
    }

    if (!$dara.isNull(request.normalizationSchemaDescription)) {
      body["NormalizationSchemaDescription"] = request.normalizationSchemaDescription;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSchemaName)) {
      body["NormalizationSchemaName"] = request.normalizationSchemaName;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.targetLogStore)) {
      body["TargetLogStore"] = request.targetLogStore;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNormalizationSchema",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNormalizationSchemaResponse>(await this.callApi(params, req, runtime), new $_model.CreateNormalizationSchemaResponse({}));
  }

  /**
   * Creates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON configurations. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateNormalizationSchemaRequest
   * @returns CreateNormalizationSchemaResponse
   */
  async createNormalizationSchema(request: $_model.CreateNormalizationSchemaRequest): Promise<$_model.CreateNormalizationSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNormalizationSchemaWithOptions(request, runtime);
  }

  /**
   * Creates a product.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateProductRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProductResponse
   */
  async createProductWithOptions(request: $_model.CreateProductRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productName)) {
      body["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProduct",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProductResponse>(await this.callApi(params, req, runtime), new $_model.CreateProductResponse({}));
  }

  /**
   * Creates a product.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateProductRequest
   * @returns CreateProductResponse
   */
  async createProduct(request: $_model.CreateProductRequest): Promise<$_model.CreateProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProductWithOptions(request, runtime);
  }

  /**
   * Creates an automated response rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To help you configure it, a utility class with specific configuration examples is provided. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateResponseRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResponseRuleResponse
   */
  async createResponseRuleWithOptions(request: $_model.CreateResponseRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResponseRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseActionConfig)) {
      body["ResponseActionConfig"] = request.responseActionConfig;
    }

    if (!$dara.isNull(request.responseActionType)) {
      body["ResponseActionType"] = request.responseActionType;
    }

    if (!$dara.isNull(request.responseExecutionCondition)) {
      body["ResponseExecutionCondition"] = request.responseExecutionCondition;
    }

    if (!$dara.isNull(request.responseExecutionMode)) {
      body["ResponseExecutionMode"] = request.responseExecutionMode;
    }

    if (!$dara.isNull(request.responseRuleName)) {
      body["ResponseRuleName"] = request.responseRuleName;
    }

    if (!$dara.isNull(request.responseRulePriority)) {
      body["ResponseRulePriority"] = request.responseRulePriority;
    }

    if (!$dara.isNull(request.responseRuleRemark)) {
      body["ResponseRuleRemark"] = request.responseRuleRemark;
    }

    if (!$dara.isNull(request.responseTriggerType)) {
      body["ResponseTriggerType"] = request.responseTriggerType;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResponseRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResponseRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateResponseRuleResponse({}));
  }

  /**
   * Creates an automated response rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To help you configure it, a utility class with specific configuration examples is provided. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - CreateResponseRuleRequest
   * @returns CreateResponseRuleResponse
   */
  async createResponseRule(request: $_model.CreateResponseRuleRequest): Promise<$_model.CreateResponseRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createResponseRuleWithOptions(request, runtime);
  }

  /**
   * Creates a vendor.
   * 
   * @remarks
   * Creates a vendor. Before you call this operation, make sure that you have purchased the Cloud SIEM service and have a valid order. If you have not purchased the service or the order has expired, the API returns the error "The order doesn\\"t exist or is expired.". Purchase or renew the service before you call this operation.
   * 
   * @param request - CreateVendorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVendorResponse
   */
  async createVendorWithOptions(request: $_model.CreateVendorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVendorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVendor",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVendorResponse>(await this.callApi(params, req, runtime), new $_model.CreateVendorResponse({}));
  }

  /**
   * Creates a vendor.
   * 
   * @remarks
   * Creates a vendor. Before you call this operation, make sure that you have purchased the Cloud SIEM service and have a valid order. If you have not purchased the service or the order has expired, the API returns the error "The order doesn\\"t exist or is expired.". Purchase or renew the service before you call this operation.
   * 
   * @param request - CreateVendorRequest
   * @returns CreateVendorResponse
   */
  async createVendor(request: $_model.CreateVendorRequest): Promise<$_model.CreateVendorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVendorWithOptions(request, runtime);
  }

  /**
   * Updates a collector.
   * 
   * @param request - DeleteDataConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataConnectorResponse
   */
  async deleteDataConnectorWithOptions(request: $_model.DeleteDataConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataConnectorId)) {
      body["DataConnectorId"] = request.dataConnectorId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataConnector",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataConnectorResponse({}));
  }

  /**
   * Updates a collector.
   * 
   * @param request - DeleteDataConnectorRequest
   * @returns DeleteDataConnectorResponse
   */
  async deleteDataConnector(request: $_model.DeleteDataConnectorRequest): Promise<$_model.DeleteDataConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataConnectorWithOptions(request, runtime);
  }

  /**
   * Deletes an ingestion policy.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - DeleteDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataIngestionResponse
   */
  async deleteDataIngestionWithOptions(request: $_model.DeleteDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionId)) {
      body["DataIngestionId"] = request.dataIngestionId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataIngestionResponse({}));
  }

  /**
   * Deletes an ingestion policy.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - DeleteDataIngestionRequest
   * @returns DeleteDataIngestionResponse
   */
  async deleteDataIngestion(request: $_model.DeleteDataIngestionRequest): Promise<$_model.DeleteDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataIngestionWithOptions(request, runtime);
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDataSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataSetResponse
   */
  async deleteDataSetWithOptions(request: $_model.DeleteDataSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataSetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataSet",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataSetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataSetResponse({}));
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDataSetRequest
   * @returns DeleteDataSetResponse
   */
  async deleteDataSet(request: $_model.DeleteDataSetRequest): Promise<$_model.DeleteDataSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataSetWithOptions(request, runtime);
  }

  /**
   * Deletes dataset records.
   * 
   * @param request - DeleteDataSetRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataSetRecordResponse
   */
  async deleteDataSetRecordWithOptions(request: $_model.DeleteDataSetRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataSetRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetRecordIds)) {
      body["DataSetRecordIds"] = request.dataSetRecordIds;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataSetRecord",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataSetRecordResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataSetRecordResponse({}));
  }

  /**
   * Deletes dataset records.
   * 
   * @param request - DeleteDataSetRecordRequest
   * @returns DeleteDataSetRecordResponse
   */
  async deleteDataSetRecord(request: $_model.DeleteDataSetRecordRequest): Promise<$_model.DeleteDataSetRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataSetRecordWithOptions(request, runtime);
  }

  /**
   * Deletes a data source.
   * 
   * @remarks
   * Deletes a specified data source.
   * Before you begin: The calling account must have a valid subscription to the SIEM data source management value-added service.
   * 
   * @param request - DeleteDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataSourceResponse
   */
  async deleteDataSourceWithOptions(request: $_model.DeleteDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceId)) {
      body["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataSource",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataSourceResponse({}));
  }

  /**
   * Deletes a data source.
   * 
   * @remarks
   * Deletes a specified data source.
   * Before you begin: The calling account must have a valid subscription to the SIEM data source management value-added service.
   * 
   * @param request - DeleteDataSourceRequest
   * @returns DeleteDataSourceResponse
   */
  async deleteDataSource(request: $_model.DeleteDataSourceRequest): Promise<$_model.DeleteDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataSourceWithOptions(request, runtime);
  }

  /**
   * Deletes a detection rule.
   * 
   * @param request - DeleteDetectionRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDetectionRuleResponse
   */
  async deleteDetectionRuleWithOptions(request: $_model.DeleteDetectionRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDetectionRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.detectionRuleId)) {
      body["DetectionRuleId"] = request.detectionRuleId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDetectionRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDetectionRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDetectionRuleResponse({}));
  }

  /**
   * Deletes a detection rule.
   * 
   * @param request - DeleteDetectionRuleRequest
   * @returns DeleteDetectionRuleResponse
   */
  async deleteDetectionRule(request: $_model.DeleteDetectionRuleRequest): Promise<$_model.DeleteDetectionRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDetectionRuleWithOptions(request, runtime);
  }

  /**
   * Deletes a Logstore.
   * 
   * @remarks
   * Deletes a Logstore in a Simple Log Service project.
   * Before you begin:
   * - LogProjectName and LogStoreName are required parameters.
   * - Only channel-type projects are supported. The project name format is aliyun-cloudsiem-channel-{user ID}-{region}. You can obtain the project name by calling ListLogProjects. Logstores in data-type projects cannot be deleted.
   * - The target Logstore must have been created by calling CreateLogStore.
   * 
   * @param request - DeleteLogStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLogStoreResponse
   */
  async deleteLogStoreWithOptions(request: $_model.DeleteLogStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLogStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLogStore",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLogStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLogStoreResponse({}));
  }

  /**
   * Deletes a Logstore.
   * 
   * @remarks
   * Deletes a Logstore in a Simple Log Service project.
   * Before you begin:
   * - LogProjectName and LogStoreName are required parameters.
   * - Only channel-type projects are supported. The project name format is aliyun-cloudsiem-channel-{user ID}-{region}. You can obtain the project name by calling ListLogProjects. Logstores in data-type projects cannot be deleted.
   * - The target Logstore must have been created by calling CreateLogStore.
   * 
   * @param request - DeleteLogStoreRequest
   * @returns DeleteLogStoreResponse
   */
  async deleteLogStore(request: $_model.DeleteLogStoreRequest): Promise<$_model.DeleteLogStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteLogStoreWithOptions(request, runtime);
  }

  /**
   * Deletes a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON Configurations. We provide a utility class to help you with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNormalizationRuleResponse
   */
  async deleteNormalizationRuleWithOptions(request: $_model.DeleteNormalizationRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNormalizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNormalizationRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNormalizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNormalizationRuleResponse({}));
  }

  /**
   * Deletes a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON Configurations. We provide a utility class to help you with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationRuleRequest
   * @returns DeleteNormalizationRuleResponse
   */
  async deleteNormalizationRule(request: $_model.DeleteNormalizationRuleRequest): Promise<$_model.DeleteNormalizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNormalizationRuleWithOptions(request, runtime);
  }

  /**
   * Deletes a normalization rule version.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a supporting utility class to help you with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationRuleVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNormalizationRuleVersionResponse
   */
  async deleteNormalizationRuleVersionWithOptions(request: $_model.DeleteNormalizationRuleVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNormalizationRuleVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationRuleVersion)) {
      body["NormalizationRuleVersion"] = request.normalizationRuleVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNormalizationRuleVersion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNormalizationRuleVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNormalizationRuleVersionResponse({}));
  }

  /**
   * Deletes a normalization rule version.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a supporting utility class to help you with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationRuleVersionRequest
   * @returns DeleteNormalizationRuleVersionResponse
   */
  async deleteNormalizationRuleVersion(request: $_model.DeleteNormalizationRuleVersionRequest): Promise<$_model.DeleteNormalizationRuleVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNormalizationRuleVersionWithOptions(request, runtime);
  }

  /**
   * Deletes a normalization schema.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A utility class is provided to help you configure it. For specific configuration examples, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNormalizationSchemaResponse
   */
  async deleteNormalizationSchemaWithOptions(request: $_model.DeleteNormalizationSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNormalizationSchemaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNormalizationSchema",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNormalizationSchemaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNormalizationSchemaResponse({}));
  }

  /**
   * Deletes a normalization schema.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A utility class is provided to help you configure it. For specific configuration examples, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteNormalizationSchemaRequest
   * @returns DeleteNormalizationSchemaResponse
   */
  async deleteNormalizationSchema(request: $_model.DeleteNormalizationSchemaRequest): Promise<$_model.DeleteNormalizationSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNormalizationSchemaWithOptions(request, runtime);
  }

  /**
   * Deletes a product.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteProductRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProductResponse
   */
  async deleteProductWithOptions(request: $_model.DeleteProductRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProduct",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProductResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProductResponse({}));
  }

  /**
   * Deletes a product.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - DeleteProductRequest
   * @returns DeleteProductResponse
   */
  async deleteProduct(request: $_model.DeleteProductRequest): Promise<$_model.DeleteProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProductWithOptions(request, runtime);
  }

  /**
   * Deletes an automated response rule.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - DeleteResponseRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResponseRuleResponse
   */
  async deleteResponseRuleWithOptions(request: $_model.DeleteResponseRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResponseRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseRuleId)) {
      body["ResponseRuleId"] = request.responseRuleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResponseRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResponseRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResponseRuleResponse({}));
  }

  /**
   * Deletes an automated response rule.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - DeleteResponseRuleRequest
   * @returns DeleteResponseRuleResponse
   */
  async deleteResponseRule(request: $_model.DeleteResponseRuleRequest): Promise<$_model.DeleteResponseRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResponseRuleWithOptions(request, runtime);
  }

  /**
   * Deletes a vendor.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - DeleteVendorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVendorResponse
   */
  async deleteVendorWithOptions(request: $_model.DeleteVendorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVendorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVendor",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVendorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVendorResponse({}));
  }

  /**
   * Deletes a vendor.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - DeleteVendorRequest
   * @returns DeleteVendorResponse
   */
  async deleteVendor(request: $_model.DeleteVendorRequest): Promise<$_model.DeleteVendorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVendorWithOptions(request, runtime);
  }

  /**
   * Stops the ingestion policy.
   * 
   * @remarks
   * Notification sending is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - DisableDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableDataIngestionResponse
   */
  async disableDataIngestionWithOptions(request: $_model.DisableDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionId)) {
      body["DataIngestionId"] = request.dataIngestionId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.DisableDataIngestionResponse({}));
  }

  /**
   * Stops the ingestion policy.
   * 
   * @remarks
   * Notification sending is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - DisableDataIngestionRequest
   * @returns DisableDataIngestionResponse
   */
  async disableDataIngestion(request: $_model.DisableDataIngestionRequest): Promise<$_model.DisableDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableDataIngestionWithOptions(request, runtime);
  }

  /**
   * Starts the access policy.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - EnableDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableDataIngestionResponse
   */
  async enableDataIngestionWithOptions(request: $_model.EnableDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionId)) {
      body["DataIngestionId"] = request.dataIngestionId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.EnableDataIngestionResponse({}));
  }

  /**
   * Starts the access policy.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - EnableDataIngestionRequest
   * @returns EnableDataIngestionResponse
   */
  async enableDataIngestion(request: $_model.EnableDataIngestionRequest): Promise<$_model.EnableDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableDataIngestionWithOptions(request, runtime);
  }

  /**
   * Manually handles alerts in batches.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. A supporting utility class is provided to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ExecuteAutoDisposeRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteAutoDisposeRecordsResponse
   */
  async executeAutoDisposeRecordsWithOptions(request: $_model.ExecuteAutoDisposeRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteAutoDisposeRecordsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.selectedEntityList)) {
      bodyFlat["SelectedEntityList"] = request.selectedEntityList;
    }

    if (!$dara.isNull(request.unSelectedEntityList)) {
      bodyFlat["UnSelectedEntityList"] = request.unSelectedEntityList;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteAutoDisposeRecords",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteAutoDisposeRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteAutoDisposeRecordsResponse({}));
  }

  /**
   * Manually handles alerts in batches.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. A supporting utility class is provided to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ExecuteAutoDisposeRecordsRequest
   * @returns ExecuteAutoDisposeRecordsResponse
   */
  async executeAutoDisposeRecords(request: $_model.ExecuteAutoDisposeRecordsRequest): Promise<$_model.ExecuteAutoDisposeRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeAutoDisposeRecordsWithOptions(request, runtime);
  }

  /**
   * Executes a data query.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ExecuteLogQueryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteLogQueryResponse
   */
  async executeLogQueryWithOptions(request: $_model.ExecuteLogQueryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteLogQueryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.extendContentPacked)) {
      body["ExtendContentPacked"] = request.extendContentPacked;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logCondition)) {
      body["LogCondition"] = request.logCondition;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logQuery)) {
      body["LogQuery"] = request.logQuery;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteLogQuery",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteLogQueryResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteLogQueryResponse({}));
  }

  /**
   * Executes a data query.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ExecuteLogQueryRequest
   * @returns ExecuteLogQueryResponse
   */
  async executeLogQuery(request: $_model.ExecuteLogQueryRequest): Promise<$_model.ExecuteLogQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeLogQueryWithOptions(request, runtime);
  }

  /**
   * Performs a version upgrade.
   * 
   * @remarks
   * The JsonConfig input parameter is a complex JSON configuration string. We provide a utility class to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * ### Before you begin
   * 1. Before calling this operation, ensure that a pending upgrade order exists (created through the Alibaba Cloud Management Console or a business flow).
   * 2. Call ListUpgradeItems to view the items that can be upgraded, and call CheckUpgradeItem to perform a dry run.
   * 3. If no items can be upgraded, the API returns an error.
   * 
   * @param request - ExecuteUpgradeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteUpgradeResponse
   */
  async executeUpgradeWithOptions(request: $_model.ExecuteUpgradeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteUpgradeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteUpgrade",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteUpgradeResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteUpgradeResponse({}));
  }

  /**
   * Performs a version upgrade.
   * 
   * @remarks
   * The JsonConfig input parameter is a complex JSON configuration string. We provide a utility class to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * ### Before you begin
   * 1. Before calling this operation, ensure that a pending upgrade order exists (created through the Alibaba Cloud Management Console or a business flow).
   * 2. Call ListUpgradeItems to view the items that can be upgraded, and call CheckUpgradeItem to perform a dry run.
   * 3. If no items can be upgraded, the API returns an error.
   * 
   * @param request - ExecuteUpgradeRequest
   * @returns ExecuteUpgradeResponse
   */
  async executeUpgrade(request: $_model.ExecuteUpgradeRequest): Promise<$_model.ExecuteUpgradeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeUpgradeWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an alert.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetAlertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertResponse
   */
  async getAlertWithOptions(request: $_model.GetAlertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertUuid)) {
      body["AlertUuid"] = request.alertUuid;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlert",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertResponse({}));
  }

  /**
   * Retrieves the details of an alert.
   * 
   * @remarks
   * The JsonConfig request parameter is a highly complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetAlertRequest
   * @returns GetAlertResponse
   */
  async getAlert(request: $_model.GetAlertRequest): Promise<$_model.GetAlertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAlertWithOptions(request, runtime);
  }

  /**
   * Retrieves the automatic disposal configuration for users.
   * 
   * @remarks
   * The request parameter JsonConfig is a highly complex JSON configuration. To simplify this, we provide a utility class for specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetAutoDisposeConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutoDisposeConfigResponse
   */
  async getAutoDisposeConfigWithOptions(request: $_model.GetAutoDisposeConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutoDisposeConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productCode)) {
      body["ProductCode"] = request.productCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutoDisposeConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutoDisposeConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetAutoDisposeConfigResponse({}));
  }

  /**
   * Retrieves the automatic disposal configuration for users.
   * 
   * @remarks
   * The request parameter JsonConfig is a highly complex JSON configuration. To simplify this, we provide a utility class for specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetAutoDisposeConfigRequest
   * @returns GetAutoDisposeConfigResponse
   */
  async getAutoDisposeConfig(request: $_model.GetAutoDisposeConfigRequest): Promise<$_model.GetAutoDisposeConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAutoDisposeConfigWithOptions(request, runtime);
  }

  /**
   * Queries the metadata, status, configuration, and historical summary of a specified security operations agent session.
   * 
   * @remarks
   * Queries a specified security operations agent session.
   * 
   * @param request - GetCopilotConversationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCopilotConversationResponse
   */
  async getCopilotConversationWithOptions(request: $_model.GetCopilotConversationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCopilotConversationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCopilotConversation",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCopilotConversationResponse>(await this.callApi(params, req, runtime), new $_model.GetCopilotConversationResponse({}));
  }

  /**
   * Queries the metadata, status, configuration, and historical summary of a specified security operations agent session.
   * 
   * @remarks
   * Queries a specified security operations agent session.
   * 
   * @param request - GetCopilotConversationRequest
   * @returns GetCopilotConversationResponse
   */
  async getCopilotConversation(request: $_model.GetCopilotConversationRequest): Promise<$_model.GetCopilotConversationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCopilotConversationWithOptions(request, runtime);
  }

  /**
   * Retrieves the status of a security operations agent conversation turn.
   * 
   * @remarks
   * Queries a specified security operations agent conversation turn. Before calling this operation, call CreateCopilotConversation to create a session and obtain the ConversationId, and then call CreateCopilotChat to initiate a conversation and obtain the TurnId.
   * 
   * @param request - GetCopilotTurnRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCopilotTurnResponse
   */
  async getCopilotTurnWithOptions(request: $_model.GetCopilotTurnRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCopilotTurnResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    if (!$dara.isNull(request.turnId)) {
      body["TurnId"] = request.turnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCopilotTurn",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCopilotTurnResponse>(await this.callApi(params, req, runtime), new $_model.GetCopilotTurnResponse({}));
  }

  /**
   * Retrieves the status of a security operations agent conversation turn.
   * 
   * @remarks
   * Queries a specified security operations agent conversation turn. Before calling this operation, call CreateCopilotConversation to create a session and obtain the ConversationId, and then call CreateCopilotChat to initiate a conversation and obtain the TurnId.
   * 
   * @param request - GetCopilotTurnRequest
   * @returns GetCopilotTurnResponse
   */
  async getCopilotTurn(request: $_model.GetCopilotTurnRequest): Promise<$_model.GetCopilotTurnResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCopilotTurnWithOptions(request, runtime);
  }

  /**
   * Queries the details of the security operations agent conversation turn based on the conversation ID and client message ID.
   * 
   * @remarks
   * Queries the security operations agent conversation turn based on the client message ID. Before calling this operation, call CreateCopilotConversation to create a conversation and then call CreateCopilotChat to initiate the conversation. The ClientMessageId is specified by the client when initiating the conversation.
   * 
   * @param request - GetCopilotTurnByClientMessageIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCopilotTurnByClientMessageIdResponse
   */
  async getCopilotTurnByClientMessageIdWithOptions(request: $_model.GetCopilotTurnByClientMessageIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCopilotTurnByClientMessageIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientMessageId)) {
      body["ClientMessageId"] = request.clientMessageId;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCopilotTurnByClientMessageId",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCopilotTurnByClientMessageIdResponse>(await this.callApi(params, req, runtime), new $_model.GetCopilotTurnByClientMessageIdResponse({}));
  }

  /**
   * Queries the details of the security operations agent conversation turn based on the conversation ID and client message ID.
   * 
   * @remarks
   * Queries the security operations agent conversation turn based on the client message ID. Before calling this operation, call CreateCopilotConversation to create a conversation and then call CreateCopilotChat to initiate the conversation. The ClientMessageId is specified by the client when initiating the conversation.
   * 
   * @param request - GetCopilotTurnByClientMessageIdRequest
   * @returns GetCopilotTurnByClientMessageIdResponse
   */
  async getCopilotTurnByClientMessageId(request: $_model.GetCopilotTurnByClientMessageIdRequest): Promise<$_model.GetCopilotTurnByClientMessageIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCopilotTurnByClientMessageIdWithOptions(request, runtime);
  }

  /**
   * Retrieves the data batch ingestion configuration.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration string. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetDataBatchIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataBatchIngestionResponse
   */
  async getDataBatchIngestionWithOptions(request: $_model.GetDataBatchIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataBatchIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataBatchIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataBatchIngestionResponse>(await this.callApi(params, req, runtime), new $_model.GetDataBatchIngestionResponse({}));
  }

  /**
   * Retrieves the data batch ingestion configuration.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration string. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetDataBatchIngestionRequest
   * @returns GetDataBatchIngestionResponse
   */
  async getDataBatchIngestion(request: $_model.GetDataBatchIngestionRequest): Promise<$_model.GetDataBatchIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataBatchIngestionWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data connector.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - GetDataConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataConnectorResponse
   */
  async getDataConnectorWithOptions(request: $_model.GetDataConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataConnectorId)) {
      body["DataConnectorId"] = request.dataConnectorId;
    }

    if (!$dara.isNull(request.dataConnectorName)) {
      body["DataConnectorName"] = request.dataConnectorName;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataConnector",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataConnectorResponse>(await this.callApi(params, req, runtime), new $_model.GetDataConnectorResponse({}));
  }

  /**
   * Retrieves the details of a data connector.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - GetDataConnectorRequest
   * @returns GetDataConnectorResponse
   */
  async getDataConnector(request: $_model.GetDataConnectorRequest): Promise<$_model.GetDataConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataConnectorWithOptions(request, runtime);
  }

  /**
   * Queries the details of a data ingestion.
   * 
   * @remarks
   * Queries the details of a data ingestion based on the data ingestion ID.
   * 
   * @param request - GetDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataIngestionResponse
   */
  async getDataIngestionWithOptions(request: $_model.GetDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionId)) {
      body["DataIngestionId"] = request.dataIngestionId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.GetDataIngestionResponse({}));
  }

  /**
   * Queries the details of a data ingestion.
   * 
   * @remarks
   * Queries the details of a data ingestion based on the data ingestion ID.
   * 
   * @param request - GetDataIngestionRequest
   * @returns GetDataIngestionResponse
   */
  async getDataIngestion(request: $_model.GetDataIngestionRequest): Promise<$_model.GetDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataIngestionWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of user logs in log management.
   * 
   * @remarks
   * Queries the log storage region, project, capacity, Logstore, and multi-account delivery settings of the current account. Before updating the multi-account configuration, read Data.DeliverySettings.ConfigurationVersion and TargetProject, and pass them to the write API as is. The capacity is measured in GB, and the TTL is measured in days. The account UID in DeliverySettings is a string. If reading optional delivery settings fails, the cause is returned in DeliverySettingsError, and other storage information is still returned.
   * 
   * @param request - GetDataStorageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataStorageResponse
   */
  async getDataStorageWithOptions(request: $_model.GetDataStorageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.withAutoKeyDetect)) {
      body["WithAutoKeyDetect"] = request.withAutoKeyDetect;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataStorage",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataStorageResponse>(await this.callApi(params, req, runtime), new $_model.GetDataStorageResponse({}));
  }

  /**
   * Retrieves the details of user logs in log management.
   * 
   * @remarks
   * Queries the log storage region, project, capacity, Logstore, and multi-account delivery settings of the current account. Before updating the multi-account configuration, read Data.DeliverySettings.ConfigurationVersion and TargetProject, and pass them to the write API as is. The capacity is measured in GB, and the TTL is measured in days. The account UID in DeliverySettings is a string. If reading optional delivery settings fails, the cause is returned in DeliverySettingsError, and other storage information is still returned.
   * 
   * @param request - GetDataStorageRequest
   * @returns GetDataStorageResponse
   */
  async getDataStorage(request: $_model.GetDataStorageRequest): Promise<$_model.GetDataStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataStorageWithOptions(request, runtime);
  }

  /**
   * Retrieves the counts of detection rules.
   * 
   * @param request - GetDetectionStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDetectionStatisticResponse
   */
  async getDetectionStatisticWithOptions(request: $_model.GetDetectionStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDetectionStatisticResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDetectionStatistic",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDetectionStatisticResponse>(await this.callApi(params, req, runtime), new $_model.GetDetectionStatisticResponse({}));
  }

  /**
   * Retrieves the counts of detection rules.
   * 
   * @param request - GetDetectionStatisticRequest
   * @returns GetDetectionStatisticResponse
   */
  async getDetectionStatistic(request: $_model.GetDetectionStatisticRequest): Promise<$_model.GetDetectionStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDetectionStatisticWithOptions(request, runtime);
  }

  /**
   * Queries the progress of an export task.
   * 
   * @param request - GetExportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExportTaskResponse
   */
  async getExportTaskWithOptions(request: $_model.GetExportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetExportTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.exportId)) {
      body["ExportId"] = request.exportId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExportTask",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetExportTaskResponse({}));
  }

  /**
   * Queries the progress of an export task.
   * 
   * @param request - GetExportTaskRequest
   * @returns GetExportTaskResponse
   */
  async getExportTask(request: $_model.GetExportTaskRequest): Promise<$_model.GetExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getExportTaskWithOptions(request, runtime);
  }

  /**
   * Queries the global configuration value of the current account by configuration item name.
   * 
   * @remarks
   * To modify a configuration, first read the current configuration value, confirm the fields to modify, and then call UpdateGlobalConfig.
   * 
   * @param request - GetGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGlobalConfigResponse
   */
  async getGlobalConfigWithOptions(request: $_model.GetGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetGlobalConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.globalConfigName)) {
      body["GlobalConfigName"] = request.globalConfigName;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGlobalConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetGlobalConfigResponse({}));
  }

  /**
   * Queries the global configuration value of the current account by configuration item name.
   * 
   * @remarks
   * To modify a configuration, first read the current configuration value, confirm the fields to modify, and then call UpdateGlobalConfig.
   * 
   * @param request - GetGlobalConfigRequest
   * @returns GetGlobalConfigResponse
   */
  async getGlobalConfig(request: $_model.GetGlobalConfigRequest): Promise<$_model.GetGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an event.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetIncidentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIncidentResponse
   */
  async getIncidentWithOptions(request: $_model.GetIncidentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIncidentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.incidentUuid)) {
      body["IncidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIncident",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIncidentResponse>(await this.callApi(params, req, runtime), new $_model.GetIncidentResponse({}));
  }

  /**
   * Retrieves the details of an event.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetIncidentRequest
   * @returns GetIncidentResponse
   */
  async getIncident(request: $_model.GetIncidentRequest): Promise<$_model.GetIncidentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIncidentWithOptions(request, runtime);
  }

  /**
   * Queries the AI investigation details of a specified event, including the report identifiers, investigation time, judgment category, summary, conclusion, and report content.
   * 
   * @remarks
   * Queries the generated AI investigation results for a specified event. You can first call ListIncidentInvestigations to obtain the report ID or display ID, and then call this operation to query the details.
   * The query priority is as follows:
   * 1. If IncidentInvestigationId is specified, the query is performed by report ID.
   * 2. If the report ID is not specified but IncidentInvestigationDisplayId is specified, the query is performed by display ID.
   * 3. If neither identifier is specified, the most recent successfully completed investigation result for the event corresponding to IncidentUuid is returned, sorted in descending order by investigation end time.
   * If no matching investigation record is found, IncidentInvestigation is empty.
   * IncidentInvestigationStatus indicates the judgment category in the report. Both IncidentInvestigationReport and IncidentInvestigationOutput are JSON-formatted strings. You must parse them in JSON format before using their fields. Internal fields may change with report versions, and callers must be compatible with missing fields. The examples show only part of the report content.
   * 
   * @param request - GetIncidentInvestigationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIncidentInvestigationResponse
   */
  async getIncidentInvestigationWithOptions(request: $_model.GetIncidentInvestigationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIncidentInvestigationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.incidentInvestigationDisplayId)) {
      body["IncidentInvestigationDisplayId"] = request.incidentInvestigationDisplayId;
    }

    if (!$dara.isNull(request.incidentInvestigationId)) {
      body["IncidentInvestigationId"] = request.incidentInvestigationId;
    }

    if (!$dara.isNull(request.incidentUuid)) {
      body["IncidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIncidentInvestigation",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIncidentInvestigationResponse>(await this.callApi(params, req, runtime), new $_model.GetIncidentInvestigationResponse({}));
  }

  /**
   * Queries the AI investigation details of a specified event, including the report identifiers, investigation time, judgment category, summary, conclusion, and report content.
   * 
   * @remarks
   * Queries the generated AI investigation results for a specified event. You can first call ListIncidentInvestigations to obtain the report ID or display ID, and then call this operation to query the details.
   * The query priority is as follows:
   * 1. If IncidentInvestigationId is specified, the query is performed by report ID.
   * 2. If the report ID is not specified but IncidentInvestigationDisplayId is specified, the query is performed by display ID.
   * 3. If neither identifier is specified, the most recent successfully completed investigation result for the event corresponding to IncidentUuid is returned, sorted in descending order by investigation end time.
   * If no matching investigation record is found, IncidentInvestigation is empty.
   * IncidentInvestigationStatus indicates the judgment category in the report. Both IncidentInvestigationReport and IncidentInvestigationOutput are JSON-formatted strings. You must parse them in JSON format before using their fields. Internal fields may change with report versions, and callers must be compatible with missing fields. The examples show only part of the report content.
   * 
   * @param request - GetIncidentInvestigationRequest
   * @returns GetIncidentInvestigationResponse
   */
  async getIncidentInvestigation(request: $_model.GetIncidentInvestigationRequest): Promise<$_model.GetIncidentInvestigationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIncidentInvestigationWithOptions(request, runtime);
  }

  /**
   * Retrieves log credentials.
   * 
   * @remarks
   * The JsonConfig request parameter contains highly complex JSON configurations. We provide a supporting utility class to assist with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetLogTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLogTicketResponse
   */
  async getLogTicketWithOptions(request: $_model.GetLogTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetLogTicketResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLogTicket",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLogTicketResponse>(await this.callApi(params, req, runtime), new $_model.GetLogTicketResponse({}));
  }

  /**
   * Retrieves log credentials.
   * 
   * @remarks
   * The JsonConfig request parameter contains highly complex JSON configurations. We provide a supporting utility class to assist with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetLogTicketRequest
   * @returns GetLogTicketResponse
   */
  async getLogTicket(request: $_model.GetLogTicketRequest): Promise<$_model.GetLogTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getLogTicketWithOptions(request, runtime);
  }

  /**
   * Retrieves normalization rule information.
   * 
   * @remarks
   * The request parameter JsonConfig involves highly complex JSON configurations. To help you configure it, we provide a utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNormalizationRuleResponse
   */
  async getNormalizationRuleWithOptions(request: $_model.GetNormalizationRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNormalizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNormalizationRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNormalizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetNormalizationRuleResponse({}));
  }

  /**
   * Retrieves normalization rule information.
   * 
   * @remarks
   * The request parameter JsonConfig involves highly complex JSON configurations. To help you configure it, we provide a utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationRuleRequest
   * @returns GetNormalizationRuleResponse
   */
  async getNormalizationRule(request: $_model.GetNormalizationRuleRequest): Promise<$_model.GetNormalizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNormalizationRuleWithOptions(request, runtime);
  }

  /**
   * Retrieves the version information of a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON Configurations. To help you configure it, we provide a supporting utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationRuleVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNormalizationRuleVersionResponse
   */
  async getNormalizationRuleVersionWithOptions(request: $_model.GetNormalizationRuleVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNormalizationRuleVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationRuleVersion)) {
      body["NormalizationRuleVersion"] = request.normalizationRuleVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNormalizationRuleVersion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNormalizationRuleVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetNormalizationRuleVersionResponse({}));
  }

  /**
   * Retrieves the version information of a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON Configurations. To help you configure it, we provide a supporting utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationRuleVersionRequest
   * @returns GetNormalizationRuleVersionResponse
   */
  async getNormalizationRuleVersion(request: $_model.GetNormalizationRuleVersionRequest): Promise<$_model.GetNormalizationRuleVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNormalizationRuleVersionWithOptions(request, runtime);
  }

  /**
   * Retrieves the normalized schema.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNormalizationSchemaResponse
   */
  async getNormalizationSchemaWithOptions(request: $_model.GetNormalizationSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNormalizationSchemaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNormalizationSchema",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNormalizationSchemaResponse>(await this.callApi(params, req, runtime), new $_model.GetNormalizationSchemaResponse({}));
  }

  /**
   * Retrieves the normalized schema.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetNormalizationSchemaRequest
   * @returns GetNormalizationSchemaResponse
   */
  async getNormalizationSchema(request: $_model.GetNormalizationSchemaRequest): Promise<$_model.GetNormalizationSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNormalizationSchemaWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of resources required to configure data ingestion based on the resource type and query conditions.
   * 
   * @remarks
   * For example, set RemoteConfigType to oss_regions to retrieve the list of OSS regions, and then set it to oss_buckets and specify the target region in RemoteConfigParameter to query the buckets in that region.
   * 
   * @param request - GetRemoteConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRemoteConfigResponse
   */
  async getRemoteConfigWithOptions(request: $_model.GetRemoteConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRemoteConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remoteConfigParameter)) {
      body["RemoteConfigParameter"] = request.remoteConfigParameter;
    }

    if (!$dara.isNull(request.remoteConfigType)) {
      body["RemoteConfigType"] = request.remoteConfigType;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRemoteConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRemoteConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetRemoteConfigResponse({}));
  }

  /**
   * Retrieves the list of resources required to configure data ingestion based on the resource type and query conditions.
   * 
   * @remarks
   * For example, set RemoteConfigType to oss_regions to retrieve the list of OSS regions, and then set it to oss_buckets and specify the target region in RemoteConfigParameter to query the buckets in that region.
   * 
   * @param request - GetRemoteConfigRequest
   * @returns GetRemoteConfigResponse
   */
  async getRemoteConfig(request: $_model.GetRemoteConfigRequest): Promise<$_model.GetRemoteConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRemoteConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves the count of automated response rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time range.
   * 
   * @param request - GetResponseRuleStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResponseRuleStatisticResponse
   */
  async getResponseRuleStatisticWithOptions(request: $_model.GetResponseRuleStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResponseRuleStatisticResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResponseRuleStatistic",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResponseRuleStatisticResponse>(await this.callApi(params, req, runtime), new $_model.GetResponseRuleStatisticResponse({}));
  }

  /**
   * Retrieves the count of automated response rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time range.
   * 
   * @param request - GetResponseRuleStatisticRequest
   * @returns GetResponseRuleStatisticResponse
   */
  async getResponseRuleStatistic(request: $_model.GetResponseRuleStatisticRequest): Promise<$_model.GetResponseRuleStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResponseRuleStatisticWithOptions(request, runtime);
  }

  /**
   * Retrieves user information.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetUserConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserConfigResponse
   */
  async getUserConfigWithOptions(request: $_model.GetUserConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetUserConfigResponse({}));
  }

  /**
   * Retrieves user information.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - GetUserConfigRequest
   * @returns GetUserConfigResponse
   */
  async getUserConfig(request: $_model.GetUserConfigRequest): Promise<$_model.GetUserConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of alert groups.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a supporting utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListAlertAggregationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertAggregationsResponse
   */
  async listAlertAggregationsWithOptions(request: $_model.ListAlertAggregationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertAggregationsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aggregationType)) {
      body["AggregationType"] = request.aggregationType;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryCondition)) {
      body["QueryCondition"] = request.queryCondition;
    }

    if (!$dara.isNull(request.queryViewId)) {
      body["QueryViewId"] = request.queryViewId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertAggregations",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertAggregationsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertAggregationsResponse({}));
  }

  /**
   * Retrieves a list of alert groups.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a supporting utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListAlertAggregationsRequest
   * @returns ListAlertAggregationsResponse
   */
  async listAlertAggregations(request: $_model.ListAlertAggregationsRequest): Promise<$_model.ListAlertAggregationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAlertAggregationsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of alerts.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON Configurations. We provide a utility class with configuration examples to help you get started. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * ### Before you begin
   * Before invoking this operation, ensure that Cloud SIEM storage resources (the alert-record Logstore in the Simple Log Service project) are activated. Invoke GetDataStorage to check the storage status. If storage is not activated, purchase SIEM storage first. Otherwise, the invocation will fail.
   * 
   * @param request - ListAlertsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertsResponse
   */
  async listAlertsWithOptions(request: $_model.ListAlertsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertLevel)) {
      body["AlertLevel"] = request.alertLevel;
    }

    if (!$dara.isNull(request.alertUuid)) {
      body["AlertUuid"] = request.alertUuid;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderFieldName)) {
      body["OrderFieldName"] = request.orderFieldName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryCondition)) {
      body["QueryCondition"] = request.queryCondition;
    }

    if (!$dara.isNull(request.queryViewId)) {
      body["QueryViewId"] = request.queryViewId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlerts",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertsResponse({}));
  }

  /**
   * Retrieves a list of alerts.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON Configurations. We provide a utility class with configuration examples to help you get started. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * ### Before you begin
   * Before invoking this operation, ensure that Cloud SIEM storage resources (the alert-record Logstore in the Simple Log Service project) are activated. Invoke GetDataStorage to check the storage status. If storage is not activated, purchase SIEM storage first. Otherwise, the invocation will fail.
   * 
   * @param request - ListAlertsRequest
   * @returns ListAlertsResponse
   */
  async listAlerts(request: $_model.ListAlertsRequest): Promise<$_model.ListAlertsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAlertsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of AI decision-making entities.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time range.
   * 
   * @param tmpReq - ListAutoDisposeEntitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutoDisposeEntitiesResponse
   */
  async listAutoDisposeEntitiesWithOptions(tmpReq: $_model.ListAutoDisposeEntitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutoDisposeEntitiesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAutoDisposeEntitiesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.autoDisposeRecordIds)) {
      request.autoDisposeRecordIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.autoDisposeRecordIds, "AutoDisposeRecordIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoDisposeRecordIdsShrink)) {
      body["AutoDisposeRecordIds"] = request.autoDisposeRecordIdsShrink;
    }

    if (!$dara.isNull(request.currentPage)) {
      body["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.dataSourceType)) {
      body["DataSourceType"] = request.dataSourceType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutoDisposeEntities",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutoDisposeEntitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListAutoDisposeEntitiesResponse({}));
  }

  /**
   * Retrieves the list of AI decision-making entities.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time range.
   * 
   * @param request - ListAutoDisposeEntitiesRequest
   * @returns ListAutoDisposeEntitiesResponse
   */
  async listAutoDisposeEntities(request: $_model.ListAutoDisposeEntitiesRequest): Promise<$_model.ListAutoDisposeEntitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAutoDisposeEntitiesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query to retrieve persisted visible messages in a specified security operations agent session, allowing control over the sorting direction during paging.
   * 
   * @remarks
   * Queries the message list of a specified security operations agent conversation.
   * 
   * @param request - ListCopilotMessagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCopilotMessagesResponse
   */
  async listCopilotMessagesWithOptions(request: $_model.ListCopilotMessagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCopilotMessagesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ascending)) {
      body["Ascending"] = request.ascending;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCopilotMessages",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCopilotMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListCopilotMessagesResponse({}));
  }

  /**
   * Performs a paged query to retrieve persisted visible messages in a specified security operations agent session, allowing control over the sorting direction during paging.
   * 
   * @remarks
   * Queries the message list of a specified security operations agent conversation.
   * 
   * @param request - ListCopilotMessagesRequest
   * @returns ListCopilotMessagesResponse
   */
  async listCopilotMessages(request: $_model.ListCopilotMessagesRequest): Promise<$_model.ListCopilotMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCopilotMessagesWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve data connectors.
   * 
   * @param tmpReq - ListDataConnectorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataConnectorsResponse
   */
  async listDataConnectorsWithOptions(tmpReq: $_model.ListDataConnectorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataConnectorsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataConnectorsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataConnectorIds)) {
      request.dataConnectorIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataConnectorIds, "DataConnectorIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataConnectorIdsShrink)) {
      body["DataConnectorIds"] = request.dataConnectorIdsShrink;
    }

    if (!$dara.isNull(request.dataConnectorName)) {
      body["DataConnectorName"] = request.dataConnectorName;
    }

    if (!$dara.isNull(request.dataConnectorStatus)) {
      body["DataConnectorStatus"] = request.dataConnectorStatus;
    }

    if (!$dara.isNull(request.dataConnectorType)) {
      body["DataConnectorType"] = request.dataConnectorType;
    }

    if (!$dara.isNull(request.destDataSourceId)) {
      body["DestDataSourceId"] = request.destDataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.orderType)) {
      body["OrderType"] = request.orderType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.slsIngestionJobName)) {
      body["SlsIngestionJobName"] = request.slsIngestionJobName;
    }

    if (!$dara.isNull(request.srcDataType)) {
      body["SrcDataType"] = request.srcDataType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataConnectors",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataConnectorsResponse({}));
  }

  /**
   * Performs a paging query to retrieve data connectors.
   * 
   * @param request - ListDataConnectorsRequest
   * @returns ListDataConnectorsResponse
   */
  async listDataConnectors(request: $_model.ListDataConnectorsRequest): Promise<$_model.ListDataConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataConnectorsWithOptions(request, runtime);
  }

  /**
   * Queries data ingestion templates.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - ListDataIngestionTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataIngestionTemplatesResponse
   */
  async listDataIngestionTemplatesWithOptions(request: $_model.ListDataIngestionTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataIngestionTemplatesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionTemplateStatus)) {
      body["DataIngestionTemplateStatus"] = request.dataIngestionTemplateStatus;
    }

    if (!$dara.isNull(request.dataSourceTemplateIds)) {
      body["DataSourceTemplateIds"] = request.dataSourceTemplateIds;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataIngestionTemplates",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataIngestionTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListDataIngestionTemplatesResponse({}));
  }

  /**
   * Queries data ingestion templates.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - ListDataIngestionTemplatesRequest
   * @returns ListDataIngestionTemplatesResponse
   */
  async listDataIngestionTemplates(request: $_model.ListDataIngestionTemplatesRequest): Promise<$_model.ListDataIngestionTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataIngestionTemplatesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of data ingestion policies.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param tmpReq - ListDataIngestionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataIngestionsResponse
   */
  async listDataIngestionsWithOptions(tmpReq: $_model.ListDataIngestionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataIngestionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataIngestionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataIngestionIds)) {
      request.dataIngestionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataIngestionIds, "DataIngestionIds", "simple");
    }

    if (!$dara.isNull(tmpReq.dataIngestionTemplateIds)) {
      request.dataIngestionTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataIngestionTemplateIds, "DataIngestionTemplateIds", "simple");
    }

    if (!$dara.isNull(tmpReq.normalizationSchemaIds)) {
      request.normalizationSchemaIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.normalizationSchemaIds, "NormalizationSchemaIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionIdsShrink)) {
      body["DataIngestionIds"] = request.dataIngestionIdsShrink;
    }

    if (!$dara.isNull(request.dataIngestionStatus)) {
      body["DataIngestionStatus"] = request.dataIngestionStatus;
    }

    if (!$dara.isNull(request.dataIngestionTemplateIdsShrink)) {
      body["DataIngestionTemplateIds"] = request.dataIngestionTemplateIdsShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationSchemaIdsShrink)) {
      body["NormalizationSchemaIds"] = request.normalizationSchemaIdsShrink;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataIngestions",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataIngestionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataIngestionsResponse({}));
  }

  /**
   * Retrieves a list of data ingestion policies.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - ListDataIngestionsRequest
   * @returns ListDataIngestionsResponse
   */
  async listDataIngestions(request: $_model.ListDataIngestionsRequest): Promise<$_model.ListDataIngestionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataIngestionsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of dataset records.
   * 
   * @param request - ListDataSetRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataSetRecordsResponse
   */
  async listDataSetRecordsWithOptions(request: $_model.ListDataSetRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataSetRecordsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetRecordId)) {
      body["DataSetRecordId"] = request.dataSetRecordId;
    }

    if (!$dara.isNull(request.filter)) {
      body["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      body["Order"] = request.order;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataSetRecords",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataSetRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataSetRecordsResponse({}));
  }

  /**
   * Retrieves a list of dataset records.
   * 
   * @param request - ListDataSetRecordsRequest
   * @returns ListDataSetRecordsResponse
   */
  async listDataSetRecords(request: $_model.ListDataSetRecordsRequest): Promise<$_model.ListDataSetRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataSetRecordsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of data sets.
   * 
   * @param tmpReq - ListDataSetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataSetsResponse
   */
  async listDataSetsWithOptions(tmpReq: $_model.ListDataSetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataSetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataSetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataSetIds)) {
      request.dataSetIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSetIds, "DataSetIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetIdsShrink)) {
      body["DataSetIds"] = request.dataSetIdsShrink;
    }

    if (!$dara.isNull(request.dataSetName)) {
      body["DataSetName"] = request.dataSetName;
    }

    if (!$dara.isNull(request.dataSetStatus)) {
      body["DataSetStatus"] = request.dataSetStatus;
    }

    if (!$dara.isNull(request.dataSetType)) {
      body["DataSetType"] = request.dataSetType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderFieldName)) {
      body["OrderFieldName"] = request.orderFieldName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataSets",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataSetsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataSetsResponse({}));
  }

  /**
   * Retrieves the list of data sets.
   * 
   * @param request - ListDataSetsRequest
   * @returns ListDataSetsResponse
   */
  async listDataSets(request: $_model.ListDataSetsRequest): Promise<$_model.ListDataSetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataSetsWithOptions(request, runtime);
  }

  /**
   * Queries datasource templates.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param tmpReq - ListDataSourceTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataSourceTemplatesResponse
   */
  async listDataSourceTemplatesWithOptions(tmpReq: $_model.ListDataSourceTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataSourceTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataSourceTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataSourceTemplateIds)) {
      request.dataSourceTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSourceTemplateIds, "DataSourceTemplateIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceTemplateIdsShrink)) {
      body["DataSourceTemplateIds"] = request.dataSourceTemplateIdsShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataSourceTemplates",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataSourceTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListDataSourceTemplatesResponse({}));
  }

  /**
   * Queries datasource templates.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - ListDataSourceTemplatesRequest
   * @returns ListDataSourceTemplatesResponse
   */
  async listDataSourceTemplates(request: $_model.ListDataSourceTemplatesRequest): Promise<$_model.ListDataSourceTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataSourceTemplatesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of data sources.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param tmpReq - ListDataSourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataSourcesResponse
   */
  async listDataSourcesWithOptions(tmpReq: $_model.ListDataSourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataSourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataSourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataSourceIds)) {
      request.dataSourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSourceIds, "DataSourceIds", "simple");
    }

    if (!$dara.isNull(tmpReq.dataSourceTemplateIds)) {
      request.dataSourceTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSourceTemplateIds, "DataSourceTemplateIds", "simple");
    }

    if (!$dara.isNull(tmpReq.logUserIds)) {
      request.logUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.logUserIds, "LogUserIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceFrom)) {
      body["DataSourceFrom"] = request.dataSourceFrom;
    }

    if (!$dara.isNull(request.dataSourceIdsShrink)) {
      body["DataSourceIds"] = request.dataSourceIdsShrink;
    }

    if (!$dara.isNull(request.dataSourceName)) {
      body["DataSourceName"] = request.dataSourceName;
    }

    if (!$dara.isNull(request.dataSourceStatus)) {
      body["DataSourceStatus"] = request.dataSourceStatus;
    }

    if (!$dara.isNull(request.dataSourceStoreStatus)) {
      body["DataSourceStoreStatus"] = request.dataSourceStoreStatus;
    }

    if (!$dara.isNull(request.dataSourceTemplateIdsShrink)) {
      body["DataSourceTemplateIds"] = request.dataSourceTemplateIdsShrink;
    }

    if (!$dara.isNull(request.dataSourceType)) {
      body["DataSourceType"] = request.dataSourceType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserIdsShrink)) {
      body["LogUserIds"] = request.logUserIdsShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      body["Order"] = request.order;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataSources",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListDataSourcesResponse({}));
  }

  /**
   * Retrieves a list of data sources.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - ListDataSourcesRequest
   * @returns ListDataSourcesResponse
   */
  async listDataSources(request: $_model.ListDataSourcesRequest): Promise<$_model.ListDataSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataSourcesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of detection rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param tmpReq - ListDetectionRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDetectionRulesResponse
   */
  async listDetectionRulesWithOptions(tmpReq: $_model.ListDetectionRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDetectionRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListDetectionRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.detectionRuleIds)) {
      request.detectionRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.detectionRuleIds, "DetectionRuleIds", "simple");
    }

    if (!$dara.isNull(tmpReq.logSchemaIds)) {
      request.logSchemaIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.logSchemaIds, "LogSchemaIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertAttCk)) {
      body["AlertAttCk"] = request.alertAttCk;
    }

    if (!$dara.isNull(request.alertLevel)) {
      body["AlertLevel"] = request.alertLevel;
    }

    if (!$dara.isNull(request.alertTacticId)) {
      body["AlertTacticId"] = request.alertTacticId;
    }

    if (!$dara.isNull(request.alertType)) {
      body["AlertType"] = request.alertType;
    }

    if (!$dara.isNull(request.detectionExpressionType)) {
      body["DetectionExpressionType"] = request.detectionExpressionType;
    }

    if (!$dara.isNull(request.detectionRuleId)) {
      body["DetectionRuleId"] = request.detectionRuleId;
    }

    if (!$dara.isNull(request.detectionRuleIdsShrink)) {
      body["DetectionRuleIds"] = request.detectionRuleIdsShrink;
    }

    if (!$dara.isNull(request.detectionRuleName)) {
      body["DetectionRuleName"] = request.detectionRuleName;
    }

    if (!$dara.isNull(request.detectionRuleStatus)) {
      body["DetectionRuleStatus"] = request.detectionRuleStatus;
    }

    if (!$dara.isNull(request.detectionRuleType)) {
      body["DetectionRuleType"] = request.detectionRuleType;
    }

    if (!$dara.isNull(request.incidentAggregationType)) {
      body["IncidentAggregationType"] = request.incidentAggregationType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logCategoryId)) {
      body["LogCategoryId"] = request.logCategoryId;
    }

    if (!$dara.isNull(request.logSchemaId)) {
      body["LogSchemaId"] = request.logSchemaId;
    }

    if (!$dara.isNull(request.logSchemaIdsShrink)) {
      body["LogSchemaIds"] = request.logSchemaIdsShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderFieldName)) {
      body["OrderFieldName"] = request.orderFieldName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDetectionRules",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDetectionRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListDetectionRulesResponse({}));
  }

  /**
   * Retrieves a list of detection rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - ListDetectionRulesRequest
   * @returns ListDetectionRulesResponse
   */
  async listDetectionRules(request: $_model.ListDetectionRulesRequest): Promise<$_model.ListDetectionRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDetectionRulesWithOptions(request, runtime);
  }

  /**
   * Queries the successfully completed AI investigation records for a specified incident, including the investigation time, evaluation category, summary, and conclusion.
   * 
   * @remarks
   * The investigation records are sorted in descending order of execution end time, and a maximum of the latest 100 records are returned. The current query does not use page numbers or pagination tokens for pagination.
   * 
   * @param request - ListIncidentInvestigationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentInvestigationsResponse
   */
  async listIncidentInvestigationsWithOptions(request: $_model.ListIncidentInvestigationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentInvestigationsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.incidentUuid)) {
      body["IncidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentInvestigations",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentInvestigationsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentInvestigationsResponse({}));
  }

  /**
   * Queries the successfully completed AI investigation records for a specified incident, including the investigation time, evaluation category, summary, and conclusion.
   * 
   * @remarks
   * The investigation records are sorted in descending order of execution end time, and a maximum of the latest 100 records are returned. The current query does not use page numbers or pagination tokens for pagination.
   * 
   * @param request - ListIncidentInvestigationsRequest
   * @returns ListIncidentInvestigationsResponse
   */
  async listIncidentInvestigations(request: $_model.ListIncidentInvestigationsRequest): Promise<$_model.ListIncidentInvestigationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentInvestigationsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of events.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param tmpReq - ListIncidentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentsResponse
   */
  async listIncidentsWithOptions(tmpReq: $_model.ListIncidentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentsResponse> {
    tmpReq.validate();
    let request = new $_model.ListIncidentsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.incidentUuids)) {
      request.incidentUuidsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.incidentUuids, "IncidentUuids", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.incidentName)) {
      query["IncidentName"] = request.incidentName;
    }

    if (!$dara.isNull(request.incidentUuidsShrink)) {
      query["IncidentUuids"] = request.incidentUuidsShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertUuid)) {
      body["AlertUuid"] = request.alertUuid;
    }

    if (!$dara.isNull(request.detectionRuleIds)) {
      body["DetectionRuleIds"] = request.detectionRuleIds;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.flow)) {
      body["Flow"] = request.flow;
    }

    if (!$dara.isNull(request.incidentStatus)) {
      body["IncidentStatus"] = request.incidentStatus;
    }

    if (!$dara.isNull(request.incidentStatusList)) {
      body["IncidentStatusList"] = request.incidentStatusList;
    }

    if (!$dara.isNull(request.incidentTags)) {
      body["IncidentTags"] = request.incidentTags;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderDirection)) {
      body["OrderDirection"] = request.orderDirection;
    }

    if (!$dara.isNull(request.orderFieldName)) {
      body["OrderFieldName"] = request.orderFieldName;
    }

    if (!$dara.isNull(request.owners)) {
      body["Owners"] = request.owners;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.relateAssetId)) {
      body["RelateAssetId"] = request.relateAssetId;
    }

    if (!$dara.isNull(request.relateEntityId)) {
      body["RelateEntityId"] = request.relateEntityId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.snapshotId)) {
      body["SnapshotId"] = request.snapshotId;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.threatLevel)) {
      body["ThreatLevel"] = request.threatLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidents",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentsResponse({}));
  }

  /**
   * Retrieves a list of events.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - ListIncidentsRequest
   * @returns ListIncidentsResponse
   */
  async listIncidents(request: $_model.ListIncidentsRequest): Promise<$_model.ListIncidentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of log projects.
   * 
   * @remarks
   * This operation retrieves a list of log projects associated with threat analysis.
   * 
   * @param request - ListLogProjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLogProjectsResponse
   */
  async listLogProjectsWithOptions(request: $_model.ListLogProjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListLogProjectsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLogProjects",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLogProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListLogProjectsResponse({}));
  }

  /**
   * Retrieves a list of log projects.
   * 
   * @remarks
   * This operation retrieves a list of log projects associated with threat analysis.
   * 
   * @param request - ListLogProjectsRequest
   * @returns ListLogProjectsResponse
   */
  async listLogProjects(request: $_model.ListLogProjectsRequest): Promise<$_model.ListLogProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listLogProjectsWithOptions(request, runtime);
  }

  /**
   * Retrieves all regions.
   * 
   * @remarks
   * The request parameter JsonConfig involves complex JSON configurations. We provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListLogRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLogRegionsResponse
   */
  async listLogRegionsWithOptions(request: $_model.ListLogRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListLogRegionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLogRegions",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLogRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListLogRegionsResponse({}));
  }

  /**
   * Retrieves all regions.
   * 
   * @remarks
   * The request parameter JsonConfig involves complex JSON configurations. We provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListLogRegionsRequest
   * @returns ListLogRegionsResponse
   */
  async listLogRegions(request: $_model.ListLogRegionsRequest): Promise<$_model.ListLogRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listLogRegionsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of log stores.
   * 
   * @remarks
   * Sending notifications is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - ListLogStoresRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLogStoresResponse
   */
  async listLogStoresWithOptions(request: $_model.ListLogStoresRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListLogStoresResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLogStores",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLogStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListLogStoresResponse({}));
  }

  /**
   * Retrieves a list of log stores.
   * 
   * @remarks
   * Sending notifications is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - ListLogStoresRequest
   * @returns ListLogStoresResponse
   */
  async listLogStores(request: $_model.ListLogStoresRequest): Promise<$_model.ListLogStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listLogStoresWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of standardized categories.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param request - ListNormalizationCategoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationCategoriesResponse
   */
  async listNormalizationCategoriesWithOptions(request: $_model.ListNormalizationCategoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationCategoriesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationCategoryType)) {
      body["NormalizationCategoryType"] = request.normalizationCategoryType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationCategories",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationCategoriesResponse({}));
  }

  /**
   * Retrieves the list of standardized categories.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param request - ListNormalizationCategoriesRequest
   * @returns ListNormalizationCategoriesResponse
   */
  async listNormalizationCategories(request: $_model.ListNormalizationCategoriesRequest): Promise<$_model.ListNormalizationCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationCategoriesWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of normalization fields.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided for configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationFieldsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationFieldsResponse
   */
  async listNormalizationFieldsWithOptions(request: $_model.ListNormalizationFieldsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationFieldsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationFieldSource)) {
      body["NormalizationFieldSource"] = request.normalizationFieldSource;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationFields",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationFieldsResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationFieldsResponse({}));
  }

  /**
   * Retrieves the list of normalization fields.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided for configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationFieldsRequest
   * @returns ListNormalizationFieldsResponse
   */
  async listNormalizationFields(request: $_model.ListNormalizationFieldsRequest): Promise<$_model.ListNormalizationFieldsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationFieldsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of security capabilities associated with normalization rules.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - ListNormalizationRuleCapacitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationRuleCapacitiesResponse
   */
  async listNormalizationRuleCapacitiesWithOptions(tmpReq: $_model.ListNormalizationRuleCapacitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationRuleCapacitiesResponse> {
    tmpReq.validate();
    let request = new $_model.ListNormalizationRuleCapacitiesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.normalizationRuleIds)) {
      request.normalizationRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.normalizationRuleIds, "NormalizationRuleIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationRuleIdsShrink)) {
      body["NormalizationRuleIds"] = request.normalizationRuleIdsShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationRuleCapacities",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationRuleCapacitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationRuleCapacitiesResponse({}));
  }

  /**
   * Retrieves the list of security capabilities associated with normalization rules.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationRuleCapacitiesRequest
   * @returns ListNormalizationRuleCapacitiesResponse
   */
  async listNormalizationRuleCapacities(request: $_model.ListNormalizationRuleCapacitiesRequest): Promise<$_model.ListNormalizationRuleCapacitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationRuleCapacitiesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of normalization rule versions.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationRuleVersionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationRuleVersionsResponse
   */
  async listNormalizationRuleVersionsWithOptions(request: $_model.ListNormalizationRuleVersionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationRuleVersionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationRuleVersions",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationRuleVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationRuleVersionsResponse({}));
  }

  /**
   * Retrieves a list of normalization rule versions.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationRuleVersionsRequest
   * @returns ListNormalizationRuleVersionsResponse
   */
  async listNormalizationRuleVersions(request: $_model.ListNormalizationRuleVersionsRequest): Promise<$_model.ListNormalizationRuleVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationRuleVersionsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of normalization rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param tmpReq - ListNormalizationRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationRulesResponse
   */
  async listNormalizationRulesWithOptions(tmpReq: $_model.ListNormalizationRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListNormalizationRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.normalizationRuleIds)) {
      request.normalizationRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.normalizationRuleIds, "NormalizationRuleIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationRuleIdsShrink)) {
      body["NormalizationRuleIds"] = request.normalizationRuleIdsShrink;
    }

    if (!$dara.isNull(request.normalizationRuleName)) {
      body["NormalizationRuleName"] = request.normalizationRuleName;
    }

    if (!$dara.isNull(request.normalizationRuleType)) {
      body["NormalizationRuleType"] = request.normalizationRuleType;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.orderType)) {
      body["OrderType"] = request.orderType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationRules",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationRulesResponse({}));
  }

  /**
   * Retrieves a list of normalization rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param request - ListNormalizationRulesRequest
   * @returns ListNormalizationRulesResponse
   */
  async listNormalizationRules(request: $_model.ListNormalizationRulesRequest): Promise<$_model.ListNormalizationRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationRulesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of normalization schemas.
   * 
   * @remarks
   * The request parameter JsonConfig is a complex JSON configuration. To help with specific configuration examples, we provide a utility class. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationSchemasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationSchemasResponse
   */
  async listNormalizationSchemasWithOptions(request: $_model.ListNormalizationSchemasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationSchemasResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationFieldSource)) {
      body["NormalizationFieldSource"] = request.normalizationFieldSource;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationSchemas",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationSchemasResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationSchemasResponse({}));
  }

  /**
   * Retrieves a list of normalization schemas.
   * 
   * @remarks
   * The request parameter JsonConfig is a complex JSON configuration. To help with specific configuration examples, we provide a utility class. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationSchemasRequest
   * @returns ListNormalizationSchemasResponse
   */
  async listNormalizationSchemas(request: $_model.ListNormalizationSchemasRequest): Promise<$_model.ListNormalizationSchemasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationSchemasWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of security domains.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class and configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationSecurityDomainsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNormalizationSecurityDomainsResponse
   */
  async listNormalizationSecurityDomainsWithOptions(request: $_model.ListNormalizationSecurityDomainsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNormalizationSecurityDomainsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNormalizationSecurityDomains",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNormalizationSecurityDomainsResponse>(await this.callApi(params, req, runtime), new $_model.ListNormalizationSecurityDomainsResponse({}));
  }

  /**
   * Retrieves the list of security domains.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class and configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListNormalizationSecurityDomainsRequest
   * @returns ListNormalizationSecurityDomainsResponse
   */
  async listNormalizationSecurityDomains(request: $_model.ListNormalizationSecurityDomainsRequest): Promise<$_model.ListNormalizationSecurityDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNormalizationSecurityDomainsWithOptions(request, runtime);
  }

  /**
   * Queries the list of products.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a supporting utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - ListProductsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductsResponse
   */
  async listProductsWithOptions(tmpReq: $_model.ListProductsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductsResponse> {
    tmpReq.validate();
    let request = new $_model.ListProductsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.productIds)) {
      request.productIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.productIds, "ProductIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.productIdsShrink)) {
      body["ProductIds"] = request.productIdsShrink;
    }

    if (!$dara.isNull(request.productName)) {
      body["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProducts",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListProductsResponse({}));
  }

  /**
   * Queries the list of products.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. We provide a supporting utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListProductsRequest
   * @returns ListProductsResponse
   */
  async listProducts(request: $_model.ListProductsRequest): Promise<$_model.ListProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProductsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of query views.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListQueryViewsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQueryViewsResponse
   */
  async listQueryViewsWithOptions(request: $_model.ListQueryViewsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQueryViewsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.queryViewScene)) {
      body["QueryViewScene"] = request.queryViewScene;
    }

    if (!$dara.isNull(request.queryViewType)) {
      body["QueryViewType"] = request.queryViewType;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQueryViews",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQueryViewsResponse>(await this.callApi(params, req, runtime), new $_model.ListQueryViewsResponse({}));
  }

  /**
   * Retrieves a list of query views.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. We provide a utility class with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListQueryViewsRequest
   * @returns ListQueryViewsResponse
   */
  async listQueryViews(request: $_model.ListQueryViewsRequest): Promise<$_model.ListQueryViewsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQueryViewsWithOptions(request, runtime);
  }

  /**
   * Queries the hit records and condition details of automatic response rules within a specified time period.
   * 
   * @remarks
   * You can filter by alert or event ID, execution mode, and match result. If no logs are found, you cannot determine whether the rule was matched.
   * A match only indicates that the rule conditions were met. Check the handling records or playbook execution records to confirm whether the action was successful.
   * 
   * @param request - ListResponseRuleExecutionLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResponseRuleExecutionLogsResponse
   */
  async listResponseRuleExecutionLogsWithOptions(request: $_model.ListResponseRuleExecutionLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListResponseRuleExecutionLogsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.executionMode)) {
      body["ExecutionMode"] = request.executionMode;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.matchResult)) {
      body["MatchResult"] = request.matchResult;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseRuleId)) {
      body["ResponseRuleId"] = request.responseRuleId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResponseRuleExecutionLogs",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResponseRuleExecutionLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListResponseRuleExecutionLogsResponse({}));
  }

  /**
   * Queries the hit records and condition details of automatic response rules within a specified time period.
   * 
   * @remarks
   * You can filter by alert or event ID, execution mode, and match result. If no logs are found, you cannot determine whether the rule was matched.
   * A match only indicates that the rule conditions were met. Check the handling records or playbook execution records to confirm whether the action was successful.
   * 
   * @param request - ListResponseRuleExecutionLogsRequest
   * @returns ListResponseRuleExecutionLogsResponse
   */
  async listResponseRuleExecutionLogs(request: $_model.ListResponseRuleExecutionLogsRequest): Promise<$_model.ListResponseRuleExecutionLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listResponseRuleExecutionLogsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of fields for automated response rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - ListResponseRuleFieldsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResponseRuleFieldsResponse
   */
  async listResponseRuleFieldsWithOptions(request: $_model.ListResponseRuleFieldsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListResponseRuleFieldsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseTriggerType)) {
      body["ResponseTriggerType"] = request.responseTriggerType;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResponseRuleFields",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResponseRuleFieldsResponse>(await this.callApi(params, req, runtime), new $_model.ListResponseRuleFieldsResponse({}));
  }

  /**
   * Retrieves the list of fields for automated response rules.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - ListResponseRuleFieldsRequest
   * @returns ListResponseRuleFieldsResponse
   */
  async listResponseRuleFields(request: $_model.ListResponseRuleFieldsRequest): Promise<$_model.ListResponseRuleFieldsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listResponseRuleFieldsWithOptions(request, runtime);
  }

  /**
   * Queries automatic response rules by page.
   * 
   * @remarks
   * Notification sending is limited by frequency and time. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - ListResponseRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResponseRulesResponse
   */
  async listResponseRulesWithOptions(request: $_model.ListResponseRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListResponseRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.readOnly)) {
      body["ReadOnly"] = request.readOnly;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseActionType)) {
      body["ResponseActionType"] = request.responseActionType;
    }

    if (!$dara.isNull(request.responseExecutionMode)) {
      body["ResponseExecutionMode"] = request.responseExecutionMode;
    }

    if (!$dara.isNull(request.responseRuleId)) {
      body["ResponseRuleId"] = request.responseRuleId;
    }

    if (!$dara.isNull(request.responseRuleName)) {
      body["ResponseRuleName"] = request.responseRuleName;
    }

    if (!$dara.isNull(request.responseRuleStatus)) {
      body["ResponseRuleStatus"] = request.responseRuleStatus;
    }

    if (!$dara.isNull(request.responseRuleType)) {
      body["ResponseRuleType"] = request.responseRuleType;
    }

    if (!$dara.isNull(request.responseTriggerType)) {
      body["ResponseTriggerType"] = request.responseTriggerType;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResponseRules",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResponseRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListResponseRulesResponse({}));
  }

  /**
   * Queries automatic response rules by page.
   * 
   * @remarks
   * Notification sending is limited by frequency and time. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - ListResponseRulesRequest
   * @returns ListResponseRulesResponse
   */
  async listResponseRules(request: $_model.ListResponseRulesRequest): Promise<$_model.ListResponseRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listResponseRulesWithOptions(request, runtime);
  }

  /**
   * Queries a list of tags.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON Configurations string. We provide a utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagsResponse
   */
  async listTagsWithOptions(request: $_model.ListTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.targetRelation)) {
      body["TargetRelation"] = request.targetRelation;
    }

    if (!$dara.isNull(request.targetType)) {
      body["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.targetUuid)) {
      body["TargetUuid"] = request.targetUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTags",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListTagsResponse({}));
  }

  /**
   * Queries a list of tags.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON Configurations string. We provide a utility class with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListTagsRequest
   * @returns ListTagsResponse
   */
  async listTags(request: $_model.ListTagsRequest): Promise<$_model.ListTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of traffic statistics.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - ListTrafficStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTrafficStatisticsResponse
   */
  async listTrafficStatisticsWithOptions(tmpReq: $_model.ListTrafficStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTrafficStatisticsResponse> {
    tmpReq.validate();
    let request = new $_model.ListTrafficStatisticsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.logUserIds)) {
      request.logUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.logUserIds, "LogUserIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logUserIdsShrink)) {
      body["LogUserIds"] = request.logUserIdsShrink;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.regionTag)) {
      body["RegionTag"] = request.regionTag;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.trafficStatisticPeriod)) {
      body["TrafficStatisticPeriod"] = request.trafficStatisticPeriod;
    }

    if (!$dara.isNull(request.trafficStatisticPeriodType)) {
      body["TrafficStatisticPeriodType"] = request.trafficStatisticPeriodType;
    }

    if (!$dara.isNull(request.trafficStatisticType)) {
      body["TrafficStatisticType"] = request.trafficStatisticType;
    }

    if (!$dara.isNull(request.trafficType)) {
      body["TrafficType"] = request.trafficType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTrafficStatistics",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTrafficStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.ListTrafficStatisticsResponse({}));
  }

  /**
   * Retrieves the list of traffic statistics.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListTrafficStatisticsRequest
   * @returns ListTrafficStatisticsResponse
   */
  async listTrafficStatistics(request: $_model.ListTrafficStatisticsRequest): Promise<$_model.ListTrafficStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTrafficStatisticsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of upgrade items.
   * 
   * @remarks
   * The JsonConfig input parameter is a complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. Refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListUpgradeItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUpgradeItemsResponse
   */
  async listUpgradeItemsWithOptions(request: $_model.ListUpgradeItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUpgradeItemsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUpgradeItems",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUpgradeItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListUpgradeItemsResponse({}));
  }

  /**
   * Retrieves a list of upgrade items.
   * 
   * @remarks
   * The JsonConfig input parameter is a complex JSON configuration. To help you configure it, we provide a utility class with specific configuration examples. Refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ListUpgradeItemsRequest
   * @returns ListUpgradeItemsResponse
   */
  async listUpgradeItems(request: $_model.ListUpgradeItemsRequest): Promise<$_model.ListUpgradeItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUpgradeItemsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of vendors.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param tmpReq - ListVendorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVendorsResponse
   */
  async listVendorsWithOptions(tmpReq: $_model.ListVendorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVendorsResponse> {
    tmpReq.validate();
    let request = new $_model.ListVendorsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.vendorIds)) {
      request.vendorIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vendorIds, "VendorIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorIdsShrink)) {
      body["VendorIds"] = request.vendorIdsShrink;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    if (!$dara.isNull(request.vendorType)) {
      body["VendorType"] = request.vendorType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVendors",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVendorsResponse>(await this.callApi(params, req, runtime), new $_model.ListVendorsResponse({}));
  }

  /**
   * Retrieves a list of vendors.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - ListVendorsRequest
   * @returns ListVendorsResponse
   */
  async listVendors(request: $_model.ListVendorsRequest): Promise<$_model.ListVendorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVendorsWithOptions(request, runtime);
  }

  /**
   * Refreshes a data source.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param request - RefreshDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshDataSourceResponse
   */
  async refreshDataSourceWithOptions(request: $_model.RefreshDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshDataSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceId)) {
      body["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshDataSource",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RefreshDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.RefreshDataSourceResponse({}));
  }

  /**
   * Refreshes a data source.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent outside this time window.
   * 
   * @param request - RefreshDataSourceRequest
   * @returns RefreshDataSourceResponse
   */
  async refreshDataSource(request: $_model.RefreshDataSourceRequest): Promise<$_model.RefreshDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.refreshDataSourceWithOptions(request, runtime);
  }

  /**
   * Resets the log storage for a user.
   * 
   * @param request - ResetDataStorageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetDataStorageResponse
   */
  async resetDataStorageWithOptions(request: $_model.ResetDataStorageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetDataStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetDataStorage",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetDataStorageResponse>(await this.callApi(params, req, runtime), new $_model.ResetDataStorageResponse({}));
  }

  /**
   * Resets the log storage for a user.
   * 
   * @param request - ResetDataStorageRequest
   * @returns ResetDataStorageResponse
   */
  async resetDataStorage(request: $_model.ResetDataStorageRequest): Promise<$_model.ResetDataStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetDataStorageWithOptions(request, runtime);
  }

  /**
   * Resumes the Server-Sent Events (SSE) event stream for a specified security operations agent turn incrementally based on the run cursor.
   * 
   * @remarks
   * Resumes the event stream for a security operations agent conversation turn from a specified cursor.
   * 
   * @param tmpReq - ResumeCopilotTurnStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumeCopilotTurnStreamResponse
   */
  async *resumeCopilotTurnStreamWithSSE(tmpReq: $_model.ResumeCopilotTurnStreamRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ResumeCopilotTurnStreamResponse, any, unknown> {
    tmpReq.validate();
    let request = new $_model.ResumeCopilotTurnStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.cursorByRun)) {
      request.cursorByRunShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.cursorByRun, "CursorByRun", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.cursorByRunShrink)) {
      body["CursorByRun"] = request.cursorByRunShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    if (!$dara.isNull(request.turnId)) {
      body["TurnId"] = request.turnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumeCopilotTurnStream",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.ResumeCopilotTurnStreamResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.ResumeCopilotTurnStreamResponse({}));
      }

    }
  }

  /**
   * Resumes the Server-Sent Events (SSE) event stream for a specified security operations agent turn incrementally based on the run cursor.
   * 
   * @remarks
   * Resumes the event stream for a security operations agent conversation turn from a specified cursor.
   * 
   * @param tmpReq - ResumeCopilotTurnStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumeCopilotTurnStreamResponse
   */
  async resumeCopilotTurnStreamWithOptions(tmpReq: $_model.ResumeCopilotTurnStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResumeCopilotTurnStreamResponse> {
    tmpReq.validate();
    let request = new $_model.ResumeCopilotTurnStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.cursorByRun)) {
      request.cursorByRunShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.cursorByRun, "CursorByRun", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversationId)) {
      body["ConversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.cursorByRunShrink)) {
      body["CursorByRun"] = request.cursorByRunShrink;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.traceId)) {
      body["TraceId"] = request.traceId;
    }

    if (!$dara.isNull(request.turnId)) {
      body["TurnId"] = request.turnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumeCopilotTurnStream",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "string",
    });
    return $dara.cast<$_model.ResumeCopilotTurnStreamResponse>(await this.callApi(params, req, runtime), new $_model.ResumeCopilotTurnStreamResponse({}));
  }

  /**
   * Resumes the Server-Sent Events (SSE) event stream for a specified security operations agent turn incrementally based on the run cursor.
   * 
   * @remarks
   * Resumes the event stream for a security operations agent conversation turn from a specified cursor.
   * 
   * @param request - ResumeCopilotTurnStreamRequest
   * @returns ResumeCopilotTurnStreamResponse
   */
  async resumeCopilotTurnStream(request: $_model.ResumeCopilotTurnStreamRequest): Promise<$_model.ResumeCopilotTurnStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resumeCopilotTurnStreamWithOptions(request, runtime);
  }

  /**
   * Sets the default version of a normalization rule.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - SetDefaultNormalizationRuleVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetDefaultNormalizationRuleVersionResponse
   */
  async setDefaultNormalizationRuleVersionWithOptions(request: $_model.SetDefaultNormalizationRuleVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetDefaultNormalizationRuleVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationRuleVersion)) {
      body["NormalizationRuleVersion"] = request.normalizationRuleVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetDefaultNormalizationRuleVersion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetDefaultNormalizationRuleVersionResponse>(await this.callApi(params, req, runtime), new $_model.SetDefaultNormalizationRuleVersionResponse({}));
  }

  /**
   * Sets the default version of a normalization rule.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - SetDefaultNormalizationRuleVersionRequest
   * @returns SetDefaultNormalizationRuleVersionResponse
   */
  async setDefaultNormalizationRuleVersion(request: $_model.SetDefaultNormalizationRuleVersionRequest): Promise<$_model.SetDefaultNormalizationRuleVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setDefaultNormalizationRuleVersionWithOptions(request, runtime);
  }

  /**
   * Updates an alert.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00, and no notifications are sent outside this time frame.
   * 
   * @param request - UpdateAlertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertResponse
   */
  async updateAlertWithOptions(request: $_model.UpdateAlertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertStatus)) {
      body["AlertStatus"] = request.alertStatus;
    }

    if (!$dara.isNull(request.alertUuid)) {
      body["AlertUuid"] = request.alertUuid;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlert",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertResponse({}));
  }

  /**
   * Updates an alert.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00, and no notifications are sent outside this time frame.
   * 
   * @param request - UpdateAlertRequest
   * @returns UpdateAlertResponse
   */
  async updateAlert(request: $_model.UpdateAlertRequest): Promise<$_model.UpdateAlertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAlertWithOptions(request, runtime);
  }

  /**
   * Updates the auto-dispose configuration.
   * 
   * @remarks
   * The `JsonConfig` parameter is a complex JSON configuration. See the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java) for helper utility classes and configuration examples.
   * 
   * @param request - UpdateAutoDisposeConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAutoDisposeConfigResponse
   */
  async updateAutoDisposeConfigWithOptions(request: $_model.UpdateAutoDisposeConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAutoDisposeConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoDecisionStatus)) {
      body["AutoDecisionStatus"] = request.autoDecisionStatus;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productCode)) {
      body["ProductCode"] = request.productCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAutoDisposeConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAutoDisposeConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAutoDisposeConfigResponse({}));
  }

  /**
   * Updates the auto-dispose configuration.
   * 
   * @remarks
   * The `JsonConfig` parameter is a complex JSON configuration. See the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java) for helper utility classes and configuration examples.
   * 
   * @param request - UpdateAutoDisposeConfigRequest
   * @returns UpdateAutoDisposeConfigResponse
   */
  async updateAutoDisposeConfig(request: $_model.UpdateAutoDisposeConfigRequest): Promise<$_model.UpdateAutoDisposeConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAutoDisposeConfigWithOptions(request, runtime);
  }

  /**
   * Updates an automatic alert analysis record.
   * 
   * @remarks
   * The AutoDecisionEntityList parameter is a JSON-formatted string. A helper class is available to simplify its creation. For an example, see the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateAutoDisposeRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAutoDisposeRecordResponse
   */
  async updateAutoDisposeRecordWithOptions(request: $_model.UpdateAutoDisposeRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAutoDisposeRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoDecisionConclusion)) {
      body["AutoDecisionConclusion"] = request.autoDecisionConclusion;
    }

    if (!$dara.isNull(request.autoDecisionEntityList)) {
      body["AutoDecisionEntityList"] = request.autoDecisionEntityList;
    }

    if (!$dara.isNull(request.autoDecisionResult)) {
      body["AutoDecisionResult"] = request.autoDecisionResult;
    }

    if (!$dara.isNull(request.autoDisposeRecordId)) {
      body["AutoDisposeRecordId"] = request.autoDisposeRecordId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAutoDisposeRecord",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAutoDisposeRecordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAutoDisposeRecordResponse({}));
  }

  /**
   * Updates an automatic alert analysis record.
   * 
   * @remarks
   * The AutoDecisionEntityList parameter is a JSON-formatted string. A helper class is available to simplify its creation. For an example, see the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateAutoDisposeRecordRequest
   * @returns UpdateAutoDisposeRecordResponse
   */
  async updateAutoDisposeRecord(request: $_model.UpdateAutoDisposeRecordRequest): Promise<$_model.UpdateAutoDisposeRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAutoDisposeRecordWithOptions(request, runtime);
  }

  /**
   * Updates a batch data ingestion task.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting tool class that contains configuration examples is provided to help you. For more information, see the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - UpdateDataBatchIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataBatchIngestionResponse
   */
  async updateDataBatchIngestionWithOptions(tmpReq: $_model.UpdateDataBatchIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataBatchIngestionResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataBatchIngestionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataIngestionIds)) {
      request.dataIngestionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataIngestionIds, "DataIngestionIds", "simple");
    }

    if (!$dara.isNull(tmpReq.logUserIds)) {
      request.logUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.logUserIds, "LogUserIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoScanNew)) {
      body["AutoScanNew"] = request.autoScanNew;
    }

    if (!$dara.isNull(request.dataBatchIngestionMode)) {
      body["DataBatchIngestionMode"] = request.dataBatchIngestionMode;
    }

    if (!$dara.isNull(request.dataIngestionIdsShrink)) {
      body["DataIngestionIds"] = request.dataIngestionIdsShrink;
    }

    if (!$dara.isNull(request.dataSourceRecognizeEnabled)) {
      body["DataSourceRecognizeEnabled"] = request.dataSourceRecognizeEnabled;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logUserIdsShrink)) {
      body["LogUserIds"] = request.logUserIdsShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataBatchIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataBatchIngestionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataBatchIngestionResponse({}));
  }

  /**
   * Updates a batch data ingestion task.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting tool class that contains configuration examples is provided to help you. For more information, see the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDataBatchIngestionRequest
   * @returns UpdateDataBatchIngestionResponse
   */
  async updateDataBatchIngestion(request: $_model.UpdateDataBatchIngestionRequest): Promise<$_model.UpdateDataBatchIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataBatchIngestionWithOptions(request, runtime);
  }

  /**
   * Updates a collector.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00 (UTC+8). No notifications are sent outside this time range.
   * 
   * @param request - UpdateDataConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataConnectorResponse
   */
  async updateDataConnectorWithOptions(request: $_model.UpdateDataConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authConfigId)) {
      body["AuthConfigId"] = request.authConfigId;
    }

    if (!$dara.isNull(request.authConfigProduct)) {
      body["AuthConfigProduct"] = request.authConfigProduct;
    }

    if (!$dara.isNull(request.authConfigVendor)) {
      body["AuthConfigVendor"] = request.authConfigVendor;
    }

    if (!$dara.isNull(request.dataConnectorConfig)) {
      body["DataConnectorConfig"] = request.dataConnectorConfig;
    }

    if (!$dara.isNull(request.dataConnectorId)) {
      body["DataConnectorId"] = request.dataConnectorId;
    }

    if (!$dara.isNull(request.dataConnectorStatus)) {
      body["DataConnectorStatus"] = request.dataConnectorStatus;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataConnector",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataConnectorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataConnectorResponse({}));
  }

  /**
   * Updates a collector.
   * 
   * @remarks
   * Notifications are subject to frequency and time restrictions.
   * Each user can receive a maximum of two notifications per day between 08:00 and 20:00 (UTC+8). No notifications are sent outside this time range.
   * 
   * @param request - UpdateDataConnectorRequest
   * @returns UpdateDataConnectorResponse
   */
  async updateDataConnector(request: $_model.UpdateDataConnectorRequest): Promise<$_model.UpdateDataConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataConnectorWithOptions(request, runtime);
  }

  /**
   * Updates the ingestion policy.
   * 
   * @remarks
   * Notification sending is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - UpdateDataIngestionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataIngestionResponse
   */
  async updateDataIngestionWithOptions(request: $_model.UpdateDataIngestionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataIngestionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionId)) {
      body["DataIngestionId"] = request.dataIngestionId;
    }

    if (!$dara.isNull(request.dataIngestionMode)) {
      body["DataIngestionMode"] = request.dataIngestionMode;
    }

    if (!$dara.isNull(request.dataSourceId)) {
      body["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataIngestion",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataIngestionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataIngestionResponse({}));
  }

  /**
   * Updates the ingestion policy.
   * 
   * @remarks
   * Notification sending is subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00, and no notifications are sent at other times.
   * 
   * @param request - UpdateDataIngestionRequest
   * @returns UpdateDataIngestionResponse
   */
  async updateDataIngestion(request: $_model.UpdateDataIngestionRequest): Promise<$_model.UpdateDataIngestionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataIngestionWithOptions(request, runtime);
  }

  /**
   * Updates the data ingestion template.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - UpdateDataIngestionTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataIngestionTemplateResponse
   */
  async updateDataIngestionTemplateWithOptions(request: $_model.UpdateDataIngestionTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataIngestionTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataIngestionStatus)) {
      body["DataIngestionStatus"] = request.dataIngestionStatus;
    }

    if (!$dara.isNull(request.dataIngestionTemplateId)) {
      body["DataIngestionTemplateId"] = request.dataIngestionTemplateId;
    }

    if (!$dara.isNull(request.dataIngestionTemplateName)) {
      body["DataIngestionTemplateName"] = request.dataIngestionTemplateName;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataIngestionTemplate",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataIngestionTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataIngestionTemplateResponse({}));
  }

  /**
   * Updates the data ingestion template.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive a maximum of two notifications per day between 08:00 and 20:00. No notifications are sent at other times.
   * 
   * @param request - UpdateDataIngestionTemplateRequest
   * @returns UpdateDataIngestionTemplateResponse
   */
  async updateDataIngestionTemplate(request: $_model.UpdateDataIngestionTemplateRequest): Promise<$_model.UpdateDataIngestionTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataIngestionTemplateWithOptions(request, runtime);
  }

  /**
   * Updates a dataset.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - UpdateDataSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSetResponse
   */
  async updateDataSetWithOptions(request: $_model.UpdateDataSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetDescription)) {
      body["DataSetDescription"] = request.dataSetDescription;
    }

    if (!$dara.isNull(request.dataSetFileName)) {
      body["DataSetFileName"] = request.dataSetFileName;
    }

    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetName)) {
      body["DataSetName"] = request.dataSetName;
    }

    if (!$dara.isNull(request.dataSetStatus)) {
      body["DataSetStatus"] = request.dataSetStatus;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelistRecognizers)) {
      bodyFlat["IpWhitelistRecognizers"] = request.ipWhitelistRecognizers;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSet",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSetResponse({}));
  }

  /**
   * Updates a dataset.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - UpdateDataSetRequest
   * @returns UpdateDataSetResponse
   */
  async updateDataSet(request: $_model.UpdateDataSetRequest): Promise<$_model.UpdateDataSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSetWithOptions(request, runtime);
  }

  /**
   * Updates dataset records.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00, and no notifications are sent outside this period.
   * 
   * @param request - UpdateDataSetRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSetRecordResponse
   */
  async updateDataSetRecordWithOptions(request: $_model.UpdateDataSetRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSetRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSetFileName)) {
      body["DataSetFileName"] = request.dataSetFileName;
    }

    if (!$dara.isNull(request.dataSetId)) {
      body["DataSetId"] = request.dataSetId;
    }

    if (!$dara.isNull(request.dataSetRecords)) {
      body["DataSetRecords"] = request.dataSetRecords;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSetRecord",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSetRecordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSetRecordResponse({}));
  }

  /**
   * Updates dataset records.
   * 
   * @remarks
   * Notifications are subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00, and no notifications are sent outside this period.
   * 
   * @param request - UpdateDataSetRecordRequest
   * @returns UpdateDataSetRecordResponse
   */
  async updateDataSetRecord(request: $_model.UpdateDataSetRecordRequest): Promise<$_model.UpdateDataSetRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSetRecordWithOptions(request, runtime);
  }

  /**
   * Updates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. A supporting utility class is provided to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSourceResponse
   */
  async updateDataSourceWithOptions(request: $_model.UpdateDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceFrom)) {
      body["DataSourceFrom"] = request.dataSourceFrom;
    }

    if (!$dara.isNull(request.dataSourceId)) {
      body["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.dataSourceName)) {
      body["DataSourceName"] = request.dataSourceName;
    }

    if (!$dara.isNull(request.dataSourceRecognizeEnabled)) {
      body["DataSourceRecognizeEnabled"] = request.dataSourceRecognizeEnabled;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceStores)) {
      bodyFlat["DataSourceStores"] = request.dataSourceStores;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSource",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSourceResponse({}));
  }

  /**
   * Updates a data source.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. A supporting utility class is provided to assist with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDataSourceRequest
   * @returns UpdateDataSourceResponse
   */
  async updateDataSource(request: $_model.UpdateDataSourceRequest): Promise<$_model.UpdateDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSourceWithOptions(request, runtime);
  }

  /**
   * Modifies a data source template.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON configurations. To simplify this, we provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - UpdateDataSourceTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSourceTemplateResponse
   */
  async updateDataSourceTemplateWithOptions(tmpReq: $_model.UpdateDataSourceTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSourceTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataSourceTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.logUserIds)) {
      request.logUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.logUserIds, "LogUserIds", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.dataSourceRecognizeEnabled)) {
      query["DataSourceRecognizeEnabled"] = request.dataSourceRecognizeEnabled;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoScanNew)) {
      body["AutoScanNew"] = request.autoScanNew;
    }

    if (!$dara.isNull(request.dataSourceTemplateId)) {
      body["DataSourceTemplateId"] = request.dataSourceTemplateId;
    }

    if (!$dara.isNull(request.dataSourceTemplateName)) {
      body["DataSourceTemplateName"] = request.dataSourceTemplateName;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectPattern)) {
      body["LogProjectPattern"] = request.logProjectPattern;
    }

    if (!$dara.isNull(request.logRegionIds)) {
      body["LogRegionIds"] = request.logRegionIds;
    }

    if (!$dara.isNull(request.logStorePattern)) {
      body["LogStorePattern"] = request.logStorePattern;
    }

    if (!$dara.isNull(request.logUserIdsShrink)) {
      body["LogUserIds"] = request.logUserIdsShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSourceTemplate",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSourceTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSourceTemplateResponse({}));
  }

  /**
   * Modifies a data source template.
   * 
   * @remarks
   * The JsonConfig request parameter involves highly complex JSON configurations. To simplify this, we provide a supporting utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDataSourceTemplateRequest
   * @returns UpdateDataSourceTemplateResponse
   */
  async updateDataSourceTemplate(request: $_model.UpdateDataSourceTemplateRequest): Promise<$_model.UpdateDataSourceTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSourceTemplateWithOptions(request, runtime);
  }

  /**
   * Updates the log storage region in log management.
   * 
   * @remarks
   * Updates the log storage region or the global switch for multi-account centralized delivery. Submit these two operations separately. Before modifying the global switch, call GetDataStorage and use the returned ConfigurationVersion and TargetProject values. Do not copy the fixed version and account from the examples. The current V2 version does not support the legacy DeliveryStatus global switch. After the update, call GetDataStorage again to obtain the latest configuration.
   * 
   * @param request - UpdateDataStorageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataStorageResponse
   */
  async updateDataStorageWithOptions(request: $_model.UpdateDataStorageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.configurationVersion)) {
      body["ConfigurationVersion"] = request.configurationVersion;
    }

    if (!$dara.isNull(request.dataStorageRegionId)) {
      body["DataStorageRegionId"] = request.dataStorageRegionId;
    }

    if (!$dara.isNull(request.deliveryStatus)) {
      body["DeliveryStatus"] = request.deliveryStatus;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.multiAccountDeliveryEnabled)) {
      body["MultiAccountDeliveryEnabled"] = request.multiAccountDeliveryEnabled;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.targetProject)) {
      body["TargetProject"] = request.targetProject;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataStorage",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataStorageResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataStorageResponse({}));
  }

  /**
   * Updates the log storage region in log management.
   * 
   * @remarks
   * Updates the log storage region or the global switch for multi-account centralized delivery. Submit these two operations separately. Before modifying the global switch, call GetDataStorage and use the returned ConfigurationVersion and TargetProject values. Do not copy the fixed version and account from the examples. The current V2 version does not support the legacy DeliveryStatus global switch. After the update, call GetDataStorage again to obtain the latest configuration.
   * 
   * @param request - UpdateDataStorageRequest
   * @returns UpdateDataStorageResponse
   */
  async updateDataStorage(request: $_model.UpdateDataStorageRequest): Promise<$_model.UpdateDataStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataStorageWithOptions(request, runtime);
  }

  /**
   * Modifies the log delivery status.
   * 
   * @remarks
   * Before you call this operation, make sure that the Cloud Security Center (Cloud SIEM) data storage service is activated for your account and the data storage order has not expired. You can call the GetDataStorage operation to check the status of the data storage order.
   * 
   * @param tmpReq - UpdateDataStorageDeliveryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataStorageDeliveryResponse
   */
  async updateDataStorageDeliveryWithOptions(tmpReq: $_model.UpdateDataStorageDeliveryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataStorageDeliveryResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataStorageDeliveryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.selectedAccountIds)) {
      request.selectedAccountIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.selectedAccountIds, "SelectedAccountIds", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoIncludeNewAccounts)) {
      body["AutoIncludeNewAccounts"] = request.autoIncludeNewAccounts;
    }

    if (!$dara.isNull(request.configurationVersion)) {
      body["ConfigurationVersion"] = request.configurationVersion;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logCode)) {
      body["LogCode"] = request.logCode;
    }

    if (!$dara.isNull(request.logDeliveryStatus)) {
      body["LogDeliveryStatus"] = request.logDeliveryStatus;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.selectedAccountIdsShrink)) {
      body["SelectedAccountIds"] = request.selectedAccountIdsShrink;
    }

    if (!$dara.isNull(request.subUserId)) {
      body["SubUserId"] = request.subUserId;
    }

    if (!$dara.isNull(request.targetProject)) {
      body["TargetProject"] = request.targetProject;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataStorageDelivery",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataStorageDeliveryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataStorageDeliveryResponse({}));
  }

  /**
   * Modifies the log delivery status.
   * 
   * @remarks
   * Before you call this operation, make sure that the Cloud Security Center (Cloud SIEM) data storage service is activated for your account and the data storage order has not expired. You can call the GetDataStorage operation to check the status of the data storage order.
   * 
   * @param request - UpdateDataStorageDeliveryRequest
   * @returns UpdateDataStorageDeliveryResponse
   */
  async updateDataStorageDelivery(request: $_model.UpdateDataStorageDeliveryRequest): Promise<$_model.UpdateDataStorageDeliveryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataStorageDeliveryWithOptions(request, runtime);
  }

  /**
   * Modifies the storage duration of logs.
   * 
   * @param request - UpdateDataStorageTtlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataStorageTtlResponse
   */
  async updateDataStorageTtlWithOptions(request: $_model.UpdateDataStorageTtlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataStorageTtlResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logStoreColdTtl)) {
      body["LogStoreColdTtl"] = request.logStoreColdTtl;
    }

    if (!$dara.isNull(request.logStoreHotTtl)) {
      body["LogStoreHotTtl"] = request.logStoreHotTtl;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logStoreTtl)) {
      body["LogStoreTtl"] = request.logStoreTtl;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataStorageTtl",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataStorageTtlResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataStorageTtlResponse({}));
  }

  /**
   * Modifies the storage duration of logs.
   * 
   * @param request - UpdateDataStorageTtlRequest
   * @returns UpdateDataStorageTtlResponse
   */
  async updateDataStorageTtl(request: $_model.UpdateDataStorageTtlRequest): Promise<$_model.UpdateDataStorageTtlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataStorageTtlWithOptions(request, runtime);
  }

  /**
   * Updates a detection rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDetectionRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDetectionRuleResponse
   */
  async updateDetectionRuleWithOptions(request: $_model.UpdateDetectionRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDetectionRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertAttCk)) {
      body["AlertAttCk"] = request.alertAttCk;
    }

    if (!$dara.isNull(request.alertAttCkMapping)) {
      body["AlertAttCkMapping"] = request.alertAttCkMapping;
    }

    if (!$dara.isNull(request.alertDescription)) {
      body["AlertDescription"] = request.alertDescription;
    }

    if (!$dara.isNull(request.alertLevel)) {
      body["AlertLevel"] = request.alertLevel;
    }

    if (!$dara.isNull(request.alertLevelMapping)) {
      body["AlertLevelMapping"] = request.alertLevelMapping;
    }

    if (!$dara.isNull(request.alertName)) {
      body["AlertName"] = request.alertName;
    }

    if (!$dara.isNull(request.alertSchemaId)) {
      body["AlertSchemaId"] = request.alertSchemaId;
    }

    if (!$dara.isNull(request.alertTacticId)) {
      body["AlertTacticId"] = request.alertTacticId;
    }

    if (!$dara.isNull(request.alertThresholdCount)) {
      body["AlertThresholdCount"] = request.alertThresholdCount;
    }

    if (!$dara.isNull(request.alertThresholdGroup)) {
      body["AlertThresholdGroup"] = request.alertThresholdGroup;
    }

    if (!$dara.isNull(request.alertThresholdPeriod)) {
      body["AlertThresholdPeriod"] = request.alertThresholdPeriod;
    }

    if (!$dara.isNull(request.alertType)) {
      body["AlertType"] = request.alertType;
    }

    if (!$dara.isNull(request.alertTypeMapping)) {
      body["AlertTypeMapping"] = request.alertTypeMapping;
    }

    if (!$dara.isNull(request.detectionExpressionContent)) {
      body["DetectionExpressionContent"] = request.detectionExpressionContent;
    }

    if (!$dara.isNull(request.detectionExpressionType)) {
      body["DetectionExpressionType"] = request.detectionExpressionType;
    }

    if (!$dara.isNull(request.detectionRuleDescription)) {
      body["DetectionRuleDescription"] = request.detectionRuleDescription;
    }

    if (!$dara.isNull(request.detectionRuleId)) {
      body["DetectionRuleId"] = request.detectionRuleId;
    }

    if (!$dara.isNull(request.detectionRuleName)) {
      body["DetectionRuleName"] = request.detectionRuleName;
    }

    if (!$dara.isNull(request.detectionRuleStatus)) {
      body["DetectionRuleStatus"] = request.detectionRuleStatus;
    }

    if (!$dara.isNull(request.detectionRuleTemplateId)) {
      body["DetectionRuleTemplateId"] = request.detectionRuleTemplateId;
    }

    if (!$dara.isNull(request.detectionRuleTemplateVersion)) {
      body["DetectionRuleTemplateVersion"] = request.detectionRuleTemplateVersion;
    }

    if (!$dara.isNull(request.detectionRuleType)) {
      body["DetectionRuleType"] = request.detectionRuleType;
    }

    if (!$dara.isNull(request.entityMappings)) {
      body["EntityMappings"] = request.entityMappings;
    }

    if (!$dara.isNull(request.incidentAggregationExpression)) {
      body["IncidentAggregationExpression"] = request.incidentAggregationExpression;
    }

    if (!$dara.isNull(request.incidentAggregationType)) {
      body["IncidentAggregationType"] = request.incidentAggregationType;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logCategoryId)) {
      body["LogCategoryId"] = request.logCategoryId;
    }

    if (!$dara.isNull(request.logSchemaId)) {
      body["LogSchemaId"] = request.logSchemaId;
    }

    if (!$dara.isNull(request.playbookParameters)) {
      body["PlaybookParameters"] = request.playbookParameters;
    }

    if (!$dara.isNull(request.playbookUuid)) {
      body["PlaybookUuid"] = request.playbookUuid;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.scheduleBeginTime)) {
      body["ScheduleBeginTime"] = request.scheduleBeginTime;
    }

    if (!$dara.isNull(request.scheduleExpression)) {
      body["ScheduleExpression"] = request.scheduleExpression;
    }

    if (!$dara.isNull(request.scheduleMaxRetries)) {
      body["ScheduleMaxRetries"] = request.scheduleMaxRetries;
    }

    if (!$dara.isNull(request.scheduleMaxTimeout)) {
      body["ScheduleMaxTimeout"] = request.scheduleMaxTimeout;
    }

    if (!$dara.isNull(request.scheduleType)) {
      body["ScheduleType"] = request.scheduleType;
    }

    if (!$dara.isNull(request.scheduleWindow)) {
      body["ScheduleWindow"] = request.scheduleWindow;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDetectionRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDetectionRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDetectionRuleResponse({}));
  }

  /**
   * Updates a detection rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. We provide a utility class to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateDetectionRuleRequest
   * @returns UpdateDetectionRuleResponse
   */
  async updateDetectionRule(request: $_model.UpdateDetectionRuleRequest): Promise<$_model.UpdateDetectionRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDetectionRuleWithOptions(request, runtime);
  }

  /**
   * Updates the global configuration of the current account by configuration item name.
   * 
   * @remarks
   * When updating the observability configuration, first call GetGlobalConfig to retrieve the original values and retain the fields that do not require modification. You cannot change a configured storage region by using this operation. After the update, query the configuration again to verify the changes.
   * 
   * @param request - UpdateGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGlobalConfigResponse
   */
  async updateGlobalConfigWithOptions(request: $_model.UpdateGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGlobalConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.globalConfigName)) {
      body["GlobalConfigName"] = request.globalConfigName;
    }

    if (!$dara.isNull(request.globalConfigValue)) {
      body["GlobalConfigValue"] = request.globalConfigValue;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGlobalConfig",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGlobalConfigResponse({}));
  }

  /**
   * Updates the global configuration of the current account by configuration item name.
   * 
   * @remarks
   * When updating the observability configuration, first call GetGlobalConfig to retrieve the original values and retain the fields that do not require modification. You cannot change a configured storage region by using this operation. After the update, query the configuration again to verify the changes.
   * 
   * @param request - UpdateGlobalConfigRequest
   * @returns UpdateGlobalConfigResponse
   */
  async updateGlobalConfig(request: $_model.UpdateGlobalConfigRequest): Promise<$_model.UpdateGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Updates a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter contains complex JSON configurations. We provide a utility class to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param tmpReq - UpdateNormalizationRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNormalizationRuleResponse
   */
  async updateNormalizationRuleWithOptions(tmpReq: $_model.UpdateNormalizationRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNormalizationRuleResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateNormalizationRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.normalizationRuleIds)) {
      request.normalizationRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.normalizationRuleIds, "NormalizationRuleIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extendContentPacked)) {
      body["ExtendContentPacked"] = request.extendContentPacked;
    }

    if (!$dara.isNull(request.extendFieldStoreMode)) {
      body["ExtendFieldStoreMode"] = request.extendFieldStoreMode;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationRuleDescription)) {
      body["NormalizationRuleDescription"] = request.normalizationRuleDescription;
    }

    if (!$dara.isNull(request.normalizationRuleExpression)) {
      body["NormalizationRuleExpression"] = request.normalizationRuleExpression;
    }

    if (!$dara.isNull(request.normalizationRuleFormat)) {
      body["NormalizationRuleFormat"] = request.normalizationRuleFormat;
    }

    if (!$dara.isNull(request.normalizationRuleId)) {
      body["NormalizationRuleId"] = request.normalizationRuleId;
    }

    if (!$dara.isNull(request.normalizationRuleIdsShrink)) {
      body["NormalizationRuleIds"] = request.normalizationRuleIdsShrink;
    }

    if (!$dara.isNull(request.normalizationRuleMode)) {
      body["NormalizationRuleMode"] = request.normalizationRuleMode;
    }

    if (!$dara.isNull(request.normalizationRuleName)) {
      body["NormalizationRuleName"] = request.normalizationRuleName;
    }

    if (!$dara.isNull(request.normalizationRuleType)) {
      body["NormalizationRuleType"] = request.normalizationRuleType;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSecurityDomainId)) {
      body["NormalizationSecurityDomainId"] = request.normalizationSecurityDomainId;
    }

    if (!$dara.isNull(request.orderField)) {
      body["OrderField"] = request.orderField;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNormalizationRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNormalizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNormalizationRuleResponse({}));
  }

  /**
   * Updates a normalization rule.
   * 
   * @remarks
   * The JsonConfig request parameter contains complex JSON configurations. We provide a utility class to help with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateNormalizationRuleRequest
   * @returns UpdateNormalizationRuleResponse
   */
  async updateNormalizationRule(request: $_model.UpdateNormalizationRuleRequest): Promise<$_model.UpdateNormalizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNormalizationRuleWithOptions(request, runtime);
  }

  /**
   * Updates a normalization schema.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateNormalizationSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNormalizationSchemaResponse
   */
  async updateNormalizationSchemaWithOptions(request: $_model.UpdateNormalizationSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNormalizationSchemaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.normalizationFields)) {
      body["NormalizationFields"] = request.normalizationFields;
    }

    if (!$dara.isNull(request.normalizationSchemaDescription)) {
      body["NormalizationSchemaDescription"] = request.normalizationSchemaDescription;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.normalizationSchemaName)) {
      body["NormalizationSchemaName"] = request.normalizationSchemaName;
    }

    if (!$dara.isNull(request.normalizationSchemaType)) {
      body["NormalizationSchemaType"] = request.normalizationSchemaType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNormalizationSchema",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNormalizationSchemaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNormalizationSchemaResponse({}));
  }

  /**
   * Updates a normalization schema.
   * 
   * @remarks
   * The input parameter JsonConfig is a complex JSON configuration. A utility class is provided to help with specific configuration examples. For more information, refer to [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateNormalizationSchemaRequest
   * @returns UpdateNormalizationSchemaResponse
   */
  async updateNormalizationSchema(request: $_model.UpdateNormalizationSchemaRequest): Promise<$_model.UpdateNormalizationSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNormalizationSchemaWithOptions(request, runtime);
  }

  /**
   * Updates a product.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. To help with specific configuration examples, we provide a utility class. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateProductRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProductResponse
   */
  async updateProductWithOptions(request: $_model.UpdateProductRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.productName)) {
      body["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProduct",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProductResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProductResponse({}));
  }

  /**
   * Updates a product.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. To help with specific configuration examples, we provide a utility class. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateProductRequest
   * @returns UpdateProductResponse
   */
  async updateProduct(request: $_model.UpdateProductRequest): Promise<$_model.UpdateProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProductWithOptions(request, runtime);
  }

  /**
   * Updates an automated response rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting utility class with specific configuration examples is provided to help you configure it. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateResponseRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResponseRuleResponse
   */
  async updateResponseRuleWithOptions(request: $_model.UpdateResponseRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResponseRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseActionConfig)) {
      body["ResponseActionConfig"] = request.responseActionConfig;
    }

    if (!$dara.isNull(request.responseActionType)) {
      body["ResponseActionType"] = request.responseActionType;
    }

    if (!$dara.isNull(request.responseExecutionCondition)) {
      body["ResponseExecutionCondition"] = request.responseExecutionCondition;
    }

    if (!$dara.isNull(request.responseExecutionMode)) {
      body["ResponseExecutionMode"] = request.responseExecutionMode;
    }

    if (!$dara.isNull(request.responseRuleId)) {
      body["ResponseRuleId"] = request.responseRuleId;
    }

    if (!$dara.isNull(request.responseRuleName)) {
      body["ResponseRuleName"] = request.responseRuleName;
    }

    if (!$dara.isNull(request.responseRulePriority)) {
      body["ResponseRulePriority"] = request.responseRulePriority;
    }

    if (!$dara.isNull(request.responseRuleRemark)) {
      body["ResponseRuleRemark"] = request.responseRuleRemark;
    }

    if (!$dara.isNull(request.responseRuleStatus)) {
      body["ResponseRuleStatus"] = request.responseRuleStatus;
    }

    if (!$dara.isNull(request.responseTriggerType)) {
      body["ResponseTriggerType"] = request.responseTriggerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResponseRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResponseRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResponseRuleResponse({}));
  }

  /**
   * Updates an automated response rule.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. A supporting utility class with specific configuration examples is provided to help you configure it. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - UpdateResponseRuleRequest
   * @returns UpdateResponseRuleResponse
   */
  async updateResponseRule(request: $_model.UpdateResponseRuleRequest): Promise<$_model.UpdateResponseRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateResponseRuleWithOptions(request, runtime);
  }

  /**
   * Updates the custom tags and remarks for a specified alert, incident, or entity.
   * 
   * @remarks
   * Pass the complete list of tags to be retained after the update. Failing to provide tags or passing an empty list may clear existing custom tags. When updating entity tags, you must also specify the associated incident through TargetRelation.
   * 
   * @param tmpReq - UpdateTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTagsResponse
   */
  async updateTagsWithOptions(tmpReq: $_model.UpdateTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTagsResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateTagsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "Tags", "simple");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remark)) {
      body["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      body["Tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.targetRelation)) {
      body["TargetRelation"] = request.targetRelation;
    }

    if (!$dara.isNull(request.targetType)) {
      body["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.targetUuid)) {
      body["TargetUuid"] = request.targetUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTags",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTagsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTagsResponse({}));
  }

  /**
   * Updates the custom tags and remarks for a specified alert, incident, or entity.
   * 
   * @remarks
   * Pass the complete list of tags to be retained after the update. Failing to provide tags or passing an empty list may clear existing custom tags. When updating entity tags, you must also specify the associated incident through TargetRelation.
   * 
   * @param request - UpdateTagsRequest
   * @returns UpdateTagsResponse
   */
  async updateTags(request: $_model.UpdateTagsRequest): Promise<$_model.UpdateTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateTagsWithOptions(request, runtime);
  }

  /**
   * Updates a vendor.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - UpdateVendorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVendorResponse
   */
  async updateVendorWithOptions(request: $_model.UpdateVendorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVendorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    if (!$dara.isNull(request.vendorName)) {
      body["VendorName"] = request.vendorName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVendor",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVendorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVendorResponse({}));
  }

  /**
   * Updates a vendor.
   * 
   * @remarks
   * Notification delivery is subject to frequency and time limits. Each user can receive up to two notifications per day between 08:00 and 20:00. No notifications are sent outside this time frame.
   * 
   * @param request - UpdateVendorRequest
   * @returns UpdateVendorResponse
   */
  async updateVendor(request: $_model.UpdateVendorRequest): Promise<$_model.UpdateVendorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVendorWithOptions(request, runtime);
  }

  /**
   * Validates the log storage.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To simplify this, we provide a utility class to assist with specific configuration examples. For more information, refer to the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ValidateLogStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateLogStoreResponse
   */
  async validateLogStoreWithOptions(request: $_model.ValidateLogStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateLogStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logProjectName)) {
      body["LogProjectName"] = request.logProjectName;
    }

    if (!$dara.isNull(request.logRegionId)) {
      body["LogRegionId"] = request.logRegionId;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.logUserId)) {
      body["LogUserId"] = request.logUserId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateLogStore",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateLogStoreResponse>(await this.callApi(params, req, runtime), new $_model.ValidateLogStoreResponse({}));
  }

  /**
   * Validates the log storage.
   * 
   * @remarks
   * The JsonConfig request parameter is a complex JSON configuration. To simplify this, we provide a utility class to assist with specific configuration examples. For more information, refer to the [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ValidateLogStoreRequest
   * @returns ValidateLogStoreResponse
   */
  async validateLogStore(request: $_model.ValidateLogStoreRequest): Promise<$_model.ValidateLogStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validateLogStoreWithOptions(request, runtime);
  }

  /**
   * Validates normalization rules.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. To simplify the configuration process, a supporting utility class is provided with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ValidateNormalizationRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateNormalizationRuleResponse
   */
  async validateNormalizationRuleWithOptions(request: $_model.ValidateNormalizationRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateNormalizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.data)) {
      body["Data"] = request.data;
    }

    if (!$dara.isNull(request.extendFieldStoreMode)) {
      body["ExtendFieldStoreMode"] = request.extendFieldStoreMode;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.logSample)) {
      body["LogSample"] = request.logSample;
    }

    if (!$dara.isNull(request.normalizationCategoryId)) {
      body["NormalizationCategoryId"] = request.normalizationCategoryId;
    }

    if (!$dara.isNull(request.normalizationRuleExpression)) {
      body["NormalizationRuleExpression"] = request.normalizationRuleExpression;
    }

    if (!$dara.isNull(request.normalizationRuleMode)) {
      body["NormalizationRuleMode"] = request.normalizationRuleMode;
    }

    if (!$dara.isNull(request.normalizationSchemaId)) {
      body["NormalizationSchemaId"] = request.normalizationSchemaId;
    }

    if (!$dara.isNull(request.productId)) {
      body["ProductId"] = request.productId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.vendorId)) {
      body["VendorId"] = request.vendorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateNormalizationRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateNormalizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.ValidateNormalizationRuleResponse({}));
  }

  /**
   * Validates normalization rules.
   * 
   * @remarks
   * The JsonConfig request parameter involves complex JSON configurations. To simplify the configuration process, a supporting utility class is provided with specific configuration examples. For more information, see [Demo](https://github.com/aliyun/cloud-siem-client/blob/master/src/main/java/com/aliyun/security/cloudsiem/client/sample/JobBuilderSample.java).
   * 
   * @param request - ValidateNormalizationRuleRequest
   * @returns ValidateNormalizationRuleResponse
   */
  async validateNormalizationRule(request: $_model.ValidateNormalizationRuleRequest): Promise<$_model.ValidateNormalizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validateNormalizationRuleWithOptions(request, runtime);
  }

  /**
   * Simulates an automatic response rule by using samples to check whether each sample matches.
   * 
   * @remarks
   * You can simulate a new rule or temporarily adjust a saved rule. Simulation does not save the rule or execute actions.
   * When you simulate by source ID, only the current snapshot is read. Therefore, the result for event update rules is UNKNOWN. To query historical match records, call ListResponseRuleExecutionLogs.
   * 
   * @param request - ValidateResponseRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateResponseRuleResponse
   */
  async validateResponseRuleWithOptions(request: $_model.ValidateResponseRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateResponseRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.inputMode)) {
      body["InputMode"] = request.inputMode;
    }

    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.responseActionConfig)) {
      body["ResponseActionConfig"] = request.responseActionConfig;
    }

    if (!$dara.isNull(request.responseActionType)) {
      body["ResponseActionType"] = request.responseActionType;
    }

    if (!$dara.isNull(request.responseExecutionCondition)) {
      body["ResponseExecutionCondition"] = request.responseExecutionCondition;
    }

    if (!$dara.isNull(request.responseExecutionMode)) {
      body["ResponseExecutionMode"] = request.responseExecutionMode;
    }

    if (!$dara.isNull(request.responseRuleId)) {
      body["ResponseRuleId"] = request.responseRuleId;
    }

    if (!$dara.isNull(request.responseTriggerType)) {
      body["ResponseTriggerType"] = request.responseTriggerType;
    }

    if (!$dara.isNull(request.returnSamples)) {
      body["ReturnSamples"] = request.returnSamples;
    }

    if (!$dara.isNull(request.roleFor)) {
      body["RoleFor"] = request.roleFor;
    }

    if (!$dara.isNull(request.roleType)) {
      body["RoleType"] = request.roleType;
    }

    if (!$dara.isNull(request.samplesJson)) {
      body["SamplesJson"] = request.samplesJson;
    }

    if (!$dara.isNull(request.sourceIdsJson)) {
      body["SourceIdsJson"] = request.sourceIdsJson;
    }

    if (!$dara.isNull(request.sourceType)) {
      body["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateResponseRule",
      version: "2024-12-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateResponseRuleResponse>(await this.callApi(params, req, runtime), new $_model.ValidateResponseRuleResponse({}));
  }

  /**
   * Simulates an automatic response rule by using samples to check whether each sample matches.
   * 
   * @remarks
   * You can simulate a new rule or temporarily adjust a saved rule. Simulation does not save the rule or execute actions.
   * When you simulate by source ID, only the current snapshot is read. Therefore, the result for event update rules is UNKNOWN. To query historical match records, call ListResponseRuleExecutionLogs.
   * 
   * @param request - ValidateResponseRuleRequest
   * @returns ValidateResponseRuleResponse
   */
  async validateResponseRule(request: $_model.ValidateResponseRuleRequest): Promise<$_model.ValidateResponseRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validateResponseRuleWithOptions(request, runtime);
  }

}
