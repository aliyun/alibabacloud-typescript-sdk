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
    this._productId = "AgentLoop";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("agentloop", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds an audit transformation object to the list.
   * 
   * @remarks
   * ## Request description
   * - PUT /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} contains only three required path parameters. It does not include a JSON request body or query parameters.
   * - Isolation is based on the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - If type is set to gateway, only configJson.audit_enabled_gateway_instances is modified. If type is set to trace, only configJson.audit_enabled_trace_apps is modified. Other fields in the configuration are retained.
   * - Each list can contain up to 100 different objects. The total number of UTF-8 bytes for all IDs after normalization cannot exceed 8,192. If the list limit is exceeded after the addition, a 400 InvalidParameter.Config error is returned. These limits are verified by the backend.
   * - An HTTP 204 response with no response body indicates that the member is already in the selected state. The configuration is written upon the first addition. Repeated additions also return 204 without duplicate writes.
   * - The addition only modifies the list membership and does not indicate the synchronous start of a transformation task. The coordinator subsequently processes task changes asynchronously. A 204 response does not mean that the task has started or is running normally.
   * - The error response is an ErrorResponse object containing requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through as-is from the backend.
   * 
   * @param request - AddAuditConversionSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddAuditConversionSourceResponse
   */
  async addAuditConversionSourceWithOptions(agentSpace: string, type: string, instanceID: string, request: $_model.AddAuditConversionSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddAuditConversionSourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "AddAuditConversionSource",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/audit/sources/${$dara.URL.percentEncode(type)}/${$dara.URL.percentEncode(instanceID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AddAuditConversionSourceResponse>(await this.callApi(params, req, runtime), new $_model.AddAuditConversionSourceResponse({}));
  }

  /**
   * Adds an audit transformation object to the list.
   * 
   * @remarks
   * ## Request description
   * - PUT /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} contains only three required path parameters. It does not include a JSON request body or query parameters.
   * - Isolation is based on the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - If type is set to gateway, only configJson.audit_enabled_gateway_instances is modified. If type is set to trace, only configJson.audit_enabled_trace_apps is modified. Other fields in the configuration are retained.
   * - Each list can contain up to 100 different objects. The total number of UTF-8 bytes for all IDs after normalization cannot exceed 8,192. If the list limit is exceeded after the addition, a 400 InvalidParameter.Config error is returned. These limits are verified by the backend.
   * - An HTTP 204 response with no response body indicates that the member is already in the selected state. The configuration is written upon the first addition. Repeated additions also return 204 without duplicate writes.
   * - The addition only modifies the list membership and does not indicate the synchronous start of a transformation task. The coordinator subsequently processes task changes asynchronously. A 204 response does not mean that the task has started or is running normally.
   * - The error response is an ErrorResponse object containing requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through as-is from the backend.
   * 
   * @param request - AddAuditConversionSourceRequest
   * @returns AddAuditConversionSourceResponse
   */
  async addAuditConversionSource(agentSpace: string, type: string, instanceID: string, request: $_model.AddAuditConversionSourceRequest): Promise<$_model.AddAuditConversionSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addAuditConversionSourceWithOptions(agentSpace, type, instanceID, request, headers, runtime);
  }

  /**
   * Appends structured data rows to a specified dataset without requiring the client to construct SQL statements.
   * 
   * @param request - AddDatasetDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDatasetDataResponse
   */
  async addDatasetDataWithOptions(agentSpace: string, datasetName: string, request: $_model.AddDatasetDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddDatasetDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataArray)) {
      body["dataArray"] = request.dataArray;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDatasetData",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}/rows`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDatasetDataResponse>(await this.callApi(params, req, runtime), new $_model.AddDatasetDataResponse({}));
  }

  /**
   * Appends structured data rows to a specified dataset without requiring the client to construct SQL statements.
   * 
   * @param request - AddDatasetDataRequest
   * @returns AddDatasetDataResponse
   */
  async addDatasetData(agentSpace: string, datasetName: string, request: $_model.AddDatasetDataRequest): Promise<$_model.AddDatasetDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addDatasetDataWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Cancels a pipeline run.
   * 
   * @param request - CancelPipelineRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelPipelineRunResponse
   */
  async cancelPipelineRunWithOptions(agentSpace: string, pipelineName: string, runId: string, request: $_model.CancelPipelineRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CancelPipelineRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelPipelineRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/runs/${$dara.URL.percentEncode(runId)}/cancel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelPipelineRunResponse>(await this.callApi(params, req, runtime), new $_model.CancelPipelineRunResponse({}));
  }

  /**
   * Cancels a pipeline run.
   * 
   * @param request - CancelPipelineRunRequest
   * @returns CancelPipelineRunResponse
   */
  async cancelPipelineRun(agentSpace: string, pipelineName: string, runId: string, request: $_model.CancelPipelineRunRequest): Promise<$_model.CancelPipelineRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cancelPipelineRunWithOptions(agentSpace, pipelineName, runId, request, headers, runtime);
  }

  /**
   * Creates an AgentSpace.
   * 
   * @param request - CreateAgentSpaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentSpaceResponse
   */
  async createAgentSpaceWithOptions(request: $_model.CreateAgentSpaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentSpaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      body["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.cmsWorkspace)) {
      body["cmsWorkspace"] = request.cmsWorkspace;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.mseNamespaceId)) {
      body["mseNamespaceId"] = request.mseNamespaceId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.trajectoryEmbeddingEnabled)) {
      body["trajectoryEmbeddingEnabled"] = request.trajectoryEmbeddingEnabled;
    }

    if (!$dara.isNull(request.trajectoryStoreEnabled)) {
      body["trajectoryStoreEnabled"] = request.trajectoryStoreEnabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentSpace",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentSpaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentSpaceResponse({}));
  }

  /**
   * Creates an AgentSpace.
   * 
   * @param request - CreateAgentSpaceRequest
   * @returns CreateAgentSpaceResponse
   */
  async createAgentSpace(request: $_model.CreateAgentSpaceRequest): Promise<$_model.CreateAgentSpaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentSpaceWithOptions(request, headers, runtime);
  }

  /**
   * Sends a message to a Loopie session and receives responses through Server-Sent Events (SSE).
   * 
   * @remarks
   * Before calling this operation, initialize `agentloop_bot` by using `CreateLoopieAgent` and call `CreateLoopieThread` to obtain the `threadId`. Use `action=create` for both the first question and follow-up questions. Read SSE events one by one, parse the JSON in `data`, and concatenate the text fragments in `messages[].contents[]` in order. Failures before the stream starts are returned as HTTP error responses. After the stream starts, you must handle `error` events.
   * Sending concurrent `create` requests in the same session aborts the previous generation. Disconnecting does not actively stop the conversation. To reconnect, set the action to `reconnect`. To stop, set the action to `stop`.
   * 
   * @param request - CreateChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateChatResponse
   */
  async *createChatWithSSE(request: $_model.CreateChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.CreateChatResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.threadId)) {
      body["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateChat",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/chat`,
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
        yield $dara.cast<$_model.CreateChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.CreateChatResponse({}));
      }

    }
  }

  /**
   * Sends a message to a Loopie session and receives responses through Server-Sent Events (SSE).
   * 
   * @remarks
   * Before calling this operation, initialize `agentloop_bot` by using `CreateLoopieAgent` and call `CreateLoopieThread` to obtain the `threadId`. Use `action=create` for both the first question and follow-up questions. Read SSE events one by one, parse the JSON in `data`, and concatenate the text fragments in `messages[].contents[]` in order. Failures before the stream starts are returned as HTTP error responses. After the stream starts, you must handle `error` events.
   * Sending concurrent `create` requests in the same session aborts the previous generation. Disconnecting does not actively stop the conversation. To reconnect, set the action to `reconnect`. To stop, set the action to `stop`.
   * 
   * @param request - CreateChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateChatResponse
   */
  async createChatWithOptions(request: $_model.CreateChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.threadId)) {
      body["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateChat",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/chat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateChatResponse({}));
  }

  /**
   * Sends a message to a Loopie session and receives responses through Server-Sent Events (SSE).
   * 
   * @remarks
   * Before calling this operation, initialize `agentloop_bot` by using `CreateLoopieAgent` and call `CreateLoopieThread` to obtain the `threadId`. Use `action=create` for both the first question and follow-up questions. Read SSE events one by one, parse the JSON in `data`, and concatenate the text fragments in `messages[].contents[]` in order. Failures before the stream starts are returned as HTTP error responses. After the stream starts, you must handle `error` events.
   * Sending concurrent `create` requests in the same session aborts the previous generation. Disconnecting does not actively stop the conversation. To reconnect, set the action to `reconnect`. To stop, set the action to `stop`.
   * 
   * @param request - CreateChatRequest
   * @returns CreateChatResponse
   */
  async createChat(request: $_model.CreateChatRequest): Promise<$_model.CreateChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createChatWithOptions(request, headers, runtime);
  }

  /**
   * Creates a context store.
   * 
   * @param request - CreateContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContextStoreResponse
   */
  async createContextStoreWithOptions(agentSpace: string, request: $_model.CreateContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContextStoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.contextStoreName)) {
      body["contextStoreName"] = request.contextStoreName;
    }

    if (!$dara.isNull(request.contextType)) {
      body["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContextStore",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateContextStoreResponse({}));
  }

  /**
   * Creates a context store.
   * 
   * @param request - CreateContextStoreRequest
   * @returns CreateContextStoreResponse
   */
  async createContextStore(agentSpace: string, request: $_model.CreateContextStoreRequest): Promise<$_model.CreateContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContextStoreWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates an API key.
   * 
   * @param request - CreateContextStoreAPIKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContextStoreAPIKeyResponse
   */
  async createContextStoreAPIKeyWithOptions(agentSpace: string, contextStoreName: string, request: $_model.CreateContextStoreAPIKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContextStoreAPIKeyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContextStoreAPIKey",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContextStoreAPIKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateContextStoreAPIKeyResponse({}));
  }

  /**
   * Creates an API key.
   * 
   * @param request - CreateContextStoreAPIKeyRequest
   * @returns CreateContextStoreAPIKeyResponse
   */
  async createContextStoreAPIKey(agentSpace: string, contextStoreName: string, request: $_model.CreateContextStoreAPIKeyRequest): Promise<$_model.CreateContextStoreAPIKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContextStoreAPIKeyWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Creates a dataset and its field structure in a specified AgentSpace.
   * 
   * @param request - CreateDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDatasetResponse
   */
  async createDatasetWithOptions(agentSpace: string, request: $_model.CreateDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDatasetResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetName)) {
      body["datasetName"] = request.datasetName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.schema)) {
      body["schema"] = request.schema;
    }

    if (!$dara.isNull(request.ttlDays)) {
      body["ttlDays"] = request.ttlDays;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataset",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.CreateDatasetResponse({}));
  }

  /**
   * Creates a dataset and its field structure in a specified AgentSpace.
   * 
   * @param request - CreateDatasetRequest
   * @returns CreateDatasetResponse
   */
  async createDataset(agentSpace: string, request: $_model.CreateDatasetRequest): Promise<$_model.CreateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDatasetWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates a named historical version for a dataset in a specified agent workspace to preserve the historical state of the dataset. You can call ListDatasetVersions to query version information. When a version is no longer needed, you can call DeleteDatasetVersion to delete it.
   * 
   * @param request - CreateDatasetVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDatasetVersionResponse
   */
  async createDatasetVersionWithOptions(agentSpace: string, datasetName: string, request: $_model.CreateDatasetVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDatasetVersionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDatasetVersion",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}/version`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDatasetVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateDatasetVersionResponse({}));
  }

  /**
   * Creates a named historical version for a dataset in a specified agent workspace to preserve the historical state of the dataset. You can call ListDatasetVersions to query version information. When a version is no longer needed, you can call DeleteDatasetVersion to delete it.
   * 
   * @param request - CreateDatasetVersionRequest
   * @returns CreateDatasetVersionResponse
   */
  async createDatasetVersion(agentSpace: string, datasetName: string, request: $_model.CreateDatasetVersionRequest): Promise<$_model.CreateDatasetVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDatasetVersionWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Creates an evaluation task.
   * 
   * @remarks
   * Calls CreateEvaluationTask to create an evaluation task in a specified AgentSpace. The server verifies AgentSpace permissions, initializes evaluation result storage, checks the uniqueness of the task name, and asynchronously creates and executes an EvaluationRun based on taskMode and runStrategies.
   * This operation is applicable for running built-in or custom evaluators on Trace, Dataset, or SLS Log data. It supports two execution strategies: historical backfill and continuous evaluation.
   * 
   * @param request - CreateEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEvaluationTaskResponse
   */
  async createEvaluationTaskWithOptions(agentSpace: string, request: $_model.CreateEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEvaluationTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.dataFilter)) {
      body["dataFilter"] = request.dataFilter;
    }

    if (!$dara.isNull(request.dataType)) {
      body["dataType"] = request.dataType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.runStrategies)) {
      body["runStrategies"] = request.runStrategies;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.taskMode)) {
      body["taskMode"] = request.taskMode;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEvaluationTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateEvaluationTaskResponse({}));
  }

  /**
   * Creates an evaluation task.
   * 
   * @remarks
   * Calls CreateEvaluationTask to create an evaluation task in a specified AgentSpace. The server verifies AgentSpace permissions, initializes evaluation result storage, checks the uniqueness of the task name, and asynchronously creates and executes an EvaluationRun based on taskMode and runStrategies.
   * This operation is applicable for running built-in or custom evaluators on Trace, Dataset, or SLS Log data. It supports two execution strategies: historical backfill and continuous evaluation.
   * 
   * @param request - CreateEvaluationTaskRequest
   * @returns CreateEvaluationTaskResponse
   */
  async createEvaluationTask(agentSpace: string, request: $_model.CreateEvaluationTaskRequest): Promise<$_model.CreateEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEvaluationTaskWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates an evaluator.
   * 
   * @param request - CreateEvaluatorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEvaluatorResponse
   */
  async createEvaluatorWithOptions(agentSpace: string, request: $_model.CreateEvaluatorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEvaluatorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotations)) {
      body["annotations"] = request.annotations;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.metricName)) {
      body["metricName"] = request.metricName;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.properties)) {
      body["properties"] = request.properties;
    }

    if (!$dara.isNull(request.skills)) {
      body["skills"] = request.skills;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.versionDescription)) {
      body["versionDescription"] = request.versionDescription;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEvaluator",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators/${$dara.URL.percentEncode(agentSpace)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEvaluatorResponse>(await this.callApi(params, req, runtime), new $_model.CreateEvaluatorResponse({}));
  }

  /**
   * Creates an evaluator.
   * 
   * @param request - CreateEvaluatorRequest
   * @returns CreateEvaluatorResponse
   */
  async createEvaluator(agentSpace: string, request: $_model.CreateEvaluatorRequest): Promise<$_model.CreateEvaluatorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEvaluatorWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates an evaluator skill.
   * 
   * @param request - CreateEvaluatorSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEvaluatorSkillResponse
   */
  async createEvaluatorSkillWithOptions(name: string, request: $_model.CreateEvaluatorSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEvaluatorSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.evaluatorVersion)) {
      body["evaluatorVersion"] = request.evaluatorVersion;
    }

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    if (!$dara.isNull(request.skillName)) {
      body["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEvaluatorSkill",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluator/${$dara.URL.percentEncode(name)}/skill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEvaluatorSkillResponse>(await this.callApi(params, req, runtime), new $_model.CreateEvaluatorSkillResponse({}));
  }

  /**
   * Creates an evaluator skill.
   * 
   * @param request - CreateEvaluatorSkillRequest
   * @returns CreateEvaluatorSkillResponse
   */
  async createEvaluatorSkill(name: string, request: $_model.CreateEvaluatorSkillRequest): Promise<$_model.CreateEvaluatorSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEvaluatorSkillWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates an experiment plan.
   * 
   * @remarks
   * Calls CreateExperimentPlan to create an experiment plan in a specified AgentSpace. This operation is used to define the configuration for an offline or online experiment, including the data source, optional evaluators, and experiment groups required for online experiments. After the plan is created, call CreateExperimentRun to initiate the execution.
   * 
   * @param request - CreateExperimentPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExperimentPlanResponse
   */
  async createExperimentPlanWithOptions(agentSpace: string, request: $_model.CreateExperimentPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExperimentPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.datasetId)) {
      body["datasetId"] = request.datasetId;
    }

    if (!$dara.isNull(request.datasetVersion)) {
      body["datasetVersion"] = request.datasetVersion;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.experimentType)) {
      body["experimentType"] = request.experimentType;
    }

    if (!$dara.isNull(request.experiments)) {
      body["experiments"] = request.experiments;
    }

    if (!$dara.isNull(request.input)) {
      body["input"] = request.input;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.planName)) {
      body["planName"] = request.planName;
    }

    if (!$dara.isNull(request.querySql)) {
      body["querySql"] = request.querySql;
    }

    if (!$dara.isNull(request.selectedItemIds)) {
      body["selectedItemIds"] = request.selectedItemIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExperimentPlan",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experiments/${$dara.URL.percentEncode(agentSpace)}/plans`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExperimentPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateExperimentPlanResponse({}));
  }

  /**
   * Creates an experiment plan.
   * 
   * @remarks
   * Calls CreateExperimentPlan to create an experiment plan in a specified AgentSpace. This operation is used to define the configuration for an offline or online experiment, including the data source, optional evaluators, and experiment groups required for online experiments. After the plan is created, call CreateExperimentRun to initiate the execution.
   * 
   * @param request - CreateExperimentPlanRequest
   * @returns CreateExperimentPlanResponse
   */
  async createExperimentPlan(agentSpace: string, request: $_model.CreateExperimentPlanRequest): Promise<$_model.CreateExperimentPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createExperimentPlanWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Executes an experiment.
   * 
   * @remarks
   * Calls CreateExperimentRun to initiate an experiment run based on an existing experiment plan. For online experiments, you typically only need to pass `experimentPlanId`. For offline experiments, you must pass `offlineExperiments` (1 to 5).
   * 
   * @param request - CreateExperimentRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExperimentRunResponse
   */
  async createExperimentRunWithOptions(agentSpace: string, request: $_model.CreateExperimentRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExperimentRunResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.completedAt)) {
      body["completedAt"] = request.completedAt;
    }

    if (!$dara.isNull(request.completedTasks)) {
      body["completedTasks"] = request.completedTasks;
    }

    if (!$dara.isNull(request.executedAt)) {
      body["executedAt"] = request.executedAt;
    }

    if (!$dara.isNull(request.experimentPlanId)) {
      body["experimentPlanId"] = request.experimentPlanId;
    }

    if (!$dara.isNull(request.failedTasks)) {
      body["failedTasks"] = request.failedTasks;
    }

    if (!$dara.isNull(request.offlineExperiments)) {
      body["offlineExperiments"] = request.offlineExperiments;
    }

    if (!$dara.isNull(request.recordName)) {
      body["recordName"] = request.recordName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.totalTasks)) {
      body["totalTasks"] = request.totalTasks;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExperimentRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experimentruns/${$dara.URL.percentEncode(agentSpace)}/execute`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExperimentRunResponse>(await this.callApi(params, req, runtime), new $_model.CreateExperimentRunResponse({}));
  }

  /**
   * Executes an experiment.
   * 
   * @remarks
   * Calls CreateExperimentRun to initiate an experiment run based on an existing experiment plan. For online experiments, you typically only need to pass `experimentPlanId`. For offline experiments, you must pass `offlineExperiments` (1 to 5).
   * 
   * @param request - CreateExperimentRunRequest
   * @returns CreateExperimentRunResponse
   */
  async createExperimentRun(agentSpace: string, request: $_model.CreateExperimentRunRequest): Promise<$_model.CreateExperimentRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createExperimentRunWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates a gym.
   * 
   * @param request - CreateGymRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGymResponse
   */
  async createGymWithOptions(agentSpace: string, request: $_model.CreateGymRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGymResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.gymId)) {
      body["gymId"] = request.gymId;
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
      action: "CreateGym",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGymResponse>(await this.callApi(params, req, runtime), new $_model.CreateGymResponse({}));
  }

  /**
   * Creates a gym.
   * 
   * @param request - CreateGymRequest
   * @returns CreateGymResponse
   */
  async createGym(agentSpace: string, request: $_model.CreateGymRequest): Promise<$_model.CreateGymResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGymWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates a Loopie agent for the current Alibaba Cloud account.
   * 
   * @remarks
   * Call this operation once before using the global assistant for the first time, and set name to agentloop_bot. Repeatedly creating an agent with the same name under the same Alibaba Cloud account returns a success response and retains the existing configurations. After creation, you can call GetLoopieAgent to query the agent or call CreateLoopieThread to create a session.
   * 
   * @param request - CreateLoopieAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoopieAgentResponse
   */
  async createLoopieAgentWithOptions(request: $_model.CreateLoopieAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoopieAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoopieAgent",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoopieAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoopieAgentResponse({}));
  }

  /**
   * Creates a Loopie agent for the current Alibaba Cloud account.
   * 
   * @remarks
   * Call this operation once before using the global assistant for the first time, and set name to agentloop_bot. Repeatedly creating an agent with the same name under the same Alibaba Cloud account returns a success response and retains the existing configurations. After creation, you can call GetLoopieAgent to query the agent or call CreateLoopieThread to create a session.
   * 
   * @param request - CreateLoopieAgentRequest
   * @returns CreateLoopieAgentResponse
   */
  async createLoopieAgent(request: $_model.CreateLoopieAgentRequest): Promise<$_model.CreateLoopieAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLoopieAgentWithOptions(request, headers, runtime);
  }

  /**
   * Requests temporary upload credentials to directly upload files to the Loopie artifact directory.
   * 
   * @remarks
   * Before the expire time, submit a form to the host by using OSS PostObject in multipart/form-data format, and ensure that the file field is placed at the end. The form key is the dir concatenated with the file name. The artifact path used for subsequent queries and downloads is the artifactPath concatenated with the file name. The file size cannot exceed maxSize. Files with the same name in the same directory are overwritten. Use a unique subdirectory or file name, keep the upload credentials secure, and do not write them to logs.
   * 
   * @param request - CreateLoopieArtifactUploadTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoopieArtifactUploadTokenResponse
   */
  async createLoopieArtifactUploadTokenWithOptions(request: $_model.CreateLoopieArtifactUploadTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoopieArtifactUploadTokenResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      body["artifactPath"] = request.artifactPath;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoopieArtifactUploadToken",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/artifact/uploadToken`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoopieArtifactUploadTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoopieArtifactUploadTokenResponse({}));
  }

  /**
   * Requests temporary upload credentials to directly upload files to the Loopie artifact directory.
   * 
   * @remarks
   * Before the expire time, submit a form to the host by using OSS PostObject in multipart/form-data format, and ensure that the file field is placed at the end. The form key is the dir concatenated with the file name. The artifact path used for subsequent queries and downloads is the artifactPath concatenated with the file name. The file size cannot exceed maxSize. Files with the same name in the same directory are overwritten. Use a unique subdirectory or file name, keep the upload credentials secure, and do not write them to logs.
   * 
   * @param request - CreateLoopieArtifactUploadTokenRequest
   * @returns CreateLoopieArtifactUploadTokenResponse
   */
  async createLoopieArtifactUploadToken(request: $_model.CreateLoopieArtifactUploadTokenRequest): Promise<$_model.CreateLoopieArtifactUploadTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLoopieArtifactUploadTokenWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Loopie session and returns the session ID used to send messages and query history.
   * 
   * @remarks
   * Before using this operation for the first time, call `CreateLoopieAgent` to initialize `agentloop_bot`. In `attributes`, `agentspace`, `entry_type` (fixed to `global_assistant`), and `business_region` are required. Save the returned `threadId` and reuse it in subsequent conversations. Repeated calls create multiple sessions.
   * 
   * @param request - CreateLoopieThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLoopieThreadResponse
   */
  async createLoopieThreadWithOptions(name: string, request: $_model.CreateLoopieThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLoopieThreadResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentspace)) {
      body["agentspace"] = request.agentspace;
    }

    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLoopieThread",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}/threads`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLoopieThreadResponse>(await this.callApi(params, req, runtime), new $_model.CreateLoopieThreadResponse({}));
  }

  /**
   * Creates a Loopie session and returns the session ID used to send messages and query history.
   * 
   * @remarks
   * Before using this operation for the first time, call `CreateLoopieAgent` to initialize `agentloop_bot`. In `attributes`, `agentspace`, `entry_type` (fixed to `global_assistant`), and `business_region` are required. Save the returned `threadId` and reuse it in subsequent conversations. Repeated calls create multiple sessions.
   * 
   * @param request - CreateLoopieThreadRequest
   * @returns CreateLoopieThreadResponse
   */
  async createLoopieThread(name: string, request: $_model.CreateLoopieThreadRequest): Promise<$_model.CreateLoopieThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLoopieThreadWithOptions(name, request, headers, runtime);
  }

  /**
   * Performs a synchronous multimodal evaluation on a single image or audio/video file and directly returns the score.
   * 
   * @param request - CreateMultiModalTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMultiModalTaskResponse
   */
  async createMultiModalTaskWithOptions(request: $_model.CreateMultiModalTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMultiModalTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      body["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.args)) {
      body["args"] = request.args;
    }

    if (!$dara.isNull(request.arn)) {
      body["arn"] = request.arn;
    }

    if (!$dara.isNull(request.evaluatorRef)) {
      body["evaluatorRef"] = request.evaluatorRef;
    }

    if (!$dara.isNull(request.ossRegion)) {
      body["ossRegion"] = request.ossRegion;
    }

    if (!$dara.isNull(request.prompt)) {
      body["prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMultiModalTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/media-processings`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMultiModalTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateMultiModalTaskResponse({}));
  }

  /**
   * Performs a synchronous multimodal evaluation on a single image or audio/video file and directly returns the score.
   * 
   * @param request - CreateMultiModalTaskRequest
   * @returns CreateMultiModalTaskResponse
   */
  async createMultiModalTask(request: $_model.CreateMultiModalTaskRequest): Promise<$_model.CreateMultiModalTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMultiModalTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates an optimization project.
   * 
   * @remarks
   * Creates an optimization project and prepares associated resources. Returns 400 InvalidParameter if a parameter is invalid, 404 AgentSpaceNotExist if the space does not exist, and 409 OptimizationProjectAlreadyExist if the name or canonicalized dataset key is already in use. Returns 409 IdempotentParameterMismatch if the same token is used for different requests. Returns 409 OptimizationProjectConflict if a resource status conflict occurs, and 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - CreateOptimizationProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOptimizationProjectResponse
   */
  async createOptimizationProjectWithOptions(agentSpace: string, request: $_model.CreateOptimizationProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOptimizationProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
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
      action: "CreateOptimizationProject",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizationprojects`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOptimizationProjectResponse>(await this.callApi(params, req, runtime), new $_model.CreateOptimizationProjectResponse({}));
  }

  /**
   * Creates an optimization project.
   * 
   * @remarks
   * Creates an optimization project and prepares associated resources. Returns 400 InvalidParameter if a parameter is invalid, 404 AgentSpaceNotExist if the space does not exist, and 409 OptimizationProjectAlreadyExist if the name or canonicalized dataset key is already in use. Returns 409 IdempotentParameterMismatch if the same token is used for different requests. Returns 409 OptimizationProjectConflict if a resource status conflict occurs, and 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - CreateOptimizationProjectRequest
   * @returns CreateOptimizationProjectResponse
   */
  async createOptimizationProject(agentSpace: string, request: $_model.CreateOptimizationProjectRequest): Promise<$_model.CreateOptimizationProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createOptimizationProjectWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates a run for the specified optimization task and returns the run ID. When preview is set to true, an independent preview run is executed to generate candidate results and evidence. The preview run does not publish candidate artifacts or advance the formal run history.
   * 
   * @param request - CreateOptimizeRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOptimizeRunResponse
   */
  async createOptimizeRunWithOptions(agentSpace: string, optimizeTaskName: string, request: $_model.CreateOptimizeRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOptimizeRunResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.input)) {
      body["input"] = request.input;
    }

    if (!$dara.isNull(request.preview)) {
      body["preview"] = request.preview;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOptimizeRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}/runs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOptimizeRunResponse>(await this.callApi(params, req, runtime), new $_model.CreateOptimizeRunResponse({}));
  }

  /**
   * Creates a run for the specified optimization task and returns the run ID. When preview is set to true, an independent preview run is executed to generate candidate results and evidence. The preview run does not publish candidate artifacts or advance the formal run history.
   * 
   * @param request - CreateOptimizeRunRequest
   * @returns CreateOptimizeRunResponse
   */
  async createOptimizeRun(agentSpace: string, optimizeTaskName: string, request: $_model.CreateOptimizeRunRequest): Promise<$_model.CreateOptimizeRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createOptimizeRunWithOptions(agentSpace, optimizeTaskName, request, headers, runtime);
  }

  /**
   * Creates an optimization task in a specified AgentSpace, and configures the task type, status, and type-specific parameters. Optional prompts only support inline Markdown.
   * 
   * @param request - CreateOptimizeTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOptimizeTaskResponse
   */
  async createOptimizeTaskWithOptions(agentSpace: string, request: $_model.CreateOptimizeTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOptimizeTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.optimizeTaskName)) {
      body["optimizeTaskName"] = request.optimizeTaskName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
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
      action: "CreateOptimizeTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOptimizeTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateOptimizeTaskResponse({}));
  }

  /**
   * Creates an optimization task in a specified AgentSpace, and configures the task type, status, and type-specific parameters. Optional prompts only support inline Markdown.
   * 
   * @param request - CreateOptimizeTaskRequest
   * @returns CreateOptimizeTaskResponse
   */
  async createOptimizeTask(agentSpace: string, request: $_model.CreateOptimizeTaskRequest): Promise<$_model.CreateOptimizeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createOptimizeTaskWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Creates a pipeline. When an OSS data source is used, an import task is asynchronously executed after the pipeline is created.
   * 
   * @remarks
   * ## OSS import
   * - Set `source.type` to `oss`, and specify `format`, `region`, `roleArn`, and `uri` in `source.oss`. Omit `source.inputFields`. For `formatOptions`, you can only omit it or pass an empty object `{}`.
   * - Valid values for `format`: `media` (audio and video), `mcap` (MCAP), and `lerobot` (LeRobot). To import data directly, set `pipeline.nodes` to `[]`. Audio and video (`media`) and MCAP (`mcap`) only support the `where`, `extend`, and `project` row-by-row processing nodes. The `id` of each node must be non-empty and unique within the same pipeline.
   * - Set `sink.type` to `dataset`, and specify an existing dataset in the same agent space by using `sink.dataset`. The destination dataset must contain all output fields, and the field types must be compatible. You can call `PreviewPipeline` to view the output fields first.
   * - Set `executePolicy.mode` to `RunOnce`. You can omit `runOnce`. OSS import ignores time windows. If a time field is passed, the value must be an integer.
   * - The import scope is re-determined upon submission. During formal execution, the service first checks whether the audio, video, and MCAP files exist, are non-empty, and are readable, and then processes each record. A successful preview does not guarantee that the files can be imported.
   * - A successful creation indicates that the asynchronous task has been accepted. Use the pipeline name to call `ListPipelineRuns` to query the import progress and results.
   * ### Sample OSS creation request
   * ```json
   * {
   *   "pipelineName": "robot_import_example",
   *   "pipeline": {"nodes": []},
   *   "source": {"type": "oss", "oss": {"format": "lerobot", "region": "cn-beijing", "roleArn": "acs:ram::1234567890123456:role/oss-reader", "uri": "oss://example-bucket/robot-datasets/"}},
   *   "sink": {"type": "dataset", "dataset": {"agentSpace": "my-agent-space", "dataset": "robot-import-target"}},
   *   "executePolicy": {"mode": "RunOnce"}
   * }
   * ```
   * 
   * @param request - CreatePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePipelineResponse
   */
  async createPipelineWithOptions(agentSpace: string, request: $_model.CreatePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePipelineResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.executePolicy)) {
      body["executePolicy"] = request.executePolicy;
    }

    if (!$dara.isNull(request.pipeline)) {
      body["pipeline"] = request.pipeline;
    }

    if (!$dara.isNull(request.pipelineKind)) {
      body["pipelineKind"] = request.pipelineKind;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.sink)) {
      body["sink"] = request.sink;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.CreatePipelineResponse({}));
  }

  /**
   * Creates a pipeline. When an OSS data source is used, an import task is asynchronously executed after the pipeline is created.
   * 
   * @remarks
   * ## OSS import
   * - Set `source.type` to `oss`, and specify `format`, `region`, `roleArn`, and `uri` in `source.oss`. Omit `source.inputFields`. For `formatOptions`, you can only omit it or pass an empty object `{}`.
   * - Valid values for `format`: `media` (audio and video), `mcap` (MCAP), and `lerobot` (LeRobot). To import data directly, set `pipeline.nodes` to `[]`. Audio and video (`media`) and MCAP (`mcap`) only support the `where`, `extend`, and `project` row-by-row processing nodes. The `id` of each node must be non-empty and unique within the same pipeline.
   * - Set `sink.type` to `dataset`, and specify an existing dataset in the same agent space by using `sink.dataset`. The destination dataset must contain all output fields, and the field types must be compatible. You can call `PreviewPipeline` to view the output fields first.
   * - Set `executePolicy.mode` to `RunOnce`. You can omit `runOnce`. OSS import ignores time windows. If a time field is passed, the value must be an integer.
   * - The import scope is re-determined upon submission. During formal execution, the service first checks whether the audio, video, and MCAP files exist, are non-empty, and are readable, and then processes each record. A successful preview does not guarantee that the files can be imported.
   * - A successful creation indicates that the asynchronous task has been accepted. Use the pipeline name to call `ListPipelineRuns` to query the import progress and results.
   * ### Sample OSS creation request
   * ```json
   * {
   *   "pipelineName": "robot_import_example",
   *   "pipeline": {"nodes": []},
   *   "source": {"type": "oss", "oss": {"format": "lerobot", "region": "cn-beijing", "roleArn": "acs:ram::1234567890123456:role/oss-reader", "uri": "oss://example-bucket/robot-datasets/"}},
   *   "sink": {"type": "dataset", "dataset": {"agentSpace": "my-agent-space", "dataset": "robot-import-target"}},
   *   "executePolicy": {"mode": "RunOnce"}
   * }
   * ```
   * 
   * @param request - CreatePipelineRequest
   * @returns CreatePipelineResponse
   */
  async createPipeline(agentSpace: string, request: $_model.CreatePipelineRequest): Promise<$_model.CreatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPipelineWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Deletes an AgentSpace.
   * 
   * @param request - DeleteAgentSpaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentSpaceResponse
   */
  async deleteAgentSpaceWithOptions(agentSpace: string, request: $_model.DeleteAgentSpaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentSpaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCmsWorkspace)) {
      query["deleteCmsWorkspace"] = request.deleteCmsWorkspace;
    }

    if (!$dara.isNull(request.deleteMseNamespace)) {
      query["deleteMseNamespace"] = request.deleteMseNamespace;
    }

    if (!$dara.isNull(request.deleteSlsProject)) {
      query["deleteSlsProject"] = request.deleteSlsProject;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentSpace",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentSpaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentSpaceResponse({}));
  }

  /**
   * Deletes an AgentSpace.
   * 
   * @param request - DeleteAgentSpaceRequest
   * @returns DeleteAgentSpaceResponse
   */
  async deleteAgentSpace(agentSpace: string, request: $_model.DeleteAgentSpaceRequest): Promise<$_model.DeleteAgentSpaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentSpaceWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Deletes a context store.
   * 
   * @param request - DeleteContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextStoreResponse
   */
  async deleteContextStoreWithOptions(agentSpace: string, contextStoreName: string, request: $_model.DeleteContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextStoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteOutputDataset)) {
      query["deleteOutputDataset"] = request.deleteOutputDataset;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContextStore",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextStoreResponse({}));
  }

  /**
   * Deletes a context store.
   * 
   * @param request - DeleteContextStoreRequest
   * @returns DeleteContextStoreResponse
   */
  async deleteContextStore(agentSpace: string, contextStoreName: string, request: $_model.DeleteContextStoreRequest): Promise<$_model.DeleteContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextStoreWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Delete an API key
   * 
   * @param request - DeleteContextStoreAPIKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextStoreAPIKeyResponse
   */
  async deleteContextStoreAPIKeyWithOptions(agentSpace: string, contextStoreName: string, name: string, request: $_model.DeleteContextStoreAPIKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextStoreAPIKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContextStoreAPIKey",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextStoreAPIKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextStoreAPIKeyResponse({}));
  }

  /**
   * Delete an API key
   * 
   * @param request - DeleteContextStoreAPIKeyRequest
   * @returns DeleteContextStoreAPIKeyResponse
   */
  async deleteContextStoreAPIKey(agentSpace: string, contextStoreName: string, name: string, request: $_model.DeleteContextStoreAPIKeyRequest): Promise<$_model.DeleteContextStoreAPIKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextStoreAPIKeyWithOptions(agentSpace, contextStoreName, name, request, headers, runtime);
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDatasetResponse
   */
  async deleteDatasetWithOptions(agentSpace: string, datasetName: string, request: $_model.DeleteDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDatasetResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataset",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDatasetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDatasetResponse({}));
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDatasetRequest
   * @returns DeleteDatasetResponse
   */
  async deleteDataset(agentSpace: string, datasetName: string, request: $_model.DeleteDatasetRequest): Promise<$_model.DeleteDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDatasetWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Deletes a historical version of a dataset in a specified agent space. After the deletion, the version no longer appears in the list returned by ListDatasetVersions. This operation does not delete the dataset itself, current data, or other historical versions.
   * 
   * @param request - DeleteDatasetVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDatasetVersionResponse
   */
  async deleteDatasetVersionWithOptions(agentSpace: string, datasetName: string, version: string, request: $_model.DeleteDatasetVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDatasetVersionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDatasetVersion",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}/version/${$dara.URL.percentEncode(version)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDatasetVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDatasetVersionResponse({}));
  }

  /**
   * Deletes a historical version of a dataset in a specified agent space. After the deletion, the version no longer appears in the list returned by ListDatasetVersions. This operation does not delete the dataset itself, current data, or other historical versions.
   * 
   * @param request - DeleteDatasetVersionRequest
   * @returns DeleteDatasetVersionResponse
   */
  async deleteDatasetVersion(agentSpace: string, datasetName: string, version: string, request: $_model.DeleteDatasetVersionRequest): Promise<$_model.DeleteDatasetVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDatasetVersionWithOptions(agentSpace, datasetName, version, request, headers, runtime);
  }

  /**
   * Deletes an evaluation run.
   * 
   * @param request - DeleteEvaluationRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluationRunResponse
   */
  async deleteEvaluationRunWithOptions(agentSpace: string, taskId: string, runId: string, request: $_model.DeleteEvaluationRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluationRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluationRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}/run/${$dara.URL.percentEncode(runId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluationRunResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluationRunResponse({}));
  }

  /**
   * Deletes an evaluation run.
   * 
   * @param request - DeleteEvaluationRunRequest
   * @returns DeleteEvaluationRunResponse
   */
  async deleteEvaluationRun(agentSpace: string, taskId: string, runId: string, request: $_model.DeleteEvaluationRunRequest): Promise<$_model.DeleteEvaluationRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEvaluationRunWithOptions(agentSpace, taskId, runId, request, headers, runtime);
  }

  /**
   * Deletes an evaluation task.
   * 
   * @param request - DeleteEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluationTaskResponse
   */
  async deleteEvaluationTaskWithOptions(agentSpace: string, taskId: string, request: $_model.DeleteEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluationTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluationTaskResponse({}));
  }

  /**
   * Deletes an evaluation task.
   * 
   * @param request - DeleteEvaluationTaskRequest
   * @returns DeleteEvaluationTaskResponse
   */
  async deleteEvaluationTask(agentSpace: string, taskId: string, request: $_model.DeleteEvaluationTaskRequest): Promise<$_model.DeleteEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEvaluationTaskWithOptions(agentSpace, taskId, request, headers, runtime);
  }

  /**
   * Deletes an evaluator.
   * 
   * @param request - DeleteEvaluatorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluatorResponse
   */
  async deleteEvaluatorWithOptions(agentSpace: string, name: string, request: $_model.DeleteEvaluatorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluatorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluator",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluatorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluatorResponse({}));
  }

  /**
   * Deletes an evaluator.
   * 
   * @param request - DeleteEvaluatorRequest
   * @returns DeleteEvaluatorResponse
   */
  async deleteEvaluator(agentSpace: string, name: string, request: $_model.DeleteEvaluatorRequest): Promise<$_model.DeleteEvaluatorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEvaluatorWithOptions(agentSpace, name, request, headers, runtime);
  }

  /**
   * Deletes an evaluator skill.
   * 
   * @param request - DeleteEvaluatorSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluatorSkillResponse
   */
  async deleteEvaluatorSkillWithOptions(name: string, skillName: string, request: $_model.DeleteEvaluatorSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluatorSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.evaluatorVersion)) {
      query["evaluatorVersion"] = request.evaluatorVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluatorSkill",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluator/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluatorSkillResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluatorSkillResponse({}));
  }

  /**
   * Deletes an evaluator skill.
   * 
   * @param request - DeleteEvaluatorSkillRequest
   * @returns DeleteEvaluatorSkillResponse
   */
  async deleteEvaluatorSkill(name: string, skillName: string, request: $_model.DeleteEvaluatorSkillRequest): Promise<$_model.DeleteEvaluatorSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEvaluatorSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Deletes an experiment plan.
   * 
   * @remarks
   * Calls DeleteExperimentPlan to delete a specified experiment plan. After deletion, no new executions can be initiated based on this plan. Existing experiment records can still be queried.
   * 
   * @param request - DeleteExperimentPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExperimentPlanResponse
   */
  async deleteExperimentPlanWithOptions(agentSpace: string, planId: string, request: $_model.DeleteExperimentPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExperimentPlanResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExperimentPlan",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experiments/${$dara.URL.percentEncode(agentSpace)}/plans/${$dara.URL.percentEncode(planId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExperimentPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExperimentPlanResponse({}));
  }

  /**
   * Deletes an experiment plan.
   * 
   * @remarks
   * Calls DeleteExperimentPlan to delete a specified experiment plan. After deletion, no new executions can be initiated based on this plan. Existing experiment records can still be queried.
   * 
   * @param request - DeleteExperimentPlanRequest
   * @returns DeleteExperimentPlanResponse
   */
  async deleteExperimentPlan(agentSpace: string, planId: string, request: $_model.DeleteExperimentPlanRequest): Promise<$_model.DeleteExperimentPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteExperimentPlanWithOptions(agentSpace, planId, request, headers, runtime);
  }

  /**
   * Deletes an experiment record.
   * 
   * @remarks
   * Calls DeleteExperimentRun to delete a specified experiment run record. Deleting a record does not delete the experiment plan to which it belongs.
   * 
   * @param request - DeleteExperimentRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExperimentRunResponse
   */
  async deleteExperimentRunWithOptions(agentSpace: string, recordId: string, request: $_model.DeleteExperimentRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExperimentRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExperimentRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experimentruns/${$dara.URL.percentEncode(agentSpace)}/records/${$dara.URL.percentEncode(recordId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExperimentRunResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExperimentRunResponse({}));
  }

  /**
   * Deletes an experiment record.
   * 
   * @remarks
   * Calls DeleteExperimentRun to delete a specified experiment run record. Deleting a record does not delete the experiment plan to which it belongs.
   * 
   * @param request - DeleteExperimentRunRequest
   * @returns DeleteExperimentRunResponse
   */
  async deleteExperimentRun(agentSpace: string, recordId: string, request: $_model.DeleteExperimentRunRequest): Promise<$_model.DeleteExperimentRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteExperimentRunWithOptions(agentSpace, recordId, request, headers, runtime);
  }

  /**
   * Deletes a gym.
   * 
   * @param request - DeleteGymRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGymResponse
   */
  async deleteGymWithOptions(agentSpace: string, gymId: string, request: $_model.DeleteGymRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGymResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.force)) {
      query["force"] = request.force;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGym",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms/${$dara.URL.percentEncode(gymId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGymResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGymResponse({}));
  }

  /**
   * Deletes a gym.
   * 
   * @param request - DeleteGymRequest
   * @returns DeleteGymResponse
   */
  async deleteGym(agentSpace: string, gymId: string, request: $_model.DeleteGymRequest): Promise<$_model.DeleteGymResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGymWithOptions(agentSpace, gymId, request, headers, runtime);
  }

  /**
   * Deletes an optimization project.
   * 
   * @remarks
   * Deletes a project and its self-managed exclusive nodes by name. By default, self-managed exclusive datasets are also deleted. External or shared resources are retained. If a project with the same name is recreated, subsequent requests apply to the new project. Returns deleted=true even if the project is already deleted or does not exist. Returns 404 AgentSpaceNotExist if the AgentSpace does not exist. Returns 409 OptimizationProjectConflict if a resource status conflict occurs, or 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - DeleteOptimizationProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOptimizationProjectResponse
   */
  async deleteOptimizationProjectWithOptions(agentSpace: string, projectName: string, request: $_model.DeleteOptimizationProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOptimizationProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.retainData)) {
      query["retainData"] = request.retainData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOptimizationProject",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizationprojects/${$dara.URL.percentEncode(projectName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOptimizationProjectResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOptimizationProjectResponse({}));
  }

  /**
   * Deletes an optimization project.
   * 
   * @remarks
   * Deletes a project and its self-managed exclusive nodes by name. By default, self-managed exclusive datasets are also deleted. External or shared resources are retained. If a project with the same name is recreated, subsequent requests apply to the new project. Returns deleted=true even if the project is already deleted or does not exist. Returns 404 AgentSpaceNotExist if the AgentSpace does not exist. Returns 409 OptimizationProjectConflict if a resource status conflict occurs, or 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - DeleteOptimizationProjectRequest
   * @returns DeleteOptimizationProjectResponse
   */
  async deleteOptimizationProject(agentSpace: string, projectName: string, request: $_model.DeleteOptimizationProjectRequest): Promise<$_model.DeleteOptimizationProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteOptimizationProjectWithOptions(agentSpace, projectName, request, headers, runtime);
  }

  /**
   * Deletes an optimization task in a specified AgentSpace.
   * 
   * @param request - DeleteOptimizeTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOptimizeTaskResponse
   */
  async deleteOptimizeTaskWithOptions(agentSpace: string, optimizeTaskName: string, request: $_model.DeleteOptimizeTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOptimizeTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOptimizeTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOptimizeTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOptimizeTaskResponse({}));
  }

  /**
   * Deletes an optimization task in a specified AgentSpace.
   * 
   * @param request - DeleteOptimizeTaskRequest
   * @returns DeleteOptimizeTaskResponse
   */
  async deleteOptimizeTask(agentSpace: string, optimizeTaskName: string, request: $_model.DeleteOptimizeTaskRequest): Promise<$_model.DeleteOptimizeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteOptimizeTaskWithOptions(agentSpace, optimizeTaskName, request, headers, runtime);
  }

  /**
   * Deletes a pipeline.
   * 
   * @param request - DeletePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePipelineResponse
   */
  async deletePipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.DeletePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePipelineResponse>(await this.callApi(params, req, runtime), new $_model.DeletePipelineResponse({}));
  }

  /**
   * Deletes a pipeline.
   * 
   * @param request - DeletePipelineRequest
   * @returns DeletePipelineResponse
   */
  async deletePipeline(agentSpace: string, pipelineName: string, request: $_model.DeletePipelineRequest): Promise<$_model.DeletePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Deletes a historical user pipeline draft.
   * 
   * @remarks
   * Deletes a single draft or published snapshot of a specified AgentSpace by draft ID. If the draft does not exist, the operation still returns a success response, and the deleted field indicates whether a record was actually deleted.
   * 
   * @param request - DeletePipelineDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePipelineDraftResponse
   */
  async deletePipelineDraftWithOptions(agentSpace: string, draftId: string, request: $_model.DeletePipelineDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePipelineDraftResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePipelineDraft",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline-drafts/${$dara.URL.percentEncode(draftId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePipelineDraftResponse>(await this.callApi(params, req, runtime), new $_model.DeletePipelineDraftResponse({}));
  }

  /**
   * Deletes a historical user pipeline draft.
   * 
   * @remarks
   * Deletes a single draft or published snapshot of a specified AgentSpace by draft ID. If the draft does not exist, the operation still returns a success response, and the deleted field indicates whether a record was actually deleted.
   * 
   * @param request - DeletePipelineDraftRequest
   * @returns DeletePipelineDraftResponse
   */
  async deletePipelineDraft(agentSpace: string, draftId: string, request: $_model.DeletePipelineDraftRequest): Promise<$_model.DeletePipelineDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePipelineDraftWithOptions(agentSpace, draftId, request, headers, runtime);
  }

  /**
   * Queries regions.
   * 
   * @param request - DescribeRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries regions.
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
   * Executes a query statement.
   * 
   * @remarks
   * Calls CreateEvaluationTask to create an evaluation task in a specified AgentSpace. The server validates AgentSpace permissions, initializes evaluation result storage, checks task name uniqueness, and asynchronously creates and executes an EvaluationRun based on `taskMode` and `runStrategies`.
   * This operation is applicable to running built-in or custom evaluators on Trace, Dataset, or SLS Log data. It supports two execution strategies: historical backfill and continuous evaluation.
   * 
   * @param request - ExecuteQueryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteQueryResponse
   */
  async executeQueryWithOptions(agentSpace: string, datasetName: string, request: $_model.ExecuteQueryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteQueryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotationFilter)) {
      body["annotationFilter"] = request.annotationFilter;
    }

    if (!$dara.isNull(request.from)) {
      body["from"] = request.from;
    }

    if (!$dara.isNull(request.length)) {
      body["length"] = request.length;
    }

    if (!$dara.isNull(request.maxOutputLength)) {
      body["maxOutputLength"] = request.maxOutputLength;
    }

    if (!$dara.isNull(request.offset)) {
      body["offset"] = request.offset;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.to)) {
      body["to"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteQuery",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteQueryResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteQueryResponse({}));
  }

  /**
   * Executes a query statement.
   * 
   * @remarks
   * Calls CreateEvaluationTask to create an evaluation task in a specified AgentSpace. The server validates AgentSpace permissions, initializes evaluation result storage, checks task name uniqueness, and asynchronously creates and executes an EvaluationRun based on `taskMode` and `runStrategies`.
   * This operation is applicable to running built-in or custom evaluators on Trace, Dataset, or SLS Log data. It supports two execution strategies: historical backfill and continuous evaluation.
   * 
   * @param request - ExecuteQueryRequest
   * @returns ExecuteQueryResponse
   */
  async executeQuery(agentSpace: string, datasetName: string, request: $_model.ExecuteQueryRequest): Promise<$_model.ExecuteQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.executeQueryWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Queries an AgentSpace.
   * 
   * @param request - GetAgentSpaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSpaceResponse
   */
  async getAgentSpaceWithOptions(agentSpace: string, request: $_model.GetAgentSpaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSpaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSpace",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSpaceResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSpaceResponse({}));
  }

  /**
   * Queries an AgentSpace.
   * 
   * @param request - GetAgentSpaceRequest
   * @returns GetAgentSpaceResponse
   */
  async getAgentSpace(agentSpace: string, request: $_model.GetAgentSpaceRequest): Promise<$_model.GetAgentSpaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSpaceWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries whether an audit conversion object is selected.
   * 
   * @remarks
   * ## Request description
   * - GET /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} contains only three required path parameters. It does not include a JSON request body or query parameters.
   * - Isolates data by the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - Reads only the conversion list of the corresponding type. It does not create audit configurations or check whether the conversion object is online or the conversion task is healthy.
   * - An HTTP 200 response returns the id and selected fields, excluding requestId. If the object is not selected or the current AgentSpace does not have an audit configuration, selected is set to false instead of returning a 404 error.
   * - An error response is an ErrorResponse object that includes requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through as-is from the backend.
   * 
   * @param request - GetAuditConversionSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAuditConversionSourceResponse
   */
  async getAuditConversionSourceWithOptions(agentSpace: string, type: string, instanceID: string, request: $_model.GetAuditConversionSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAuditConversionSourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAuditConversionSource",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/audit/sources/${$dara.URL.percentEncode(type)}/${$dara.URL.percentEncode(instanceID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAuditConversionSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetAuditConversionSourceResponse({}));
  }

  /**
   * Queries whether an audit conversion object is selected.
   * 
   * @remarks
   * ## Request description
   * - GET /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} contains only three required path parameters. It does not include a JSON request body or query parameters.
   * - Isolates data by the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - Reads only the conversion list of the corresponding type. It does not create audit configurations or check whether the conversion object is online or the conversion task is healthy.
   * - An HTTP 200 response returns the id and selected fields, excluding requestId. If the object is not selected or the current AgentSpace does not have an audit configuration, selected is set to false instead of returning a 404 error.
   * - An error response is an ErrorResponse object that includes requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through as-is from the backend.
   * 
   * @param request - GetAuditConversionSourceRequest
   * @returns GetAuditConversionSourceResponse
   */
  async getAuditConversionSource(agentSpace: string, type: string, instanceID: string, request: $_model.GetAuditConversionSourceRequest): Promise<$_model.GetAuditConversionSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAuditConversionSourceWithOptions(agentSpace, type, instanceID, request, headers, runtime);
  }

  /**
   * Queries the context store.
   * 
   * @param request - GetContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetContextStoreResponse
   */
  async getContextStoreWithOptions(agentSpace: string, contextStoreName: string, request: $_model.GetContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetContextStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetContextStore",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetContextStoreResponse({}));
  }

  /**
   * Queries the context store.
   * 
   * @param request - GetContextStoreRequest
   * @returns GetContextStoreResponse
   */
  async getContextStore(agentSpace: string, contextStoreName: string, request: $_model.GetContextStoreRequest): Promise<$_model.GetContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getContextStoreWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Retrieves an API key.
   * 
   * @param request - GetContextStoreAPIKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetContextStoreAPIKeyResponse
   */
  async getContextStoreAPIKeyWithOptions(agentSpace: string, contextStoreName: string, name: string, request: $_model.GetContextStoreAPIKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetContextStoreAPIKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetContextStoreAPIKey",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetContextStoreAPIKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetContextStoreAPIKeyResponse({}));
  }

  /**
   * Retrieves an API key.
   * 
   * @param request - GetContextStoreAPIKeyRequest
   * @returns GetContextStoreAPIKeyResponse
   */
  async getContextStoreAPIKey(agentSpace: string, contextStoreName: string, name: string, request: $_model.GetContextStoreAPIKeyRequest): Promise<$_model.GetContextStoreAPIKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getContextStoreAPIKeyWithOptions(agentSpace, contextStoreName, name, request, headers, runtime);
  }

  /**
   * Queries the description, field structure, labels, and favorite status of a dataset.
   * 
   * @remarks
   * If no version is specified, this operation queries the current dataset. If a created version number is provided, it queries the corresponding historical version. You can obtain the version list by calling ListDatasetVersions. The returned schema describes the field structure of the dataset. To read the data content, call ExecuteQuery.
   * 
   * @param request - GetDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatasetResponse
   */
  async getDatasetWithOptions(agentSpace: string, datasetName: string, request: $_model.GetDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatasetResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataset",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatasetResponse>(await this.callApi(params, req, runtime), new $_model.GetDatasetResponse({}));
  }

  /**
   * Queries the description, field structure, labels, and favorite status of a dataset.
   * 
   * @remarks
   * If no version is specified, this operation queries the current dataset. If a created version number is provided, it queries the corresponding historical version. You can obtain the version list by calling ListDatasetVersions. The returned schema describes the field structure of the dataset. To read the data content, call ExecuteQuery.
   * 
   * @param request - GetDatasetRequest
   * @returns GetDatasetResponse
   */
  async getDataset(agentSpace: string, datasetName: string, request: $_model.GetDatasetRequest): Promise<$_model.GetDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDatasetWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Retrieves the details of an evaluation run.
   * 
   * @param request - GetEvaluationRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEvaluationRunResponse
   */
  async getEvaluationRunWithOptions(agentSpace: string, taskId: string, runId: string, request: $_model.GetEvaluationRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEvaluationRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvaluationRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}/run/${$dara.URL.percentEncode(runId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEvaluationRunResponse>(await this.callApi(params, req, runtime), new $_model.GetEvaluationRunResponse({}));
  }

  /**
   * Retrieves the details of an evaluation run.
   * 
   * @param request - GetEvaluationRunRequest
   * @returns GetEvaluationRunResponse
   */
  async getEvaluationRun(agentSpace: string, taskId: string, runId: string, request: $_model.GetEvaluationRunRequest): Promise<$_model.GetEvaluationRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEvaluationRunWithOptions(agentSpace, taskId, runId, request, headers, runtime);
  }

  /**
   * Retrieves the details of an evaluation task.
   * 
   * @param request - GetEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEvaluationTaskResponse
   */
  async getEvaluationTaskWithOptions(agentSpace: string, taskId: string, request: $_model.GetEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEvaluationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvaluationTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetEvaluationTaskResponse({}));
  }

  /**
   * Retrieves the details of an evaluation task.
   * 
   * @param request - GetEvaluationTaskRequest
   * @returns GetEvaluationTaskResponse
   */
  async getEvaluationTask(agentSpace: string, taskId: string, request: $_model.GetEvaluationTaskRequest): Promise<$_model.GetEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEvaluationTaskWithOptions(agentSpace, taskId, request, headers, runtime);
  }

  /**
   * Retrieves the details of an evaluator.
   * 
   * @param request - GetEvaluatorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEvaluatorResponse
   */
  async getEvaluatorWithOptions(agentSpace: string, name: string, request: $_model.GetEvaluatorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEvaluatorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvaluator",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEvaluatorResponse>(await this.callApi(params, req, runtime), new $_model.GetEvaluatorResponse({}));
  }

  /**
   * Retrieves the details of an evaluator.
   * 
   * @param request - GetEvaluatorRequest
   * @returns GetEvaluatorResponse
   */
  async getEvaluator(agentSpace: string, name: string, request: $_model.GetEvaluatorRequest): Promise<$_model.GetEvaluatorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEvaluatorWithOptions(agentSpace, name, request, headers, runtime);
  }

  /**
   * Retrieves the details of an evaluator skill.
   * 
   * @param request - GetEvaluatorSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEvaluatorSkillResponse
   */
  async getEvaluatorSkillWithOptions(name: string, skillName: string, request: $_model.GetEvaluatorSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEvaluatorSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.evaluatorVersion)) {
      query["evaluatorVersion"] = request.evaluatorVersion;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvaluatorSkill",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluator/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEvaluatorSkillResponse>(await this.callApi(params, req, runtime), new $_model.GetEvaluatorSkillResponse({}));
  }

  /**
   * Retrieves the details of an evaluator skill.
   * 
   * @param request - GetEvaluatorSkillRequest
   * @returns GetEvaluatorSkillResponse
   */
  async getEvaluatorSkill(name: string, skillName: string, request: $_model.GetEvaluatorSkillRequest): Promise<$_model.GetEvaluatorSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEvaluatorSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Queries an experiment plan.
   * 
   * @remarks
   * Retrieves the complete configuration of a specified experiment plan, including experiment groups, data sources, evaluators, and timestamps.
   * 
   * @param request - GetExperimentPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExperimentPlanResponse
   */
  async getExperimentPlanWithOptions(agentSpace: string, planId: string, request: $_model.GetExperimentPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetExperimentPlanResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExperimentPlan",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experiments/${$dara.URL.percentEncode(agentSpace)}/plans/${$dara.URL.percentEncode(planId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExperimentPlanResponse>(await this.callApi(params, req, runtime), new $_model.GetExperimentPlanResponse({}));
  }

  /**
   * Queries an experiment plan.
   * 
   * @remarks
   * Retrieves the complete configuration of a specified experiment plan, including experiment groups, data sources, evaluators, and timestamps.
   * 
   * @param request - GetExperimentPlanRequest
   * @returns GetExperimentPlanResponse
   */
  async getExperimentPlan(agentSpace: string, planId: string, request: $_model.GetExperimentPlanRequest): Promise<$_model.GetExperimentPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getExperimentPlanWithOptions(agentSpace, planId, request, headers, runtime);
  }

  /**
   * Queries the details of an experiment run.
   * 
   * @remarks
   * Calls GetExperimentRun to query the details of an experiment run, including the status, progress, configuration snapshot, and associated evaluation task ID.
   * 
   * @param request - GetExperimentRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExperimentRunResponse
   */
  async getExperimentRunWithOptions(agentSpace: string, recordId: string, request: $_model.GetExperimentRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetExperimentRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExperimentRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experimentruns/${$dara.URL.percentEncode(agentSpace)}/records/${$dara.URL.percentEncode(recordId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExperimentRunResponse>(await this.callApi(params, req, runtime), new $_model.GetExperimentRunResponse({}));
  }

  /**
   * Queries the details of an experiment run.
   * 
   * @remarks
   * Calls GetExperimentRun to query the details of an experiment run, including the status, progress, configuration snapshot, and associated evaluation task ID.
   * 
   * @param request - GetExperimentRunRequest
   * @returns GetExperimentRunResponse
   */
  async getExperimentRun(agentSpace: string, recordId: string, request: $_model.GetExperimentRunRequest): Promise<$_model.GetExperimentRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getExperimentRunWithOptions(agentSpace, recordId, request, headers, runtime);
  }

  /**
   * Queries the details of a gym.
   * 
   * @param request - GetGymRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGymResponse
   */
  async getGymWithOptions(agentSpace: string, gymId: string, request: $_model.GetGymRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGymResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeAssets)) {
      query["includeAssets"] = request.includeAssets;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGym",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms/${$dara.URL.percentEncode(gymId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGymResponse>(await this.callApi(params, req, runtime), new $_model.GetGymResponse({}));
  }

  /**
   * Queries the details of a gym.
   * 
   * @param request - GetGymRequest
   * @returns GetGymResponse
   */
  async getGym(agentSpace: string, gymId: string, request: $_model.GetGymRequest): Promise<$_model.GetGymResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGymWithOptions(agentSpace, gymId, request, headers, runtime);
  }

  /**
   * Queries the Loopie agent of the current Alibaba Cloud account by business name.
   * 
   * @remarks
   * Currently, the `name` parameter is fixed to `agentloop_bot`. Call `CreateLoopieAgent` to initialize the agent before the first use.
   * 
   * @param request - GetLoopieAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLoopieAgentResponse
   */
  async getLoopieAgentWithOptions(name: string, request: $_model.GetLoopieAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLoopieAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLoopieAgent",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLoopieAgentResponse>(await this.callApi(params, req, runtime), new $_model.GetLoopieAgentResponse({}));
  }

  /**
   * Queries the Loopie agent of the current Alibaba Cloud account by business name.
   * 
   * @remarks
   * Currently, the `name` parameter is fixed to `agentloop_bot`. Call `CreateLoopieAgent` to initialize the agent before the first use.
   * 
   * @param request - GetLoopieAgentRequest
   * @returns GetLoopieAgentResponse
   */
  async getLoopieAgent(name: string, request: $_model.GetLoopieAgentRequest): Promise<$_model.GetLoopieAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLoopieAgentWithOptions(name, request, headers, runtime);
  }

  /**
   * Generates a temporary download URL for a specified Loopie artifact file.
   * 
   * @remarks
   * Use the download URL before the returned `expire` time. The `artifactPath` must point to a specific file and cannot end with a slash (`/`). The URL contains signature information. Do not write it to logs or forward it to unauthorized personnel. If the URL expires, you can request a new one.
   * 
   * @param request - GetLoopieArtifactDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLoopieArtifactDownloadUrlResponse
   */
  async getLoopieArtifactDownloadUrlWithOptions(request: $_model.GetLoopieArtifactDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLoopieArtifactDownloadUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLoopieArtifactDownloadUrl",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/artifact/downloadUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLoopieArtifactDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetLoopieArtifactDownloadUrlResponse({}));
  }

  /**
   * Generates a temporary download URL for a specified Loopie artifact file.
   * 
   * @remarks
   * Use the download URL before the returned `expire` time. The `artifactPath` must point to a specific file and cannot end with a slash (`/`). The URL contains signature information. Do not write it to logs or forward it to unauthorized personnel. If the URL expires, you can request a new one.
   * 
   * @param request - GetLoopieArtifactDownloadUrlRequest
   * @returns GetLoopieArtifactDownloadUrlResponse
   */
  async getLoopieArtifactDownloadUrl(request: $_model.GetLoopieArtifactDownloadUrlRequest): Promise<$_model.GetLoopieArtifactDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLoopieArtifactDownloadUrlWithOptions(request, headers, runtime);
  }

  /**
   * Queries the title, status, and context of a Loopie thread based on the thread ID.
   * 
   * @remarks
   * Obtain the threadId from CreateLoopieThread or ListLoopieThreads. To read historical messages, call GetLoopieThreadData.
   * 
   * @param request - GetLoopieThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLoopieThreadResponse
   */
  async getLoopieThreadWithOptions(name: string, threadId: string, request: $_model.GetLoopieThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLoopieThreadResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLoopieThread",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}/threads/${$dara.URL.percentEncode(threadId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLoopieThreadResponse>(await this.callApi(params, req, runtime), new $_model.GetLoopieThreadResponse({}));
  }

  /**
   * Queries the title, status, and context of a Loopie thread based on the thread ID.
   * 
   * @remarks
   * Obtain the threadId from CreateLoopieThread or ListLoopieThreads. To read historical messages, call GetLoopieThreadData.
   * 
   * @param request - GetLoopieThreadRequest
   * @returns GetLoopieThreadResponse
   */
  async getLoopieThread(name: string, threadId: string, request: $_model.GetLoopieThreadRequest): Promise<$_model.GetLoopieThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLoopieThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Queries the historical messages of a Loopie session by session ID by using paging.
   * 
   * @remarks
   * Use the `threadId` returned by `CreateLoopieThread` or `ListLoopieThreads`. Omit `nextToken` in the first request. If a non-empty `nextToken` is returned, use it to query the next page of the same session. The structure of a single message is consistent with the `CreateChat` response. The text of a user\\"s historical message may start with the `<entry_context>...</entry_context>` system context tag, which can be stripped during display as needed.
   * 
   * @param request - GetLoopieThreadDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLoopieThreadDataResponse
   */
  async getLoopieThreadDataWithOptions(name: string, threadId: string, request: $_model.GetLoopieThreadDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLoopieThreadDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLoopieThreadData",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}/threads/${$dara.URL.percentEncode(threadId)}/data`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLoopieThreadDataResponse>(await this.callApi(params, req, runtime), new $_model.GetLoopieThreadDataResponse({}));
  }

  /**
   * Queries the historical messages of a Loopie session by session ID by using paging.
   * 
   * @remarks
   * Use the `threadId` returned by `CreateLoopieThread` or `ListLoopieThreads`. Omit `nextToken` in the first request. If a non-empty `nextToken` is returned, use it to query the next page of the same session. The structure of a single message is consistent with the `CreateChat` response. The text of a user\\"s historical message may start with the `<entry_context>...</entry_context>` system context tag, which can be stripped during display as needed.
   * 
   * @param request - GetLoopieThreadDataRequest
   * @returns GetLoopieThreadDataResponse
   */
  async getLoopieThreadData(name: string, threadId: string, request: $_model.GetLoopieThreadDataRequest): Promise<$_model.GetLoopieThreadDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLoopieThreadDataWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Queries an optimization project.
   * 
   * @remarks
   * Queries a specified optimization project and its associated datasets, nodes, and evaluation configurations. If the workspace or project does not exist, the system returns a 404 AgentSpaceNotExist or 404 OptimizationProjectNotExist error, respectively. The error response includes the requestId, code, and message.
   * 
   * @param request - GetOptimizationProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOptimizationProjectResponse
   */
  async getOptimizationProjectWithOptions(agentSpace: string, projectName: string, request: $_model.GetOptimizationProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOptimizationProjectResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOptimizationProject",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizationprojects/${$dara.URL.percentEncode(projectName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOptimizationProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetOptimizationProjectResponse({}));
  }

  /**
   * Queries an optimization project.
   * 
   * @remarks
   * Queries a specified optimization project and its associated datasets, nodes, and evaluation configurations. If the workspace or project does not exist, the system returns a 404 AgentSpaceNotExist or 404 OptimizationProjectNotExist error, respectively. The error response includes the requestId, code, and message.
   * 
   * @param request - GetOptimizationProjectRequest
   * @returns GetOptimizationProjectResponse
   */
  async getOptimizationProject(agentSpace: string, projectName: string, request: $_model.GetOptimizationProjectRequest): Promise<$_model.GetOptimizationProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOptimizationProjectWithOptions(agentSpace, projectName, request, headers, runtime);
  }

  /**
   * Queries the status, errors, execution progress, type-related results, and artifact references of a specified run.
   * 
   * @param request - GetOptimizeRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOptimizeRunResponse
   */
  async getOptimizeRunWithOptions(agentSpace: string, optimizeTaskName: string, optimizeRunId: string, request: $_model.GetOptimizeRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOptimizeRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOptimizeRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}/runs/${$dara.URL.percentEncode(optimizeRunId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOptimizeRunResponse>(await this.callApi(params, req, runtime), new $_model.GetOptimizeRunResponse({}));
  }

  /**
   * Queries the status, errors, execution progress, type-related results, and artifact references of a specified run.
   * 
   * @param request - GetOptimizeRunRequest
   * @returns GetOptimizeRunResponse
   */
  async getOptimizeRun(agentSpace: string, optimizeTaskName: string, optimizeRunId: string, request: $_model.GetOptimizeRunRequest): Promise<$_model.GetOptimizeRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOptimizeRunWithOptions(agentSpace, optimizeTaskName, optimizeRunId, request, headers, runtime);
  }

  /**
   * Queries the type, status, configuration, and scheduling checkpoint of a specified optimization task.
   * 
   * @param request - GetOptimizeTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOptimizeTaskResponse
   */
  async getOptimizeTaskWithOptions(agentSpace: string, optimizeTaskName: string, request: $_model.GetOptimizeTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOptimizeTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOptimizeTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOptimizeTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetOptimizeTaskResponse({}));
  }

  /**
   * Queries the type, status, configuration, and scheduling checkpoint of a specified optimization task.
   * 
   * @param request - GetOptimizeTaskRequest
   * @returns GetOptimizeTaskResponse
   */
  async getOptimizeTask(agentSpace: string, optimizeTaskName: string, request: $_model.GetOptimizeTaskRequest): Promise<$_model.GetOptimizeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOptimizeTaskWithOptions(agentSpace, optimizeTaskName, request, headers, runtime);
  }

  /**
   * Queries a pipeline.
   * 
   * @param request - GetPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineResponse
   */
  async getPipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.GetPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineResponse({}));
  }

  /**
   * Queries a pipeline.
   * 
   * @param request - GetPipelineRequest
   * @returns GetPipelineResponse
   */
  async getPipeline(agentSpace: string, pipelineName: string, request: $_model.GetPipelineRequest): Promise<$_model.GetPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Retrieves the details of a single pipeline draft, including the full payload.
   * 
   * @remarks
   * Queries a single draft or published snapshot in a specified AgentSpace by draft ID, and returns the summary and full draft content. Returns a 404 error if the draft does not exist.
   * 
   * @param request - GetPipelineDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineDraftResponse
   */
  async getPipelineDraftWithOptions(agentSpace: string, draftId: string, request: $_model.GetPipelineDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineDraftResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipelineDraft",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline-drafts/${$dara.URL.percentEncode(draftId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineDraftResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineDraftResponse({}));
  }

  /**
   * Retrieves the details of a single pipeline draft, including the full payload.
   * 
   * @remarks
   * Queries a single draft or published snapshot in a specified AgentSpace by draft ID, and returns the summary and full draft content. Returns a 404 error if the draft does not exist.
   * 
   * @param request - GetPipelineDraftRequest
   * @returns GetPipelineDraftResponse
   */
  async getPipelineDraft(agentSpace: string, draftId: string, request: $_model.GetPipelineDraftRequest): Promise<$_model.GetPipelineDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPipelineDraftWithOptions(agentSpace, draftId, request, headers, runtime);
  }

  /**
   * Queries the details of a single run, including the data window, execute status, retry information, run statistics, and error message of the fault.
   * 
   * @remarks
   * Invoke GetPipelineRun to query the details of a single pipeline run, including the data window, execute status, retry information, run statistics, and error message of the fault.
   * - For OSS imports, use `status` to query the run status, and use `work_total`, `work_success`, `work_failed`, and `work_skipped` under `stats` to view the processed row counts and results.
   * - When an import fails, check `errorCode` and `errorMessage`. The `errorMessage` can contain the package path or object path, the cause, and up to three failure examples. In the case of package-level failures only, `work_failed` can still be 0.
   * 
   * @param request - GetPipelineRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineRunResponse
   */
  async getPipelineRunWithOptions(agentSpace: string, pipelineName: string, runId: string, request: $_model.GetPipelineRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipelineRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/runs/${$dara.URL.percentEncode(runId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineRunResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineRunResponse({}));
  }

  /**
   * Queries the details of a single run, including the data window, execute status, retry information, run statistics, and error message of the fault.
   * 
   * @remarks
   * Invoke GetPipelineRun to query the details of a single pipeline run, including the data window, execute status, retry information, run statistics, and error message of the fault.
   * - For OSS imports, use `status` to query the run status, and use `work_total`, `work_success`, `work_failed`, and `work_skipped` under `stats` to view the processed row counts and results.
   * - When an import fails, check `errorCode` and `errorMessage`. The `errorMessage` can contain the package path or object path, the cause, and up to three failure examples. In the case of package-level failures only, `work_failed` can still be 0.
   * 
   * @param request - GetPipelineRunRequest
   * @returns GetPipelineRunResponse
   */
  async getPipelineRun(agentSpace: string, pipelineName: string, runId: string, request: $_model.GetPipelineRunRequest): Promise<$_model.GetPipelineRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPipelineRunWithOptions(agentSpace, pipelineName, runId, request, headers, runtime);
  }

  /**
   * Queries pipeline run statistics.
   * 
   * @param request - GetPipelineStatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineStatsResponse
   */
  async getPipelineStatsWithOptions(agentSpace: string, pipelineName: string, request: $_model.GetPipelineStatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineStatsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.granularity)) {
      query["granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipelineStats",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/stats`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineStatsResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineStatsResponse({}));
  }

  /**
   * Queries pipeline run statistics.
   * 
   * @param request - GetPipelineStatsRequest
   * @returns GetPipelineStatsResponse
   */
  async getPipelineStats(agentSpace: string, pipelineName: string, request: $_model.GetPipelineStatsRequest): Promise<$_model.GetPipelineStatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPipelineStatsWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Invoke a gym action
   * 
   * @param request - InvokeGymActionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeGymActionResponse
   */
  async invokeGymActionWithOptions(agentSpace: string, gymId: string, request: $_model.InvokeGymActionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InvokeGymActionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    if (!$dara.isNull(request.triggerId)) {
      body["triggerId"] = request.triggerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeGymAction",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms/${$dara.URL.percentEncode(gymId)}/actions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvokeGymActionResponse>(await this.callApi(params, req, runtime), new $_model.InvokeGymActionResponse({}));
  }

  /**
   * Invoke a gym action
   * 
   * @param request - InvokeGymActionRequest
   * @returns InvokeGymActionResponse
   */
  async invokeGymAction(agentSpace: string, gymId: string, request: $_model.InvokeGymActionRequest): Promise<$_model.InvokeGymActionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.invokeGymActionWithOptions(agentSpace, gymId, request, headers, runtime);
  }

  /**
   * Queries a list of AgentSpaces.
   * 
   * @remarks
   * Supports filtering by region.
   * 
   * @param tmpReq - ListAgentSpacesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentSpacesResponse
   */
  async listAgentSpacesWithOptions(tmpReq: $_model.ListAgentSpacesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentSpacesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAgentSpacesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentSpaces",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentSpacesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentSpacesResponse({}));
  }

  /**
   * Queries a list of AgentSpaces.
   * 
   * @remarks
   * Supports filtering by region.
   * 
   * @param request - ListAgentSpacesRequest
   * @returns ListAgentSpacesResponse
   */
  async listAgentSpaces(request: $_model.ListAgentSpacesRequest): Promise<$_model.ListAgentSpacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentSpacesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of API keys.
   * 
   * @param request - ListContextStoreAPIKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContextStoreAPIKeysResponse
   */
  async listContextStoreAPIKeysWithOptions(agentSpace: string, contextStoreName: string, request: $_model.ListContextStoreAPIKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContextStoreAPIKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContextStoreAPIKeys",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContextStoreAPIKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListContextStoreAPIKeysResponse({}));
  }

  /**
   * Retrieves a list of API keys.
   * 
   * @param request - ListContextStoreAPIKeysRequest
   * @returns ListContextStoreAPIKeysResponse
   */
  async listContextStoreAPIKeys(agentSpace: string, contextStoreName: string, request: $_model.ListContextStoreAPIKeysRequest): Promise<$_model.ListContextStoreAPIKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContextStoreAPIKeysWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Queries a list of context stores.
   * 
   * @param request - ListContextStoresRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContextStoresResponse
   */
  async listContextStoresWithOptions(agentSpace: string, request: $_model.ListContextStoresRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContextStoresResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextStoreName)) {
      query["contextStoreName"] = request.contextStoreName;
    }

    if (!$dara.isNull(request.contextType)) {
      query["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContextStores",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContextStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListContextStoresResponse({}));
  }

  /**
   * Queries a list of context stores.
   * 
   * @param request - ListContextStoresRequest
   * @returns ListContextStoresResponse
   */
  async listContextStores(agentSpace: string, request: $_model.ListContextStoresRequest): Promise<$_model.ListContextStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContextStoresWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the historical versions of a dataset in a specified agent space and returns the version names, descriptions, and creation time. Deleted versions are not returned in the list. Do not specify nextToken in the first request. For subsequent requests, use the nextToken from the previous response to continue paging.
   * 
   * @param request - ListDatasetVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatasetVersionsResponse
   */
  async listDatasetVersionsWithOptions(agentSpace: string, datasetName: string, request: $_model.ListDatasetVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatasetVersionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatasetVersions",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}/version`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatasetVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDatasetVersionsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the historical versions of a dataset in a specified agent space and returns the version names, descriptions, and creation time. Deleted versions are not returned in the list. Do not specify nextToken in the first request. For subsequent requests, use the nextToken from the previous response to continue paging.
   * 
   * @param request - ListDatasetVersionsRequest
   * @returns ListDatasetVersionsResponse
   */
  async listDatasetVersions(agentSpace: string, datasetName: string, request: $_model.ListDatasetVersionsRequest): Promise<$_model.ListDatasetVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDatasetVersionsWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Performs a paged query for datasets in a specified AgentSpace.
   * 
   * @remarks
   * You can filter datasets by a substring of the dataset name and by labels. The results prioritize favorited datasets and are sorted in descending order of creation time. Do not pass nextToken in the first request. For subsequent requests, use the nextToken returned in the response and keep the filter conditions and page size consistent. Pagination ends when an empty token is returned.
   * 
   * @param tmpReq - ListDatasetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatasetsResponse
   */
  async listDatasetsWithOptions(agentSpace: string, tmpReq: $_model.ListDatasetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatasetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDatasetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetName)) {
      query["datasetName"] = request.datasetName;
    }

    if (!$dara.isNull(request.labelsShrink)) {
      query["labels"] = request.labelsShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatasets",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatasetsResponse>(await this.callApi(params, req, runtime), new $_model.ListDatasetsResponse({}));
  }

  /**
   * Performs a paged query for datasets in a specified AgentSpace.
   * 
   * @remarks
   * You can filter datasets by a substring of the dataset name and by labels. The results prioritize favorited datasets and are sorted in descending order of creation time. Do not pass nextToken in the first request. For subsequent requests, use the nextToken returned in the response and keep the filter conditions and page size consistent. Pagination ends when an empty token is returned.
   * 
   * @param request - ListDatasetsRequest
   * @returns ListDatasetsResponse
   */
  async listDatasets(agentSpace: string, request: $_model.ListDatasetsRequest): Promise<$_model.ListDatasetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDatasetsWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries the list of evaluation runs.
   * 
   * @param request - ListEvaluationRunsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEvaluationRunsResponse
   */
  async listEvaluationRunsWithOptions(agentSpace: string, taskId: string, request: $_model.ListEvaluationRunsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEvaluationRunsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.runType)) {
      query["runType"] = request.runType;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvaluationRuns",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}/runs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEvaluationRunsResponse>(await this.callApi(params, req, runtime), new $_model.ListEvaluationRunsResponse({}));
  }

  /**
   * Queries the list of evaluation runs.
   * 
   * @param request - ListEvaluationRunsRequest
   * @returns ListEvaluationRunsResponse
   */
  async listEvaluationRuns(agentSpace: string, taskId: string, request: $_model.ListEvaluationRunsRequest): Promise<$_model.ListEvaluationRunsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEvaluationRunsWithOptions(agentSpace, taskId, request, headers, runtime);
  }

  /**
   * Queries the evaluation task list.
   * 
   * @param request - ListEvaluationTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEvaluationTasksResponse
   */
  async listEvaluationTasksWithOptions(request: $_model.ListEvaluationTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEvaluationTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.dataType)) {
      query["dataType"] = request.dataType;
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

    if (!$dara.isNull(request.taskMode)) {
      query["taskMode"] = request.taskMode;
    }

    if (!$dara.isNull(request.taskName)) {
      query["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvaluationTasks",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEvaluationTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListEvaluationTasksResponse({}));
  }

  /**
   * Queries the evaluation task list.
   * 
   * @param request - ListEvaluationTasksRequest
   * @returns ListEvaluationTasksResponse
   */
  async listEvaluationTasks(request: $_model.ListEvaluationTasksRequest): Promise<$_model.ListEvaluationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEvaluationTasksWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of evaluator skills.
   * 
   * @param request - ListEvaluatorSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEvaluatorSkillsResponse
   */
  async listEvaluatorSkillsWithOptions(name: string, request: $_model.ListEvaluatorSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEvaluatorSkillsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.evaluatorVersion)) {
      query["evaluatorVersion"] = request.evaluatorVersion;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvaluatorSkills",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluator/${$dara.URL.percentEncode(name)}/skills`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEvaluatorSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListEvaluatorSkillsResponse({}));
  }

  /**
   * Queries the list of evaluator skills.
   * 
   * @param request - ListEvaluatorSkillsRequest
   * @returns ListEvaluatorSkillsResponse
   */
  async listEvaluatorSkills(name: string, request: $_model.ListEvaluatorSkillsRequest): Promise<$_model.ListEvaluatorSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEvaluatorSkillsWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the list of evaluators.
   * 
   * @param request - ListEvaluatorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEvaluatorsResponse
   */
  async listEvaluatorsWithOptions(request: $_model.ListEvaluatorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEvaluatorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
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

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvaluators",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEvaluatorsResponse>(await this.callApi(params, req, runtime), new $_model.ListEvaluatorsResponse({}));
  }

  /**
   * Queries the list of evaluators.
   * 
   * @param request - ListEvaluatorsRequest
   * @returns ListEvaluatorsResponse
   */
  async listEvaluators(request: $_model.ListEvaluatorsRequest): Promise<$_model.ListEvaluatorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEvaluatorsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of experiment plans.
   * 
   * @remarks
   * Calls ListExperimentPlans to query the list of experiment plans under a specified AgentSpace for the current account. This operation supports fuzzy match by plan name, filtering by status, and pagination by using `offset` and `limit`.
   * 
   * @param request - ListExperimentPlansRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListExperimentPlansResponse
   */
  async listExperimentPlansWithOptions(agentSpace: string, request: $_model.ListExperimentPlansRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListExperimentPlansResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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

    if (!$dara.isNull(request.planName)) {
      query["planName"] = request.planName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListExperimentPlans",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experiments/${$dara.URL.percentEncode(agentSpace)}/plans`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListExperimentPlansResponse>(await this.callApi(params, req, runtime), new $_model.ListExperimentPlansResponse({}));
  }

  /**
   * Queries the list of experiment plans.
   * 
   * @remarks
   * Calls ListExperimentPlans to query the list of experiment plans under a specified AgentSpace for the current account. This operation supports fuzzy match by plan name, filtering by status, and pagination by using `offset` and `limit`.
   * 
   * @param request - ListExperimentPlansRequest
   * @returns ListExperimentPlansResponse
   */
  async listExperimentPlans(agentSpace: string, request: $_model.ListExperimentPlansRequest): Promise<$_model.ListExperimentPlansResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listExperimentPlansWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries the list of experiment runs.
   * 
   * @remarks
   * Calls ListExperimentRuns to query the experiment execution records of the current account in a specified AgentSpace. You can filter records by status, dataset, plan name, and experiment name, and use `page` and `pageSize` for pagination.
   * 
   * @param request - ListExperimentRunsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListExperimentRunsResponse
   */
  async listExperimentRunsWithOptions(agentSpace: string, request: $_model.ListExperimentRunsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListExperimentRunsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetId)) {
      query["datasetId"] = request.datasetId;
    }

    if (!$dara.isNull(request.experimentName)) {
      query["experimentName"] = request.experimentName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.planName)) {
      query["planName"] = request.planName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListExperimentRuns",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experimentruns/${$dara.URL.percentEncode(agentSpace)}/records`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListExperimentRunsResponse>(await this.callApi(params, req, runtime), new $_model.ListExperimentRunsResponse({}));
  }

  /**
   * Queries the list of experiment runs.
   * 
   * @remarks
   * Calls ListExperimentRuns to query the experiment execution records of the current account in a specified AgentSpace. You can filter records by status, dataset, plan name, and experiment name, and use `page` and `pageSize` for pagination.
   * 
   * @param request - ListExperimentRunsRequest
   * @returns ListExperimentRunsResponse
   */
  async listExperimentRuns(agentSpace: string, request: $_model.ListExperimentRunsRequest): Promise<$_model.ListExperimentRunsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listExperimentRunsWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries a list of gyms.
   * 
   * @param request - ListGymsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGymsResponse
   */
  async listGymsWithOptions(agentSpace: string, request: $_model.ListGymsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGymsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.desiredState)) {
      query["desiredState"] = request.desiredState;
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

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGyms",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGymsResponse>(await this.callApi(params, req, runtime), new $_model.ListGymsResponse({}));
  }

  /**
   * Queries a list of gyms.
   * 
   * @param request - ListGymsRequest
   * @returns ListGymsResponse
   */
  async listGyms(agentSpace: string, request: $_model.ListGymsRequest): Promise<$_model.ListGymsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGymsWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries the Loopie artifact files and subdirectory in a specified folder by using paging.
   * 
   * @remarks
   * The session artifact directory uses `threads/{threadId}/`, and the upload directory uses `upload/` (replace the placeholder with the actual session ID). The path must not contain `..`, backslashes, or control characters. When downloading a file, pass the returned file `path` to `GetLoopieArtifactDownloadUrl`.
   * 
   * @param request - ListLoopieArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLoopieArtifactsResponse
   */
  async listLoopieArtifactsWithOptions(name: string, request: $_model.ListLoopieArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListLoopieArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLoopieArtifacts",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLoopieArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListLoopieArtifactsResponse({}));
  }

  /**
   * Queries the Loopie artifact files and subdirectory in a specified folder by using paging.
   * 
   * @remarks
   * The session artifact directory uses `threads/{threadId}/`, and the upload directory uses `upload/` (replace the placeholder with the actual session ID). The path must not contain `..`, backslashes, or control characters. When downloading a file, pass the returned file `path` to `GetLoopieArtifactDownloadUrl`.
   * 
   * @param request - ListLoopieArtifactsRequest
   * @returns ListLoopieArtifactsResponse
   */
  async listLoopieArtifacts(name: string, request: $_model.ListLoopieArtifactsRequest): Promise<$_model.ListLoopieArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listLoopieArtifactsWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the Loopie session list by paging to retrieve information such as session IDs, titles, and statuses.
   * 
   * @remarks
   * Omit nextToken in the first request. If a non-empty nextToken is returned, continue pagination with the same filter conditions, even if the threads array on the current page is empty. When filtering for global assistant sessions, filter by attributes.entry_type equal to global_assistant in the returned items.
   * 
   * @param request - ListLoopieThreadsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLoopieThreadsResponse
   */
  async listLoopieThreadsWithOptions(name: string, request: $_model.ListLoopieThreadsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListLoopieThreadsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentspace)) {
      query["agentspace"] = request.agentspace;
    }

    if (!$dara.isNull(request.includeMission)) {
      query["includeMission"] = request.includeMission;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.objectId)) {
      query["objectId"] = request.objectId;
    }

    if (!$dara.isNull(request.objectType)) {
      query["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.threadId)) {
      query["threadId"] = request.threadId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLoopieThreads",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/agents/${$dara.URL.percentEncode(name)}/threads`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLoopieThreadsResponse>(await this.callApi(params, req, runtime), new $_model.ListLoopieThreadsResponse({}));
  }

  /**
   * Queries the Loopie session list by paging to retrieve information such as session IDs, titles, and statuses.
   * 
   * @remarks
   * Omit nextToken in the first request. If a non-empty nextToken is returned, continue pagination with the same filter conditions, even if the threads array on the current page is empty. When filtering for global assistant sessions, filter by attributes.entry_type equal to global_assistant in the returned items.
   * 
   * @param request - ListLoopieThreadsRequest
   * @returns ListLoopieThreadsResponse
   */
  async listLoopieThreads(name: string, request: $_model.ListLoopieThreadsRequest): Promise<$_model.ListLoopieThreadsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listLoopieThreadsWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists optimization projects.
   * 
   * @remarks
   * Performs a paged query of optimization projects in the Active state within an AgentSpace in ascending order by project name. Returns a 400 InvalidParameter fault if the paging parameters are invalid, and a 404 AgentSpaceNotExist fault if the space does not exist. The fault response includes the requestId, code, and message.
   * 
   * @param request - ListOptimizationProjectsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOptimizationProjectsResponse
   */
  async listOptimizationProjectsWithOptions(agentSpace: string, request: $_model.ListOptimizationProjectsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOptimizationProjectsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOptimizationProjects",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizationprojects`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOptimizationProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListOptimizationProjectsResponse({}));
  }

  /**
   * Lists optimization projects.
   * 
   * @remarks
   * Performs a paged query of optimization projects in the Active state within an AgentSpace in ascending order by project name. Returns a 400 InvalidParameter fault if the paging parameters are invalid, and a 404 AgentSpaceNotExist fault if the space does not exist. The fault response includes the requestId, code, and message.
   * 
   * @param request - ListOptimizationProjectsRequest
   * @returns ListOptimizationProjectsResponse
   */
  async listOptimizationProjects(agentSpace: string, request: $_model.ListOptimizationProjectsRequest): Promise<$_model.ListOptimizationProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOptimizationProjectsWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Performs a paging query on the run records of a specified optimization task. Full result references and frozen outputs are queried by calling GetOptimizeRun.
   * 
   * @param tmpReq - ListOptimizeRunsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOptimizeRunsResponse
   */
  async listOptimizeRunsWithOptions(agentSpace: string, optimizeTaskName: string, tmpReq: $_model.ListOptimizeRunsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOptimizeRunsResponse> {
    tmpReq.validate();
    let request = new $_model.ListOptimizeRunsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filters)) {
      request.filtersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filters, "filters", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filtersShrink)) {
      query["filters"] = request.filtersShrink;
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

    if (!$dara.isNull(request.windowStartTimeBegin)) {
      query["windowStartTimeBegin"] = request.windowStartTimeBegin;
    }

    if (!$dara.isNull(request.windowStartTimeEnd)) {
      query["windowStartTimeEnd"] = request.windowStartTimeEnd;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOptimizeRuns",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}/runs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOptimizeRunsResponse>(await this.callApi(params, req, runtime), new $_model.ListOptimizeRunsResponse({}));
  }

  /**
   * Performs a paging query on the run records of a specified optimization task. Full result references and frozen outputs are queried by calling GetOptimizeRun.
   * 
   * @param request - ListOptimizeRunsRequest
   * @returns ListOptimizeRunsResponse
   */
  async listOptimizeRuns(agentSpace: string, optimizeTaskName: string, request: $_model.ListOptimizeRunsRequest): Promise<$_model.ListOptimizeRunsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOptimizeRunsWithOptions(agentSpace, optimizeTaskName, request, headers, runtime);
  }

  /**
   * Performs a paging query for optimization tasks in a specified AgentSpace and returns the task status, configuration, and scheduling checkpoints.
   * 
   * @param request - ListOptimizeTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOptimizeTasksResponse
   */
  async listOptimizeTasksWithOptions(agentSpace: string, request: $_model.ListOptimizeTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOptimizeTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.hasActiveRun)) {
      query["hasActiveRun"] = request.hasActiveRun;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namePrefix)) {
      query["namePrefix"] = request.namePrefix;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOptimizeTasks",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOptimizeTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListOptimizeTasksResponse({}));
  }

  /**
   * Performs a paging query for optimization tasks in a specified AgentSpace and returns the task status, configuration, and scheduling checkpoints.
   * 
   * @param request - ListOptimizeTasksRequest
   * @returns ListOptimizeTasksResponse
   */
  async listOptimizeTasks(agentSpace: string, request: $_model.ListOptimizeTasksRequest): Promise<$_model.ListOptimizeTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOptimizeTasksWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries a list of pipeline draft summaries. Supports filtering by associated pipeline name and draft type.
   * 
   * @remarks
   * Queries draft or published snapshot summaries for a specified AgentSpace by associated pipeline name and draft type. The list does not return the full draft content.
   * 
   * @param request - ListPipelineDraftsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPipelineDraftsResponse
   */
  async listPipelineDraftsWithOptions(agentSpace: string, request: $_model.ListPipelineDraftsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPipelineDraftsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.draftType)) {
      query["draftType"] = request.draftType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pipelineName)) {
      query["pipelineName"] = request.pipelineName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPipelineDrafts",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline-drafts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPipelineDraftsResponse>(await this.callApi(params, req, runtime), new $_model.ListPipelineDraftsResponse({}));
  }

  /**
   * Queries a list of pipeline draft summaries. Supports filtering by associated pipeline name and draft type.
   * 
   * @remarks
   * Queries draft or published snapshot summaries for a specified AgentSpace by associated pipeline name and draft type. The list does not return the full draft content.
   * 
   * @param request - ListPipelineDraftsRequest
   * @returns ListPipelineDraftsResponse
   */
  async listPipelineDrafts(agentSpace: string, request: $_model.ListPipelineDraftsRequest): Promise<$_model.ListPipelineDraftsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPipelineDraftsWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Queries the pipeline run history. This operation supports filtering by status, trigger type, and time range, and uses cursor-based pagination.
   * 
   * @remarks
   * Calls the ListPipelineRuns operation to query the pipeline run history. You can filter the results by status, trigger type, and time range, and use cursor-based pagination.
   * 
   * @param request - ListPipelineRunsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPipelineRunsResponse
   */
  async listPipelineRunsWithOptions(agentSpace: string, pipelineName: string, request: $_model.ListPipelineRunsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPipelineRunsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.triggerType)) {
      query["triggerType"] = request.triggerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPipelineRuns",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/runs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPipelineRunsResponse>(await this.callApi(params, req, runtime), new $_model.ListPipelineRunsResponse({}));
  }

  /**
   * Queries the pipeline run history. This operation supports filtering by status, trigger type, and time range, and uses cursor-based pagination.
   * 
   * @remarks
   * Calls the ListPipelineRuns operation to query the pipeline run history. You can filter the results by status, trigger type, and time range, and use cursor-based pagination.
   * 
   * @param request - ListPipelineRunsRequest
   * @returns ListPipelineRunsResponse
   */
  async listPipelineRuns(agentSpace: string, pipelineName: string, request: $_model.ListPipelineRunsRequest): Promise<$_model.ListPipelineRunsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPipelineRunsWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Queries a list of pipelines. Supports filtering by name, schedule type, and schedule status, and uses cursor-based pagination.
   * 
   * @remarks
   * Calls ListPipelines to query a list of pipelines. Supports filtering by name, schedule type, and schedule status, and uses cursor-based pagination.
   * 
   * @param request - ListPipelinesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPipelinesResponse
   */
  async listPipelinesWithOptions(agentSpace: string, request: $_model.ListPipelinesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPipelinesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pipelineKind)) {
      query["pipelineKind"] = request.pipelineKind;
    }

    if (!$dara.isNull(request.pipelineName)) {
      query["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.scheduleStatus)) {
      query["scheduleStatus"] = request.scheduleStatus;
    }

    if (!$dara.isNull(request.scheduleType)) {
      query["scheduleType"] = request.scheduleType;
    }

    if (!$dara.isNull(request.sinkName)) {
      query["sinkName"] = request.sinkName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPipelines",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPipelinesResponse>(await this.callApi(params, req, runtime), new $_model.ListPipelinesResponse({}));
  }

  /**
   * Queries a list of pipelines. Supports filtering by name, schedule type, and schedule status, and uses cursor-based pagination.
   * 
   * @remarks
   * Calls ListPipelines to query a list of pipelines. Supports filtering by name, schedule type, and schedule status, and uses cursor-based pagination.
   * 
   * @param request - ListPipelinesRequest
   * @returns ListPipelinesResponse
   */
  async listPipelines(agentSpace: string, request: $_model.ListPipelinesRequest): Promise<$_model.ListPipelinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPipelinesWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Lists the resources associated with tags.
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
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "resourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["resourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2026-05-20",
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
   * Lists the resources associated with tags.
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
   * Pauses a pipeline.
   * 
   * @param request - PausePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PausePipelineResponse
   */
  async pausePipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.PausePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PausePipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PausePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/pause`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PausePipelineResponse>(await this.callApi(params, req, runtime), new $_model.PausePipelineResponse({}));
  }

  /**
   * Pauses a pipeline.
   * 
   * @param request - PausePipelineRequest
   * @returns PausePipelineResponse
   */
  async pausePipeline(agentSpace: string, pipelineName: string, request: $_model.PausePipelineRequest): Promise<$_model.PausePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.pausePipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Previews a pipeline. Runs a trial query based on the specified data source, node orchestration, and time range without creating pipeline resources, and returns a small amount of sample data to authenticate parameter settings and preview processing results.
   * 
   * @remarks
   * ## Request description
   * - agentSpace must be an AgentSpace created under the current account.
   * - source.type supports `logstore`, `dataset`, `trace`, and `oss`. If you select `logstore`, the project and Logstore used must be authorized in the AgentSpace and reside in the same region.
   * - If you select `oss`, specify source.oss and omit source.inputFields. The server infers the input fields and ignores fromTime and toTime. To preview directly, set pipeline.nodes to `[]`. Audio, video (`media`), and MCAP (`mcap`) support only the `where`, `extend`, and `project` row-by-row processing nodes. The id of each node must be non-empty and unique within the same pipeline.
   * - When previewing audio, video, and MCAP, the directory still lists objects, but no HEAD requests are sent to candidate files. A successful preview does not guarantee that the files can be imported. During formal execution, the service checks whether the files exist, are non-empty, and are readable before processing records.
   * - For other sources, you must pass a non-empty pipeline.nodes array and provide fromTime and toTime in Unix seconds. fromTime must be less than toTime.
   * - The preview returns up to 5 samples and filters out internal fields of the data source. OSS tries up to 5 candidate records per batch. Records that fail to be processed or are filtered out also count towards the limit, and no additional samples are provided. If the sample is empty but the schema can be inferred, meta.schema is still returned.
   * 
   * @param request - PreviewPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewPipelineResponse
   */
  async previewPipelineWithOptions(agentSpace: string, request: $_model.PreviewPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewPipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fromTime)) {
      body["fromTime"] = request.fromTime;
    }

    if (!$dara.isNull(request.pipeline)) {
      body["pipeline"] = request.pipeline;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    if (!$dara.isNull(request.toTime)) {
      body["toTime"] = request.toTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewPipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/preview`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewPipelineResponse>(await this.callApi(params, req, runtime), new $_model.PreviewPipelineResponse({}));
  }

  /**
   * Previews a pipeline. Runs a trial query based on the specified data source, node orchestration, and time range without creating pipeline resources, and returns a small amount of sample data to authenticate parameter settings and preview processing results.
   * 
   * @remarks
   * ## Request description
   * - agentSpace must be an AgentSpace created under the current account.
   * - source.type supports `logstore`, `dataset`, `trace`, and `oss`. If you select `logstore`, the project and Logstore used must be authorized in the AgentSpace and reside in the same region.
   * - If you select `oss`, specify source.oss and omit source.inputFields. The server infers the input fields and ignores fromTime and toTime. To preview directly, set pipeline.nodes to `[]`. Audio, video (`media`), and MCAP (`mcap`) support only the `where`, `extend`, and `project` row-by-row processing nodes. The id of each node must be non-empty and unique within the same pipeline.
   * - When previewing audio, video, and MCAP, the directory still lists objects, but no HEAD requests are sent to candidate files. A successful preview does not guarantee that the files can be imported. During formal execution, the service checks whether the files exist, are non-empty, and are readable before processing records.
   * - For other sources, you must pass a non-empty pipeline.nodes array and provide fromTime and toTime in Unix seconds. fromTime must be less than toTime.
   * - The preview returns up to 5 samples and filters out internal fields of the data source. OSS tries up to 5 candidate records per batch. Records that fail to be processed or are filtered out also count towards the limit, and no additional samples are provided. If the sample is empty but the schema can be inferred, meta.schema is still returned.
   * 
   * @param request - PreviewPipelineRequest
   * @returns PreviewPipelineResponse
   */
  async previewPipeline(agentSpace: string, request: $_model.PreviewPipelineRequest): Promise<$_model.PreviewPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewPipelineWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Saves or updates a single pipeline draft or published snapshot.
   * 
   * @remarks
   * Creates or updates a draft by draft ID in the specified AgentSpace. To save a published snapshot, provide the pipeline name and use published:<pipelineName> as the draft ID.
   * 
   * @param request - PutPipelineDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutPipelineDraftResponse
   */
  async putPipelineDraftWithOptions(agentSpace: string, draftId: string, request: $_model.PutPipelineDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PutPipelineDraftResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.draftType)) {
      body["draftType"] = request.draftType;
    }

    if (!$dara.isNull(request.payload)) {
      body["payload"] = request.payload;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.summary)) {
      body["summary"] = request.summary;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutPipelineDraft",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline-drafts/${$dara.URL.percentEncode(draftId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutPipelineDraftResponse>(await this.callApi(params, req, runtime), new $_model.PutPipelineDraftResponse({}));
  }

  /**
   * Saves or updates a single pipeline draft or published snapshot.
   * 
   * @remarks
   * Creates or updates a draft by draft ID in the specified AgentSpace. To save a published snapshot, provide the pipeline name and use published:<pipelineName> as the draft ID.
   * 
   * @param request - PutPipelineDraftRequest
   * @returns PutPipelineDraftResponse
   */
  async putPipelineDraft(agentSpace: string, draftId: string, request: $_model.PutPipelineDraftRequest): Promise<$_model.PutPipelineDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.putPipelineDraftWithOptions(agentSpace, draftId, request, headers, runtime);
  }

  /**
   * Removes an audit transformation object from the list.
   * 
   * @remarks
   * ## Request description
   * - DELETE /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} includes only three required path parameters and does not include a JSON request body or query parameters.
   * - Data is isolated by the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - If type is set to gateway, only the ID in configJson.audit_enabled_gateway_instances is removed. If type is set to trace, only the ID in configJson.audit_enabled_trace_apps is removed. Other configuration fields are retained.
   * - An HTTP 204 response with no response body indicates that the member is already in the unselected state. Repeated calls when the member is unselected also return 204 instead of 404. If the current AgentSpace does not have an audit configuration, a new configuration is not created for the delete operation.
   * - The removal operation only modifies the list membership and does not synchronously stop the transformation task. After the change takes effect, the coordinator asynchronously processes the task changes.
   * - The error response is an ErrorResponse object that includes requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through from the backend as-is.
   * 
   * @param request - RemoveAuditConversionSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveAuditConversionSourceResponse
   */
  async removeAuditConversionSourceWithOptions(agentSpace: string, type: string, instanceID: string, request: $_model.RemoveAuditConversionSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveAuditConversionSourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveAuditConversionSource",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/audit/sources/${$dara.URL.percentEncode(type)}/${$dara.URL.percentEncode(instanceID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RemoveAuditConversionSourceResponse>(await this.callApi(params, req, runtime), new $_model.RemoveAuditConversionSourceResponse({}));
  }

  /**
   * Removes an audit transformation object from the list.
   * 
   * @remarks
   * ## Request description
   * - DELETE /agentspace/{agentSpace}/audit/sources/{type}/{instanceID} includes only three required path parameters and does not include a JSON request body or query parameters.
   * - Data is isolated by the complete tenant key consisting of user_id, agent_space, and region_id. The agentSpace parameter is obtained from the path. The user ID and region are obtained from the trusted identity headers of the gateway. The region header is X-Acs-System-Region-Id and cannot be overridden by the request body or query parameters. The service verifies the access permissions and region matching for the AgentSpace.
   * - If type is set to gateway, only the ID in configJson.audit_enabled_gateway_instances is removed. If type is set to trace, only the ID in configJson.audit_enabled_trace_apps is removed. Other configuration fields are retained.
   * - An HTTP 204 response with no response body indicates that the member is already in the unselected state. Repeated calls when the member is unselected also return 204 instead of 404. If the current AgentSpace does not have an audit configuration, a new configuration is not created for the delete operation.
   * - The removal operation only modifies the list membership and does not synchronously stop the transformation task. After the change takes effect, the coordinator asynchronously processes the task changes.
   * - The error response is an ErrorResponse object that includes requestId (the value of the request ID header, which may be an empty string if missing), code, and message. Error HTTP status codes and response bodies are passed through from the backend as-is.
   * 
   * @param request - RemoveAuditConversionSourceRequest
   * @returns RemoveAuditConversionSourceResponse
   */
  async removeAuditConversionSource(agentSpace: string, type: string, instanceID: string, request: $_model.RemoveAuditConversionSourceRequest): Promise<$_model.RemoveAuditConversionSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeAuditConversionSourceWithOptions(agentSpace, type, instanceID, request, headers, runtime);
  }

  /**
   * Resumes a pipeline.
   * 
   * @param request - ResumePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumePipelineResponse
   */
  async resumePipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.ResumePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResumePipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/resume`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResumePipelineResponse>(await this.callApi(params, req, runtime), new $_model.ResumePipelineResponse({}));
  }

  /**
   * Resumes a pipeline.
   * 
   * @param request - ResumePipelineRequest
   * @returns ResumePipelineResponse
   */
  async resumePipeline(agentSpace: string, pipelineName: string, request: $_model.ResumePipelineRequest): Promise<$_model.ResumePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resumePipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Manually triggers a pipeline execution.
   * 
   * @param request - RunPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunPipelineResponse
   */
  async runPipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.RunPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RunPipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backfill)) {
      body["backfill"] = request.backfill;
    }

    if (!$dara.isNull(request.fromTime)) {
      body["fromTime"] = request.fromTime;
    }

    if (!$dara.isNull(request.output)) {
      body["output"] = request.output;
    }

    if (!$dara.isNull(request.toTime)) {
      body["toTime"] = request.toTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RunPipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/run`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunPipelineResponse>(await this.callApi(params, req, runtime), new $_model.RunPipelineResponse({}));
  }

  /**
   * Manually triggers a pipeline execution.
   * 
   * @param request - RunPipelineRequest
   * @returns RunPipelineResponse
   */
  async runPipeline(agentSpace: string, pipelineName: string, request: $_model.RunPipelineRequest): Promise<$_model.RunPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.runPipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Searches the context.
   * 
   * @param request - SearchContextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchContextResponse
   */
  async searchContextWithOptions(agentSpace: string, contextStoreName: string, request: $_model.SearchContextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchContextResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      body["filter"] = request.filter;
    }

    if (!$dara.isNull(request.formatted)) {
      body["formatted"] = request.formatted;
    }

    if (!$dara.isNull(request.includeInactive)) {
      body["includeInactive"] = request.includeInactive;
    }

    if (!$dara.isNull(request.limit)) {
      body["limit"] = request.limit;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.retrievalOption)) {
      body["retrievalOption"] = request.retrievalOption;
    }

    if (!$dara.isNull(request.scope)) {
      body["scope"] = request.scope;
    }

    if (!$dara.isNull(request.strategyIds)) {
      body["strategyIds"] = request.strategyIds;
    }

    if (!$dara.isNull(request.threshold)) {
      body["threshold"] = request.threshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchContext",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context/search`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchContextResponse>(await this.callApi(params, req, runtime), new $_model.SearchContextResponse({}));
  }

  /**
   * Searches the context.
   * 
   * @param request - SearchContextRequest
   * @returns SearchContextResponse
   */
  async searchContext(agentSpace: string, contextStoreName: string, request: $_model.SearchContextRequest): Promise<$_model.SearchContextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchContextWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Adds or updates tags.
   * 
   * @param request - TagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      body["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      body["tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2026-05-20",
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
   * Adds or updates tags.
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
   * Terminates a pipeline.
   * 
   * @param request - TerminatePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TerminatePipelineResponse
   */
  async terminatePipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.TerminatePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TerminatePipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TerminatePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}/terminate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TerminatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.TerminatePipelineResponse({}));
  }

  /**
   * Terminates a pipeline.
   * 
   * @param request - TerminatePipelineRequest
   * @returns TerminatePipelineResponse
   */
  async terminatePipeline(agentSpace: string, pipelineName: string, request: $_model.TerminatePipelineRequest): Promise<$_model.TerminatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.terminatePipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

  /**
   * Disassociates tags.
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
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "resourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tagKey)) {
      request.tagKeyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagKey, "tagKey", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["all"] = request.all;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["resourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKeyShrink)) {
      query["tagKey"] = request.tagKeyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2026-05-20",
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
   * Disassociates tags.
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
   * Updates an AgentSpace.
   * 
   * @param request - UpdateAgentSpaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentSpaceResponse
   */
  async updateAgentSpaceWithOptions(agentSpace: string, request: $_model.UpdateAgentSpaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentSpaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cmsWorkspace)) {
      body["cmsWorkspace"] = request.cmsWorkspace;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentSpace",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentSpaceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentSpaceResponse({}));
  }

  /**
   * Updates an AgentSpace.
   * 
   * @param request - UpdateAgentSpaceRequest
   * @returns UpdateAgentSpaceResponse
   */
  async updateAgentSpace(agentSpace: string, request: $_model.UpdateAgentSpaceRequest): Promise<$_model.UpdateAgentSpaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentSpaceWithOptions(agentSpace, request, headers, runtime);
  }

  /**
   * Updates the context store configuration.
   * 
   * @param request - UpdateContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateContextStoreResponse
   */
  async updateContextStoreWithOptions(agentSpace: string, contextStoreName: string, request: $_model.UpdateContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateContextStoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.changeNote)) {
      body["changeNote"] = request.changeNote;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.contextType)) {
      body["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.expectedRuntimeRecallRevision)) {
      body["expectedRuntimeRecallRevision"] = request.expectedRuntimeRecallRevision;
    }

    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateContextStore",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.UpdateContextStoreResponse({}));
  }

  /**
   * Updates the context store configuration.
   * 
   * @param request - UpdateContextStoreRequest
   * @returns UpdateContextStoreResponse
   */
  async updateContextStore(agentSpace: string, contextStoreName: string, request: $_model.UpdateContextStoreRequest): Promise<$_model.UpdateContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateContextStoreWithOptions(agentSpace, contextStoreName, request, headers, runtime);
  }

  /**
   * Updates the description of a dataset and adds, renames, or deletes fields based on the target schema.
   * 
   * @param request - UpdateDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDatasetResponse
   */
  async updateDatasetWithOptions(agentSpace: string, datasetName: string, request: $_model.UpdateDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDatasetResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.renames)) {
      body["renames"] = request.renames;
    }

    if (!$dara.isNull(request.schema)) {
      body["schema"] = request.schema;
    }

    if (!$dara.isNull(request.ttlDays)) {
      body["ttlDays"] = request.ttlDays;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataset",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDatasetResponse({}));
  }

  /**
   * Updates the description of a dataset and adds, renames, or deletes fields based on the target schema.
   * 
   * @param request - UpdateDatasetRequest
   * @returns UpdateDatasetResponse
   */
  async updateDataset(agentSpace: string, datasetName: string, request: $_model.UpdateDatasetRequest): Promise<$_model.UpdateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDatasetWithOptions(agentSpace, datasetName, request, headers, runtime);
  }

  /**
   * Updates an evaluation run.
   * 
   * @param request - UpdateEvaluationRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluationRunResponse
   */
  async updateEvaluationRunWithOptions(agentSpace: string, taskId: string, runId: string, request: $_model.UpdateEvaluationRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluationRunResponse> {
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
      action: "UpdateEvaluationRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}/run/${$dara.URL.percentEncode(runId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluationRunResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluationRunResponse({}));
  }

  /**
   * Updates an evaluation run.
   * 
   * @param request - UpdateEvaluationRunRequest
   * @returns UpdateEvaluationRunResponse
   */
  async updateEvaluationRun(agentSpace: string, taskId: string, runId: string, request: $_model.UpdateEvaluationRunRequest): Promise<$_model.UpdateEvaluationRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluationRunWithOptions(agentSpace, taskId, runId, request, headers, runtime);
  }

  /**
   * Updates an evaluation task.
   * 
   * @param request - UpdateEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluationTaskResponse
   */
  async updateEvaluationTaskWithOptions(agentSpace: string, taskId: string, request: $_model.UpdateEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluationTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.dataFilter)) {
      body["dataFilter"] = request.dataFilter;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.runStrategies)) {
      body["runStrategies"] = request.runStrategies;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEvaluationTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluationTaskResponse({}));
  }

  /**
   * Updates an evaluation task.
   * 
   * @param request - UpdateEvaluationTaskRequest
   * @returns UpdateEvaluationTaskResponse
   */
  async updateEvaluationTask(agentSpace: string, taskId: string, request: $_model.UpdateEvaluationTaskRequest): Promise<$_model.UpdateEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluationTaskWithOptions(agentSpace, taskId, request, headers, runtime);
  }

  /**
   * Updates an evaluator.
   * 
   * @param request - UpdateEvaluatorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluatorResponse
   */
  async updateEvaluatorWithOptions(agentSpace: string, name: string, request: $_model.UpdateEvaluatorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluatorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotations)) {
      body["annotations"] = request.annotations;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.createVersion)) {
      body["createVersion"] = request.createVersion;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.properties)) {
      body["properties"] = request.properties;
    }

    if (!$dara.isNull(request.skills)) {
      body["skills"] = request.skills;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.versionDescription)) {
      body["versionDescription"] = request.versionDescription;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEvaluator",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(name)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluatorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluatorResponse({}));
  }

  /**
   * Updates an evaluator.
   * 
   * @param request - UpdateEvaluatorRequest
   * @returns UpdateEvaluatorResponse
   */
  async updateEvaluator(agentSpace: string, name: string, request: $_model.UpdateEvaluatorRequest): Promise<$_model.UpdateEvaluatorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluatorWithOptions(agentSpace, name, request, headers, runtime);
  }

  /**
   * Updates an evaluator skill.
   * 
   * @param request - UpdateEvaluatorSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluatorSkillResponse
   */
  async updateEvaluatorSkillWithOptions(name: string, skillName: string, request: $_model.UpdateEvaluatorSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluatorSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpace)) {
      query["agentSpace"] = request.agentSpace;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.evaluatorVersion)) {
      body["evaluatorVersion"] = request.evaluatorVersion;
    }

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEvaluatorSkill",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluator/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluatorSkillResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluatorSkillResponse({}));
  }

  /**
   * Updates an evaluator skill.
   * 
   * @param request - UpdateEvaluatorSkillRequest
   * @returns UpdateEvaluatorSkillResponse
   */
  async updateEvaluatorSkill(name: string, skillName: string, request: $_model.UpdateEvaluatorSkillRequest): Promise<$_model.UpdateEvaluatorSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluatorSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Updates the status of an evaluator version.
   * 
   * @remarks
   * Publishes a saved evaluator draft, takes a published version offline, or brings an offline version back online.
   * 
   * @param request - UpdateEvaluatorVersionStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluatorVersionStatusResponse
   */
  async updateEvaluatorVersionStatusWithOptions(agentSpace: string, name: string, request: $_model.UpdateEvaluatorVersionStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluatorVersionStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expectedStatus)) {
      body["expectedStatus"] = request.expectedStatus;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.versionDescription)) {
      body["versionDescription"] = request.versionDescription;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEvaluatorVersionStatus",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluators/${$dara.URL.percentEncode(agentSpace)}/${$dara.URL.percentEncode(name)}/version-status`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluatorVersionStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluatorVersionStatusResponse({}));
  }

  /**
   * Updates the status of an evaluator version.
   * 
   * @remarks
   * Publishes a saved evaluator draft, takes a published version offline, or brings an offline version back online.
   * 
   * @param request - UpdateEvaluatorVersionStatusRequest
   * @returns UpdateEvaluatorVersionStatusResponse
   */
  async updateEvaluatorVersionStatus(agentSpace: string, name: string, request: $_model.UpdateEvaluatorVersionStatusRequest): Promise<$_model.UpdateEvaluatorVersionStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluatorVersionStatusWithOptions(agentSpace, name, request, headers, runtime);
  }

  /**
   * Updates an experiment plan.
   * 
   * @remarks
   * Updates a specified experiment plan by calling UpdateExperimentPlan. Unpassed fields remain unchanged. Only plans created by the current account can be updated.
   * 
   * @param request - UpdateExperimentPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateExperimentPlanResponse
   */
  async updateExperimentPlanWithOptions(agentSpace: string, planId: string, request: $_model.UpdateExperimentPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateExperimentPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.datasetId)) {
      body["datasetId"] = request.datasetId;
    }

    if (!$dara.isNull(request.datasetProject)) {
      body["datasetProject"] = request.datasetProject;
    }

    if (!$dara.isNull(request.datasetVersion)) {
      body["datasetVersion"] = request.datasetVersion;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.experimentType)) {
      body["experimentType"] = request.experimentType;
    }

    if (!$dara.isNull(request.experiments)) {
      body["experiments"] = request.experiments;
    }

    if (!$dara.isNull(request.input)) {
      body["input"] = request.input;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.planName)) {
      body["planName"] = request.planName;
    }

    if (!$dara.isNull(request.querySql)) {
      body["querySql"] = request.querySql;
    }

    if (!$dara.isNull(request.selectedItemIds)) {
      body["selectedItemIds"] = request.selectedItemIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateExperimentPlan",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experiments/${$dara.URL.percentEncode(agentSpace)}/plans/${$dara.URL.percentEncode(planId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateExperimentPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateExperimentPlanResponse({}));
  }

  /**
   * Updates an experiment plan.
   * 
   * @remarks
   * Updates a specified experiment plan by calling UpdateExperimentPlan. Unpassed fields remain unchanged. Only plans created by the current account can be updated.
   * 
   * @param request - UpdateExperimentPlanRequest
   * @returns UpdateExperimentPlanResponse
   */
  async updateExperimentPlan(agentSpace: string, planId: string, request: $_model.UpdateExperimentPlanRequest): Promise<$_model.UpdateExperimentPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateExperimentPlanWithOptions(agentSpace, planId, request, headers, runtime);
  }

  /**
   * Updates an experiment run.
   * 
   * @remarks
   * Calls UpdateExperimentRun to update the name, status, and task counts of an experiment record. Fields that are not specified remain unchanged. Typical sequence for an offline experiment: running → progress writeback → completed.
   * 
   * @param request - UpdateExperimentRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateExperimentRunResponse
   */
  async updateExperimentRunWithOptions(agentSpace: string, recordId: string, request: $_model.UpdateExperimentRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateExperimentRunResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.completedAt)) {
      body["completedAt"] = request.completedAt;
    }

    if (!$dara.isNull(request.completedTasks)) {
      body["completedTasks"] = request.completedTasks;
    }

    if (!$dara.isNull(request.executedAt)) {
      body["executedAt"] = request.executedAt;
    }

    if (!$dara.isNull(request.failedTasks)) {
      body["failedTasks"] = request.failedTasks;
    }

    if (!$dara.isNull(request.recordName)) {
      body["recordName"] = request.recordName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.totalTasks)) {
      body["totalTasks"] = request.totalTasks;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateExperimentRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/api/v1/experimentruns/${$dara.URL.percentEncode(agentSpace)}/records/${$dara.URL.percentEncode(recordId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateExperimentRunResponse>(await this.callApi(params, req, runtime), new $_model.UpdateExperimentRunResponse({}));
  }

  /**
   * Updates an experiment run.
   * 
   * @remarks
   * Calls UpdateExperimentRun to update the name, status, and task counts of an experiment record. Fields that are not specified remain unchanged. Typical sequence for an offline experiment: running → progress writeback → completed.
   * 
   * @param request - UpdateExperimentRunRequest
   * @returns UpdateExperimentRunResponse
   */
  async updateExperimentRun(agentSpace: string, recordId: string, request: $_model.UpdateExperimentRunRequest): Promise<$_model.UpdateExperimentRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateExperimentRunWithOptions(agentSpace, recordId, request, headers, runtime);
  }

  /**
   * Updates a gym.
   * 
   * @param request - UpdateGymRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGymResponse
   */
  async updateGymWithOptions(agentSpace: string, gymId: string, request: $_model.UpdateGymRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGymResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.desiredState)) {
      body["desiredState"] = request.desiredState;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGym",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/gyms/${$dara.URL.percentEncode(gymId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGymResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGymResponse({}));
  }

  /**
   * Updates a gym.
   * 
   * @param request - UpdateGymRequest
   * @returns UpdateGymResponse
   */
  async updateGym(agentSpace: string, gymId: string, request: $_model.UpdateGymRequest): Promise<$_model.UpdateGymResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGymWithOptions(agentSpace, gymId, request, headers, runtime);
  }

  /**
   * Updates an optimization project.
   * 
   * @remarks
   * Updates the configurations explicitly passed in the request body and synchronizes only the task policies affected by the changes. Returns 400 InvalidParameter if a parameter is invalid. Returns 404 AgentSpaceNotExist or 404 OptimizationProjectNotExist if the space or project does not exist. Returns 409 IdempotentParameterMismatch if the same token is used for different requests. Returns 409 OptimizationProjectConflict if a resource status conflict occurs. Returns 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - UpdateOptimizationProjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOptimizationProjectResponse
   */
  async updateOptimizationProjectWithOptions(agentSpace: string, projectName: string, request: $_model.UpdateOptimizationProjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOptimizationProjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOptimizationProject",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizationprojects/${$dara.URL.percentEncode(projectName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOptimizationProjectResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOptimizationProjectResponse({}));
  }

  /**
   * Updates an optimization project.
   * 
   * @remarks
   * Updates the configurations explicitly passed in the request body and synchronizes only the task policies affected by the changes. Returns 400 InvalidParameter if a parameter is invalid. Returns 404 AgentSpaceNotExist or 404 OptimizationProjectNotExist if the space or project does not exist. Returns 409 IdempotentParameterMismatch if the same token is used for different requests. Returns 409 OptimizationProjectConflict if a resource status conflict occurs. Returns 409 AgentSpaceOperationInProgress if the AgentSpace is processing other resource operations. The error response includes requestId, code, and message.
   * 
   * @param request - UpdateOptimizationProjectRequest
   * @returns UpdateOptimizationProjectResponse
   */
  async updateOptimizationProject(agentSpace: string, projectName: string, request: $_model.UpdateOptimizationProjectRequest): Promise<$_model.UpdateOptimizationProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOptimizationProjectWithOptions(agentSpace, projectName, request, headers, runtime);
  }

  /**
   * Cancels a run by setting status to Cancelled, or retries a failed artifact application by setting extra.application.action to retry without specifying status.
   * 
   * @param request - UpdateOptimizeRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOptimizeRunResponse
   */
  async updateOptimizeRunWithOptions(agentSpace: string, optimizeTaskName: string, optimizeRunId: string, request: $_model.UpdateOptimizeRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOptimizeRunResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extra)) {
      body["extra"] = request.extra;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOptimizeRun",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}/runs/${$dara.URL.percentEncode(optimizeRunId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOptimizeRunResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOptimizeRunResponse({}));
  }

  /**
   * Cancels a run by setting status to Cancelled, or retries a failed artifact application by setting extra.application.action to retry without specifying status.
   * 
   * @param request - UpdateOptimizeRunRequest
   * @returns UpdateOptimizeRunResponse
   */
  async updateOptimizeRun(agentSpace: string, optimizeTaskName: string, optimizeRunId: string, request: $_model.UpdateOptimizeRunRequest): Promise<$_model.UpdateOptimizeRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOptimizeRunWithOptions(agentSpace, optimizeTaskName, optimizeRunId, request, headers, runtime);
  }

  /**
   * Updates the status and type-specific configurations of a specified optimization task.
   * 
   * @param request - UpdateOptimizeTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOptimizeTaskResponse
   */
  async updateOptimizeTaskWithOptions(agentSpace: string, optimizeTaskName: string, request: $_model.UpdateOptimizeTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOptimizeTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.expectedUpdateTime)) {
      body["expectedUpdateTime"] = request.expectedUpdateTime;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOptimizeTask",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/optimizetasks/${$dara.URL.percentEncode(optimizeTaskName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOptimizeTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOptimizeTaskResponse({}));
  }

  /**
   * Updates the status and type-specific configurations of a specified optimization task.
   * 
   * @param request - UpdateOptimizeTaskRequest
   * @returns UpdateOptimizeTaskResponse
   */
  async updateOptimizeTask(agentSpace: string, optimizeTaskName: string, request: $_model.UpdateOptimizeTaskRequest): Promise<$_model.UpdateOptimizeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOptimizeTaskWithOptions(agentSpace, optimizeTaskName, request, headers, runtime);
  }

  /**
   * Updates a pipeline.
   * 
   * @param request - UpdatePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePipelineResponse
   */
  async updatePipelineWithOptions(agentSpace: string, pipelineName: string, request: $_model.UpdatePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePipelineResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.executePolicy)) {
      body["executePolicy"] = request.executePolicy;
    }

    if (!$dara.isNull(request.pipeline)) {
      body["pipeline"] = request.pipeline;
    }

    if (!$dara.isNull(request.sink)) {
      body["sink"] = request.sink;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePipeline",
      version: "2026-05-20",
      protocol: "HTTPS",
      pathname: `/agentspace/${$dara.URL.percentEncode(agentSpace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePipelineResponse({}));
  }

  /**
   * Updates a pipeline.
   * 
   * @param request - UpdatePipelineRequest
   * @returns UpdatePipelineResponse
   */
  async updatePipeline(agentSpace: string, pipelineName: string, request: $_model.UpdatePipelineRequest): Promise<$_model.UpdatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePipelineWithOptions(agentSpace, pipelineName, request, headers, runtime);
  }

}
