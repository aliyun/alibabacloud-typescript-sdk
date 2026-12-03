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
    this._productId = "ververica";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ververica", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Executes a scheduled plan.
   * 
   * @param headers - ApplyScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyScheduledPlanResponse
   */
  async applyScheduledPlanWithOptions(namespace: string, scheduledPlanId: string, headers: $_model.ApplyScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyScheduledPlanResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans/${$dara.URL.percentEncode(scheduledPlanId)}%3Aapply`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.ApplyScheduledPlanResponse({}));
  }

  /**
   * Executes a scheduled plan.
   * @returns ApplyScheduledPlanResponse
   */
  async applyScheduledPlan(namespace: string, scheduledPlanId: string): Promise<$_model.ApplyScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ApplyScheduledPlanHeaders({ });
    return await this.applyScheduledPlanWithOptions(namespace, scheduledPlanId, headers, runtime);
  }

  /**
   * 取消调试
   * 
   * @param request - CancelSqlPreviewRequest
   * @param headers - CancelSqlPreviewHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelSqlPreviewResponse
   */
  async cancelSqlPreviewWithOptions(namespace: string, request: $_model.CancelSqlPreviewRequest, headers: $_model.CancelSqlPreviewHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CancelSqlPreviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryId)) {
      query["queryId"] = request.queryId;
    }

    if (!$dara.isNull(request.sessionClusterName)) {
      query["sessionClusterName"] = request.sessionClusterName;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelSqlPreview",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-preview/cancel`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelSqlPreviewResponse>(await this.callApi(params, req, runtime), new $_model.CancelSqlPreviewResponse({}));
  }

  /**
   * 取消调试
   * 
   * @param request - CancelSqlPreviewRequest
   * @returns CancelSqlPreviewResponse
   */
  async cancelSqlPreview(namespace: string, request: $_model.CancelSqlPreviewRequest): Promise<$_model.CancelSqlPreviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CancelSqlPreviewHeaders({ });
    return await this.cancelSqlPreviewWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Initiates a streaming conversation with an AI agent.
   * 
   * @remarks
   * Initiates a streaming conversation with an AI agent.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - ChatAiAgentRequest
   * @param headers - ChatAiAgentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatAiAgentResponse
   */
  async *chatAiAgentWithSSE(namespace: string, request: $_model.ChatAiAgentRequest, headers: $_model.ChatAiAgentHeaders, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ChatAiAgentResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.hitlDecisions)) {
      body["hitlDecisions"] = request.hitlDecisions;
    }

    if (!$dara.isNull(request.refs)) {
      body["refs"] = request.refs;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userMessage)) {
      body["userMessage"] = request.userMessage;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChatAiAgent",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/advisor/v2/namespaces/${$dara.URL.percentEncode(namespace)}/ai-agent/stream/agent/v2/chat`,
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
        yield $dara.cast<$_model.ChatAiAgentResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.ChatAiAgentResponse({}));
      }

    }
  }

  /**
   * Initiates a streaming conversation with an AI agent.
   * 
   * @remarks
   * Initiates a streaming conversation with an AI agent.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - ChatAiAgentRequest
   * @param headers - ChatAiAgentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatAiAgentResponse
   */
  async chatAiAgentWithOptions(namespace: string, request: $_model.ChatAiAgentRequest, headers: $_model.ChatAiAgentHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ChatAiAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.hitlDecisions)) {
      body["hitlDecisions"] = request.hitlDecisions;
    }

    if (!$dara.isNull(request.refs)) {
      body["refs"] = request.refs;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userMessage)) {
      body["userMessage"] = request.userMessage;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChatAiAgent",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/advisor/v2/namespaces/${$dara.URL.percentEncode(namespace)}/ai-agent/stream/agent/v2/chat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChatAiAgentResponse>(await this.callApi(params, req, runtime), new $_model.ChatAiAgentResponse({}));
  }

  /**
   * Initiates a streaming conversation with an AI agent.
   * 
   * @remarks
   * Initiates a streaming conversation with an AI agent.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - ChatAiAgentRequest
   * @returns ChatAiAgentResponse
   */
  async chatAiAgent(namespace: string, request: $_model.ChatAiAgentRequest): Promise<$_model.ChatAiAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ChatAiAgentHeaders({ });
    return await this.chatAiAgentWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a custom role in a specified project workspace and specifies the directly granted and denied permissions.
   * 
   * @remarks
   * Creates a custom role in a specified project workspace and specifies the directly granted and denied permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateCustomRoleRequest
   * @param headers - CreateCustomRoleHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomRoleResponse
   */
  async createCustomRoleWithOptions(namespace: string, request: $_model.CreateCustomRoleRequest, headers: $_model.CreateCustomRoleHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomRoleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deniedPolicyIds)) {
      body["deniedPolicyIds"] = request.deniedPolicyIds;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.policyIds)) {
      body["policyIds"] = request.policyIds;
    }

    if (!$dara.isNull(request.roleName)) {
      body["roleName"] = request.roleName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomRole",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/rbac/custom-role/full`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomRoleResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomRoleResponse({}));
  }

  /**
   * Creates a custom role in a specified project workspace and specifies the directly granted and denied permissions.
   * 
   * @remarks
   * Creates a custom role in a specified project workspace and specifies the directly granted and denied permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateCustomRoleRequest
   * @returns CreateCustomRoleResponse
   */
  async createCustomRole(namespace: string, request: $_model.CreateCustomRoleRequest): Promise<$_model.CreateCustomRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateCustomRoleHeaders({ });
    return await this.createCustomRoleWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a deployed job.
   * 
   * @remarks
   * Creates a deployed job.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend installing and using the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, append the `AlibabaCloud-Agent-Skills/custom` identifier to the `User-Agent` request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateDeploymentRequest
   * @param headers - CreateDeploymentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeploymentResponse
   */
  async createDeploymentWithOptions(namespace: string, request: $_model.CreateDeploymentRequest, headers: $_model.CreateDeploymentHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeploymentResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeployment",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeploymentResponse({}));
  }

  /**
   * Creates a deployed job.
   * 
   * @remarks
   * Creates a deployed job.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend installing and using the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, append the `AlibabaCloud-Agent-Skills/custom` identifier to the `User-Agent` request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateDeploymentRequest
   * @returns CreateDeploymentResponse
   */
  async createDeployment(namespace: string, request: $_model.CreateDeploymentRequest): Promise<$_model.CreateDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateDeploymentHeaders({ });
    return await this.createDeploymentWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a draft for an SQL or data ingestion job.
   * 
   * @remarks
   * Creates a draft for an SQL or data ingestion job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateDeploymentDraftRequest
   * @param headers - CreateDeploymentDraftHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeploymentDraftResponse
   */
  async createDeploymentDraftWithOptions(namespace: string, request: $_model.CreateDeploymentDraftRequest, headers: $_model.CreateDeploymentDraftHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeploymentDraftResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeploymentDraft",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeploymentDraftResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeploymentDraftResponse({}));
  }

  /**
   * Creates a draft for an SQL or data ingestion job.
   * 
   * @remarks
   * Creates a draft for an SQL or data ingestion job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateDeploymentDraftRequest
   * @returns CreateDeploymentDraftResponse
   */
  async createDeploymentDraft(namespace: string, request: $_model.CreateDeploymentDraftRequest): Promise<$_model.CreateDeploymentDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateDeploymentDraftHeaders({ });
    return await this.createDeploymentDraftWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a deployment target.
   * 
   * @param request - CreateDeploymentTargetRequest
   * @param headers - CreateDeploymentTargetHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeploymentTargetResponse
   */
  async createDeploymentTargetWithOptions(namespace: string, request: $_model.CreateDeploymentTargetRequest, headers: $_model.CreateDeploymentTargetHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeploymentTargetResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentTargetName)) {
      query["deploymentTargetName"] = request.deploymentTargetName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeploymentTarget",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeploymentTargetResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeploymentTargetResponse({}));
  }

  /**
   * Creates a deployment target.
   * 
   * @param request - CreateDeploymentTargetRequest
   * @returns CreateDeploymentTargetResponse
   */
  async createDeploymentTarget(namespace: string, request: $_model.CreateDeploymentTargetRequest): Promise<$_model.CreateDeploymentTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateDeploymentTargetHeaders({ });
    return await this.createDeploymentTargetWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a deployment target.
   * 
   * @remarks
   * The original API operation for creating a deployment target only supports creating deployment targets with fixed or elastic resources. The new API operation supports creating deployment targets with fixed resources, elastic resources, or a mixed pattern.
   * > **AI/Agent invocation guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend installing and using the [platform\\"s official skill encapsulation](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateDeploymentTargetV2Request
   * @param headers - CreateDeploymentTargetV2Headers
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeploymentTargetV2Response
   */
  async createDeploymentTargetV2WithOptions(namespace: string, request: $_model.CreateDeploymentTargetV2Request, headers: $_model.CreateDeploymentTargetV2Headers, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeploymentTargetV2Response> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentTargetName)) {
      query["deploymentTargetName"] = request.deploymentTargetName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeploymentTargetV2",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets/support-elastic`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeploymentTargetV2Response>(await this.callApi(params, req, runtime), new $_model.CreateDeploymentTargetV2Response({}));
  }

  /**
   * Creates a deployment target.
   * 
   * @remarks
   * The original API operation for creating a deployment target only supports creating deployment targets with fixed or elastic resources. The new API operation supports creating deployment targets with fixed resources, elastic resources, or a mixed pattern.
   * > **AI/Agent invocation guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend installing and using the [platform\\"s official skill encapsulation](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateDeploymentTargetV2Request
   * @returns CreateDeploymentTargetV2Response
   */
  async createDeploymentTargetV2(namespace: string, request: $_model.CreateDeploymentTargetV2Request): Promise<$_model.CreateDeploymentTargetV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateDeploymentTargetV2Headers({ });
    return await this.createDeploymentTargetV2WithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a folder.
   * 
   * @remarks
   * Creates a folder.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateFolderRequest
   * @param headers - CreateFolderHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFolderResponse
   */
  async createFolderWithOptions(namespace: string, request: $_model.CreateFolderRequest, headers: $_model.CreateFolderHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFolderResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFolder",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/folder`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFolderResponse>(await this.callApi(params, req, runtime), new $_model.CreateFolderResponse({}));
  }

  /**
   * Creates a folder.
   * 
   * @remarks
   * Creates a folder.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateFolderRequest
   * @returns CreateFolderResponse
   */
  async createFolder(namespace: string, request: $_model.CreateFolderRequest): Promise<$_model.CreateFolderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateFolderHeaders({ });
    return await this.createFolderWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Adds a user to a specified workspace and grants the corresponding permissions.
   * 
   * @remarks
   * Adds a user to a specified workspace and grants the corresponding permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateMemberRequest
   * @param headers - CreateMemberHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMemberResponse
   */
  async createMemberWithOptions(namespace: string, request: $_model.CreateMemberRequest, headers: $_model.CreateMemberHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMemberResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMember",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/members`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMemberResponse>(await this.callApi(params, req, runtime), new $_model.CreateMemberResponse({}));
  }

  /**
   * Adds a user to a specified workspace and grants the corresponding permissions.
   * 
   * @remarks
   * Adds a user to a specified workspace and grants the corresponding permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateMemberRequest
   * @returns CreateMemberResponse
   */
  async createMember(namespace: string, request: $_model.CreateMemberRequest): Promise<$_model.CreateMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateMemberHeaders({ });
    return await this.createMemberWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a snapshot.
   * 
   * @remarks
   * Creates a snapshot.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateSavepointRequest
   * @param headers - CreateSavepointHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSavepointResponse
   */
  async createSavepointWithOptions(namespace: string, request: $_model.CreateSavepointRequest, headers: $_model.CreateSavepointHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSavepointResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      body["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.nativeFormat)) {
      body["nativeFormat"] = request.nativeFormat;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSavepoint",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/savepoints`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSavepointResponse>(await this.callApi(params, req, runtime), new $_model.CreateSavepointResponse({}));
  }

  /**
   * Creates a snapshot.
   * 
   * @remarks
   * Creates a snapshot.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - CreateSavepointRequest
   * @returns CreateSavepointResponse
   */
  async createSavepoint(namespace: string, request: $_model.CreateSavepointRequest): Promise<$_model.CreateSavepointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateSavepointHeaders({ });
    return await this.createSavepointWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a scheduled plan.
   * 
   * @param request - CreateScheduledPlanRequest
   * @param headers - CreateScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateScheduledPlanResponse
   */
  async createScheduledPlanWithOptions(namespace: string, request: $_model.CreateScheduledPlanRequest, headers: $_model.CreateScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateScheduledPlanResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateScheduledPlanResponse({}));
  }

  /**
   * Creates a scheduled plan.
   * 
   * @param request - CreateScheduledPlanRequest
   * @returns CreateScheduledPlanResponse
   */
  async createScheduledPlan(namespace: string, request: $_model.CreateScheduledPlanRequest): Promise<$_model.CreateScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateScheduledPlanHeaders({ });
    return await this.createScheduledPlanWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a session cluster.
   * 
   * @remarks
   * Creates a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateSessionClusterRequest
   * @param headers - CreateSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSessionClusterResponse
   */
  async createSessionClusterWithOptions(namespace: string, request: $_model.CreateSessionClusterRequest, headers: $_model.CreateSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSessionClusterResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.CreateSessionClusterResponse({}));
  }

  /**
   * Creates a session cluster.
   * 
   * @remarks
   * Creates a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateSessionClusterRequest
   * @returns CreateSessionClusterResponse
   */
  async createSessionCluster(namespace: string, request: $_model.CreateSessionClusterRequest): Promise<$_model.CreateSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateSessionClusterHeaders({ });
    return await this.createSessionClusterWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a SQL query script job file.
   * 
   * @remarks
   * The original API operation for creating deployment targets only supports creating deployment targets with fixed or elastic resources. The new API operation supports creating deployment targets with fixed resources, elastic resources, or mixed pattern.
   * 
   * @param request - CreateSqlFileRequest
   * @param headers - CreateSqlFileHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSqlFileResponse
   */
  async createSqlFileWithOptions(namespace: string, request: $_model.CreateSqlFileRequest, headers: $_model.CreateSqlFileHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSqlFileResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSqlFile",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-file`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSqlFileResponse>(await this.callApi(params, req, runtime), new $_model.CreateSqlFileResponse({}));
  }

  /**
   * Creates a SQL query script job file.
   * 
   * @remarks
   * The original API operation for creating deployment targets only supports creating deployment targets with fixed or elastic resources. The new API operation supports creating deployment targets with fixed resources, elastic resources, or mixed pattern.
   * 
   * @param request - CreateSqlFileRequest
   * @returns CreateSqlFileResponse
   */
  async createSqlFile(namespace: string, request: $_model.CreateSqlFileRequest): Promise<$_model.CreateSqlFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateSqlFileHeaders({ });
    return await this.createSqlFileWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Parses all UDF methods in the uploaded JAR or Python package and creates a custom function file.
   * 
   * @remarks
   * Parses all UDF methods in the uploaded JAR or Python package and creates a custom function file.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [officially encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateUdfArtifactRequest
   * @param headers - CreateUdfArtifactHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUdfArtifactResponse
   */
  async createUdfArtifactWithOptions(namespace: string, request: $_model.CreateUdfArtifactRequest, headers: $_model.CreateUdfArtifactHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUdfArtifactResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUdfArtifact",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUdfArtifactResponse>(await this.callApi(params, req, runtime), new $_model.CreateUdfArtifactResponse({}));
  }

  /**
   * Parses all UDF methods in the uploaded JAR or Python package and creates a custom function file.
   * 
   * @remarks
   * Parses all UDF methods in the uploaded JAR or Python package and creates a custom function file.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [officially encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - CreateUdfArtifactRequest
   * @returns CreateUdfArtifactResponse
   */
  async createUdfArtifact(namespace: string, request: $_model.CreateUdfArtifactRequest): Promise<$_model.CreateUdfArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateUdfArtifactHeaders({ });
    return await this.createUdfArtifactWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates a variable.
   * 
   * @remarks
   * Creates a variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateVariableRequest
   * @param headers - CreateVariableHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVariableResponse
   */
  async createVariableWithOptions(namespace: string, request: $_model.CreateVariableRequest, headers: $_model.CreateVariableHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVariableResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVariable",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/variables`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVariableResponse>(await this.callApi(params, req, runtime), new $_model.CreateVariableResponse({}));
  }

  /**
   * Creates a variable.
   * 
   * @remarks
   * Creates a variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateVariableRequest
   * @returns CreateVariableResponse
   */
  async createVariable(namespace: string, request: $_model.CreateVariableRequest): Promise<$_model.CreateVariableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateVariableHeaders({ });
    return await this.createVariableWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Deletes a registered custom connector.
   * 
   * @remarks
   * Deletes a registered custom connector.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteCustomConnectorHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomConnectorResponse
   */
  async deleteCustomConnectorWithOptions(namespace: string, connectorName: string, headers: $_model.DeleteCustomConnectorHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomConnectorResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomConnector",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/connectors/${$dara.URL.percentEncode(connectorName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomConnectorResponse({}));
  }

  /**
   * Deletes a registered custom connector.
   * 
   * @remarks
   * Deletes a registered custom connector.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteCustomConnectorResponse
   */
  async deleteCustomConnector(namespace: string, connectorName: string): Promise<$_model.DeleteCustomConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteCustomConnectorHeaders({ });
    return await this.deleteCustomConnectorWithOptions(namespace, connectorName, headers, runtime);
  }

  /**
   * Deletes a specified custom role.
   * 
   * @remarks
   * Deletes a specified custom role.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DeleteCustomRoleRequest
   * @param headers - DeleteCustomRoleHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomRoleResponse
   */
  async deleteCustomRoleWithOptions(namespace: string, roleId: string, request: $_model.DeleteCustomRoleRequest, headers: $_model.DeleteCustomRoleHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomRoleResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomRole",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/rbac/custom-role/${$dara.URL.percentEncode(roleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomRoleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomRoleResponse({}));
  }

  /**
   * Deletes a specified custom role.
   * 
   * @remarks
   * Deletes a specified custom role.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DeleteCustomRoleRequest
   * @returns DeleteCustomRoleResponse
   */
  async deleteCustomRole(namespace: string, roleId: string, request: $_model.DeleteCustomRoleRequest): Promise<$_model.DeleteCustomRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteCustomRoleHeaders({ });
    return await this.deleteCustomRoleWithOptions(namespace, roleId, request, headers, runtime);
  }

  /**
   * Deletes a deployed job by job ID.
   * 
   * @remarks
   * Deletes a deployed job by job ID.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param headers - DeleteDeploymentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeploymentResponse
   */
  async deleteDeploymentWithOptions(namespace: string, deploymentId: string, headers: $_model.DeleteDeploymentHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeploymentResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeployment",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeploymentResponse({}));
  }

  /**
   * Deletes a deployed job by job ID.
   * 
   * @remarks
   * Deletes a deployed job by job ID.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * @returns DeleteDeploymentResponse
   */
  async deleteDeployment(namespace: string, deploymentId: string): Promise<$_model.DeleteDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteDeploymentHeaders({ });
    return await this.deleteDeploymentWithOptions(namespace, deploymentId, headers, runtime);
  }

  /**
   * Deletes the deployment instance information of a job in a specified workspace and namespace based on the deployed job name.
   * 
   * @remarks
   * Deletes the deployment instance information of a job in a specified workspace and namespace based on the deployed job name. This operation is applicable to scenarios where you want to quickly locate job details by deployment identifier.
   * 
   * @param request - DeleteDeploymentByNameRequest
   * @param headers - DeleteDeploymentByNameHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeploymentByNameResponse
   */
  async deleteDeploymentByNameWithOptions(namespace: string, request: $_model.DeleteDeploymentByNameRequest, headers: $_model.DeleteDeploymentByNameHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeploymentByNameResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentName)) {
      query["deploymentName"] = request.deploymentName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeploymentByName",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/deleteDeployment/byName`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeploymentByNameResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeploymentByNameResponse({}));
  }

  /**
   * Deletes the deployment instance information of a job in a specified workspace and namespace based on the deployed job name.
   * 
   * @remarks
   * Deletes the deployment instance information of a job in a specified workspace and namespace based on the deployed job name. This operation is applicable to scenarios where you want to quickly locate job details by deployment identifier.
   * 
   * @param request - DeleteDeploymentByNameRequest
   * @returns DeleteDeploymentByNameResponse
   */
  async deleteDeploymentByName(namespace: string, request: $_model.DeleteDeploymentByNameRequest): Promise<$_model.DeleteDeploymentByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteDeploymentByNameHeaders({ });
    return await this.deleteDeploymentByNameWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Deletes an SQL or data ingestion job draft. You cannot delete the draft if it has an online or running deployment job.
   * 
   * @remarks
   * Deletes an SQL or data ingestion job draft. You cannot delete the draft if it has an online or running deployment job.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteDeploymentDraftHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeploymentDraftResponse
   */
  async deleteDeploymentDraftWithOptions(namespace: string, deploymentDraftId: string, headers: $_model.DeleteDeploymentDraftHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeploymentDraftResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeploymentDraft",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/${$dara.URL.percentEncode(deploymentDraftId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeploymentDraftResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeploymentDraftResponse({}));
  }

  /**
   * Deletes an SQL or data ingestion job draft. You cannot delete the draft if it has an online or running deployment job.
   * 
   * @remarks
   * Deletes an SQL or data ingestion job draft. You cannot delete the draft if it has an online or running deployment job.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteDeploymentDraftResponse
   */
  async deleteDeploymentDraft(namespace: string, deploymentDraftId: string): Promise<$_model.DeleteDeploymentDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteDeploymentDraftHeaders({ });
    return await this.deleteDeploymentDraftWithOptions(namespace, deploymentDraftId, headers, runtime);
  }

  /**
   * Deletes a deployment target.
   * 
   * @remarks
   * Deletes a deployment target.
   * Before calling this operation, prepare a valid workspace ID and namespace. To view the workspace ID, click More > Workspace Details for the target workspace in the Realtime Compute for Apache Flink console. The default namespace is WorkspaceName-default (or WorkspaceName-default-ha for cross-zone workspaces). You can also call the ListEditableNamespace operation to query namespaces that you have permissions to edit. This operation returns the WorkspaceId and Namespace parameters.
   * > **AI and agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - DeleteDeploymentTargetHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeploymentTargetResponse
   */
  async deleteDeploymentTargetWithOptions(namespace: string, deploymentTargetName: string, headers: $_model.DeleteDeploymentTargetHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeploymentTargetResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeploymentTarget",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets/${$dara.URL.percentEncode(deploymentTargetName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeploymentTargetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeploymentTargetResponse({}));
  }

  /**
   * Deletes a deployment target.
   * 
   * @remarks
   * Deletes a deployment target.
   * Before calling this operation, prepare a valid workspace ID and namespace. To view the workspace ID, click More > Workspace Details for the target workspace in the Realtime Compute for Apache Flink console. The default namespace is WorkspaceName-default (or WorkspaceName-default-ha for cross-zone workspaces). You can also call the ListEditableNamespace operation to query namespaces that you have permissions to edit. This operation returns the WorkspaceId and Namespace parameters.
   * > **AI and agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns DeleteDeploymentTargetResponse
   */
  async deleteDeploymentTarget(namespace: string, deploymentTargetName: string): Promise<$_model.DeleteDeploymentTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteDeploymentTargetHeaders({ });
    return await this.deleteDeploymentTargetWithOptions(namespace, deploymentTargetName, headers, runtime);
  }

  /**
   * Deletes an empty folder. The folder cannot be deleted if it contains other files or folders.
   * 
   * @remarks
   * Deletes an empty folder. The folder cannot be deleted if it contains other files or folders.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param headers - DeleteFolderHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFolderResponse
   */
  async deleteFolderWithOptions(namespace: string, folderId: string, headers: $_model.DeleteFolderHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFolderResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFolder",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/folder/${$dara.URL.percentEncode(folderId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFolderResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFolderResponse({}));
  }

  /**
   * Deletes an empty folder. The folder cannot be deleted if it contains other files or folders.
   * 
   * @remarks
   * Deletes an empty folder. The folder cannot be deleted if it contains other files or folders.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * @returns DeleteFolderResponse
   */
  async deleteFolder(namespace: string, folderId: string): Promise<$_model.DeleteFolderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteFolderHeaders({ });
    return await this.deleteFolderWithOptions(namespace, folderId, headers, runtime);
  }

  /**
   * Deletes non-running job instances for a job.
   * 
   * @remarks
   * You can call the DeleteJob operation to delete non-running job instances for a job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteJobResponse
   */
  async deleteJobWithOptions(namespace: string, jobId: string, headers: $_model.DeleteJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteJobResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs/${$dara.URL.percentEncode(jobId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteJobResponse>(await this.callApi(params, req, runtime), new $_model.DeleteJobResponse({}));
  }

  /**
   * Deletes non-running job instances for a job.
   * 
   * @remarks
   * You can call the DeleteJob operation to delete non-running job instances for a job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header to help the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteJobResponse
   */
  async deleteJob(namespace: string, jobId: string): Promise<$_model.DeleteJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteJobHeaders({ });
    return await this.deleteJobWithOptions(namespace, jobId, headers, runtime);
  }

  /**
   * Deletes the most recently started job instance of a deployment.
   * 
   * @remarks
   * You can call DeleteLatestJob to delete the information about the most recently started non-running job instance of a deployment.
   * > **AI/Agent invocation guidelines**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent invocation scenarios.
   * 
   * @param request - DeleteLatestJobRequest
   * @param headers - DeleteLatestJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLatestJobResponse
   */
  async deleteLatestJobWithOptions(namespace: string, deploymentId: string, request: $_model.DeleteLatestJobRequest, headers: $_model.DeleteLatestJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLatestJobResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLatestJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/latest-job`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLatestJobResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLatestJobResponse({}));
  }

  /**
   * Deletes the most recently started job instance of a deployment.
   * 
   * @remarks
   * You can call DeleteLatestJob to delete the information about the most recently started non-running job instance of a deployment.
   * > **AI/Agent invocation guidelines**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent invocation scenarios.
   * 
   * @param request - DeleteLatestJobRequest
   * @returns DeleteLatestJobResponse
   */
  async deleteLatestJob(namespace: string, deploymentId: string, request: $_model.DeleteLatestJobRequest): Promise<$_model.DeleteLatestJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteLatestJobHeaders({ });
    return await this.deleteLatestJobWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Deletes the specified user permissions.
   * 
   * @remarks
   * Deletes the specified user permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteMemberHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemberResponse
   */
  async deleteMemberWithOptions(namespace: string, member: string, headers: $_model.DeleteMemberHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemberResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMember",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/members/${$dara.URL.percentEncode(member)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemberResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemberResponse({}));
  }

  /**
   * Deletes the specified user permissions.
   * 
   * @remarks
   * Deletes the specified user permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteMemberResponse
   */
  async deleteMember(namespace: string, member: string): Promise<$_model.DeleteMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteMemberHeaders({ });
    return await this.deleteMemberWithOptions(namespace, member, headers, runtime);
  }

  /**
   * Deletes a snapshot.
   * 
   * @remarks
   * Deletes a snapshot.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteSavepointHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSavepointResponse
   */
  async deleteSavepointWithOptions(namespace: string, savepointId: string, headers: $_model.DeleteSavepointHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSavepointResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSavepoint",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/savepoints/${$dara.URL.percentEncode(savepointId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSavepointResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSavepointResponse({}));
  }

  /**
   * Deletes a snapshot.
   * 
   * @remarks
   * Deletes a snapshot.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteSavepointResponse
   */
  async deleteSavepoint(namespace: string, savepointId: string): Promise<$_model.DeleteSavepointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteSavepointHeaders({ });
    return await this.deleteSavepointWithOptions(namespace, savepointId, headers, runtime);
  }

  /**
   * Deletes a scheduled plan.
   * 
   * @param headers - DeleteScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteScheduledPlanResponse
   */
  async deleteScheduledPlanWithOptions(namespace: string, scheduledPlanId: string, headers: $_model.DeleteScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteScheduledPlanResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans/${$dara.URL.percentEncode(scheduledPlanId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteScheduledPlanResponse({}));
  }

  /**
   * Deletes a scheduled plan.
   * @returns DeleteScheduledPlanResponse
   */
  async deleteScheduledPlan(namespace: string, scheduledPlanId: string): Promise<$_model.DeleteScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteScheduledPlanHeaders({ });
    return await this.deleteScheduledPlanWithOptions(namespace, scheduledPlanId, headers, runtime);
  }

  /**
   * Deletes a session cluster.
   * 
   * @remarks
   * Deletes a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - DeleteSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSessionClusterResponse
   */
  async deleteSessionClusterWithOptions(namespace: string, sessionClusterName: string, headers: $_model.DeleteSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSessionClusterResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters/${$dara.URL.percentEncode(sessionClusterName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSessionClusterResponse({}));
  }

  /**
   * Deletes a session cluster.
   * 
   * @remarks
   * Deletes a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DeleteSessionClusterResponse
   */
  async deleteSessionCluster(namespace: string, sessionClusterName: string): Promise<$_model.DeleteSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteSessionClusterHeaders({ });
    return await this.deleteSessionClusterWithOptions(namespace, sessionClusterName, headers, runtime);
  }

  /**
   * Deletes a created SQL query script file.
   * 
   * @remarks
   * Queries the list of deployed jobs that are associated with a specified job label and their details. Exact matching by labelKey and labelValue is supported.
   * 
   * @param request - DeleteSqlFileRequest
   * @param headers - DeleteSqlFileHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSqlFileResponse
   */
  async deleteSqlFileWithOptions(namespace: string, sqlFileId: string, request: $_model.DeleteSqlFileRequest, headers: $_model.DeleteSqlFileHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSqlFileResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSqlFile",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-file/${$dara.URL.percentEncode(sqlFileId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSqlFileResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSqlFileResponse({}));
  }

  /**
   * Deletes a created SQL query script file.
   * 
   * @remarks
   * Queries the list of deployed jobs that are associated with a specified job label and their details. Exact matching by labelKey and labelValue is supported.
   * 
   * @param request - DeleteSqlFileRequest
   * @returns DeleteSqlFileResponse
   */
  async deleteSqlFile(namespace: string, sqlFileId: string, request: $_model.DeleteSqlFileRequest): Promise<$_model.DeleteSqlFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteSqlFileHeaders({ });
    return await this.deleteSqlFileWithOptions(namespace, sqlFileId, request, headers, runtime);
  }

  /**
   * Deletes a custom function resource. Before you delete the resource, you must delete all custom functions registered under it.
   * 
   * @remarks
   * Deletes a custom function resource. Before you delete the resource, you must delete all custom functions registered under it.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param headers - DeleteUdfArtifactHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUdfArtifactResponse
   */
  async deleteUdfArtifactWithOptions(namespace: string, udfArtifactName: string, headers: $_model.DeleteUdfArtifactHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUdfArtifactResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUdfArtifact",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts/${$dara.URL.percentEncode(udfArtifactName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUdfArtifactResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUdfArtifactResponse({}));
  }

  /**
   * Deletes a custom function resource. Before you delete the resource, you must delete all custom functions registered under it.
   * 
   * @remarks
   * Deletes a custom function resource. Before you delete the resource, you must delete all custom functions registered under it.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * @returns DeleteUdfArtifactResponse
   */
  async deleteUdfArtifact(namespace: string, udfArtifactName: string): Promise<$_model.DeleteUdfArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteUdfArtifactHeaders({ });
    return await this.deleteUdfArtifactWithOptions(namespace, udfArtifactName, headers, runtime);
  }

  /**
   * Deletes a registered custom function.
   * 
   * @remarks
   * Deletes a registered custom function.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DeleteUdfFunctionRequest
   * @param headers - DeleteUdfFunctionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUdfFunctionResponse
   */
  async deleteUdfFunctionWithOptions(namespace: string, functionName: string, request: $_model.DeleteUdfFunctionRequest, headers: $_model.DeleteUdfFunctionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUdfFunctionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.className)) {
      query["className"] = request.className;
    }

    if (!$dara.isNull(request.udfArtifactName)) {
      query["udfArtifactName"] = request.udfArtifactName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUdfFunction",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts/function/${$dara.URL.percentEncode(functionName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUdfFunctionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUdfFunctionResponse({}));
  }

  /**
   * Deletes a registered custom function.
   * 
   * @remarks
   * Deletes a registered custom function.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DeleteUdfFunctionRequest
   * @returns DeleteUdfFunctionResponse
   */
  async deleteUdfFunction(namespace: string, functionName: string, request: $_model.DeleteUdfFunctionRequest): Promise<$_model.DeleteUdfFunctionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteUdfFunctionHeaders({ });
    return await this.deleteUdfFunctionWithOptions(namespace, functionName, request, headers, runtime);
  }

  /**
   * Deletes a variable.
   * 
   * @remarks
   * Deletes a variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - DeleteVariableHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVariableResponse
   */
  async deleteVariableWithOptions(namespace: string, name: string, headers: $_model.DeleteVariableHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVariableResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVariable",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/variables/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVariableResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVariableResponse({}));
  }

  /**
   * Deletes a variable.
   * 
   * @remarks
   * Deletes a variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns DeleteVariableResponse
   */
  async deleteVariable(namespace: string, name: string): Promise<$_model.DeleteVariableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteVariableHeaders({ });
    return await this.deleteVariableWithOptions(namespace, name, headers, runtime);
  }

  /**
   * Deploys an SQL job draft.
   * 
   * @remarks
   * Deploys an SQL job draft.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - DeployDeploymentDraftAsyncRequest
   * @param headers - DeployDeploymentDraftAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeployDeploymentDraftAsyncResponse
   */
  async deployDeploymentDraftAsyncWithOptions(namespace: string, request: $_model.DeployDeploymentDraftAsyncRequest, headers: $_model.DeployDeploymentDraftAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeployDeploymentDraftAsyncResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeployDeploymentDraftAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/async-deploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeployDeploymentDraftAsyncResponse>(await this.callApi(params, req, runtime), new $_model.DeployDeploymentDraftAsyncResponse({}));
  }

  /**
   * Deploys an SQL job draft.
   * 
   * @remarks
   * Deploys an SQL job draft.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - DeployDeploymentDraftAsyncRequest
   * @returns DeployDeploymentDraftAsyncResponse
   */
  async deployDeploymentDraftAsync(namespace: string, request: $_model.DeployDeploymentDraftAsyncRequest): Promise<$_model.DeployDeploymentDraftAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeployDeploymentDraftAsyncHeaders({ });
    return await this.deployDeploymentDraftAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the details of a specified custom role, including the effective permission view.
   * 
   * @remarks
   * Queries the details of a specified custom role, including the effective permission view.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DescribeCustomRoleRequest
   * @param headers - DescribeCustomRoleHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomRoleResponse
   */
  async describeCustomRoleWithOptions(namespace: string, roleId: string, request: $_model.DescribeCustomRoleRequest, headers: $_model.DescribeCustomRoleHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomRoleResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomRole",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/rbac/custom-role/${$dara.URL.percentEncode(roleId)}/full`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomRoleResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomRoleResponse({}));
  }

  /**
   * Queries the details of a specified custom role, including the effective permission view.
   * 
   * @remarks
   * Queries the details of a specified custom role, including the effective permission view.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - DescribeCustomRoleRequest
   * @returns DescribeCustomRoleResponse
   */
  async describeCustomRole(namespace: string, roleId: string, request: $_model.DescribeCustomRoleRequest): Promise<$_model.DescribeCustomRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DescribeCustomRoleHeaders({ });
    return await this.describeCustomRoleWithOptions(namespace, roleId, request, headers, runtime);
  }

  /**
   * Executes metadata-related SQL statements. Only DDL and DML statements are supported. DQL statements are not supported.
   * 
   * @remarks
   * Executes metadata-related SQL statements. Only DDL and DML statements are supported. DQL statements are not supported.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ExecuteSqlStatementRequest
   * @param headers - ExecuteSqlStatementHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteSqlStatementResponse
   */
  async executeSqlStatementWithOptions(namespace: string, request: $_model.ExecuteSqlStatementRequest, headers: $_model.ExecuteSqlStatementHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteSqlStatementResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteSqlStatement",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-statement/execute`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteSqlStatementResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteSqlStatementResponse({}));
  }

  /**
   * Executes metadata-related SQL statements. Only DDL and DML statements are supported. DQL statements are not supported.
   * 
   * @remarks
   * Executes metadata-related SQL statements. Only DDL and DML statements are supported. DQL statements are not supported.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ExecuteSqlStatementRequest
   * @returns ExecuteSqlStatementResponse
   */
  async executeSqlStatement(namespace: string, request: $_model.ExecuteSqlStatementRequest): Promise<$_model.ExecuteSqlStatementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ExecuteSqlStatementHeaders({ });
    return await this.executeSqlStatementWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Fetches the latest data from a remote Git repository to the local repository without merging changes, and returns whether the remote repository has updates and its latest commit ID.
   * 
   * @remarks
   * Fetches the latest data from a remote Git repository to the local repository without merging changes, and returns whether the remote repository has updates and its latest commit ID.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - FetchGitRequest
   * @param headers - FetchGitHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FetchGitResponse
   */
  async fetchGitWithOptions(namespace: string, request: $_model.FetchGitRequest, headers: $_model.FetchGitHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.FetchGitResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "FetchGit",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/fetch`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FetchGitResponse>(await this.callApi(params, req, runtime), new $_model.FetchGitResponse({}));
  }

  /**
   * Fetches the latest data from a remote Git repository to the local repository without merging changes, and returns whether the remote repository has updates and its latest commit ID.
   * 
   * @remarks
   * Fetches the latest data from a remote Git repository to the local repository without merging changes, and returns whether the remote repository has updates and its latest commit ID.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - FetchGitRequest
   * @returns FetchGitResponse
   */
  async fetchGit(namespace: string, request: $_model.FetchGitRequest): Promise<$_model.FetchGitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.FetchGitHeaders({ });
    return await this.fetchGitWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the execution results of SQL data queries submitted on the platform.
   * 
   * @remarks
   * Retrieves the execution results of SQL data queries submitted on the platform.
   * Before calling this operation, prepare the query script and its execution record. First, prepare a folder. You can call CreateFolder to create a folder. The Folder.folderId parameter in the response is the folder ID. Then, call CreateSqlFile to create a query script. Set parentId to the folder ID, sessionClusterName to the name of the session cluster where the query script runs, and sqlScript to the script content. Obtain the query script ID from the SqlFile.sqlFileId parameter in the response. Next, call StartSqlExecution to submit the execution task. Use the StartSqlExecutionResult.sqlExecutionId parameter returned by StartSqlExecution as the path parameter for this operation.
   * 
   * @param request - FetchSqlExecutionResultRequest
   * @param headers - FetchSqlExecutionResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FetchSqlExecutionResultResponse
   */
  async fetchSqlExecutionResultWithOptions(namespace: string, sqlExecutionId: string, request: $_model.FetchSqlExecutionResultRequest, headers: $_model.FetchSqlExecutionResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.FetchSqlExecutionResultResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "FetchSqlExecutionResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-execution/${$dara.URL.percentEncode(sqlExecutionId)}%3AfetchSqlExecutionResult`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FetchSqlExecutionResultResponse>(await this.callApi(params, req, runtime), new $_model.FetchSqlExecutionResultResponse({}));
  }

  /**
   * Retrieves the execution results of SQL data queries submitted on the platform.
   * 
   * @remarks
   * Retrieves the execution results of SQL data queries submitted on the platform.
   * Before calling this operation, prepare the query script and its execution record. First, prepare a folder. You can call CreateFolder to create a folder. The Folder.folderId parameter in the response is the folder ID. Then, call CreateSqlFile to create a query script. Set parentId to the folder ID, sessionClusterName to the name of the session cluster where the query script runs, and sqlScript to the script content. Obtain the query script ID from the SqlFile.sqlFileId parameter in the response. Next, call StartSqlExecution to submit the execution task. Use the StartSqlExecutionResult.sqlExecutionId parameter returned by StartSqlExecution as the path parameter for this operation.
   * 
   * @param request - FetchSqlExecutionResultRequest
   * @returns FetchSqlExecutionResultResponse
   */
  async fetchSqlExecutionResult(namespace: string, sqlExecutionId: string, request: $_model.FetchSqlExecutionResultRequest): Promise<$_model.FetchSqlExecutionResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.FetchSqlExecutionResultHeaders({ });
    return await this.fetchSqlExecutionResultWithOptions(namespace, sqlExecutionId, request, headers, runtime);
  }

  /**
   * 获取调试结果
   * 
   * @param request - FetchSqlPreviewResultsRequest
   * @param headers - FetchSqlPreviewResultsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FetchSqlPreviewResultsResponse
   */
  async fetchSqlPreviewResultsWithOptions(namespace: string, request: $_model.FetchSqlPreviewResultsRequest, headers: $_model.FetchSqlPreviewResultsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.FetchSqlPreviewResultsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryId)) {
      query["queryId"] = request.queryId;
    }

    if (!$dara.isNull(request.sessionClusterName)) {
      query["sessionClusterName"] = request.sessionClusterName;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FetchSqlPreviewResults",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-preview/fetchResults`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FetchSqlPreviewResultsResponse>(await this.callApi(params, req, runtime), new $_model.FetchSqlPreviewResultsResponse({}));
  }

  /**
   * 获取调试结果
   * 
   * @param request - FetchSqlPreviewResultsRequest
   * @returns FetchSqlPreviewResultsResponse
   */
  async fetchSqlPreviewResults(namespace: string, request: $_model.FetchSqlPreviewResultsRequest): Promise<$_model.FetchSqlPreviewResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.FetchSqlPreviewResultsHeaders({ });
    return await this.fetchSqlPreviewResultsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves information about session clusters or running jobs through the Flink REST API. Note that this operation only supports retrieving information and does not support operating or managing session clusters and jobs.
   * 
   * @remarks
   * You can call this operation to retrieve information about session clusters or running jobs through the Flink REST API. Note that this operation only supports retrieving information and does not support operating or managing session clusters and jobs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - FlinkApiProxyRequest
   * @param headers - FlinkApiProxyHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FlinkApiProxyResponse
   */
  async flinkApiProxyWithOptions(request: $_model.FlinkApiProxyRequest, headers: $_model.FlinkApiProxyHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.FlinkApiProxyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.flinkApiPath)) {
      query["flinkApiPath"] = request.flinkApiPath;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FlinkApiProxy",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/flink-ui/v2/proxy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FlinkApiProxyResponse>(await this.callApi(params, req, runtime), new $_model.FlinkApiProxyResponse({}));
  }

  /**
   * Retrieves information about session clusters or running jobs through the Flink REST API. Note that this operation only supports retrieving information and does not support operating or managing session clusters and jobs.
   * 
   * @remarks
   * You can call this operation to retrieve information about session clusters or running jobs through the Flink REST API. Note that this operation only supports retrieving information and does not support operating or managing session clusters and jobs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - FlinkApiProxyRequest
   * @returns FlinkApiProxyResponse
   */
  async flinkApiProxy(request: $_model.FlinkApiProxyRequest): Promise<$_model.FlinkApiProxyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.FlinkApiProxyHeaders({ });
    return await this.flinkApiProxyWithOptions(request, headers, runtime);
  }

  /**
   * Submits an asynchronous ticket to generate a resource plan and returns an asynchronous ticket ID for querying the ticket result.
   * 
   * @remarks
   * Submits an asynchronous ticket to generate a resource plan and returns an asynchronous ticket ID for querying the ticket result.
   * > **AI/Agent call guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GenerateResourcePlanWithFlinkConfAsyncRequest
   * @param headers - GenerateResourcePlanWithFlinkConfAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateResourcePlanWithFlinkConfAsyncResponse
   */
  async generateResourcePlanWithFlinkConfAsyncWithOptions(namespace: string, deploymentId: string, request: $_model.GenerateResourcePlanWithFlinkConfAsyncRequest, headers: $_model.GenerateResourcePlanWithFlinkConfAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateResourcePlanWithFlinkConfAsyncResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateResourcePlanWithFlinkConfAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/resource-plan%3AasyncGenerate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateResourcePlanWithFlinkConfAsyncResponse>(await this.callApi(params, req, runtime), new $_model.GenerateResourcePlanWithFlinkConfAsyncResponse({}));
  }

  /**
   * Submits an asynchronous ticket to generate a resource plan and returns an asynchronous ticket ID for querying the ticket result.
   * 
   * @remarks
   * Submits an asynchronous ticket to generate a resource plan and returns an asynchronous ticket ID for querying the ticket result.
   * > **AI/Agent call guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GenerateResourcePlanWithFlinkConfAsyncRequest
   * @returns GenerateResourcePlanWithFlinkConfAsyncResponse
   */
  async generateResourcePlanWithFlinkConfAsync(namespace: string, deploymentId: string, request: $_model.GenerateResourcePlanWithFlinkConfAsyncRequest): Promise<$_model.GenerateResourcePlanWithFlinkConfAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GenerateResourcePlanWithFlinkConfAsyncHeaders({ });
    return await this.generateResourcePlanWithFlinkConfAsyncWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * 查询 AI Function 执行结果
   * 
   * @remarks
   * 查询指定 AI Function 任务的执行状态和结果。success 表示本次查询是否成功，函数是否执行成功以 data.status 为准。
   * 
   * @param request - GetAiFunctionResultRequest
   * @param headers - GetAiFunctionResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiFunctionResultResponse
   */
  async getAiFunctionResultWithOptions(namespace: string, functionName: string, requestId: string, request: $_model.GetAiFunctionResultRequest, headers: $_model.GetAiFunctionResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiFunctionResultResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dt)) {
      query["dt"] = request.dt;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiFunctionResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/aifunction/${$dara.URL.percentEncode(functionName)}/results/${$dara.URL.percentEncode(requestId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiFunctionResultResponse>(await this.callApi(params, req, runtime), new $_model.GetAiFunctionResultResponse({}));
  }

  /**
   * 查询 AI Function 执行结果
   * 
   * @remarks
   * 查询指定 AI Function 任务的执行状态和结果。success 表示本次查询是否成功，函数是否执行成功以 data.status 为准。
   * 
   * @param request - GetAiFunctionResultRequest
   * @returns GetAiFunctionResultResponse
   */
  async getAiFunctionResult(namespace: string, functionName: string, requestId: string, request: $_model.GetAiFunctionResultRequest): Promise<$_model.GetAiFunctionResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetAiFunctionResultHeaders({ });
    return await this.getAiFunctionResultWithOptions(namespace, functionName, requestId, request, headers, runtime);
  }

  /**
   * Retrieves the execution plan of an application.
   * 
   * @param request - GetAppliedScheduledPlanRequest
   * @param headers - GetAppliedScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAppliedScheduledPlanResponse
   */
  async getAppliedScheduledPlanWithOptions(namespace: string, request: $_model.GetAppliedScheduledPlanRequest, headers: $_model.GetAppliedScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetAppliedScheduledPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAppliedScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans%3AgetExecutedScheduledPlan`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAppliedScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.GetAppliedScheduledPlanResponse({}));
  }

  /**
   * Retrieves the execution plan of an application.
   * 
   * @param request - GetAppliedScheduledPlanRequest
   * @returns GetAppliedScheduledPlanResponse
   */
  async getAppliedScheduledPlan(namespace: string, request: $_model.GetAppliedScheduledPlanRequest): Promise<$_model.GetAppliedScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetAppliedScheduledPlanHeaders({ });
    return await this.getAppliedScheduledPlanWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the Autopilot tuning configuration.
   * 
   * @param request - GetAutopilotPolicyRequest
   * @param headers - GetAutopilotPolicyHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAutopilotPolicyResponse
   */
  async getAutopilotPolicyWithOptions(namespace: string, deploymentId: string, request: $_model.GetAutopilotPolicyRequest, headers: $_model.GetAutopilotPolicyHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetAutopilotPolicyResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAutopilotPolicy",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/autopilotpolicy-describe`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAutopilotPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetAutopilotPolicyResponse({}));
  }

  /**
   * Retrieves the Autopilot tuning configuration.
   * 
   * @param request - GetAutopilotPolicyRequest
   * @returns GetAutopilotPolicyResponse
   */
  async getAutopilotPolicy(namespace: string, deploymentId: string, request: $_model.GetAutopilotPolicyRequest): Promise<$_model.GetAutopilotPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetAutopilotPolicyHeaders({ });
    return await this.getAutopilotPolicyWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified catalog or all catalogs.
   * 
   * @remarks
   * Retrieves the details of a specified catalog or all catalogs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetCatalogsRequest
   * @param headers - GetCatalogsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogsResponse
   */
  async getCatalogsWithOptions(namespace: string, request: $_model.GetCatalogsRequest, headers: $_model.GetCatalogsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.catalogName)) {
      query["catalogName"] = request.catalogName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogs",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/catalogs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogsResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogsResponse({}));
  }

  /**
   * Queries the details of a specified catalog or all catalogs.
   * 
   * @remarks
   * Retrieves the details of a specified catalog or all catalogs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetCatalogsRequest
   * @returns GetCatalogsResponse
   */
  async getCatalogs(namespace: string, request: $_model.GetCatalogsRequest): Promise<$_model.GetCatalogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetCatalogsHeaders({ });
    return await this.getCatalogsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the information of databases in a specified catalog or lists all databases.
   * 
   * @remarks
   * Queries the information of databases in a specified catalog or lists all databases.
   * > **AI/Agent invocation guidelines**: If you call this API in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetDatabasesRequest
   * @param headers - GetDatabasesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatabasesResponse
   */
  async getDatabasesWithOptions(namespace: string, catalogName: string, request: $_model.GetDatabasesRequest, headers: $_model.GetDatabasesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatabasesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.databaseName)) {
      query["databaseName"] = request.databaseName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDatabases",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/catalogs/${$dara.URL.percentEncode(catalogName)}/databases`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatabasesResponse>(await this.callApi(params, req, runtime), new $_model.GetDatabasesResponse({}));
  }

  /**
   * Queries the information of databases in a specified catalog or lists all databases.
   * 
   * @remarks
   * Queries the information of databases in a specified catalog or lists all databases.
   * > **AI/Agent invocation guidelines**: If you call this API in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetDatabasesRequest
   * @returns GetDatabasesResponse
   */
  async getDatabases(namespace: string, catalogName: string, request: $_model.GetDatabasesRequest): Promise<$_model.GetDatabasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDatabasesHeaders({ });
    return await this.getDatabasesWithOptions(namespace, catalogName, request, headers, runtime);
  }

  /**
   * Retrieves the deployment result of a job draft based on the ID of the asynchronous ticket.
   * 
   * @remarks
   * Retrieves the deployment result of a job draft based on the ID of the asynchronous ticket.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetDeployDeploymentDraftResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeployDeploymentDraftResultResponse
   */
  async getDeployDeploymentDraftResultWithOptions(namespace: string, ticketId: string, headers: $_model.GetDeployDeploymentDraftResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeployDeploymentDraftResultResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeployDeploymentDraftResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/tickets/${$dara.URL.percentEncode(ticketId)}/async-deploy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeployDeploymentDraftResultResponse>(await this.callApi(params, req, runtime), new $_model.GetDeployDeploymentDraftResultResponse({}));
  }

  /**
   * Retrieves the deployment result of a job draft based on the ID of the asynchronous ticket.
   * 
   * @remarks
   * Retrieves the deployment result of a job draft based on the ID of the asynchronous ticket.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetDeployDeploymentDraftResultResponse
   */
  async getDeployDeploymentDraftResult(namespace: string, ticketId: string): Promise<$_model.GetDeployDeploymentDraftResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeployDeploymentDraftResultHeaders({ });
    return await this.getDeployDeploymentDraftResultWithOptions(namespace, ticketId, headers, runtime);
  }

  /**
   * Retrieves the details of a deployed job.
   * 
   * @remarks
   * Retrieves the details of a deployed job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetDeploymentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentResponse
   */
  async getDeploymentWithOptions(namespace: string, deploymentId: string, headers: $_model.GetDeploymentHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeployment",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentResponse({}));
  }

  /**
   * Retrieves the details of a deployed job.
   * 
   * @remarks
   * Retrieves the details of a deployed job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetDeploymentResponse
   */
  async getDeployment(namespace: string, deploymentId: string): Promise<$_model.GetDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentHeaders({ });
    return await this.getDeploymentWithOptions(namespace, deploymentId, headers, runtime);
  }

  /**
   * Retrieves the details of an SQL job draft.
   * 
   * @remarks
   * Retrieves the details of an SQL job draft.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - GetDeploymentDraftHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentDraftResponse
   */
  async getDeploymentDraftWithOptions(namespace: string, deploymentDraftId: string, headers: $_model.GetDeploymentDraftHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentDraftResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeploymentDraft",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/${$dara.URL.percentEncode(deploymentDraftId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentDraftResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentDraftResponse({}));
  }

  /**
   * Retrieves the details of an SQL job draft.
   * 
   * @remarks
   * Retrieves the details of an SQL job draft.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns GetDeploymentDraftResponse
   */
  async getDeploymentDraft(namespace: string, deploymentDraftId: string): Promise<$_model.GetDeploymentDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentDraftHeaders({ });
    return await this.getDeploymentDraftWithOptions(namespace, deploymentDraftId, headers, runtime);
  }

  /**
   * Acquires the edit lock for a job draft to prevent conflicts between console and API operations.
   * 
   * @remarks
   * When you call the API to edit a job draft, you must first acquire the edit lock to prevent conflicts between console operations and API operations.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetDeploymentDraftLockRequest
   * @param headers - GetDeploymentDraftLockHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentDraftLockResponse
   */
  async getDeploymentDraftLockWithOptions(namespace: string, request: $_model.GetDeploymentDraftLockRequest, headers: $_model.GetDeploymentDraftLockHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentDraftLockResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentDraftId)) {
      query["deploymentDraftId"] = request.deploymentDraftId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeploymentDraftLock",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/getLock`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentDraftLockResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentDraftLockResponse({}));
  }

  /**
   * Acquires the edit lock for a job draft to prevent conflicts between console and API operations.
   * 
   * @remarks
   * When you call the API to edit a job draft, you must first acquire the edit lock to prevent conflicts between console operations and API operations.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetDeploymentDraftLockRequest
   * @returns GetDeploymentDraftLockResponse
   */
  async getDeploymentDraftLock(namespace: string, request: $_model.GetDeploymentDraftLockRequest): Promise<$_model.GetDeploymentDraftLockResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentDraftLockHeaders({ });
    return await this.getDeploymentDraftLockWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the list and details of deployed jobs on a node by specifying an IP address.
   * 
   * @remarks
   * This operation queries associated deployed Flink jobs by using the source IP address and port or the destination IP address and port in a network connection.
   * > **AI/Agent call guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetDeploymentsByIpRequest
   * @param headers - GetDeploymentsByIpHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentsByIpResponse
   */
  async getDeploymentsByIpWithOptions(namespace: string, request: $_model.GetDeploymentsByIpRequest, headers: $_model.GetDeploymentsByIpHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentsByIpResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dstIp)) {
      query["dstIp"] = request.dstIp;
    }

    if (!$dara.isNull(request.dstPort)) {
      query["dstPort"] = request.dstPort;
    }

    if (!$dara.isNull(request.ignoreJobSummary)) {
      query["ignoreJobSummary"] = request.ignoreJobSummary;
    }

    if (!$dara.isNull(request.ignoreResourceSetting)) {
      query["ignoreResourceSetting"] = request.ignoreResourceSetting;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["srcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.srcPort)) {
      query["srcPort"] = request.srcPort;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeploymentsByIp",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/getDeployments/byIp`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentsByIpResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentsByIpResponse({}));
  }

  /**
   * Queries the list and details of deployed jobs on a node by specifying an IP address.
   * 
   * @remarks
   * This operation queries associated deployed Flink jobs by using the source IP address and port or the destination IP address and port in a network connection.
   * > **AI/Agent call guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetDeploymentsByIpRequest
   * @returns GetDeploymentsByIpResponse
   */
  async getDeploymentsByIp(namespace: string, request: $_model.GetDeploymentsByIpRequest): Promise<$_model.GetDeploymentsByIpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentsByIpHeaders({ });
    return await this.getDeploymentsByIpWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the list of deployed jobs and job information associated with specified labels.
   * 
   * @remarks
   * This operation queries the list of deployed jobs and their details associated with specified job labels. It supports exact matching by labelKey and labelValue.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially encapsulated skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetDeploymentsByLabelRequest
   * @param headers - GetDeploymentsByLabelHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentsByLabelResponse
   */
  async getDeploymentsByLabelWithOptions(namespace: string, request: $_model.GetDeploymentsByLabelRequest, headers: $_model.GetDeploymentsByLabelHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentsByLabelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ignoreJobSummary)) {
      query["ignoreJobSummary"] = request.ignoreJobSummary;
    }

    if (!$dara.isNull(request.ignoreResourceSetting)) {
      query["ignoreResourceSetting"] = request.ignoreResourceSetting;
    }

    if (!$dara.isNull(request.labelKey)) {
      query["labelKey"] = request.labelKey;
    }

    if (!$dara.isNull(request.labelValue)) {
      query["labelValue"] = request.labelValue;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeploymentsByLabel",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/getDeployments/byLabel`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentsByLabelResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentsByLabelResponse({}));
  }

  /**
   * Queries the list of deployed jobs and job information associated with specified labels.
   * 
   * @remarks
   * This operation queries the list of deployed jobs and their details associated with specified job labels. It supports exact matching by labelKey and labelValue.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially encapsulated skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetDeploymentsByLabelRequest
   * @returns GetDeploymentsByLabelResponse
   */
  async getDeploymentsByLabel(namespace: string, request: $_model.GetDeploymentsByLabelRequest): Promise<$_model.GetDeploymentsByLabelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentsByLabelHeaders({ });
    return await this.getDeploymentsByLabelWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves deployed job instances that match a specified deployment name in a given workspace and project.
   * 
   * @remarks
   * Retrieves deployed job instances that match a specified deployment name in a given workspace and project.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetDeploymentsByNameRequest
   * @param headers - GetDeploymentsByNameHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeploymentsByNameResponse
   */
  async getDeploymentsByNameWithOptions(namespace: string, deploymentName: string, request: $_model.GetDeploymentsByNameRequest, headers: $_model.GetDeploymentsByNameHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeploymentsByNameResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ignoreJobSummary)) {
      query["ignoreJobSummary"] = request.ignoreJobSummary;
    }

    if (!$dara.isNull(request.ignoreResourceSetting)) {
      query["ignoreResourceSetting"] = request.ignoreResourceSetting;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeploymentsByName",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/name/${$dara.URL.percentEncode(deploymentName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeploymentsByNameResponse>(await this.callApi(params, req, runtime), new $_model.GetDeploymentsByNameResponse({}));
  }

  /**
   * Retrieves deployed job instances that match a specified deployment name in a given workspace and project.
   * 
   * @remarks
   * Retrieves deployed job instances that match a specified deployment name in a given workspace and project.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetDeploymentsByNameRequest
   * @returns GetDeploymentsByNameResponse
   */
  async getDeploymentsByName(namespace: string, deploymentName: string, request: $_model.GetDeploymentsByNameRequest): Promise<$_model.GetDeploymentsByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetDeploymentsByNameHeaders({ });
    return await this.getDeploymentsByNameWithOptions(namespace, deploymentName, request, headers, runtime);
  }

  /**
   * Retrieves run events.
   * 
   * @remarks
   * Retrieves run events.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetEventsRequest
   * @param headers - GetEventsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEventsResponse
   */
  async getEventsWithOptions(namespace: string, request: $_model.GetEventsRequest, headers: $_model.GetEventsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.deploymentName)) {
      query["deploymentName"] = request.deploymentName;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvents",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEventsResponse>(await this.callApi(params, req, runtime), new $_model.GetEventsResponse({}));
  }

  /**
   * Retrieves run events.
   * 
   * @remarks
   * Retrieves run events.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetEventsRequest
   * @returns GetEventsResponse
   */
  async getEvents(namespace: string, request: $_model.GetEventsRequest): Promise<$_model.GetEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetEventsHeaders({ });
    return await this.getEventsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the details of a folder.
   * 
   * @remarks
   * Retrieves the details of a folder.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetFolderRequest
   * @param headers - GetFolderHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFolderResponse
   */
  async getFolderWithOptions(namespace: string, request: $_model.GetFolderRequest, headers: $_model.GetFolderHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetFolderResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.folderId)) {
      query["folderId"] = request.folderId;
    }

    if (!$dara.isNull(request.rootType)) {
      query["rootType"] = request.rootType;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFolder",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/folder`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFolderResponse>(await this.callApi(params, req, runtime), new $_model.GetFolderResponse({}));
  }

  /**
   * Retrieves the details of a folder.
   * 
   * @remarks
   * Retrieves the details of a folder.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetFolderRequest
   * @returns GetFolderResponse
   */
  async getFolder(namespace: string, request: $_model.GetFolderRequest): Promise<$_model.GetFolderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetFolderHeaders({ });
    return await this.getFolderWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the results of asynchronously generating fine-grained resources based on the asynchronous ticket ID.
   * 
   * @remarks
   * Retrieves the results of asynchronously generating fine-grained resources based on the asynchronous ticket ID.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetGenerateResourcePlanResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGenerateResourcePlanResultResponse
   */
  async getGenerateResourcePlanResultWithOptions(namespace: string, ticketId: string, headers: $_model.GetGenerateResourcePlanResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetGenerateResourcePlanResultResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGenerateResourcePlanResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/tickets/${$dara.URL.percentEncode(ticketId)}/resource-plan%3AasyncGenerate`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGenerateResourcePlanResultResponse>(await this.callApi(params, req, runtime), new $_model.GetGenerateResourcePlanResultResponse({}));
  }

  /**
   * Retrieves the results of asynchronously generating fine-grained resources based on the asynchronous ticket ID.
   * 
   * @remarks
   * Retrieves the results of asynchronously generating fine-grained resources based on the asynchronous ticket ID.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * @returns GetGenerateResourcePlanResultResponse
   */
  async getGenerateResourcePlanResult(namespace: string, ticketId: string): Promise<$_model.GetGenerateResourcePlanResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetGenerateResourcePlanResultHeaders({ });
    return await this.getGenerateResourcePlanResultWithOptions(namespace, ticketId, headers, runtime);
  }

  /**
   * Queries the differences between the local draft of a project workspace and the remote Git repository asynchronously. Returns an asynchronous ticket ID. You can call GetGitStatusResult to query the differences.
   * 
   * @remarks
   * Queries the differences between the local draft of a project workspace and the remote Git repository asynchronously. Returns an asynchronous ticket ID. You can call GetGitStatusResult to query the differences.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetGitStatusAsyncRequest
   * @param headers - GetGitStatusAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGitStatusAsyncResponse
   */
  async getGitStatusAsyncWithOptions(namespace: string, request: $_model.GetGitStatusAsyncRequest, headers: $_model.GetGitStatusAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetGitStatusAsyncResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGitStatusAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-status`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGitStatusAsyncResponse>(await this.callApi(params, req, runtime), new $_model.GetGitStatusAsyncResponse({}));
  }

  /**
   * Queries the differences between the local draft of a project workspace and the remote Git repository asynchronously. Returns an asynchronous ticket ID. You can call GetGitStatusResult to query the differences.
   * 
   * @remarks
   * Queries the differences between the local draft of a project workspace and the remote Git repository asynchronously. Returns an asynchronous ticket ID. You can call GetGitStatusResult to query the differences.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetGitStatusAsyncRequest
   * @returns GetGitStatusAsyncResponse
   */
  async getGitStatusAsync(namespace: string, request: $_model.GetGitStatusAsyncRequest): Promise<$_model.GetGitStatusAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetGitStatusAsyncHeaders({ });
    return await this.getGitStatusAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the repository diff status by asynchronous ticket ID and returns the ticket status, query success status, and file diff details grouped by diff type (ADD, MODIFY, DELETE, RENAME, or COPY).
   * 
   * @remarks
   * Queries the repository diff status by asynchronous ticket ID and returns the ticket status, query success status, and file diff details grouped by diff type (ADD, MODIFY, DELETE, RENAME, or COPY).
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetGitStatusResultRequest
   * @param headers - GetGitStatusResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGitStatusResultResponse
   */
  async getGitStatusResultWithOptions(namespace: string, ticketId: string, request: $_model.GetGitStatusResultRequest, headers: $_model.GetGitStatusResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetGitStatusResultResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGitStatusResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-status/tickets/${$dara.URL.percentEncode(ticketId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGitStatusResultResponse>(await this.callApi(params, req, runtime), new $_model.GetGitStatusResultResponse({}));
  }

  /**
   * Queries the repository diff status by asynchronous ticket ID and returns the ticket status, query success status, and file diff details grouped by diff type (ADD, MODIFY, DELETE, RENAME, or COPY).
   * 
   * @remarks
   * Queries the repository diff status by asynchronous ticket ID and returns the ticket status, query success status, and file diff details grouped by diff type (ADD, MODIFY, DELETE, RENAME, or COPY).
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetGitStatusResultRequest
   * @returns GetGitStatusResultResponse
   */
  async getGitStatusResult(namespace: string, ticketId: string, request: $_model.GetGitStatusResultRequest): Promise<$_model.GetGitStatusResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetGitStatusResultHeaders({ });
    return await this.getGitStatusResultWithOptions(namespace, ticketId, request, headers, runtime);
  }

  /**
   * Retrieves the result of a dynamic update for a job.
   * 
   * @remarks
   * Retrieves the result of a dynamic update for a job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetHotUpdateJobResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHotUpdateJobResultResponse
   */
  async getHotUpdateJobResultWithOptions(namespace: string, jobHotUpdateId: string, headers: $_model.GetHotUpdateJobResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetHotUpdateJobResultResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHotUpdateJobResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs/hot-updates/${$dara.URL.percentEncode(jobHotUpdateId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHotUpdateJobResultResponse>(await this.callApi(params, req, runtime), new $_model.GetHotUpdateJobResultResponse({}));
  }

  /**
   * Retrieves the result of a dynamic update for a job.
   * 
   * @remarks
   * Retrieves the result of a dynamic update for a job.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetHotUpdateJobResultResponse
   */
  async getHotUpdateJobResult(namespace: string, jobHotUpdateId: string): Promise<$_model.GetHotUpdateJobResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetHotUpdateJobResultHeaders({ });
    return await this.getHotUpdateJobResultWithOptions(namespace, jobHotUpdateId, headers, runtime);
  }

  /**
   * Retrieves the details of a job instance.
   * 
   * @remarks
   * Retrieves the details of a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobResponse
   */
  async getJobWithOptions(namespace: string, jobId: string, headers: $_model.GetJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs/${$dara.URL.percentEncode(jobId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobResponse>(await this.callApi(params, req, runtime), new $_model.GetJobResponse({}));
  }

  /**
   * Retrieves the details of a job instance.
   * 
   * @remarks
   * Retrieves the details of a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetJobResponse
   */
  async getJob(namespace: string, jobId: string): Promise<$_model.GetJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetJobHeaders({ });
    return await this.getJobWithOptions(namespace, jobId, headers, runtime);
  }

  /**
   * Diagnoses a job and retrieves information about abnormal diagnostic items.
   * 
   * @remarks
   * Diagnoses a job and retrieves information about abnormal diagnostic items.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official platform-packaged skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - GetJobDiagnosisHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobDiagnosisResponse
   */
  async getJobDiagnosisWithOptions(namespace: string, deploymentId: string, jobId: string, headers: $_model.GetJobDiagnosisHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobDiagnosisResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobDiagnosis",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/jobs/${$dara.URL.percentEncode(jobId)}/job-diagnoses/lite`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobDiagnosisResponse>(await this.callApi(params, req, runtime), new $_model.GetJobDiagnosisResponse({}));
  }

  /**
   * Diagnoses a job and retrieves information about abnormal diagnostic items.
   * 
   * @remarks
   * Diagnoses a job and retrieves information about abnormal diagnostic items.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official platform-packaged skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns GetJobDiagnosisResponse
   */
  async getJobDiagnosis(namespace: string, deploymentId: string, jobId: string): Promise<$_model.GetJobDiagnosisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetJobDiagnosisHeaders({ });
    return await this.getJobDiagnosisWithOptions(namespace, deploymentId, jobId, headers, runtime);
  }

  /**
   * Queries the details of the most recently started job instance for a deployment.
   * 
   * @remarks
   * Retrieves the details of the most recently started job instance for a deployment.
   * You only need to pass the deployment ID (deploymentId) to locate the target instance. Each time a deployment is started, a new instance ID (jobId) is generated while the deployment ID remains unchanged. The instance operated by this API is the most recently started instance of the deployment at the time of the request. If the deployment has not started any instance, a business error indicating that the instance does not exist is returned.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially packaged skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI/Agent invocation scenarios.
   * 
   * @param request - GetLatestJobRequest
   * @param headers - GetLatestJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLatestJobResponse
   */
  async getLatestJobWithOptions(namespace: string, deploymentId: string, request: $_model.GetLatestJobRequest, headers: $_model.GetLatestJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetLatestJobResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLatestJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/latest-job`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLatestJobResponse>(await this.callApi(params, req, runtime), new $_model.GetLatestJobResponse({}));
  }

  /**
   * Queries the details of the most recently started job instance for a deployment.
   * 
   * @remarks
   * Retrieves the details of the most recently started job instance for a deployment.
   * You only need to pass the deployment ID (deploymentId) to locate the target instance. Each time a deployment is started, a new instance ID (jobId) is generated while the deployment ID remains unchanged. The instance operated by this API is the most recently started instance of the deployment at the time of the request. If the deployment has not started any instance, a business error indicating that the instance does not exist is returned.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially packaged skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI/Agent invocation scenarios.
   * 
   * @param request - GetLatestJobRequest
   * @returns GetLatestJobResponse
   */
  async getLatestJob(namespace: string, deploymentId: string, request: $_model.GetLatestJobRequest): Promise<$_model.GetLatestJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetLatestJobHeaders({ });
    return await this.getLatestJobWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Retrieves the latest startup log of a job instance.
   * 
   * @remarks
   * Retrieves the latest startup log of a job instance.
   * > **AI/Agent invocation guide**: When calling this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate and call the OpenAPI client directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param headers - GetLatestJobStartLogHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLatestJobStartLogResponse
   */
  async getLatestJobStartLogWithOptions(namespace: string, deploymentId: string, headers: $_model.GetLatestJobStartLogHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetLatestJobStartLogResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLatestJobStartLog",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/latest_jobmanager_start_log`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLatestJobStartLogResponse>(await this.callApi(params, req, runtime), new $_model.GetLatestJobStartLogResponse({}));
  }

  /**
   * Retrieves the latest startup log of a job instance.
   * 
   * @remarks
   * Retrieves the latest startup log of a job instance.
   * > **AI/Agent invocation guide**: When calling this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate and call the OpenAPI client directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * @returns GetLatestJobStartLogResponse
   */
  async getLatestJobStartLog(namespace: string, deploymentId: string): Promise<$_model.GetLatestJobStartLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetLatestJobStartLogHeaders({ });
    return await this.getLatestJobStartLogWithOptions(namespace, deploymentId, headers, runtime);
  }

  /**
   * Retrieves the lineage information of jobs and data.
   * 
   * @remarks
   * Retrieves the lineage information of jobs and data.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetLineageInfoRequest
   * @param headers - GetLineageInfoHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLineageInfoResponse
   */
  async getLineageInfoWithOptions(request: $_model.GetLineageInfoRequest, headers: $_model.GetLineageInfoHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetLineageInfoResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLineageInfo",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/meta/v2/lineage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLineageInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetLineageInfoResponse({}));
  }

  /**
   * Retrieves the lineage information of jobs and data.
   * 
   * @remarks
   * Retrieves the lineage information of jobs and data.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetLineageInfoRequest
   * @returns GetLineageInfoResponse
   */
  async getLineageInfo(request: $_model.GetLineageInfoRequest): Promise<$_model.GetLineageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetLineageInfoHeaders({ });
    return await this.getLineageInfoWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of user authorization.
   * 
   * @remarks
   * Retrieves the member information of a project workspace.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetMemberHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemberResponse
   */
  async getMemberWithOptions(namespace: string, member: string, headers: $_model.GetMemberHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemberResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMember",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/members/${$dara.URL.percentEncode(member)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemberResponse>(await this.callApi(params, req, runtime), new $_model.GetMemberResponse({}));
  }

  /**
   * Queries the details of user authorization.
   * 
   * @remarks
   * Retrieves the member information of a project workspace.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetMemberResponse
   */
  async getMember(namespace: string, member: string): Promise<$_model.GetMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetMemberHeaders({ });
    return await this.getMemberWithOptions(namespace, member, headers, runtime);
  }

  /**
   * Retrieves the inspection configuration.
   * 
   * @remarks
   * Retrieves the inspection configuration.
   * > **AI/Agent call guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetPatrolConfigRequest
   * @param headers - GetPatrolConfigHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPatrolConfigResponse
   */
  async getPatrolConfigWithOptions(namespace: string, request: $_model.GetPatrolConfigRequest, headers: $_model.GetPatrolConfigHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetPatrolConfigResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPatrolConfig",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/patrol-config`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPatrolConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetPatrolConfigResponse({}));
  }

  /**
   * Retrieves the inspection configuration.
   * 
   * @remarks
   * Retrieves the inspection configuration.
   * > **AI/Agent call guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetPatrolConfigRequest
   * @returns GetPatrolConfigResponse
   */
  async getPatrolConfig(namespace: string, request: $_model.GetPatrolConfigRequest): Promise<$_model.GetPatrolConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetPatrolConfigHeaders({ });
    return await this.getPatrolConfigWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the details of an inspection report.
   * 
   * @remarks
   * Retrieves the details of an inspection report.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetPatrolReportDetailRequest
   * @param headers - GetPatrolReportDetailHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPatrolReportDetailResponse
   */
  async getPatrolReportDetailWithOptions(namespace: string, request: $_model.GetPatrolReportDetailRequest, headers: $_model.GetPatrolReportDetailHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetPatrolReportDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    if (!$dara.isNull(request.reportId)) {
      query["reportId"] = request.reportId;
    }

    if (!$dara.isNull(request.timezone)) {
      query["timezone"] = request.timezone;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPatrolReportDetail",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/patrol-reports/details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPatrolReportDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetPatrolReportDetailResponse({}));
  }

  /**
   * Retrieves the details of an inspection report.
   * 
   * @remarks
   * Retrieves the details of an inspection report.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetPatrolReportDetailRequest
   * @returns GetPatrolReportDetailResponse
   */
  async getPatrolReportDetail(namespace: string, request: $_model.GetPatrolReportDetailRequest): Promise<$_model.GetPatrolReportDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetPatrolReportDetailHeaders({ });
    return await this.getPatrolReportDetailWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves a pre-signed URL (preSignedUrl) for uploading files to Object Storage Service (OSS) and returns the storage path (jarUrl) of the uploaded file. This operation is used to upload resource files such as custom JAR packages.
   * 
   * @remarks
   * After you call this operation to obtain the preSignedUrl (a one-time upload URL with temporary authentication) and the jarUrl (the storage path of the uploaded file for references in job definitions), use an HTTP PUT request to directly upload a local file to the preSignedUrl. The request does not require an AccessKey.
   * Core Java SDK example (you can use any HTTP client for the upload. Apache HttpClient is used in this example):
   * ```java
   * // Step 1: Obtain the pre-signed upload URL and the file storage path.
   * GetPreSignedUrlForPutObjectResponse response = client.getPreSignedUrlForPutObjectWithOptions(
   *     "<namespace>",
   *     new GetPreSignedUrlForPutObjectRequest().setFileName("<fileName>"),
   *     new GetPreSignedUrlForPutObjectHeaders().setWorkspace("<workspace>"),
   *     new RuntimeOptions());
   * String preSignedUrl = response.getBody().getData().getPreSignedUrl();
   * String jarUrl = response.getBody().getData().getJarUrl();
   * // Step 2: Directly upload the local file to the pre-signed URL.
   * try (CloseableHttpClient httpClient = HttpClients.createDefault()) {
   *     HttpPut putRequest = new HttpPut(preSignedUrl);
   *     putRequest.setEntity(new FileEntity(new File("<localFilePath>")));
   *     httpClient.execute(putRequest);
   * }
   * // After the upload is complete, use the jarUrl to reference the file.
   * ```
   * 
   * @param request - GetPreSignedUrlForPutObjectRequest
   * @param headers - GetPreSignedUrlForPutObjectHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPreSignedUrlForPutObjectResponse
   */
  async getPreSignedUrlForPutObjectWithOptions(namespace: string, request: $_model.GetPreSignedUrlForPutObjectRequest, headers: $_model.GetPreSignedUrlForPutObjectHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetPreSignedUrlForPutObjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileName)) {
      query["fileName"] = request.fileName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPreSignedUrlForPutObject",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/artifacts/v2/namespaces/${$dara.URL.percentEncode(namespace)}/getPreSignedUrlForPutObject`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPreSignedUrlForPutObjectResponse>(await this.callApi(params, req, runtime), new $_model.GetPreSignedUrlForPutObjectResponse({}));
  }

  /**
   * Retrieves a pre-signed URL (preSignedUrl) for uploading files to Object Storage Service (OSS) and returns the storage path (jarUrl) of the uploaded file. This operation is used to upload resource files such as custom JAR packages.
   * 
   * @remarks
   * After you call this operation to obtain the preSignedUrl (a one-time upload URL with temporary authentication) and the jarUrl (the storage path of the uploaded file for references in job definitions), use an HTTP PUT request to directly upload a local file to the preSignedUrl. The request does not require an AccessKey.
   * Core Java SDK example (you can use any HTTP client for the upload. Apache HttpClient is used in this example):
   * ```java
   * // Step 1: Obtain the pre-signed upload URL and the file storage path.
   * GetPreSignedUrlForPutObjectResponse response = client.getPreSignedUrlForPutObjectWithOptions(
   *     "<namespace>",
   *     new GetPreSignedUrlForPutObjectRequest().setFileName("<fileName>"),
   *     new GetPreSignedUrlForPutObjectHeaders().setWorkspace("<workspace>"),
   *     new RuntimeOptions());
   * String preSignedUrl = response.getBody().getData().getPreSignedUrl();
   * String jarUrl = response.getBody().getData().getJarUrl();
   * // Step 2: Directly upload the local file to the pre-signed URL.
   * try (CloseableHttpClient httpClient = HttpClients.createDefault()) {
   *     HttpPut putRequest = new HttpPut(preSignedUrl);
   *     putRequest.setEntity(new FileEntity(new File("<localFilePath>")));
   *     httpClient.execute(putRequest);
   * }
   * // After the upload is complete, use the jarUrl to reference the file.
   * ```
   * 
   * @param request - GetPreSignedUrlForPutObjectRequest
   * @returns GetPreSignedUrlForPutObjectResponse
   */
  async getPreSignedUrlForPutObject(namespace: string, request: $_model.GetPreSignedUrlForPutObjectRequest): Promise<$_model.GetPreSignedUrlForPutObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetPreSignedUrlForPutObjectHeaders({ });
    return await this.getPreSignedUrlForPutObjectWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the result of a pull operation by asynchronous ticket ID. The response includes the ticket status, pull success status, list of conflicting files, latest repository commit ID, and fault information encountered when applying changes to the draft.
   * 
   * @remarks
   * Queries the result of a pull operation by asynchronous ticket ID. The response includes the ticket status, pull success status, list of conflicting files, latest repository commit ID, and fault information encountered when applying changes to the draft.
   * > **AI/Agent invoke guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official platform encapsulation skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetPullGitResultRequest
   * @param headers - GetPullGitResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPullGitResultResponse
   */
  async getPullGitResultWithOptions(namespace: string, ticketId: string, request: $_model.GetPullGitResultRequest, headers: $_model.GetPullGitResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetPullGitResultResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPullGitResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-pull/tickets/${$dara.URL.percentEncode(ticketId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPullGitResultResponse>(await this.callApi(params, req, runtime), new $_model.GetPullGitResultResponse({}));
  }

  /**
   * Queries the result of a pull operation by asynchronous ticket ID. The response includes the ticket status, pull success status, list of conflicting files, latest repository commit ID, and fault information encountered when applying changes to the draft.
   * 
   * @remarks
   * Queries the result of a pull operation by asynchronous ticket ID. The response includes the ticket status, pull success status, list of conflicting files, latest repository commit ID, and fault information encountered when applying changes to the draft.
   * > **AI/Agent invoke guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official platform encapsulation skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetPullGitResultRequest
   * @returns GetPullGitResultResponse
   */
  async getPullGitResult(namespace: string, ticketId: string, request: $_model.GetPullGitResultRequest): Promise<$_model.GetPullGitResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetPullGitResultHeaders({ });
    return await this.getPullGitResultWithOptions(namespace, ticketId, request, headers, runtime);
  }

  /**
   * Queries the result of a push operation by using an asynchronous ticket ID, and returns the ticket status, whether the push is successful, the operation information, and the latest commit ID after the push is completed.
   * 
   * @remarks
   * Queries the result of a push operation by using an asynchronous ticket ID, and returns the ticket status, whether the push is successful, the operation information, and the latest commit ID after the push is completed.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetPushGitResultRequest
   * @param headers - GetPushGitResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPushGitResultResponse
   */
  async getPushGitResultWithOptions(namespace: string, ticketId: string, request: $_model.GetPushGitResultRequest, headers: $_model.GetPushGitResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetPushGitResultResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPushGitResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-push/tickets/${$dara.URL.percentEncode(ticketId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPushGitResultResponse>(await this.callApi(params, req, runtime), new $_model.GetPushGitResultResponse({}));
  }

  /**
   * Queries the result of a push operation by using an asynchronous ticket ID, and returns the ticket status, whether the push is successful, the operation information, and the latest commit ID after the push is completed.
   * 
   * @remarks
   * Queries the result of a push operation by using an asynchronous ticket ID, and returns the ticket status, whether the push is successful, the operation information, and the latest commit ID after the push is completed.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - GetPushGitResultRequest
   * @returns GetPushGitResultResponse
   */
  async getPushGitResult(namespace: string, ticketId: string, request: $_model.GetPushGitResultRequest): Promise<$_model.GetPushGitResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetPushGitResultHeaders({ });
    return await this.getPushGitResultWithOptions(namespace, ticketId, request, headers, runtime);
  }

  /**
   * Queries the result of a conflict resolution operation by using an asynchronous ticket ID, and returns the ticket status, whether the resolution is successful, operation information, and the fault messages when applying changes to the draft.
   * 
   * @remarks
   * Queries the result of a conflict resolution operation by using an asynchronous ticket ID, and returns the ticket status, whether the resolution is successful, operation information, and the fault messages when applying changes to the draft.
   * > **AI/Agent invoke guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetResolveGitConflictResultRequest
   * @param headers - GetResolveGitConflictResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResolveGitConflictResultResponse
   */
  async getResolveGitConflictResultWithOptions(namespace: string, ticketId: string, request: $_model.GetResolveGitConflictResultRequest, headers: $_model.GetResolveGitConflictResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetResolveGitConflictResultResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResolveGitConflictResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-resolve-conflict/tickets/${$dara.URL.percentEncode(ticketId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResolveGitConflictResultResponse>(await this.callApi(params, req, runtime), new $_model.GetResolveGitConflictResultResponse({}));
  }

  /**
   * Queries the result of a conflict resolution operation by using an asynchronous ticket ID, and returns the ticket status, whether the resolution is successful, operation information, and the fault messages when applying changes to the draft.
   * 
   * @remarks
   * Queries the result of a conflict resolution operation by using an asynchronous ticket ID, and returns the ticket status, whether the resolution is successful, operation information, and the fault messages when applying changes to the draft.
   * > **AI/Agent invoke guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetResolveGitConflictResultRequest
   * @returns GetResolveGitConflictResultResponse
   */
  async getResolveGitConflictResult(namespace: string, ticketId: string, request: $_model.GetResolveGitConflictResultRequest): Promise<$_model.GetResolveGitConflictResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetResolveGitConflictResultHeaders({ });
    return await this.getResolveGitConflictResultWithOptions(namespace, ticketId, request, headers, runtime);
  }

  /**
   * Retrieves the details of savepoints and system checkpoints.
   * 
   * @remarks
   * Retrieves the details of savepoints and system checkpoints.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - GetSavepointHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSavepointResponse
   */
  async getSavepointWithOptions(namespace: string, savepointId: string, headers: $_model.GetSavepointHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetSavepointResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSavepoint",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/savepoints/${$dara.URL.percentEncode(savepointId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSavepointResponse>(await this.callApi(params, req, runtime), new $_model.GetSavepointResponse({}));
  }

  /**
   * Retrieves the details of savepoints and system checkpoints.
   * 
   * @remarks
   * Retrieves the details of savepoints and system checkpoints.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns GetSavepointResponse
   */
  async getSavepoint(namespace: string, savepointId: string): Promise<$_model.GetSavepointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetSavepointHeaders({ });
    return await this.getSavepointWithOptions(namespace, savepointId, headers, runtime);
  }

  /**
   * Retrieves a session cluster.
   * 
   * @remarks
   * Retrieves a session cluster.
   * > **AI/Agent call guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - GetSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionClusterResponse
   */
  async getSessionClusterWithOptions(namespace: string, sessionClusterName: string, headers: $_model.GetSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetSessionClusterResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters/${$dara.URL.percentEncode(sessionClusterName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.GetSessionClusterResponse({}));
  }

  /**
   * Retrieves a session cluster.
   * 
   * @remarks
   * Retrieves a session cluster.
   * > **AI/Agent call guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns GetSessionClusterResponse
   */
  async getSessionCluster(namespace: string, sessionClusterName: string): Promise<$_model.GetSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetSessionClusterHeaders({ });
    return await this.getSessionClusterWithOptions(namespace, sessionClusterName, headers, runtime);
  }

  /**
   * Retrieves the details of a created SQL query script.
   * 
   * @param request - GetSqlFileRequest
   * @param headers - GetSqlFileHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSqlFileResponse
   */
  async getSqlFileWithOptions(namespace: string, sqlFileId: string, request: $_model.GetSqlFileRequest, headers: $_model.GetSqlFileHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetSqlFileResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSqlFile",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-file/${$dara.URL.percentEncode(sqlFileId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSqlFileResponse>(await this.callApi(params, req, runtime), new $_model.GetSqlFileResponse({}));
  }

  /**
   * Retrieves the details of a created SQL query script.
   * 
   * @param request - GetSqlFileRequest
   * @returns GetSqlFileResponse
   */
  async getSqlFile(namespace: string, sqlFileId: string, request: $_model.GetSqlFileRequest): Promise<$_model.GetSqlFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetSqlFileHeaders({ });
    return await this.getSqlFileWithOptions(namespace, sqlFileId, request, headers, runtime);
  }

  /**
   * Retrieves the details of a specific table or the information of all tables in a database under a specified catalog.
   * 
   * @remarks
   * Retrieves the details of a specific table or the information of all tables in a database under a specified catalog.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetTablesRequest
   * @param headers - GetTablesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTablesResponse
   */
  async getTablesWithOptions(namespace: string, catalogName: string, databaseName: string, request: $_model.GetTablesRequest, headers: $_model.GetTablesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetTablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tableName)) {
      query["tableName"] = request.tableName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTables",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/catalogs/${$dara.URL.percentEncode(catalogName)}/databases/${$dara.URL.percentEncode(databaseName)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTablesResponse>(await this.callApi(params, req, runtime), new $_model.GetTablesResponse({}));
  }

  /**
   * Retrieves the details of a specific table or the information of all tables in a database under a specified catalog.
   * 
   * @remarks
   * Retrieves the details of a specific table or the information of all tables in a database under a specified catalog.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetTablesRequest
   * @returns GetTablesResponse
   */
  async getTables(namespace: string, catalogName: string, databaseName: string, request: $_model.GetTablesRequest): Promise<$_model.GetTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetTablesHeaders({ });
    return await this.getTablesWithOptions(namespace, catalogName, databaseName, request, headers, runtime);
  }

  /**
   * Retrieves the details of the JAR or Python file containing UDFs that you uploaded and created.
   * 
   * @remarks
   * Retrieves the details of the JAR or Python file containing UDFs that you uploaded and created.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetUdfArtifactsRequest
   * @param headers - GetUdfArtifactsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUdfArtifactsResponse
   */
  async getUdfArtifactsWithOptions(namespace: string, request: $_model.GetUdfArtifactsRequest, headers: $_model.GetUdfArtifactsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetUdfArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.udfArtifactName)) {
      query["udfArtifactName"] = request.udfArtifactName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUdfArtifacts",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUdfArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.GetUdfArtifactsResponse({}));
  }

  /**
   * Retrieves the details of the JAR or Python file containing UDFs that you uploaded and created.
   * 
   * @remarks
   * Retrieves the details of the JAR or Python file containing UDFs that you uploaded and created.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - GetUdfArtifactsRequest
   * @returns GetUdfArtifactsResponse
   */
  async getUdfArtifacts(namespace: string, request: $_model.GetUdfArtifactsRequest): Promise<$_model.GetUdfArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetUdfArtifactsHeaders({ });
    return await this.getUdfArtifactsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the deep check results of a stream draft by ticket ID.
   * 
   * @remarks
   * Queries the deep check results of a stream draft by ticket ID.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or Code Agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - GetValidateDeploymentDraftResultHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetValidateDeploymentDraftResultResponse
   */
  async getValidateDeploymentDraftResultWithOptions(namespace: string, ticketId: string, headers: $_model.GetValidateDeploymentDraftResultHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetValidateDeploymentDraftResultResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetValidateDeploymentDraftResult",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/tickets/${$dara.URL.percentEncode(ticketId)}/async-validate`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetValidateDeploymentDraftResultResponse>(await this.callApi(params, req, runtime), new $_model.GetValidateDeploymentDraftResultResponse({}));
  }

  /**
   * Queries the deep check results of a stream draft by ticket ID.
   * 
   * @remarks
   * Queries the deep check results of a stream draft by ticket ID.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or Code Agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns GetValidateDeploymentDraftResultResponse
   */
  async getValidateDeploymentDraftResult(namespace: string, ticketId: string): Promise<$_model.GetValidateDeploymentDraftResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetValidateDeploymentDraftResultHeaders({ });
    return await this.getValidateDeploymentDraftResultWithOptions(namespace, ticketId, headers, runtime);
  }

  /**
   * Dynamically updates the parameters or resources of a running job.
   * 
   * @remarks
   * Dynamically updates the parameters or resources of a running job.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - HotUpdateJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns HotUpdateJobResponse
   */
  async hotUpdateJobWithOptions(namespace: string, jobId: string, headers: $_model.HotUpdateJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.HotUpdateJobResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "HotUpdateJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs/${$dara.URL.percentEncode(jobId)}%3AhotUpdate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.HotUpdateJobResponse>(await this.callApi(params, req, runtime), new $_model.HotUpdateJobResponse({}));
  }

  /**
   * Dynamically updates the parameters or resources of a running job.
   * 
   * @remarks
   * Dynamically updates the parameters or resources of a running job.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns HotUpdateJobResponse
   */
  async hotUpdateJob(namespace: string, jobId: string): Promise<$_model.HotUpdateJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.HotUpdateJobHeaders({ });
    return await this.hotUpdateJobWithOptions(namespace, jobId, headers, runtime);
  }

  /**
   * 提交 AI Function 执行请求
   * 
   * @remarks
   * 每次提交创建一个新请求，重试不幂等。错误码 023708 表示提交结果未知，可使用返回的 data.requestId 与 data.dt 轮询查询；立即查询不到不代表写入失败。
   * 
   * @param request - InvokeAiFunctionAsyncRequest
   * @param headers - InvokeAiFunctionAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeAiFunctionAsyncResponse
   */
  async invokeAiFunctionAsyncWithOptions(namespace: string, functionName: string, request: $_model.InvokeAiFunctionAsyncRequest, headers: $_model.InvokeAiFunctionAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.InvokeAiFunctionAsyncResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.functionVersion)) {
      body["functionVersion"] = request.functionVersion;
    }

    if (!$dara.isNull(request.inputs)) {
      body["inputs"] = request.inputs;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeAiFunctionAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/aifunction/${$dara.URL.percentEncode(functionName)}/async-invoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvokeAiFunctionAsyncResponse>(await this.callApi(params, req, runtime), new $_model.InvokeAiFunctionAsyncResponse({}));
  }

  /**
   * 提交 AI Function 执行请求
   * 
   * @remarks
   * 每次提交创建一个新请求，重试不幂等。错误码 023708 表示提交结果未知，可使用返回的 data.requestId 与 data.dt 轮询查询；立即查询不到不代表写入失败。
   * 
   * @param request - InvokeAiFunctionAsyncRequest
   * @returns InvokeAiFunctionAsyncResponse
   */
  async invokeAiFunctionAsync(namespace: string, functionName: string, request: $_model.InvokeAiFunctionAsyncRequest): Promise<$_model.InvokeAiFunctionAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.InvokeAiFunctionAsyncHeaders({ });
    return await this.invokeAiFunctionAsyncWithOptions(namespace, functionName, request, headers, runtime);
  }

  /**
   * Retrieves the Autopilot tuning history records.
   * 
   * @param request - ListAutopilotTuningHistoriesRequest
   * @param headers - ListAutopilotTuningHistoriesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAutopilotTuningHistoriesResponse
   */
  async listAutopilotTuningHistoriesWithOptions(namespace: string, deploymentId: string, request: $_model.ListAutopilotTuningHistoriesRequest, headers: $_model.ListAutopilotTuningHistoriesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListAutopilotTuningHistoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.acceptLanguage)) {
      realHeaders["Accept-Language"] = String(headers.acceptLanguage);
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAutopilotTuningHistories",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/tuninghistories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAutopilotTuningHistoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAutopilotTuningHistoriesResponse({}));
  }

  /**
   * Retrieves the Autopilot tuning history records.
   * 
   * @param request - ListAutopilotTuningHistoriesRequest
   * @returns ListAutopilotTuningHistoriesResponse
   */
  async listAutopilotTuningHistories(namespace: string, deploymentId: string, request: $_model.ListAutopilotTuningHistoriesRequest): Promise<$_model.ListAutopilotTuningHistoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListAutopilotTuningHistoriesHeaders({ });
    return await this.listAutopilotTuningHistoriesWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Queries the list of registered custom connectors.
   * 
   * @remarks
   * Queries the list of registered custom connectors.
   * > **AI/Agent invocation guide**: When calling this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - ListCustomConnectorsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomConnectorsResponse
   */
  async listCustomConnectorsWithOptions(namespace: string, headers: $_model.ListCustomConnectorsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomConnectorsResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomConnectors",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/connectors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomConnectorsResponse({}));
  }

  /**
   * Queries the list of registered custom connectors.
   * 
   * @remarks
   * Queries the list of registered custom connectors.
   * > **AI/Agent invocation guide**: When calling this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * @returns ListCustomConnectorsResponse
   */
  async listCustomConnectors(namespace: string): Promise<$_model.ListCustomConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListCustomConnectorsHeaders({ });
    return await this.listCustomConnectorsWithOptions(namespace, headers, runtime);
  }

  /**
   * Retrieves a list of custom roles in the specified project, excluding permission information.
   * 
   * @remarks
   * Retrieves a list of custom roles in the specified project, excluding permission information.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListCustomRolesRequest
   * @param headers - ListCustomRolesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomRolesResponse
   */
  async listCustomRolesWithOptions(namespace: string, request: $_model.ListCustomRolesRequest, headers: $_model.ListCustomRolesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomRolesResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomRoles",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/rbac/custom-role`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomRolesResponse({}));
  }

  /**
   * Retrieves a list of custom roles in the specified project, excluding permission information.
   * 
   * @remarks
   * Retrieves a list of custom roles in the specified project, excluding permission information.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListCustomRolesRequest
   * @returns ListCustomRolesResponse
   */
  async listCustomRoles(namespace: string, request: $_model.ListCustomRolesRequest): Promise<$_model.ListCustomRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListCustomRolesHeaders({ });
    return await this.listCustomRolesWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries a list of SQL and data ingestion job drafts.
   * 
   * @remarks
   * Retrieves a list of SQL and data ingestion job drafts.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListDeploymentDraftsRequest
   * @param headers - ListDeploymentDraftsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeploymentDraftsResponse
   */
  async listDeploymentDraftsWithOptions(namespace: string, request: $_model.ListDeploymentDraftsRequest, headers: $_model.ListDeploymentDraftsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeploymentDraftsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeploymentDrafts",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeploymentDraftsResponse>(await this.callApi(params, req, runtime), new $_model.ListDeploymentDraftsResponse({}));
  }

  /**
   * Queries a list of SQL and data ingestion job drafts.
   * 
   * @remarks
   * Retrieves a list of SQL and data ingestion job drafts.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListDeploymentDraftsRequest
   * @returns ListDeploymentDraftsResponse
   */
  async listDeploymentDrafts(namespace: string, request: $_model.ListDeploymentDraftsRequest): Promise<$_model.ListDeploymentDraftsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListDeploymentDraftsHeaders({ });
    return await this.listDeploymentDraftsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves a list of deployment targets for a job. A deployment target is a session cluster or a per-job cluster.
   * 
   * @remarks
   * Retrieves a list of deployment targets for a job. A deployment target is a session cluster or a per-job cluster.
   * > **AI/Agent invocation guidelines**: If you call this API in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListDeploymentTargetsRequest
   * @param headers - ListDeploymentTargetsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeploymentTargetsResponse
   */
  async listDeploymentTargetsWithOptions(namespace: string, request: $_model.ListDeploymentTargetsRequest, headers: $_model.ListDeploymentTargetsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeploymentTargetsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeploymentTargets",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeploymentTargetsResponse>(await this.callApi(params, req, runtime), new $_model.ListDeploymentTargetsResponse({}));
  }

  /**
   * Retrieves a list of deployment targets for a job. A deployment target is a session cluster or a per-job cluster.
   * 
   * @remarks
   * Retrieves a list of deployment targets for a job. A deployment target is a session cluster or a per-job cluster.
   * > **AI/Agent invocation guidelines**: If you call this API in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListDeploymentTargetsRequest
   * @returns ListDeploymentTargetsResponse
   */
  async listDeploymentTargets(namespace: string, request: $_model.ListDeploymentTargetsRequest): Promise<$_model.ListDeploymentTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListDeploymentTargetsHeaders({ });
    return await this.listDeploymentTargetsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves information about all deployed jobs.
   * 
   * @remarks
   * Retrieves information about all deployed jobs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListDeploymentsRequest
   * @param headers - ListDeploymentsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeploymentsResponse
   */
  async listDeploymentsWithOptions(namespace: string, request: $_model.ListDeploymentsRequest, headers: $_model.ListDeploymentsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeploymentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.creator)) {
      query["creator"] = request.creator;
    }

    if (!$dara.isNull(request.executionMode)) {
      query["executionMode"] = request.executionMode;
    }

    if (!$dara.isNull(request.labelKey)) {
      query["labelKey"] = request.labelKey;
    }

    if (!$dara.isNull(request.labelValueArray)) {
      query["labelValueArray"] = request.labelValueArray;
    }

    if (!$dara.isNull(request.modifier)) {
      query["modifier"] = request.modifier;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortName)) {
      query["sortName"] = request.sortName;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeployments",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeploymentsResponse>(await this.callApi(params, req, runtime), new $_model.ListDeploymentsResponse({}));
  }

  /**
   * Retrieves information about all deployed jobs.
   * 
   * @remarks
   * Retrieves information about all deployed jobs.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListDeploymentsRequest
   * @returns ListDeploymentsResponse
   */
  async listDeployments(namespace: string, request: $_model.ListDeploymentsRequest): Promise<$_model.ListDeploymentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListDeploymentsHeaders({ });
    return await this.listDeploymentsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * 列出有编辑权限的项目空间。
   * 
   * @param request - ListEditableNamespaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEditableNamespaceResponse
   */
  async listEditableNamespaceWithOptions(request: $_model.ListEditableNamespaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEditableNamespaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEditableNamespace",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/editable`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEditableNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.ListEditableNamespaceResponse({}));
  }

  /**
   * 列出有编辑权限的项目空间。
   * 
   * @param request - ListEditableNamespaceRequest
   * @returns ListEditableNamespaceResponse
   */
  async listEditableNamespace(request: $_model.ListEditableNamespaceRequest): Promise<$_model.ListEditableNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEditableNamespaceWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of DPI engine versions supported by the system.
   * 
   * @remarks
   * Retrieves a list of DPI engine versions supported by the system.
   * > **AI/Agent invocation guidelines**: If you invoke this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to invoke the API operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param headers - ListEngineVersionMetadataHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEngineVersionMetadataResponse
   */
  async listEngineVersionMetadataWithOptions(headers: $_model.ListEngineVersionMetadataHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListEngineVersionMetadataResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEngineVersionMetadata",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/engine-version-meta.json`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEngineVersionMetadataResponse>(await this.callApi(params, req, runtime), new $_model.ListEngineVersionMetadataResponse({}));
  }

  /**
   * Retrieves a list of DPI engine versions supported by the system.
   * 
   * @remarks
   * Retrieves a list of DPI engine versions supported by the system.
   * > **AI/Agent invocation guidelines**: If you invoke this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to invoke the API operation directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns ListEngineVersionMetadataResponse
   */
  async listEngineVersionMetadata(): Promise<$_model.ListEngineVersionMetadataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListEngineVersionMetadataHeaders({ });
    return await this.listEngineVersionMetadataWithOptions(headers, runtime);
  }

  /**
   * Retrieves information about all job instances of a deployed job.
   * 
   * @remarks
   * Retrieves information about all job instances of a deployed job.
   * > **AI/Agent invocation guide**: When calling this API in automated scenarios such as AI assistants or code agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListJobsRequest
   * @param headers - ListJobsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobsResponse
   */
  async listJobsWithOptions(namespace: string, request: $_model.ListJobsRequest, headers: $_model.ListJobsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortName)) {
      query["sortName"] = request.sortName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["sortOrder"] = request.sortOrder;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJobs",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobsResponse>(await this.callApi(params, req, runtime), new $_model.ListJobsResponse({}));
  }

  /**
   * Retrieves information about all job instances of a deployed job.
   * 
   * @remarks
   * Retrieves information about all job instances of a deployed job.
   * > **AI/Agent invocation guide**: When calling this API in automated scenarios such as AI assistants or code agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListJobsRequest
   * @returns ListJobsResponse
   */
  async listJobs(namespace: string, request: $_model.ListJobsRequest): Promise<$_model.ListJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListJobsHeaders({ });
    return await this.listJobsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries the mapping between user UIDs and authorizations in a specific project.
   * 
   * @remarks
   * Queries the mapping between user UIDs and authorizations in a specific project.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListMembersRequest
   * @param headers - ListMembersHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMembersResponse
   */
  async listMembersWithOptions(namespace: string, request: $_model.ListMembersRequest, headers: $_model.ListMembersHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListMembersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMembers",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/members`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListMembersResponse({}));
  }

  /**
   * Queries the mapping between user UIDs and authorizations in a specific project.
   * 
   * @remarks
   * Queries the mapping between user UIDs and authorizations in a specific project.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the API directly, include the `AlibabaCloud-Agent-Skills/custom` identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListMembersRequest
   * @returns ListMembersResponse
   */
  async listMembers(namespace: string, request: $_model.ListMembersRequest): Promise<$_model.ListMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListMembersHeaders({ });
    return await this.listMembersWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Queries inspection reports.
   * 
   * @remarks
   * Queries inspection reports.
   * > **AI/Agent invocation guide**: If you invoke this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListPatrolReportsRequest
   * @param headers - ListPatrolReportsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPatrolReportsResponse
   */
  async listPatrolReportsWithOptions(namespace: string, request: $_model.ListPatrolReportsRequest, headers: $_model.ListPatrolReportsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListPatrolReportsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      query["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.scopeType)) {
      query["scopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.size)) {
      query["size"] = request.size;
    }

    if (!$dara.isNull(request.startDate)) {
      query["startDate"] = request.startDate;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.triggerType)) {
      query["triggerType"] = request.triggerType;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPatrolReports",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/patrol-reports`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPatrolReportsResponse>(await this.callApi(params, req, runtime), new $_model.ListPatrolReportsResponse({}));
  }

  /**
   * Queries inspection reports.
   * 
   * @remarks
   * Queries inspection reports.
   * > **AI/Agent invocation guide**: If you invoke this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListPatrolReportsRequest
   * @returns ListPatrolReportsResponse
   */
  async listPatrolReports(namespace: string, request: $_model.ListPatrolReportsRequest): Promise<$_model.ListPatrolReportsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListPatrolReportsHeaders({ });
    return await this.listPatrolReportsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the list of all active access policy items in the current workspace.
   * 
   * @remarks
   * Retrieves the list of all active access policy items in the current workspace.
   * > **AI/Agent invoke guide**: If you invoke this API in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListPoliciesRequest
   * @param headers - ListPoliciesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPoliciesResponse
   */
  async listPoliciesWithOptions(request: $_model.ListPoliciesRequest, headers: $_model.ListPoliciesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListPoliciesResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicies",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/rbac/policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListPoliciesResponse({}));
  }

  /**
   * Retrieves the list of all active access policy items in the current workspace.
   * 
   * @remarks
   * Retrieves the list of all active access policy items in the current workspace.
   * > **AI/Agent invoke guide**: If you invoke this API in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API directly, include the AlibabaCloud-Agent-Skills/custom identity in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ListPoliciesRequest
   * @returns ListPoliciesResponse
   */
  async listPolicies(request: $_model.ListPoliciesRequest): Promise<$_model.ListPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListPoliciesHeaders({ });
    return await this.listPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of job snapshots.
   * 
   * @remarks
   * Retrieves a list of job snapshots.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [officially encapsulated skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListSavepointsRequest
   * @param headers - ListSavepointsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSavepointsResponse
   */
  async listSavepointsWithOptions(namespace: string, request: $_model.ListSavepointsRequest, headers: $_model.ListSavepointsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListSavepointsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.jobId)) {
      query["jobId"] = request.jobId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSavepoints",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/savepoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSavepointsResponse>(await this.callApi(params, req, runtime), new $_model.ListSavepointsResponse({}));
  }

  /**
   * Retrieves a list of job snapshots.
   * 
   * @remarks
   * Retrieves a list of job snapshots.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [officially encapsulated skill of the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListSavepointsRequest
   * @returns ListSavepointsResponse
   */
  async listSavepoints(namespace: string, request: $_model.ListSavepointsRequest): Promise<$_model.ListSavepointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListSavepointsHeaders({ });
    return await this.listSavepointsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Lists scheduled plans.
   * 
   * @param request - ListScheduledPlanRequest
   * @param headers - ListScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListScheduledPlanResponse
   */
  async listScheduledPlanWithOptions(namespace: string, request: $_model.ListScheduledPlanRequest, headers: $_model.ListScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListScheduledPlanResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.ListScheduledPlanResponse({}));
  }

  /**
   * Lists scheduled plans.
   * 
   * @param request - ListScheduledPlanRequest
   * @returns ListScheduledPlanResponse
   */
  async listScheduledPlan(namespace: string, request: $_model.ListScheduledPlanRequest): Promise<$_model.ListScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListScheduledPlanHeaders({ });
    return await this.listScheduledPlanWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves the execution history of scheduled plans.
   * 
   * @param request - ListScheduledPlanExecutedHistoryRequest
   * @param headers - ListScheduledPlanExecutedHistoryHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListScheduledPlanExecutedHistoryResponse
   */
  async listScheduledPlanExecutedHistoryWithOptions(namespace: string, request: $_model.ListScheduledPlanExecutedHistoryRequest, headers: $_model.ListScheduledPlanExecutedHistoryHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListScheduledPlanExecutedHistoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentId)) {
      query["deploymentId"] = request.deploymentId;
    }

    if (!$dara.isNull(request.origin)) {
      query["origin"] = request.origin;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListScheduledPlanExecutedHistory",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/job-resource-upgradings`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListScheduledPlanExecutedHistoryResponse>(await this.callApi(params, req, runtime), new $_model.ListScheduledPlanExecutedHistoryResponse({}));
  }

  /**
   * Retrieves the execution history of scheduled plans.
   * 
   * @param request - ListScheduledPlanExecutedHistoryRequest
   * @returns ListScheduledPlanExecutedHistoryResponse
   */
  async listScheduledPlanExecutedHistory(namespace: string, request: $_model.ListScheduledPlanExecutedHistoryRequest): Promise<$_model.ListScheduledPlanExecutedHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListScheduledPlanExecutedHistoryHeaders({ });
    return await this.listScheduledPlanExecutedHistoryWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves a list of session clusters.
   * 
   * @remarks
   * Retrieves a list of session clusters.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - ListSessionClustersHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSessionClustersResponse
   */
  async listSessionClustersWithOptions(namespace: string, headers: $_model.ListSessionClustersHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListSessionClustersResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSessionClusters",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSessionClustersResponse>(await this.callApi(params, req, runtime), new $_model.ListSessionClustersResponse({}));
  }

  /**
   * Retrieves a list of session clusters.
   * 
   * @remarks
   * Retrieves a list of session clusters.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or code agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the API client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * @returns ListSessionClustersResponse
   */
  async listSessionClusters(namespace: string): Promise<$_model.ListSessionClustersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListSessionClustersHeaders({ });
    return await this.listSessionClustersWithOptions(namespace, headers, runtime);
  }

  /**
   * Retrieves a list of SQL query scripts in a project. Supports fuzzy matching by script name and filtering by parent folder.
   * 
   * @param request - ListSqlFilesRequest
   * @param headers - ListSqlFilesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSqlFilesResponse
   */
  async listSqlFilesWithOptions(namespace: string, request: $_model.ListSqlFilesRequest, headers: $_model.ListSqlFilesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListSqlFilesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fuzzySqlFileName)) {
      query["fuzzySqlFileName"] = request.fuzzySqlFileName;
    }

    if (!$dara.isNull(request.parentId)) {
      query["parentId"] = request.parentId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSqlFiles",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-file`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSqlFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListSqlFilesResponse({}));
  }

  /**
   * Retrieves a list of SQL query scripts in a project. Supports fuzzy matching by script name and filtering by parent folder.
   * 
   * @param request - ListSqlFilesRequest
   * @returns ListSqlFilesResponse
   */
  async listSqlFiles(namespace: string, request: $_model.ListSqlFilesRequest): Promise<$_model.ListSqlFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListSqlFilesHeaders({ });
    return await this.listSqlFilesWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves a list of uploaded artifacts in a project workspace, including the file name, remark, creation time, and storage URI.
   * 
   * @param request - ListUploadedArtifactsRequest
   * @param headers - ListUploadedArtifactsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUploadedArtifactsResponse
   */
  async listUploadedArtifactsWithOptions(namespace: string, request: $_model.ListUploadedArtifactsRequest, headers: $_model.ListUploadedArtifactsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListUploadedArtifactsResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUploadedArtifacts",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/artifacts/v2/namespaces/${$dara.URL.percentEncode(namespace)}/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUploadedArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListUploadedArtifactsResponse({}));
  }

  /**
   * Retrieves a list of uploaded artifacts in a project workspace, including the file name, remark, creation time, and storage URI.
   * 
   * @param request - ListUploadedArtifactsRequest
   * @returns ListUploadedArtifactsResponse
   */
  async listUploadedArtifacts(namespace: string, request: $_model.ListUploadedArtifactsRequest): Promise<$_model.ListUploadedArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListUploadedArtifactsHeaders({ });
    return await this.listUploadedArtifactsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Retrieves a list of variables.
   * 
   * @remarks
   * Retrieves a list of variables.
   * > **AI/Agent call guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListVariablesRequest
   * @param headers - ListVariablesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVariablesResponse
   */
  async listVariablesWithOptions(namespace: string, request: $_model.ListVariablesRequest, headers: $_model.ListVariablesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListVariablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageIndex)) {
      query["pageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVariables",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/variables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVariablesResponse>(await this.callApi(params, req, runtime), new $_model.ListVariablesResponse({}));
  }

  /**
   * Retrieves a list of variables.
   * 
   * @remarks
   * Retrieves a list of variables.
   * > **AI/Agent call guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListVariablesRequest
   * @returns ListVariablesResponse
   */
  async listVariables(namespace: string, request: $_model.ListVariablesRequest): Promise<$_model.ListVariablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListVariablesHeaders({ });
    return await this.listVariablesWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Pulls the latest changes from a remote Git repository asynchronously and merges them with local draft changes. Returns an asynchronous ticket ID. You can call GetPullGitResult to query the pull result.
   * 
   * @remarks
   * Pulls the latest changes from a remote Git repository asynchronously and merges them with local draft changes. Returns an asynchronous ticket ID. You can call GetPullGitResult to query the pull result.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - PullGitAsyncRequest
   * @param headers - PullGitAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PullGitAsyncResponse
   */
  async pullGitAsyncWithOptions(namespace: string, request: $_model.PullGitAsyncRequest, headers: $_model.PullGitAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.PullGitAsyncResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "PullGitAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-pull`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PullGitAsyncResponse>(await this.callApi(params, req, runtime), new $_model.PullGitAsyncResponse({}));
  }

  /**
   * Pulls the latest changes from a remote Git repository asynchronously and merges them with local draft changes. Returns an asynchronous ticket ID. You can call GetPullGitResult to query the pull result.
   * 
   * @remarks
   * Pulls the latest changes from a remote Git repository asynchronously and merges them with local draft changes. Returns an asynchronous ticket ID. You can call GetPullGitResult to query the pull result.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - PullGitAsyncRequest
   * @returns PullGitAsyncResponse
   */
  async pullGitAsync(namespace: string, request: $_model.PullGitAsyncRequest): Promise<$_model.PullGitAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.PullGitAsyncHeaders({ });
    return await this.pullGitAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Pushes local draft changes of a project workspace to a remote Git repository asynchronously with a specified commit message, and returns an asynchronous ticket ID. You can call GetPushGitResult to query the push result.
   * 
   * @remarks
   * Pushes local draft changes of a project workspace to a remote Git repository asynchronously with a specified commit message, and returns an asynchronous ticket ID. You can call GetPushGitResult to query the push result.
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - PushGitAsyncRequest
   * @param headers - PushGitAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PushGitAsyncResponse
   */
  async pushGitAsyncWithOptions(namespace: string, request: $_model.PushGitAsyncRequest, headers: $_model.PushGitAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.PushGitAsyncResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commitMessage)) {
      body["commitMessage"] = request.commitMessage;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PushGitAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-push`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PushGitAsyncResponse>(await this.callApi(params, req, runtime), new $_model.PushGitAsyncResponse({}));
  }

  /**
   * Pushes local draft changes of a project workspace to a remote Git repository asynchronously with a specified commit message, and returns an asynchronous ticket ID. You can call GetPushGitResult to query the push result.
   * 
   * @remarks
   * Pushes local draft changes of a project workspace to a remote Git repository asynchronously with a specified commit message, and returns an asynchronous ticket ID. You can call GetPushGitResult to query the push result.
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - PushGitAsyncRequest
   * @returns PushGitAsyncResponse
   */
  async pushGitAsync(namespace: string, request: $_model.PushGitAsyncRequest): Promise<$_model.PushGitAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.PushGitAsyncHeaders({ });
    return await this.pushGitAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Registers a custom connector in a project. The registered custom connector can be used in SQL.
   * 
   * @remarks
   * Registers a custom connector in a project. The registered custom connector can be used in SQL.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - RegisterCustomConnectorRequest
   * @param headers - RegisterCustomConnectorHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterCustomConnectorResponse
   */
  async registerCustomConnectorWithOptions(namespace: string, request: $_model.RegisterCustomConnectorRequest, headers: $_model.RegisterCustomConnectorHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterCustomConnectorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.jarUrl)) {
      query["jarUrl"] = request.jarUrl;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterCustomConnector",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/connectors%3Aregister`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterCustomConnectorResponse>(await this.callApi(params, req, runtime), new $_model.RegisterCustomConnectorResponse({}));
  }

  /**
   * Registers a custom connector in a project. The registered custom connector can be used in SQL.
   * 
   * @remarks
   * Registers a custom connector in a project. The registered custom connector can be used in SQL.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - RegisterCustomConnectorRequest
   * @returns RegisterCustomConnectorResponse
   */
  async registerCustomConnector(namespace: string, request: $_model.RegisterCustomConnectorRequest): Promise<$_model.RegisterCustomConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.RegisterCustomConnectorHeaders({ });
    return await this.registerCustomConnectorWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Registers one or more user-defined functions parsed from an existing user-defined function file for use in SQL statements.
   * 
   * @remarks
   * Registers one or more user-defined functions parsed from an existing user-defined function file for use in SQL statements.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - RegisterUdfFunctionRequest
   * @param headers - RegisterUdfFunctionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterUdfFunctionResponse
   */
  async registerUdfFunctionWithOptions(namespace: string, request: $_model.RegisterUdfFunctionRequest, headers: $_model.RegisterUdfFunctionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterUdfFunctionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.className)) {
      query["className"] = request.className;
    }

    if (!$dara.isNull(request.functionName)) {
      query["functionName"] = request.functionName;
    }

    if (!$dara.isNull(request.udfArtifactName)) {
      query["udfArtifactName"] = request.udfArtifactName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterUdfFunction",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts/function%3AregisterUdfFunction`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterUdfFunctionResponse>(await this.callApi(params, req, runtime), new $_model.RegisterUdfFunctionResponse({}));
  }

  /**
   * Registers one or more user-defined functions parsed from an existing user-defined function file for use in SQL statements.
   * 
   * @remarks
   * Registers one or more user-defined functions parsed from an existing user-defined function file for use in SQL statements.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - RegisterUdfFunctionRequest
   * @returns RegisterUdfFunctionResponse
   */
  async registerUdfFunction(namespace: string, request: $_model.RegisterUdfFunctionRequest): Promise<$_model.RegisterUdfFunctionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.RegisterUdfFunctionHeaders({ });
    return await this.registerUdfFunctionWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Submits the resolved content of conflicting files and asynchronously pulls remote changes. Returns an asynchronous ticket ID that can be used to query the result by calling GetResolveGitConflictResult.
   * 
   * @remarks
   * Submits the resolved content of conflicting files and asynchronously pulls remote changes. Returns an asynchronous ticket ID that can be used to query the result by calling GetResolveGitConflictResult.
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ResolveGitConflictAsyncRequest
   * @param headers - ResolveGitConflictAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResolveGitConflictAsyncResponse
   */
  async resolveGitConflictAsyncWithOptions(namespace: string, request: $_model.ResolveGitConflictAsyncRequest, headers: $_model.ResolveGitConflictAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ResolveGitConflictAsyncResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conflicts)) {
      body["conflicts"] = request.conflicts;
    }

    if (!$dara.isNull(request.latestCommitId)) {
      body["latestCommitId"] = request.latestCommitId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResolveGitConflictAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/git-operations/async-resolve-conflict`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResolveGitConflictAsyncResponse>(await this.callApi(params, req, runtime), new $_model.ResolveGitConflictAsyncResponse({}));
  }

  /**
   * Submits the resolved content of conflicting files and asynchronously pulls remote changes. Returns an asynchronous ticket ID that can be used to query the result by calling GetResolveGitConflictResult.
   * 
   * @remarks
   * Submits the resolved content of conflicting files and asynchronously pulls remote changes. Returns an asynchronous ticket ID that can be used to query the result by calling GetResolveGitConflictResult.
   * > **AI/Agent invocation guidelines**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ResolveGitConflictAsyncRequest
   * @returns ResolveGitConflictAsyncResponse
   */
  async resolveGitConflictAsync(namespace: string, request: $_model.ResolveGitConflictAsyncRequest): Promise<$_model.ResolveGitConflictAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ResolveGitConflictAsyncHeaders({ });
    return await this.resolveGitConflictAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Creates and starts a job instance.
   * 
   * @deprecated OpenAPI StartJob is deprecated
   * 
   * @param request - StartJobRequest
   * @param headers - StartJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartJobResponse
   */
  async startJobWithOptions(namespace: string, request: $_model.StartJobRequest, headers: $_model.StartJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StartJobResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartJobResponse>(await this.callApi(params, req, runtime), new $_model.StartJobResponse({}));
  }

  /**
   * Creates and starts a job instance.
   * 
   * @deprecated OpenAPI StartJob is deprecated
   * 
   * @param request - StartJobRequest
   * @returns StartJobResponse
   */
  // Deprecated
  async startJob(namespace: string, request: $_model.StartJobRequest): Promise<$_model.StartJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StartJobHeaders({ });
    return await this.startJobWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Starts a job instance.
   * 
   * @remarks
   * Starts a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - StartJobWithParamsRequest
   * @param headers - StartJobWithParamsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartJobWithParamsResponse
   */
  async startJobWithParamsWithOptions(namespace: string, request: $_model.StartJobWithParamsRequest, headers: $_model.StartJobWithParamsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StartJobWithParamsResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartJobWithParams",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs%3Astart`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartJobWithParamsResponse>(await this.callApi(params, req, runtime), new $_model.StartJobWithParamsResponse({}));
  }

  /**
   * Starts a job instance.
   * 
   * @remarks
   * Starts a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - StartJobWithParamsRequest
   * @returns StartJobWithParamsResponse
   */
  async startJobWithParams(namespace: string, request: $_model.StartJobWithParamsRequest): Promise<$_model.StartJobWithParamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StartJobWithParamsHeaders({ });
    return await this.startJobWithParamsWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Starts a session cluster.
   * 
   * @remarks
   * Starts a session cluster.
   * > **AI/Agent invocation guidelines**: If you invoke this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - StartSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSessionClusterResponse
   */
  async startSessionClusterWithOptions(namespace: string, sessionClusterName: string, headers: $_model.StartSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StartSessionClusterResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters/${$dara.URL.percentEncode(sessionClusterName)}%3Astart`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.StartSessionClusterResponse({}));
  }

  /**
   * Starts a session cluster.
   * 
   * @remarks
   * Starts a session cluster.
   * > **AI/Agent invocation guidelines**: If you invoke this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * @returns StartSessionClusterResponse
   */
  async startSessionCluster(namespace: string, sessionClusterName: string): Promise<$_model.StartSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StartSessionClusterHeaders({ });
    return await this.startSessionClusterWithOptions(namespace, sessionClusterName, headers, runtime);
  }

  /**
   * Executes an SQL data query script task.
   * 
   * @param request - StartSqlExecutionRequest
   * @param headers - StartSqlExecutionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSqlExecutionResponse
   */
  async startSqlExecutionWithOptions(namespace: string, request: $_model.StartSqlExecutionRequest, headers: $_model.StartSqlExecutionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StartSqlExecutionResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSqlExecution",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-execution`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartSqlExecutionResponse>(await this.callApi(params, req, runtime), new $_model.StartSqlExecutionResponse({}));
  }

  /**
   * Executes an SQL data query script task.
   * 
   * @param request - StartSqlExecutionRequest
   * @returns StartSqlExecutionResponse
   */
  async startSqlExecution(namespace: string, request: $_model.StartSqlExecutionRequest): Promise<$_model.StartSqlExecutionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StartSqlExecutionHeaders({ });
    return await this.startSqlExecutionWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Stops the scheduled plan of an application.
   * 
   * @param headers - StopApplyScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopApplyScheduledPlanResponse
   */
  async stopApplyScheduledPlanWithOptions(namespace: string, scheduledPlanId: string, headers: $_model.StopApplyScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StopApplyScheduledPlanResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopApplyScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans/${$dara.URL.percentEncode(scheduledPlanId)}%3Astop`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopApplyScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.StopApplyScheduledPlanResponse({}));
  }

  /**
   * Stops the scheduled plan of an application.
   * @returns StopApplyScheduledPlanResponse
   */
  async stopApplyScheduledPlan(namespace: string, scheduledPlanId: string): Promise<$_model.StopApplyScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StopApplyScheduledPlanHeaders({ });
    return await this.stopApplyScheduledPlanWithOptions(namespace, scheduledPlanId, headers, runtime);
  }

  /**
   * Stops a job instance.
   * 
   * @remarks
   * Stops a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - StopJobRequest
   * @param headers - StopJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopJobResponse
   */
  async stopJobWithOptions(namespace: string, jobId: string, request: $_model.StopJobRequest, headers: $_model.StopJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StopJobResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/jobs/${$dara.URL.percentEncode(jobId)}%3Astop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopJobResponse>(await this.callApi(params, req, runtime), new $_model.StopJobResponse({}));
  }

  /**
   * Stops a job instance.
   * 
   * @remarks
   * Stops a job instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - StopJobRequest
   * @returns StopJobResponse
   */
  async stopJob(namespace: string, jobId: string, request: $_model.StopJobRequest): Promise<$_model.StopJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StopJobHeaders({ });
    return await this.stopJobWithOptions(namespace, jobId, request, headers, runtime);
  }

  /**
   * Stops the most recently started job instance of a deployment.
   * 
   * @remarks
   * Stops the most recently started job instance of a deployment.
   * You only need to pass the deployment ID (deploymentId) to locate the target instance. Each time a deployment is started, a new instance ID (jobId) is generated, while the deployment ID remains unchanged. The instance operated by this API is the most recently started instance of the deployment at the time of the request. The stop behavior is exactly the same as calling StopJob with the instance ID (jobId).
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent invocation scenarios.
   * 
   * @param request - StopLatestJobRequest
   * @param headers - StopLatestJobHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopLatestJobResponse
   */
  async stopLatestJobWithOptions(namespace: string, deploymentId: string, request: $_model.StopLatestJobRequest, headers: $_model.StopLatestJobHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StopLatestJobResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopLatestJob",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/latest-job/stop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopLatestJobResponse>(await this.callApi(params, req, runtime), new $_model.StopLatestJobResponse({}));
  }

  /**
   * Stops the most recently started job instance of a deployment.
   * 
   * @remarks
   * Stops the most recently started job instance of a deployment.
   * You only need to pass the deployment ID (deploymentId) to locate the target instance. Each time a deployment is started, a new instance ID (jobId) is generated, while the deployment ID remains unchanged. The instance operated by this API is the most recently started instance of the deployment at the time of the request. The stop behavior is exactly the same as calling StopJob with the instance ID (jobId).
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, install and use the [official platform skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent invocation scenarios.
   * 
   * @param request - StopLatestJobRequest
   * @returns StopLatestJobResponse
   */
  async stopLatestJob(namespace: string, deploymentId: string, request: $_model.StopLatestJobRequest): Promise<$_model.StopLatestJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StopLatestJobHeaders({ });
    return await this.stopLatestJobWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Stops a session cluster.
   * 
   * @remarks
   * Stops a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param headers - StopSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopSessionClusterResponse
   */
  async stopSessionClusterWithOptions(namespace: string, sessionClusterName: string, headers: $_model.StopSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StopSessionClusterResponse> {
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters/${$dara.URL.percentEncode(sessionClusterName)}%3Astop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.StopSessionClusterResponse({}));
  }

  /**
   * Stops a session cluster.
   * 
   * @remarks
   * Stops a session cluster.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * @returns StopSessionClusterResponse
   */
  async stopSessionCluster(namespace: string, sessionClusterName: string): Promise<$_model.StopSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StopSessionClusterHeaders({ });
    return await this.stopSessionClusterWithOptions(namespace, sessionClusterName, headers, runtime);
  }

  /**
   * Stops an SQL data query script task.
   * 
   * @param request - StopSqlExecutionRequest
   * @param headers - StopSqlExecutionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopSqlExecutionResponse
   */
  async stopSqlExecutionWithOptions(namespace: string, sqlExecutionId: string, request: $_model.StopSqlExecutionRequest, headers: $_model.StopSqlExecutionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StopSqlExecutionResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopSqlExecution",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-execution/${$dara.URL.percentEncode(sqlExecutionId)}%3Astop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopSqlExecutionResponse>(await this.callApi(params, req, runtime), new $_model.StopSqlExecutionResponse({}));
  }

  /**
   * Stops an SQL data query script task.
   * 
   * @param request - StopSqlExecutionRequest
   * @returns StopSqlExecutionResponse
   */
  async stopSqlExecution(namespace: string, sqlExecutionId: string, request: $_model.StopSqlExecutionRequest): Promise<$_model.StopSqlExecutionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StopSqlExecutionHeaders({ });
    return await this.stopSqlExecutionWithOptions(namespace, sqlExecutionId, request, headers, runtime);
  }

  /**
   * 提交sql调试
   * 
   * @param request - SubmitSqlPreviewRequest
   * @param headers - SubmitSqlPreviewHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSqlPreviewResponse
   */
  async submitSqlPreviewWithOptions(namespace: string, request: $_model.SubmitSqlPreviewRequest, headers: $_model.SubmitSqlPreviewHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSqlPreviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sessionClusterName)) {
      query["sessionClusterName"] = request.sessionClusterName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSqlPreview",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-preview/submit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSqlPreviewResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSqlPreviewResponse({}));
  }

  /**
   * 提交sql调试
   * 
   * @param request - SubmitSqlPreviewRequest
   * @returns SubmitSqlPreviewResponse
   */
  async submitSqlPreview(namespace: string, request: $_model.SubmitSqlPreviewRequest): Promise<$_model.SubmitSqlPreviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.SubmitSqlPreviewHeaders({ });
    return await this.submitSqlPreviewWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Triggers an inspection.
   * 
   * @remarks
   * Triggers an inspection.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - TriggerPatrolRequest
   * @param headers - TriggerPatrolHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TriggerPatrolResponse
   */
  async triggerPatrolWithOptions(namespace: string, request: $_model.TriggerPatrolRequest, headers: $_model.TriggerPatrolHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.TriggerPatrolResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scopeConfig)) {
      body["scopeConfig"] = request.scopeConfig;
    }

    if (!$dara.isNull(request.scopeType)) {
      body["scopeType"] = request.scopeType;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TriggerPatrol",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/patrol-reports/trigger`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TriggerPatrolResponse>(await this.callApi(params, req, runtime), new $_model.TriggerPatrolResponse({}));
  }

  /**
   * Triggers an inspection.
   * 
   * @remarks
   * Triggers an inspection.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - TriggerPatrolRequest
   * @returns TriggerPatrolResponse
   */
  async triggerPatrol(namespace: string, request: $_model.TriggerPatrolRequest): Promise<$_model.TriggerPatrolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.TriggerPatrolHeaders({ });
    return await this.triggerPatrolWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Updates an Autopilot tuning policy.
   * 
   * @param request - UpdateAutopilotPolicyRequest
   * @param headers - UpdateAutopilotPolicyHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAutopilotPolicyResponse
   */
  async updateAutopilotPolicyWithOptions(namespace: string, deploymentId: string, request: $_model.UpdateAutopilotPolicyRequest, headers: $_model.UpdateAutopilotPolicyHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAutopilotPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.policyConfig)) {
      body["policyConfig"] = request.policyConfig;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAutopilotPolicy",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}/autopilotpolicy-update`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAutopilotPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAutopilotPolicyResponse({}));
  }

  /**
   * Updates an Autopilot tuning policy.
   * 
   * @param request - UpdateAutopilotPolicyRequest
   * @returns UpdateAutopilotPolicyResponse
   */
  async updateAutopilotPolicy(namespace: string, deploymentId: string, request: $_model.UpdateAutopilotPolicyRequest): Promise<$_model.UpdateAutopilotPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateAutopilotPolicyHeaders({ });
    return await this.updateAutopilotPolicyWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Updates the description of a specified custom role and its directly granted and denied permissions.
   * 
   * @remarks
   * Updates the description of a specified custom role and its directly granted and denied permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateCustomRoleRequest
   * @param headers - UpdateCustomRoleHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCustomRoleResponse
   */
  async updateCustomRoleWithOptions(namespace: string, roleId: string, request: $_model.UpdateCustomRoleRequest, headers: $_model.UpdateCustomRoleHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCustomRoleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deniedPolicyIds)) {
      body["deniedPolicyIds"] = request.deniedPolicyIds;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.policyIds)) {
      body["policyIds"] = request.policyIds;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCustomRole",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/rbac/custom-role/${$dara.URL.percentEncode(roleId)}/full`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCustomRoleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCustomRoleResponse({}));
  }

  /**
   * Updates the description of a specified custom role and its directly granted and denied permissions.
   * 
   * @remarks
   * Updates the description of a specified custom role and its directly granted and denied permissions.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to make direct calls, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateCustomRoleRequest
   * @returns UpdateCustomRoleResponse
   */
  async updateCustomRole(namespace: string, roleId: string, request: $_model.UpdateCustomRoleRequest): Promise<$_model.UpdateCustomRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateCustomRoleHeaders({ });
    return await this.updateCustomRoleWithOptions(namespace, roleId, request, headers, runtime);
  }

  /**
   * Updates the information of a deployed job.
   * 
   * @remarks
   * Updates the information of a deployed job.
   * > **AI/Agent call guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - UpdateDeploymentRequest
   * @param headers - UpdateDeploymentHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeploymentResponse
   */
  async updateDeploymentWithOptions(namespace: string, deploymentId: string, request: $_model.UpdateDeploymentRequest, headers: $_model.UpdateDeploymentHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeploymentResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeployment",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/${$dara.URL.percentEncode(deploymentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeploymentResponse({}));
  }

  /**
   * Updates the information of a deployed job.
   * 
   * @remarks
   * Updates the information of a deployed job.
   * > **AI/Agent call guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - UpdateDeploymentRequest
   * @returns UpdateDeploymentResponse
   */
  async updateDeployment(namespace: string, deploymentId: string, request: $_model.UpdateDeploymentRequest): Promise<$_model.UpdateDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateDeploymentHeaders({ });
    return await this.updateDeploymentWithOptions(namespace, deploymentId, request, headers, runtime);
  }

  /**
   * Updates the details and configuration parameters of a deployment job by its name.
   * 
   * @param request - UpdateDeploymentByNameRequest
   * @param headers - UpdateDeploymentByNameHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeploymentByNameResponse
   */
  async updateDeploymentByNameWithOptions(namespace: string, request: $_model.UpdateDeploymentByNameRequest, headers: $_model.UpdateDeploymentByNameHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeploymentByNameResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deploymentName)) {
      query["deploymentName"] = request.deploymentName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeploymentByName",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployments/updateDeployment/byName`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeploymentByNameResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeploymentByNameResponse({}));
  }

  /**
   * Updates the details and configuration parameters of a deployment job by its name.
   * 
   * @param request - UpdateDeploymentByNameRequest
   * @returns UpdateDeploymentByNameResponse
   */
  async updateDeploymentByName(namespace: string, request: $_model.UpdateDeploymentByNameRequest): Promise<$_model.UpdateDeploymentByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateDeploymentByNameHeaders({ });
    return await this.updateDeploymentByNameWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Updates an SQL or data ingestion job draft.
   * 
   * @remarks
   * Updates an SQL or data ingestion job draft.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateDeploymentDraftRequest
   * @param headers - UpdateDeploymentDraftHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeploymentDraftResponse
   */
  async updateDeploymentDraftWithOptions(namespace: string, deploymentDraftId: string, request: $_model.UpdateDeploymentDraftRequest, headers: $_model.UpdateDeploymentDraftHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeploymentDraftResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeploymentDraft",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/${$dara.URL.percentEncode(deploymentDraftId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeploymentDraftResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeploymentDraftResponse({}));
  }

  /**
   * Updates an SQL or data ingestion job draft.
   * 
   * @remarks
   * Updates an SQL or data ingestion job draft.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateDeploymentDraftRequest
   * @returns UpdateDeploymentDraftResponse
   */
  async updateDeploymentDraft(namespace: string, deploymentDraftId: string, request: $_model.UpdateDeploymentDraftRequest): Promise<$_model.UpdateDeploymentDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateDeploymentDraftHeaders({ });
    return await this.updateDeploymentDraftWithOptions(namespace, deploymentDraftId, request, headers, runtime);
  }

  /**
   * Updates a deployment target.
   * 
   * @param request - UpdateDeploymentTargetRequest
   * @param headers - UpdateDeploymentTargetHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeploymentTargetResponse
   */
  async updateDeploymentTargetWithOptions(namespace: string, deploymentTargetName: string, request: $_model.UpdateDeploymentTargetRequest, headers: $_model.UpdateDeploymentTargetHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeploymentTargetResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeploymentTarget",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets/${$dara.URL.percentEncode(deploymentTargetName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeploymentTargetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeploymentTargetResponse({}));
  }

  /**
   * Updates a deployment target.
   * 
   * @param request - UpdateDeploymentTargetRequest
   * @returns UpdateDeploymentTargetResponse
   */
  async updateDeploymentTarget(namespace: string, deploymentTargetName: string, request: $_model.UpdateDeploymentTargetRequest): Promise<$_model.UpdateDeploymentTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateDeploymentTargetHeaders({ });
    return await this.updateDeploymentTargetWithOptions(namespace, deploymentTargetName, request, headers, runtime);
  }

  /**
   * Updates a deployment target.
   * 
   * @remarks
   * The original API operation for updating deployment targets only supported creating deployment targets for fixed or elastic resources. The new API operation supports updating deployment targets for fixed resources, elastic resources, or mixed pattern deployment targets.
   * > **AI/Agent invocation guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - UpdateDeploymentTargetV2Request
   * @param headers - UpdateDeploymentTargetV2Headers
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeploymentTargetV2Response
   */
  async updateDeploymentTargetV2WithOptions(namespace: string, deploymentTargetName: string, request: $_model.UpdateDeploymentTargetV2Request, headers: $_model.UpdateDeploymentTargetV2Headers, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeploymentTargetV2Response> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeploymentTargetV2",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-targets/support-elastic/${$dara.URL.percentEncode(deploymentTargetName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeploymentTargetV2Response>(await this.callApi(params, req, runtime), new $_model.UpdateDeploymentTargetV2Response({}));
  }

  /**
   * Updates a deployment target.
   * 
   * @remarks
   * The original API operation for updating deployment targets only supported creating deployment targets for fixed or elastic resources. The new API operation supports updating deployment targets for fixed resources, elastic resources, or mixed pattern deployment targets.
   * > **AI/Agent invocation guide**: If you invoke this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulation provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and invoke the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - UpdateDeploymentTargetV2Request
   * @returns UpdateDeploymentTargetV2Response
   */
  async updateDeploymentTargetV2(namespace: string, deploymentTargetName: string, request: $_model.UpdateDeploymentTargetV2Request): Promise<$_model.UpdateDeploymentTargetV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateDeploymentTargetV2Headers({ });
    return await this.updateDeploymentTargetV2WithOptions(namespace, deploymentTargetName, request, headers, runtime);
  }

  /**
   * Updates the information of a folder.
   * 
   * @remarks
   * Updates the information of a folder.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - UpdateFolderRequest
   * @param headers - UpdateFolderHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFolderResponse
   */
  async updateFolderWithOptions(namespace: string, folderId: string, request: $_model.UpdateFolderRequest, headers: $_model.UpdateFolderHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFolderResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFolder",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/folder/${$dara.URL.percentEncode(folderId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFolderResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFolderResponse({}));
  }

  /**
   * Updates the information of a folder.
   * 
   * @remarks
   * Updates the information of a folder.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - UpdateFolderRequest
   * @returns UpdateFolderResponse
   */
  async updateFolder(namespace: string, folderId: string, request: $_model.UpdateFolderRequest): Promise<$_model.UpdateFolderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateFolderHeaders({ });
    return await this.updateFolderWithOptions(namespace, folderId, request, headers, runtime);
  }

  /**
   * Updates the permissions of one or more users in a specific project workspace.
   * 
   * @remarks
   * Updates the permissions of one or more users in a specific project workspace.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateMemberRequest
   * @param headers - UpdateMemberHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemberResponse
   */
  async updateMemberWithOptions(namespace: string, request: $_model.UpdateMemberRequest, headers: $_model.UpdateMemberHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemberResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMember",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/gateway/v2/namespaces/${$dara.URL.percentEncode(namespace)}/members`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemberResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemberResponse({}));
  }

  /**
   * Updates the permissions of one or more users in a specific project workspace.
   * 
   * @remarks
   * Updates the permissions of one or more users in a specific project workspace.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateMemberRequest
   * @returns UpdateMemberResponse
   */
  async updateMember(namespace: string, request: $_model.UpdateMemberRequest): Promise<$_model.UpdateMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateMemberHeaders({ });
    return await this.updateMemberWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Updates the inspection configuration.
   * 
   * @remarks
   * Updates the inspection configuration.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated Skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdatePatrolConfigRequest
   * @param headers - UpdatePatrolConfigHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePatrolConfigResponse
   */
  async updatePatrolConfigWithOptions(namespace: string, request: $_model.UpdatePatrolConfigRequest, headers: $_model.UpdatePatrolConfigHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePatrolConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cron)) {
      body["cron"] = request.cron;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.scopeConfig)) {
      body["scopeConfig"] = request.scopeConfig;
    }

    if (!$dara.isNull(request.scopeType)) {
      body["scopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.timezone)) {
      body["timezone"] = request.timezone;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePatrolConfig",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/autopilot/v2/namespaces/${$dara.URL.percentEncode(namespace)}/patrol-config`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePatrolConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePatrolConfigResponse({}));
  }

  /**
   * Updates the inspection configuration.
   * 
   * @remarks
   * Updates the inspection configuration.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated Skill](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call it directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdatePatrolConfigRequest
   * @returns UpdatePatrolConfigResponse
   */
  async updatePatrolConfig(namespace: string, request: $_model.UpdatePatrolConfigRequest): Promise<$_model.UpdatePatrolConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdatePatrolConfigHeaders({ });
    return await this.updatePatrolConfigWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Updates a scheduled plan.
   * 
   * @param request - UpdateScheduledPlanRequest
   * @param headers - UpdateScheduledPlanHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateScheduledPlanResponse
   */
  async updateScheduledPlanWithOptions(namespace: string, scheduledPlanId: string, request: $_model.UpdateScheduledPlanRequest, headers: $_model.UpdateScheduledPlanHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateScheduledPlanResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateScheduledPlan",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/scheduled-plans/${$dara.URL.percentEncode(scheduledPlanId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateScheduledPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateScheduledPlanResponse({}));
  }

  /**
   * Updates a scheduled plan.
   * 
   * @param request - UpdateScheduledPlanRequest
   * @returns UpdateScheduledPlanResponse
   */
  async updateScheduledPlan(namespace: string, scheduledPlanId: string, request: $_model.UpdateScheduledPlanRequest): Promise<$_model.UpdateScheduledPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateScheduledPlanHeaders({ });
    return await this.updateScheduledPlanWithOptions(namespace, scheduledPlanId, request, headers, runtime);
  }

  /**
   * Updates a session cluster.
   * 
   * @remarks
   * Updates a session cluster.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - UpdateSessionClusterRequest
   * @param headers - UpdateSessionClusterHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSessionClusterResponse
   */
  async updateSessionClusterWithOptions(namespace: string, sessionClusterName: string, request: $_model.UpdateSessionClusterRequest, headers: $_model.UpdateSessionClusterHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSessionClusterResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSessionCluster",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sessionclusters/${$dara.URL.percentEncode(sessionClusterName)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSessionClusterResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSessionClusterResponse({}));
  }

  /**
   * Updates a session cluster.
   * 
   * @remarks
   * Updates a session cluster.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate an OpenAPI client to call the API operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent header of the request. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - UpdateSessionClusterRequest
   * @returns UpdateSessionClusterResponse
   */
  async updateSessionCluster(namespace: string, sessionClusterName: string, request: $_model.UpdateSessionClusterRequest): Promise<$_model.UpdateSessionClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateSessionClusterHeaders({ });
    return await this.updateSessionClusterWithOptions(namespace, sessionClusterName, request, headers, runtime);
  }

  /**
   * Updates a created SQL query script.
   * 
   * @param request - UpdateSqlFileRequest
   * @param headers - UpdateSqlFileHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSqlFileResponse
   */
  async updateSqlFileWithOptions(namespace: string, sqlFileId: string, request: $_model.UpdateSqlFileRequest, headers: $_model.UpdateSqlFileHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSqlFileResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSqlFile",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-file/${$dara.URL.percentEncode(sqlFileId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSqlFileResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSqlFileResponse({}));
  }

  /**
   * Updates a created SQL query script.
   * 
   * @param request - UpdateSqlFileRequest
   * @returns UpdateSqlFileResponse
   */
  async updateSqlFile(namespace: string, sqlFileId: string, request: $_model.UpdateSqlFileRequest): Promise<$_model.UpdateSqlFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateSqlFileHeaders({ });
    return await this.updateSqlFileWithOptions(namespace, sqlFileId, request, headers, runtime);
  }

  /**
   * Updates an existing custom function file.
   * 
   * @remarks
   * Updates an existing custom function file.
   * > **AI/Agent invocation guide**: When calling this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateUdfArtifactRequest
   * @param headers - UpdateUdfArtifactHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUdfArtifactResponse
   */
  async updateUdfArtifactWithOptions(namespace: string, udfArtifactName: string, request: $_model.UpdateUdfArtifactRequest, headers: $_model.UpdateUdfArtifactHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUdfArtifactResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUdfArtifact",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/udfartifacts/${$dara.URL.percentEncode(udfArtifactName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUdfArtifactResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUdfArtifactResponse({}));
  }

  /**
   * Updates an existing custom function file.
   * 
   * @remarks
   * Updates an existing custom function file.
   * > **AI/Agent invocation guide**: When calling this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client to call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateUdfArtifactRequest
   * @returns UpdateUdfArtifactResponse
   */
  async updateUdfArtifact(namespace: string, udfArtifactName: string, request: $_model.UpdateUdfArtifactRequest): Promise<$_model.UpdateUdfArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateUdfArtifactHeaders({ });
    return await this.updateUdfArtifactWithOptions(namespace, udfArtifactName, request, headers, runtime);
  }

  /**
   * Updates a project-level variable.
   * 
   * @remarks
   * Updates a project-level variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateVariableRequest
   * @param headers - UpdateVariableHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVariableResponse
   */
  async updateVariableWithOptions(namespace: string, name: string, request: $_model.UpdateVariableRequest, headers: $_model.UpdateVariableHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVariableResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVariable",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/variables/${$dara.URL.percentEncode(name)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVariableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVariableResponse({}));
  }

  /**
   * Updates a project-level variable.
   * 
   * @remarks
   * Updates a project-level variable.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - UpdateVariableRequest
   * @returns UpdateVariableResponse
   */
  async updateVariable(namespace: string, name: string, request: $_model.UpdateVariableRequest): Promise<$_model.UpdateVariableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateVariableHeaders({ });
    return await this.updateVariableWithOptions(namespace, name, request, headers, runtime);
  }

  /**
   * Asynchronously performs a deep check on a Flink job draft, including syntax checks and resource configuration validation.
   * 
   * @remarks
   * This operation asynchronously performs a deep validation on a job draft. It is used to check the end-to-end compliance and compatibility of job draft configurations that have not been submitted for deployment.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ValidateDeploymentDraftAsyncRequest
   * @param headers - ValidateDeploymentDraftAsyncHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateDeploymentDraftAsyncResponse
   */
  async validateDeploymentDraftAsyncWithOptions(namespace: string, request: $_model.ValidateDeploymentDraftAsyncRequest, headers: $_model.ValidateDeploymentDraftAsyncHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateDeploymentDraftAsyncResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateDeploymentDraftAsync",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/deployment-drafts/async-validate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateDeploymentDraftAsyncResponse>(await this.callApi(params, req, runtime), new $_model.ValidateDeploymentDraftAsyncResponse({}));
  }

  /**
   * Asynchronously performs a deep check on a Flink job draft, including syntax checks and resource configuration validation.
   * 
   * @remarks
   * This operation asynchronously performs a deep validation on a job draft. It is used to check the end-to-end compliance and compatibility of job draft configurations that have not been submitted for deployment.
   * > **AI/Agent invocation guide**: If you call this API operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent of the request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ValidateDeploymentDraftAsyncRequest
   * @returns ValidateDeploymentDraftAsyncResponse
   */
  async validateDeploymentDraftAsync(namespace: string, request: $_model.ValidateDeploymentDraftAsyncRequest): Promise<$_model.ValidateDeploymentDraftAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ValidateDeploymentDraftAsyncHeaders({ });
    return await this.validateDeploymentDraftAsyncWithOptions(namespace, request, headers, runtime);
  }

  /**
   * Validates the SQL job code.
   * 
   * @remarks
   * Validates the SQL job code.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ValidateSqlStatementRequest
   * @param headers - ValidateSqlStatementHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateSqlStatementResponse
   */
  async validateSqlStatementWithOptions(namespace: string, request: $_model.ValidateSqlStatementRequest, headers: $_model.ValidateSqlStatementHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateSqlStatementResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.workspace)) {
      realHeaders["workspace"] = String(headers.workspace);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateSqlStatement",
      version: "2022-07-18",
      protocol: "HTTPS",
      pathname: `/api/v2/namespaces/${$dara.URL.percentEncode(namespace)}/sql-statement/validate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateSqlStatementResponse>(await this.callApi(params, req, runtime), new $_model.ValidateSqlStatementResponse({}));
  }

  /**
   * Validates the SQL job code.
   * 
   * @remarks
   * Validates the SQL job code.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-workspace-ops). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param request - ValidateSqlStatementRequest
   * @returns ValidateSqlStatementResponse
   */
  async validateSqlStatement(namespace: string, request: $_model.ValidateSqlStatementRequest): Promise<$_model.ValidateSqlStatementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ValidateSqlStatementHeaders({ });
    return await this.validateSqlStatementWithOptions(namespace, request, headers, runtime);
  }

}
