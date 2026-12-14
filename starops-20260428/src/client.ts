// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "STAROps";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("starops", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates an artifact upload credential.
   * 
   * @remarks
   * Obtains the link required to upload content. This operation is applicable to large files.
   * 
   * @param request - CreateArtifactUploadTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateArtifactUploadTokenResponse
   */
  async createArtifactUploadTokenWithOptions(name: string, request: $_model.CreateArtifactUploadTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateArtifactUploadTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateArtifactUploadToken",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifacts/uploadToken`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateArtifactUploadTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateArtifactUploadTokenResponse({}));
  }

  /**
   * Creates an artifact upload credential.
   * 
   * @remarks
   * Obtains the link required to upload content. This operation is applicable to large files.
   * 
   * @param request - CreateArtifactUploadTokenRequest
   * @returns CreateArtifactUploadTokenResponse
   */
  async createArtifactUploadToken(name: string, request: $_model.CreateArtifactUploadTokenRequest): Promise<$_model.CreateArtifactUploadTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createArtifactUploadTokenWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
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
      version: "2026-04-28",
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
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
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
      version: "2026-04-28",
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
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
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
   * Creates a digital employee.
   * 
   * @remarks
   * Creates a digital employee.
   * 
   * @param request - CreateDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalEmployeeResponse
   */
  async createDigitalEmployeeWithOptions(request: $_model.CreateDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalEmployeeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.defaultRule)) {
      body["defaultRule"] = request.defaultRule;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.knowledges)) {
      body["knowledges"] = request.knowledges;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.roleArn)) {
      body["roleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.sandboxNetworkPolicy)) {
      body["sandboxNetworkPolicy"] = request.sandboxNetworkPolicy;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.toolPolicy)) {
      body["toolPolicy"] = request.toolPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalEmployee",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digital-employee`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalEmployeeResponse({}));
  }

  /**
   * Creates a digital employee.
   * 
   * @remarks
   * Creates a digital employee.
   * 
   * @param request - CreateDigitalEmployeeRequest
   * @returns CreateDigitalEmployeeResponse
   */
  async createDigitalEmployee(request: $_model.CreateDigitalEmployeeRequest): Promise<$_model.CreateDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDigitalEmployeeWithOptions(request, headers, runtime);
  }

  /**
   * Creates a skill for a digital employee.
   * 
   * @remarks
   * Creates a new skill for a specified digital employee.
   * 
   * @param request - CreateDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalEmployeeSkillResponse
   */
  async createDigitalEmployeeSkillWithOptions(name: string, request: $_model.CreateDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalEmployeeSkillResponse> {
    request.validate();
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

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    if (!$dara.isNull(request.skillName)) {
      body["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalEmployeeSkill",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalEmployeeSkillResponse({}));
  }

  /**
   * Creates a skill for a digital employee.
   * 
   * @remarks
   * Creates a new skill for a specified digital employee.
   * 
   * @param request - CreateDigitalEmployeeSkillRequest
   * @returns CreateDigitalEmployeeSkillResponse
   */
  async createDigitalEmployeeSkill(name: string, request: $_model.CreateDigitalEmployeeSkillRequest): Promise<$_model.CreateDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDigitalEmployeeSkillWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates an MCP service.
   * 
   * @remarks
   * Creates an MCP service.
   * 
   * @param request - CreateMcpServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMcpServiceResponse
   */
  async createMcpServiceWithOptions(name: string, request: $_model.CreateMcpServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMcpServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connection)) {
      body["connection"] = request.connection;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.mcpServiceName)) {
      body["mcpServiceName"] = request.mcpServiceName;
    }

    if (!$dara.isNull(request.network)) {
      body["network"] = request.network;
    }

    if (!$dara.isNull(request.tools)) {
      body["tools"] = request.tools;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMcpService",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/mcpService`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMcpServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateMcpServiceResponse({}));
  }

  /**
   * Creates an MCP service.
   * 
   * @remarks
   * Creates an MCP service.
   * 
   * @param request - CreateMcpServiceRequest
   * @returns CreateMcpServiceResponse
   */
  async createMcpService(name: string, request: $_model.CreateMcpServiceRequest): Promise<$_model.CreateMcpServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMcpServiceWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates a mission and its scheduling and notification configurations.
   * 
   * @remarks
   * Creates a mission under a specified digital employee. You can configure cron-based or event-triggered blueprint scheduling, runtime parameters, and notification channels.
   * 
   * @param request - CreateMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMissionResponse
   */
  async createMissionWithOptions(request: $_model.CreateMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMissionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprint)) {
      body["blueprint"] = request.blueprint;
    }

    if (!$dara.isNull(request.configuration)) {
      body["configuration"] = request.configuration;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notification)) {
      body["notification"] = request.notification;
    }

    if (!$dara.isNull(request.notificationPolicy)) {
      body["notificationPolicy"] = request.notificationPolicy;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMission",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMissionResponse>(await this.callApi(params, req, runtime), new $_model.CreateMissionResponse({}));
  }

  /**
   * Creates a mission and its scheduling and notification configurations.
   * 
   * @remarks
   * Creates a mission under a specified digital employee. You can configure cron-based or event-triggered blueprint scheduling, runtime parameters, and notification channels.
   * 
   * @param request - CreateMissionRequest
   * @returns CreateMissionResponse
   */
  async createMission(request: $_model.CreateMissionRequest): Promise<$_model.CreateMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMissionWithOptions(request, headers, runtime);
  }

  /**
   * Creates an environment agent.
   * 
   * @remarks
   * Creates an environment agent (Satellite) under a specified digital worker and returns a token used to bind a machine.
   * 
   * @param request - CreateSatelliteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSatelliteResponse
   */
  async createSatelliteWithOptions(name: string, request: $_model.CreateSatelliteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSatelliteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.satelliteName)) {
      body["satelliteName"] = request.satelliteName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSatellite",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSatelliteResponse>(await this.callApi(params, req, runtime), new $_model.CreateSatelliteResponse({}));
  }

  /**
   * Creates an environment agent.
   * 
   * @remarks
   * Creates an environment agent (Satellite) under a specified digital worker and returns a token used to bind a machine.
   * 
   * @param request - CreateSatelliteRequest
   * @returns CreateSatelliteResponse
   */
  async createSatellite(name: string, request: $_model.CreateSatelliteRequest): Promise<$_model.CreateSatelliteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSatelliteWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates an environment agent extension.
   * 
   * @remarks
   * Creates an extension configuration, such as a private HTTP MCP server, and a tool execution policy under a specified environment agent.
   * 
   * @param request - CreateSatelliteExtensionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSatelliteExtensionResponse
   */
  async createSatelliteExtensionWithOptions(name: string, satelliteId: string, request: $_model.CreateSatelliteExtensionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSatelliteExtensionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultToolMode)) {
      body["defaultToolMode"] = request.defaultToolMode;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.extensionName)) {
      body["extensionName"] = request.extensionName;
    }

    if (!$dara.isNull(request.mcp)) {
      body["mcp"] = request.mcp;
    }

    if (!$dara.isNull(request.toolPolicies)) {
      body["toolPolicies"] = request.toolPolicies;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSatelliteExtension",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extensions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSatelliteExtensionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSatelliteExtensionResponse({}));
  }

  /**
   * Creates an environment agent extension.
   * 
   * @remarks
   * Creates an extension configuration, such as a private HTTP MCP server, and a tool execution policy under a specified environment agent.
   * 
   * @param request - CreateSatelliteExtensionRequest
   * @returns CreateSatelliteExtensionResponse
   */
  async createSatelliteExtension(name: string, satelliteId: string, request: $_model.CreateSatelliteExtensionRequest): Promise<$_model.CreateSatelliteExtensionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSatelliteExtensionWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Creates a thread.
   * 
   * @remarks
   * Creates a thread for a specified digital employee.
   * 
   * @param request - CreateThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateThreadResponse
   */
  async createThreadWithOptions(name: string, request: $_model.CreateThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateThreadResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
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
      action: "CreateThread",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateThreadResponse>(await this.callApi(params, req, runtime), new $_model.CreateThreadResponse({}));
  }

  /**
   * Creates a thread.
   * 
   * @remarks
   * Creates a thread for a specified digital employee.
   * 
   * @param request - CreateThreadRequest
   * @returns CreateThreadResponse
   */
  async createThread(name: string, request: $_model.CreateThreadRequest): Promise<$_model.CreateThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createThreadWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates a ticket.
   * 
   * @param request - CreateTicketRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTicketResponse
   */
  async createTicketWithOptions(request: $_model.CreateTicketRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTicketResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessTokenExpirationTime)) {
      query["accessTokenExpirationTime"] = request.accessTokenExpirationTime;
    }

    if (!$dara.isNull(request.expirationTime)) {
      query["expirationTime"] = request.expirationTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTicket",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/tickets`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTicketResponse>(await this.callApi(params, req, runtime), new $_model.CreateTicketResponse({}));
  }

  /**
   * Creates a ticket.
   * 
   * @param request - CreateTicketRequest
   * @returns CreateTicketResponse
   */
  async createTicket(request: $_model.CreateTicketRequest): Promise<$_model.CreateTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTicketWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a digital employee.
   * 
   * @remarks
   * Deletes a digital employee.
   * 
   * @param request - DeleteDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDigitalEmployeeResponse
   */
  async deleteDigitalEmployeeWithOptions(name: string, request: $_model.DeleteDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDigitalEmployeeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDigitalEmployee",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDigitalEmployeeResponse({}));
  }

  /**
   * Deletes a digital employee.
   * 
   * @remarks
   * Deletes a digital employee.
   * 
   * @param request - DeleteDigitalEmployeeRequest
   * @returns DeleteDigitalEmployeeResponse
   */
  async deleteDigitalEmployee(name: string, request: $_model.DeleteDigitalEmployeeRequest): Promise<$_model.DeleteDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Deletes a skill from a digital employee.
   * 
   * @remarks
   * Deletes a skill from the specified digital employee.
   * 
   * @param request - DeleteDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDigitalEmployeeSkillResponse
   */
  async deleteDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.DeleteDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDigitalEmployeeSkillResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDigitalEmployeeSkill",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDigitalEmployeeSkillResponse({}));
  }

  /**
   * Deletes a skill from a digital employee.
   * 
   * @remarks
   * Deletes a skill from the specified digital employee.
   * 
   * @param request - DeleteDigitalEmployeeSkillRequest
   * @returns DeleteDigitalEmployeeSkillResponse
   */
  async deleteDigitalEmployeeSkill(name: string, skillName: string, request: $_model.DeleteDigitalEmployeeSkillRequest): Promise<$_model.DeleteDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Deletes a public schema reference from a digital employee UModel.
   * 
   * @param request - DeleteDigitalEmployeeUmodelCommonSchemaRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDigitalEmployeeUmodelCommonSchemaRefResponse
   */
  async deleteDigitalEmployeeUmodelCommonSchemaRefWithOptions(name: string, group: string, request: $_model.DeleteDigitalEmployeeUmodelCommonSchemaRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDigitalEmployeeUmodelCommonSchemaRefResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDigitalEmployeeUmodelCommonSchemaRef",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/umodel/commonSchemaRefs/${$dara.URL.percentEncode(group)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDigitalEmployeeUmodelCommonSchemaRefResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDigitalEmployeeUmodelCommonSchemaRefResponse({}));
  }

  /**
   * Deletes a public schema reference from a digital employee UModel.
   * 
   * @param request - DeleteDigitalEmployeeUmodelCommonSchemaRefRequest
   * @returns DeleteDigitalEmployeeUmodelCommonSchemaRefResponse
   */
  async deleteDigitalEmployeeUmodelCommonSchemaRef(name: string, group: string, request: $_model.DeleteDigitalEmployeeUmodelCommonSchemaRefRequest): Promise<$_model.DeleteDigitalEmployeeUmodelCommonSchemaRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDigitalEmployeeUmodelCommonSchemaRefWithOptions(name, group, request, headers, runtime);
  }

  /**
   * Deletes an MCP service.
   * 
   * @param request - DeleteMcpServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMcpServiceResponse
   */
  async deleteMcpServiceWithOptions(name: string, mcpServiceName: string, request: $_model.DeleteMcpServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMcpServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMcpService",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/mcpService/${$dara.URL.percentEncode(mcpServiceName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMcpServiceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMcpServiceResponse({}));
  }

  /**
   * Deletes an MCP service.
   * 
   * @param request - DeleteMcpServiceRequest
   * @returns DeleteMcpServiceResponse
   */
  async deleteMcpService(name: string, mcpServiceName: string, request: $_model.DeleteMcpServiceRequest): Promise<$_model.DeleteMcpServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMcpServiceWithOptions(name, mcpServiceName, request, headers, runtime);
  }

  /**
   * Deletes a mission.
   * 
   * @remarks
   * Deletes the specified mission and its associated scheduling configurations.
   * 
   * @param request - DeleteMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMissionResponse
   */
  async deleteMissionWithOptions(name: string, request: $_model.DeleteMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMissionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMission",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMissionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMissionResponse({}));
  }

  /**
   * Deletes a mission.
   * 
   * @remarks
   * Deletes the specified mission and its associated scheduling configurations.
   * 
   * @param request - DeleteMissionRequest
   * @returns DeleteMissionResponse
   */
  async deleteMission(name: string, request: $_model.DeleteMissionRequest): Promise<$_model.DeleteMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Deletes an environment agent.
   * 
   * @remarks
   * Deletes an environment agent under a specified digital employee, dissociates the bound machines, and clears the associated extension configurations.
   * 
   * @param request - DeleteSatelliteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSatelliteResponse
   */
  async deleteSatelliteWithOptions(name: string, satelliteId: string, request: $_model.DeleteSatelliteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSatelliteResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSatellite",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSatelliteResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSatelliteResponse({}));
  }

  /**
   * Deletes an environment agent.
   * 
   * @remarks
   * Deletes an environment agent under a specified digital employee, dissociates the bound machines, and clears the associated extension configurations.
   * 
   * @param request - DeleteSatelliteRequest
   * @returns DeleteSatelliteResponse
   */
  async deleteSatellite(name: string, satelliteId: string, request: $_model.DeleteSatelliteRequest): Promise<$_model.DeleteSatelliteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSatelliteWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Deletes an environment agent extension.
   * 
   * @remarks
   * Deletes the extension configuration and tool policies under a specified environment agent.
   * 
   * @param request - DeleteSatelliteExtensionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSatelliteExtensionResponse
   */
  async deleteSatelliteExtensionWithOptions(name: string, satelliteId: string, extensionName: string, request: $_model.DeleteSatelliteExtensionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSatelliteExtensionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSatelliteExtension",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extension/${$dara.URL.percentEncode(extensionName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSatelliteExtensionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSatelliteExtensionResponse({}));
  }

  /**
   * Deletes an environment agent extension.
   * 
   * @remarks
   * Deletes the extension configuration and tool policies under a specified environment agent.
   * 
   * @param request - DeleteSatelliteExtensionRequest
   * @returns DeleteSatelliteExtensionResponse
   */
  async deleteSatelliteExtension(name: string, satelliteId: string, extensionName: string, request: $_model.DeleteSatelliteExtensionRequest): Promise<$_model.DeleteSatelliteExtensionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSatelliteExtensionWithOptions(name, satelliteId, extensionName, request, headers, runtime);
  }

  /**
   * This operation deletes a thread.
   * 
   * @remarks
   * This operation deletes a specified thread.
   * 
   * @param request - DeleteThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteThreadResponse
   */
  async deleteThreadWithOptions(name: string, threadId: string, request: $_model.DeleteThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteThreadResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteThread",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteThreadResponse>(await this.callApi(params, req, runtime), new $_model.DeleteThreadResponse({}));
  }

  /**
   * This operation deletes a thread.
   * 
   * @remarks
   * This operation deletes a specified thread.
   * 
   * @param request - DeleteThreadRequest
   * @returns DeleteThreadResponse
   */
  async deleteThread(name: string, threadId: string, request: $_model.DeleteThreadRequest): Promise<$_model.DeleteThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Retrieves the tool list from a remote MCP service.
   * 
   * @remarks
   * Retrieves the tool list from a remote MCP service.
   * 
   * @param request - FetchRemoteMcpToolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FetchRemoteMcpToolsResponse
   */
  async fetchRemoteMcpToolsWithOptions(request: $_model.FetchRemoteMcpToolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.FetchRemoteMcpToolsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connection)) {
      body["connection"] = request.connection;
    }

    if (!$dara.isNull(request.network)) {
      body["network"] = request.network;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FetchRemoteMcpTools",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mcptools`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FetchRemoteMcpToolsResponse>(await this.callApi(params, req, runtime), new $_model.FetchRemoteMcpToolsResponse({}));
  }

  /**
   * Retrieves the tool list from a remote MCP service.
   * 
   * @remarks
   * Retrieves the tool list from a remote MCP service.
   * 
   * @param request - FetchRemoteMcpToolsRequest
   * @returns FetchRemoteMcpToolsResponse
   */
  async fetchRemoteMcpTools(request: $_model.FetchRemoteMcpToolsRequest): Promise<$_model.FetchRemoteMcpToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.fetchRemoteMcpToolsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the tool catalog of the environment agent extension by using the connection configuration.
   * 
   * @remarks
   * Temporarily connects to a private MCP server and reads the available tool catalog by using the specified connection parameters before saving the configuration.
   * 
   * @param request - FetchSatelliteExtensionToolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FetchSatelliteExtensionToolsResponse
   */
  async fetchSatelliteExtensionToolsWithOptions(name: string, satelliteId: string, request: $_model.FetchSatelliteExtensionToolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.FetchSatelliteExtensionToolsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mcp)) {
      body["mcp"] = request.mcp;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FetchSatelliteExtensionTools",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extensionTools`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FetchSatelliteExtensionToolsResponse>(await this.callApi(params, req, runtime), new $_model.FetchSatelliteExtensionToolsResponse({}));
  }

  /**
   * Retrieves the tool catalog of the environment agent extension by using the connection configuration.
   * 
   * @remarks
   * Temporarily connects to a private MCP server and reads the available tool catalog by using the specified connection parameters before saving the configuration.
   * 
   * @param request - FetchSatelliteExtensionToolsRequest
   * @returns FetchSatelliteExtensionToolsResponse
   */
  async fetchSatelliteExtensionTools(name: string, satelliteId: string, request: $_model.FetchSatelliteExtensionToolsRequest): Promise<$_model.FetchSatelliteExtensionToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.fetchSatelliteExtensionToolsWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Retrieves the content of an artifact.
   * 
   * @remarks
   * Retrieves the content of an artifact.
   * 
   * @param request - GetArtifactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetArtifactResponse
   */
  async getArtifactWithOptions(name: string, request: $_model.GetArtifactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetArtifactResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetArtifact",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifact`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "binary",
    });
    let res = new $_model.GetArtifactResponse({ });
    let tmp = await this.callApi(params, req, runtime);
    if (!$dara.isNull(tmp["body"])) {
      let respBody = tmp["body"] instanceof Readable ? tmp["body"] : Readable.from(tmp["body"]);
      res.body = respBody;
    }

    if (!$dara.isNull(tmp["headers"])) {
      let respHeaders = tmp["headers"];
      res.headers = OpenApiUtil.stringifyMapValue(respHeaders);
    }

    if (!$dara.isNull(tmp["statusCode"])) {
      let statusCode = parseInt(tmp["statusCode"]);
      res.statusCode = statusCode;
    }

    return res;
  }

  /**
   * Retrieves the content of an artifact.
   * 
   * @remarks
   * Retrieves the content of an artifact.
   * 
   * @param request - GetArtifactRequest
   * @returns GetArtifactResponse
   */
  async getArtifact(name: string, request: $_model.GetArtifactRequest): Promise<$_model.GetArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getArtifactWithOptions(name, request, headers, runtime);
  }

  /**
   * Retrieves the download URL for an artifact.
   * 
   * @remarks
   * Retrieves the download URL for artifact content. This operation is suitable for large files.
   * 
   * @param request - GetArtifactDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetArtifactDownloadUrlResponse
   */
  async getArtifactDownloadUrlWithOptions(name: string, request: $_model.GetArtifactDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetArtifactDownloadUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetArtifactDownloadUrl",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifacts/downloadUrl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetArtifactDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetArtifactDownloadUrlResponse({}));
  }

  /**
   * Retrieves the download URL for an artifact.
   * 
   * @remarks
   * Retrieves the download URL for artifact content. This operation is suitable for large files.
   * 
   * @param request - GetArtifactDownloadUrlRequest
   * @returns GetArtifactDownloadUrlResponse
   */
  async getArtifactDownloadUrl(name: string, request: $_model.GetArtifactDownloadUrlRequest): Promise<$_model.GetArtifactDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getArtifactDownloadUrlWithOptions(name, request, headers, runtime);
  }

  /**
   * Retrieves a digital employee.
   * 
   * @remarks
   * Retrieves a digital employee.
   * 
   * @param request - GetDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeResponse
   */
  async getDigitalEmployeeWithOptions(name: string, request: $_model.GetDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDigitalEmployee",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeResponse({}));
  }

  /**
   * Retrieves a digital employee.
   * 
   * @remarks
   * Retrieves a digital employee.
   * 
   * @param request - GetDigitalEmployeeRequest
   * @returns GetDigitalEmployeeResponse
   */
  async getDigitalEmployee(name: string, request: $_model.GetDigitalEmployeeRequest): Promise<$_model.GetDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the entity data of a digital human.
   * 
   * @remarks
   * Queries the entity data of a digital human.
   * 
   * @param request - GetDigitalEmployeeEntityDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeEntityDataResponse
   */
  async getDigitalEmployeeEntityDataWithOptions(name: string, request: $_model.GetDigitalEmployeeEntityDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeEntityDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      body["from"] = request.from;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.to)) {
      body["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDigitalEmployeeEntityData",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/entities/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeEntityDataResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeEntityDataResponse({}));
  }

  /**
   * Queries the entity data of a digital human.
   * 
   * @remarks
   * Queries the entity data of a digital human.
   * 
   * @param request - GetDigitalEmployeeEntityDataRequest
   * @returns GetDigitalEmployeeEntityDataResponse
   */
  async getDigitalEmployeeEntityData(name: string, request: $_model.GetDigitalEmployeeEntityDataRequest): Promise<$_model.GetDigitalEmployeeEntityDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeEntityDataWithOptions(name, request, headers, runtime);
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * Retrieves the details of a skill.
   * 
   * @param request - GetDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeSkillResponse
   */
  async getDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.GetDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeSkillResponse> {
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
      action: "GetDigitalEmployeeSkill",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeSkillResponse({}));
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * Retrieves the details of a skill.
   * 
   * @param request - GetDigitalEmployeeSkillRequest
   * @returns GetDigitalEmployeeSkillResponse
   */
  async getDigitalEmployeeSkill(name: string, skillName: string, request: $_model.GetDigitalEmployeeSkillRequest): Promise<$_model.GetDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Queries the UModel of a digital employee.
   * 
   * @param request - GetDigitalEmployeeUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeUmodelResponse
   */
  async getDigitalEmployeeUmodelWithOptions(name: string, request: $_model.GetDigitalEmployeeUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeUmodelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDigitalEmployeeUmodel",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/umodel`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeUmodelResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeUmodelResponse({}));
  }

  /**
   * Queries the UModel of a digital employee.
   * 
   * @param request - GetDigitalEmployeeUmodelRequest
   * @returns GetDigitalEmployeeUmodelResponse
   */
  async getDigitalEmployeeUmodel(name: string, request: $_model.GetDigitalEmployeeUmodelRequest): Promise<$_model.GetDigitalEmployeeUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeUmodelWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries an MCP service.
   * 
   * @remarks
   * Queries the configuration of an MCP service.
   * 
   * @param request - GetMcpServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMcpServiceResponse
   */
  async getMcpServiceWithOptions(name: string, mcpServiceName: string, request: $_model.GetMcpServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMcpServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMcpService",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/mcpService/${$dara.URL.percentEncode(mcpServiceName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMcpServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetMcpServiceResponse({}));
  }

  /**
   * Queries an MCP service.
   * 
   * @remarks
   * Queries the configuration of an MCP service.
   * 
   * @param request - GetMcpServiceRequest
   * @returns GetMcpServiceResponse
   */
  async getMcpService(name: string, mcpServiceName: string, request: $_model.GetMcpServiceRequest): Promise<$_model.GetMcpServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMcpServiceWithOptions(name, mcpServiceName, request, headers, runtime);
  }

  /**
   * Queries the full configuration of a specified mission.
   * 
   * @remarks
   * Queries the complete definition of a mission by its name, including the basic information, scheduling blueprint, runtime configuration, variables, and notification policies.
   * 
   * @param request - GetMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMissionResponse
   */
  async getMissionWithOptions(name: string, request: $_model.GetMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMissionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMission",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMissionResponse>(await this.callApi(params, req, runtime), new $_model.GetMissionResponse({}));
  }

  /**
   * Queries the full configuration of a specified mission.
   * 
   * @remarks
   * Queries the complete definition of a mission by its name, including the basic information, scheduling blueprint, runtime configuration, variables, and notification policies.
   * 
   * @param request - GetMissionRequest
   * @returns GetMissionResponse
   */
  async getMission(name: string, request: $_model.GetMissionRequest): Promise<$_model.GetMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the details of a specified environment agent.
   * 
   * @remarks
   * Queries the configuration information and binding token of an environment agent under a specified digital worker.
   * 
   * @param request - GetSatelliteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSatelliteResponse
   */
  async getSatelliteWithOptions(name: string, satelliteId: string, request: $_model.GetSatelliteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSatelliteResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSatellite",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSatelliteResponse>(await this.callApi(params, req, runtime), new $_model.GetSatelliteResponse({}));
  }

  /**
   * Queries the details of a specified environment agent.
   * 
   * @remarks
   * Queries the configuration information and binding token of an environment agent under a specified digital worker.
   * 
   * @param request - GetSatelliteRequest
   * @returns GetSatelliteResponse
   */
  async getSatellite(name: string, satelliteId: string, request: $_model.GetSatelliteRequest): Promise<$_model.GetSatelliteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSatelliteWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Retrieves the details of an environment agent extension.
   * 
   * @remarks
   * Queries the configuration information, synchronization status, and runtime reported tool catalog of a specified environment agent extension.
   * 
   * @param request - GetSatelliteExtensionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSatelliteExtensionResponse
   */
  async getSatelliteExtensionWithOptions(name: string, satelliteId: string, extensionName: string, request: $_model.GetSatelliteExtensionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSatelliteExtensionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSatelliteExtension",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extension/${$dara.URL.percentEncode(extensionName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSatelliteExtensionResponse>(await this.callApi(params, req, runtime), new $_model.GetSatelliteExtensionResponse({}));
  }

  /**
   * Retrieves the details of an environment agent extension.
   * 
   * @remarks
   * Queries the configuration information, synchronization status, and runtime reported tool catalog of a specified environment agent extension.
   * 
   * @param request - GetSatelliteExtensionRequest
   * @returns GetSatelliteExtensionResponse
   */
  async getSatelliteExtension(name: string, satelliteId: string, extensionName: string, request: $_model.GetSatelliteExtensionRequest): Promise<$_model.GetSatelliteExtensionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSatelliteExtensionWithOptions(name, satelliteId, extensionName, request, headers, runtime);
  }

  /**
   * Retrieves a session.
   * 
   * @remarks
   * Retrieves a session.
   * 
   * @param request - GetThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetThreadResponse
   */
  async getThreadWithOptions(name: string, threadId: string, request: $_model.GetThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetThreadResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetThread",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetThreadResponse>(await this.callApi(params, req, runtime), new $_model.GetThreadResponse({}));
  }

  /**
   * Retrieves a session.
   * 
   * @remarks
   * Retrieves a session.
   * 
   * @param request - GetThreadRequest
   * @returns GetThreadResponse
   */
  async getThread(name: string, threadId: string, request: $_model.GetThreadRequest): Promise<$_model.GetThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Retrieves session data.
   * 
   * @remarks
   * Retrieves session data.
   * 
   * @param request - GetThreadDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetThreadDataResponse
   */
  async getThreadDataWithOptions(name: string, threadId: string, request: $_model.GetThreadDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetThreadDataResponse> {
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
      action: "GetThreadData",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}/data`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetThreadDataResponse>(await this.callApi(params, req, runtime), new $_model.GetThreadDataResponse({}));
  }

  /**
   * Retrieves session data.
   * 
   * @remarks
   * Retrieves session data.
   * 
   * @param request - GetThreadDataRequest
   * @returns GetThreadDataResponse
   */
  async getThreadData(name: string, threadId: string, request: $_model.GetThreadDataRequest): Promise<$_model.GetThreadDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getThreadDataWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Lists the artifacts.
   * 
   * @remarks
   * Lists the artifacts.
   * 
   * @param request - ListArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListArtifactsResponse
   */
  async listArtifactsWithOptions(name: string, request: $_model.ListArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListArtifactsResponse> {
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
      action: "ListArtifacts",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListArtifactsResponse({}));
  }

  /**
   * Lists the artifacts.
   * 
   * @remarks
   * Lists the artifacts.
   * 
   * @param request - ListArtifactsRequest
   * @returns ListArtifactsResponse
   */
  async listArtifacts(name: string, request: $_model.ListArtifactsRequest): Promise<$_model.ListArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listArtifactsWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists skill versions.
   * 
   * @remarks
   * Lists historical versions of a skill.
   * 
   * @param request - ListDigitalEmployeeSkillVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeeSkillVersionsResponse
   */
  async listDigitalEmployeeSkillVersionsWithOptions(name: string, skillName: string, request: $_model.ListDigitalEmployeeSkillVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeeSkillVersionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployeeSkillVersions",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}/versions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeeSkillVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeeSkillVersionsResponse({}));
  }

  /**
   * Lists skill versions.
   * 
   * @remarks
   * Lists historical versions of a skill.
   * 
   * @param request - ListDigitalEmployeeSkillVersionsRequest
   * @returns ListDigitalEmployeeSkillVersionsResponse
   */
  async listDigitalEmployeeSkillVersions(name: string, skillName: string, request: $_model.ListDigitalEmployeeSkillVersionsRequest): Promise<$_model.ListDigitalEmployeeSkillVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeeSkillVersionsWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Lists skills.
   * 
   * @remarks
   * Lists skills.
   * 
   * @param request - ListDigitalEmployeeSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeeSkillsResponse
   */
  async listDigitalEmployeeSkillsWithOptions(name: string, request: $_model.ListDigitalEmployeeSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeeSkillsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.skillName)) {
      query["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployeeSkills",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skills`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeeSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeeSkillsResponse({}));
  }

  /**
   * Lists skills.
   * 
   * @remarks
   * Lists skills.
   * 
   * @param request - ListDigitalEmployeeSkillsRequest
   * @returns ListDigitalEmployeeSkillsResponse
   */
  async listDigitalEmployeeSkills(name: string, request: $_model.ListDigitalEmployeeSkillsRequest): Promise<$_model.ListDigitalEmployeeSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeeSkillsWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists digital employees.
   * 
   * @remarks
   * Lists digital employees.
   * 
   * @param tmpReq - ListDigitalEmployeesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeesResponse
   */
  async listDigitalEmployeesWithOptions(tmpReq: $_model.ListDigitalEmployeesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeesResponse> {
    tmpReq.validate();
    let request = new $_model.ListDigitalEmployeesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.displayName)) {
      query["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.employeeType)) {
      query["employeeType"] = request.employeeType;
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

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployees",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digital-employee`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeesResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeesResponse({}));
  }

  /**
   * Lists digital employees.
   * 
   * @remarks
   * Lists digital employees.
   * 
   * @param request - ListDigitalEmployeesRequest
   * @returns ListDigitalEmployeesResponse
   */
  async listDigitalEmployees(request: $_model.ListDigitalEmployeesRequest): Promise<$_model.ListDigitalEmployeesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of MCP services.
   * 
   * @remarks
   * Queries the list of MCP services.
   * 
   * @param request - ListMcpServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpServicesResponse
   */
  async listMcpServicesWithOptions(name: string, request: $_model.ListMcpServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpServicesResponse> {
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
      action: "ListMcpServices",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/mcpServices`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpServicesResponse({}));
  }

  /**
   * Queries the list of MCP services.
   * 
   * @remarks
   * Queries the list of MCP services.
   * 
   * @param request - ListMcpServicesRequest
   * @returns ListMcpServicesResponse
   */
  async listMcpServices(name: string, request: $_model.ListMcpServicesRequest): Promise<$_model.ListMcpServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpServicesWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists missions.
   * 
   * @remarks
   * Performs a paged query to list missions under the current account. Supports paging and filtering by digital employee name.
   * 
   * @param request - ListMissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMissionsResponse
   */
  async listMissionsWithOptions(request: $_model.ListMissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMissionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.digitalEmployeeName)) {
      query["digitalEmployeeName"] = request.digitalEmployeeName;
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
      action: "ListMissions",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/missions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListMissionsResponse({}));
  }

  /**
   * Lists missions.
   * 
   * @remarks
   * Performs a paged query to list missions under the current account. Supports paging and filtering by digital employee name.
   * 
   * @param request - ListMissionsRequest
   * @returns ListMissionsResponse
   */
  async listMissions(request: $_model.ListMissionsRequest): Promise<$_model.ListMissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMissionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists all extensions under the environment agent.
   * 
   * @remarks
   * Queries the configurations, synchronization progress, and running statuses of all extensions under a specified environment agent.
   * 
   * @param request - ListSatelliteExtensionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSatelliteExtensionsResponse
   */
  async listSatelliteExtensionsWithOptions(name: string, satelliteId: string, request: $_model.ListSatelliteExtensionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSatelliteExtensionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSatelliteExtensions",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extensions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSatelliteExtensionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSatelliteExtensionsResponse({}));
  }

  /**
   * Lists all extensions under the environment agent.
   * 
   * @remarks
   * Queries the configurations, synchronization progress, and running statuses of all extensions under a specified environment agent.
   * 
   * @param request - ListSatelliteExtensionsRequest
   * @returns ListSatelliteExtensionsResponse
   */
  async listSatelliteExtensions(name: string, satelliteId: string, request: $_model.ListSatelliteExtensionsRequest): Promise<$_model.ListSatelliteExtensionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSatelliteExtensionsWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Lists the machines bound to an environment agent.
   * 
   * @remarks
   * Queries the information, capabilities, and online status of the machines bound to a specified environment agent.
   * 
   * @param request - ListSatelliteMachinesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSatelliteMachinesResponse
   */
  async listSatelliteMachinesWithOptions(name: string, satelliteId: string, request: $_model.ListSatelliteMachinesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSatelliteMachinesResponse> {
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
      action: "ListSatelliteMachines",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/machines`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSatelliteMachinesResponse>(await this.callApi(params, req, runtime), new $_model.ListSatelliteMachinesResponse({}));
  }

  /**
   * Lists the machines bound to an environment agent.
   * 
   * @remarks
   * Queries the information, capabilities, and online status of the machines bound to a specified environment agent.
   * 
   * @param request - ListSatelliteMachinesRequest
   * @returns ListSatelliteMachinesResponse
   */
  async listSatelliteMachines(name: string, satelliteId: string, request: $_model.ListSatelliteMachinesRequest): Promise<$_model.ListSatelliteMachinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSatelliteMachinesWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Lists the satellites of a digital employee.
   * 
   * @remarks
   * Performs a paged query to list the satellites for a specified digital employee. The list response does not return bound tokens.
   * 
   * @param request - ListSatellitesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSatellitesResponse
   */
  async listSatellitesWithOptions(name: string, request: $_model.ListSatellitesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSatellitesResponse> {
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
      action: "ListSatellites",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSatellitesResponse>(await this.callApi(params, req, runtime), new $_model.ListSatellitesResponse({}));
  }

  /**
   * Lists the satellites of a digital employee.
   * 
   * @remarks
   * Performs a paged query to list the satellites for a specified digital employee. The list response does not return bound tokens.
   * 
   * @param request - ListSatellitesRequest
   * @returns ListSatellitesResponse
   */
  async listSatellites(name: string, request: $_model.ListSatellitesRequest): Promise<$_model.ListSatellitesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSatellitesWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists the tasks of a mission.
   * 
   * @remarks
   * Performs a paging query for tasks under a specified mission. Supports filtering by blueprint ID, task status, and trigger time range, and summarizes the number of tasks by status. Tasks are returned in descending order of trigger time.
   * 
   * @param request - ListTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTasksResponse
   */
  async listTasksWithOptions(name: string, request: $_model.ListTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprintId)) {
      query["blueprintId"] = request.blueprintId;
    }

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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTasks",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}/tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListTasksResponse({}));
  }

  /**
   * Lists the tasks of a mission.
   * 
   * @remarks
   * Performs a paging query for tasks under a specified mission. Supports filtering by blueprint ID, task status, and trigger time range, and summarizes the number of tasks by status. Tasks are returned in descending order of trigger time.
   * 
   * @param request - ListTasksRequest
   * @returns ListTasksResponse
   */
  async listTasks(name: string, request: $_model.ListTasksRequest): Promise<$_model.ListTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTasksWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists sessions.
   * 
   * @remarks
   * Lists sessions.
   * 
   * @param tmpReq - ListThreadsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListThreadsResponse
   */
  async listThreadsWithOptions(name: string, tmpReq: $_model.ListThreadsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListThreadsResponse> {
    tmpReq.validate();
    let request = new $_model.ListThreadsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "filter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterShrink)) {
      query["filter"] = request.filterShrink;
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
      action: "ListThreads",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/threads`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListThreadsResponse>(await this.callApi(params, req, runtime), new $_model.ListThreadsResponse({}));
  }

  /**
   * Lists sessions.
   * 
   * @remarks
   * Lists sessions.
   * 
   * @param request - ListThreadsRequest
   * @returns ListThreadsResponse
   */
  async listThreads(name: string, request: $_model.ListThreadsRequest): Promise<$_model.ListThreadsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listThreadsWithOptions(name, request, headers, runtime);
  }

  /**
   * Triggers a recheck of the environment agent extension.
   * 
   * @remarks
   * Notifies the machine to immediately reconnect to the specified environment agent extension, refresh the tool catalog, and report the latest status.
   * 
   * @param request - RecheckSatelliteExtensionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RecheckSatelliteExtensionResponse
   */
  async recheckSatelliteExtensionWithOptions(name: string, satelliteId: string, extensionName: string, request: $_model.RecheckSatelliteExtensionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RecheckSatelliteExtensionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RecheckSatelliteExtension",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extension/${$dara.URL.percentEncode(extensionName)}/recheck`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RecheckSatelliteExtensionResponse>(await this.callApi(params, req, runtime), new $_model.RecheckSatelliteExtensionResponse({}));
  }

  /**
   * Triggers a recheck of the environment agent extension.
   * 
   * @remarks
   * Notifies the machine to immediately reconnect to the specified environment agent extension, refresh the tool catalog, and report the latest status.
   * 
   * @param request - RecheckSatelliteExtensionRequest
   * @returns RecheckSatelliteExtensionResponse
   */
  async recheckSatelliteExtension(name: string, satelliteId: string, extensionName: string, request: $_model.RecheckSatelliteExtensionRequest): Promise<$_model.RecheckSatelliteExtensionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.recheckSatelliteExtensionWithOptions(name, satelliteId, extensionName, request, headers, runtime);
  }

  /**
   * Runs a Mission blueprint.
   * 
   * @remarks
   * Immediately triggers a task execution for an enabled blueprint under the specified Mission and returns the generated session ID and task ID.
   * 
   * @param request - RunMissionTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunMissionTaskResponse
   */
  async runMissionTaskWithOptions(name: string, blueprintId: string, request: $_model.RunMissionTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RunMissionTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RunMissionTask",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}/blueprint/${$dara.URL.percentEncode(blueprintId)}/run`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunMissionTaskResponse>(await this.callApi(params, req, runtime), new $_model.RunMissionTaskResponse({}));
  }

  /**
   * Runs a Mission blueprint.
   * 
   * @remarks
   * Immediately triggers a task execution for an enabled blueprint under the specified Mission and returns the generated session ID and task ID.
   * 
   * @param request - RunMissionTaskRequest
   * @returns RunMissionTaskResponse
   */
  async runMissionTask(name: string, blueprintId: string, request: $_model.RunMissionTaskRequest): Promise<$_model.RunMissionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.runMissionTaskWithOptions(name, blueprintId, request, headers, runtime);
  }

  /**
   * Dissociates a machine from an environment agent.
   * 
   * @remarks
   * Dissociates a specified machine from an environment agent.
   * 
   * @param request - UnbindSatelliteMachineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindSatelliteMachineResponse
   */
  async unbindSatelliteMachineWithOptions(name: string, satelliteId: string, machineId: string, request: $_model.UnbindSatelliteMachineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindSatelliteMachineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindSatelliteMachine",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/machine/${$dara.URL.percentEncode(machineId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindSatelliteMachineResponse>(await this.callApi(params, req, runtime), new $_model.UnbindSatelliteMachineResponse({}));
  }

  /**
   * Dissociates a machine from an environment agent.
   * 
   * @remarks
   * Dissociates a specified machine from an environment agent.
   * 
   * @param request - UnbindSatelliteMachineRequest
   * @returns UnbindSatelliteMachineResponse
   */
  async unbindSatelliteMachine(name: string, satelliteId: string, machineId: string, request: $_model.UnbindSatelliteMachineRequest): Promise<$_model.UnbindSatelliteMachineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.unbindSatelliteMachineWithOptions(name, satelliteId, machineId, request, headers, runtime);
  }

  /**
   * Updates a digital employee.
   * 
   * @remarks
   * Updates a digital employee.
   * 
   * @param request - UpdateDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDigitalEmployeeResponse
   */
  async updateDigitalEmployeeWithOptions(name: string, request: $_model.UpdateDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDigitalEmployeeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.defaultRule)) {
      body["defaultRule"] = request.defaultRule;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.knowledges)) {
      body["knowledges"] = request.knowledges;
    }

    if (!$dara.isNull(request.roleArn)) {
      body["roleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.sandboxNetworkPolicy)) {
      body["sandboxNetworkPolicy"] = request.sandboxNetworkPolicy;
    }

    if (!$dara.isNull(request.toolPolicy)) {
      body["toolPolicy"] = request.toolPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDigitalEmployee",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDigitalEmployeeResponse({}));
  }

  /**
   * Updates a digital employee.
   * 
   * @remarks
   * Updates a digital employee.
   * 
   * @param request - UpdateDigitalEmployeeRequest
   * @returns UpdateDigitalEmployeeResponse
   */
  async updateDigitalEmployee(name: string, request: $_model.UpdateDigitalEmployeeRequest): Promise<$_model.UpdateDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Updates a skill for a digital employee.
   * 
   * @remarks
   * This operation updates a skill for a specified digital employee.
   * 
   * @param request - UpdateDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDigitalEmployeeSkillResponse
   */
  async updateDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.UpdateDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDigitalEmployeeSkillResponse> {
    request.validate();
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

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDigitalEmployeeSkill",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDigitalEmployeeSkillResponse({}));
  }

  /**
   * Updates a skill for a digital employee.
   * 
   * @remarks
   * This operation updates a skill for a specified digital employee.
   * 
   * @param request - UpdateDigitalEmployeeSkillRequest
   * @returns UpdateDigitalEmployeeSkillResponse
   */
  async updateDigitalEmployeeSkill(name: string, skillName: string, request: $_model.UpdateDigitalEmployeeSkillRequest): Promise<$_model.UpdateDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Updates the UModel of a digital human.
   * 
   * @param request - UpdateDigitalEmployeeUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDigitalEmployeeUmodelResponse
   */
  async updateDigitalEmployeeUmodelWithOptions(name: string, request: $_model.UpdateDigitalEmployeeUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDigitalEmployeeUmodelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDigitalEmployeeUmodel",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/umodel`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDigitalEmployeeUmodelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDigitalEmployeeUmodelResponse({}));
  }

  /**
   * Updates the UModel of a digital human.
   * 
   * @param request - UpdateDigitalEmployeeUmodelRequest
   * @returns UpdateDigitalEmployeeUmodelResponse
   */
  async updateDigitalEmployeeUmodel(name: string, request: $_model.UpdateDigitalEmployeeUmodelRequest): Promise<$_model.UpdateDigitalEmployeeUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDigitalEmployeeUmodelWithOptions(name, request, headers, runtime);
  }

  /**
   * Updates an MCP service.
   * 
   * @remarks
   * Updates the configuration of an MCP service.
   * 
   * @param request - UpdateMcpServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMcpServiceResponse
   */
  async updateMcpServiceWithOptions(name: string, mcpServiceName: string, request: $_model.UpdateMcpServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMcpServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connection)) {
      body["connection"] = request.connection;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.network)) {
      body["network"] = request.network;
    }

    if (!$dara.isNull(request.tools)) {
      body["tools"] = request.tools;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMcpService",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/mcpService/${$dara.URL.percentEncode(mcpServiceName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMcpServiceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMcpServiceResponse({}));
  }

  /**
   * Updates an MCP service.
   * 
   * @remarks
   * Updates the configuration of an MCP service.
   * 
   * @param request - UpdateMcpServiceRequest
   * @returns UpdateMcpServiceResponse
   */
  async updateMcpService(name: string, mcpServiceName: string, request: $_model.UpdateMcpServiceRequest): Promise<$_model.UpdateMcpServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMcpServiceWithOptions(name, mcpServiceName, request, headers, runtime);
  }

  /**
   * Updates the configuration of a specified mission.
   * 
   * @remarks
   * Updates the display name, description, enablement status, scheduling blueprint, runtime configuration, and notification configuration of a specified mission. Top-level configuration objects and subfields under configuration that are not provided retain their original values. The digitalEmployeeName and variables fields cannot be modified.
   * 
   * @param request - UpdateMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMissionResponse
   */
  async updateMissionWithOptions(name: string, request: $_model.UpdateMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMissionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprint)) {
      body["blueprint"] = request.blueprint;
    }

    if (!$dara.isNull(request.configuration)) {
      body["configuration"] = request.configuration;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.notification)) {
      body["notification"] = request.notification;
    }

    if (!$dara.isNull(request.notificationPolicy)) {
      body["notificationPolicy"] = request.notificationPolicy;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMission",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMissionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMissionResponse({}));
  }

  /**
   * Updates the configuration of a specified mission.
   * 
   * @remarks
   * Updates the display name, description, enablement status, scheduling blueprint, runtime configuration, and notification configuration of a specified mission. Top-level configuration objects and subfields under configuration that are not provided retain their original values. The digitalEmployeeName and variables fields cannot be modified.
   * 
   * @param request - UpdateMissionRequest
   * @returns UpdateMissionResponse
   */
  async updateMission(name: string, request: $_model.UpdateMissionRequest): Promise<$_model.UpdateMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Updates the name and description of an environment agent.
   * 
   * @remarks
   * Modifies the name or description of a specified environment agent. Fields that are not specified remain unchanged.
   * 
   * @param request - UpdateSatelliteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSatelliteResponse
   */
  async updateSatelliteWithOptions(name: string, satelliteId: string, request: $_model.UpdateSatelliteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSatelliteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.satelliteName)) {
      body["satelliteName"] = request.satelliteName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSatellite",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSatelliteResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSatelliteResponse({}));
  }

  /**
   * Updates the name and description of an environment agent.
   * 
   * @remarks
   * Modifies the name or description of a specified environment agent. Fields that are not specified remain unchanged.
   * 
   * @param request - UpdateSatelliteRequest
   * @returns UpdateSatelliteResponse
   */
  async updateSatellite(name: string, satelliteId: string, request: $_model.UpdateSatelliteRequest): Promise<$_model.UpdateSatelliteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSatelliteWithOptions(name, satelliteId, request, headers, runtime);
  }

  /**
   * Updates the entire configuration of a satellite extension.
   * 
   * @remarks
   * Replaces the entire configuration and tool policies of a specified satellite extension. Optional fields that are not provided are restored to their default values.
   * 
   * @param request - UpdateSatelliteExtensionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSatelliteExtensionResponse
   */
  async updateSatelliteExtensionWithOptions(name: string, satelliteId: string, extensionName: string, request: $_model.UpdateSatelliteExtensionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSatelliteExtensionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultToolMode)) {
      body["defaultToolMode"] = request.defaultToolMode;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.extensionName)) {
      body["extensionName"] = request.extensionName;
    }

    if (!$dara.isNull(request.mcp)) {
      body["mcp"] = request.mcp;
    }

    if (!$dara.isNull(request.toolPolicies)) {
      body["toolPolicies"] = request.toolPolicies;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSatelliteExtension",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/satellites/${$dara.URL.percentEncode(satelliteId)}/extension/${$dara.URL.percentEncode(extensionName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSatelliteExtensionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSatelliteExtensionResponse({}));
  }

  /**
   * Updates the entire configuration of a satellite extension.
   * 
   * @remarks
   * Replaces the entire configuration and tool policies of a specified satellite extension. Optional fields that are not provided are restored to their default values.
   * 
   * @param request - UpdateSatelliteExtensionRequest
   * @returns UpdateSatelliteExtensionResponse
   */
  async updateSatelliteExtension(name: string, satelliteId: string, extensionName: string, request: $_model.UpdateSatelliteExtensionRequest): Promise<$_model.UpdateSatelliteExtensionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSatelliteExtensionWithOptions(name, satelliteId, extensionName, request, headers, runtime);
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateThreadResponse
   */
  async updateThreadWithOptions(name: string, threadId: string, request: $_model.UpdateThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateThreadResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateThread",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateThreadResponse>(await this.callApi(params, req, runtime), new $_model.UpdateThreadResponse({}));
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateThreadRequest
   * @returns UpdateThreadResponse
   */
  async updateThread(name: string, threadId: string, request: $_model.UpdateThreadRequest): Promise<$_model.UpdateThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Creates or updates a public schema reference for a digital employee UModel.
   * 
   * @param request - UpsertDigitalEmployeeUmodelCommonSchemaRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertDigitalEmployeeUmodelCommonSchemaRefResponse
   */
  async upsertDigitalEmployeeUmodelCommonSchemaRefWithOptions(name: string, group: string, request: $_model.UpsertDigitalEmployeeUmodelCommonSchemaRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertDigitalEmployeeUmodelCommonSchemaRefResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertDigitalEmployeeUmodelCommonSchemaRef",
      version: "2026-04-28",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/umodel/commonSchemaRefs/${$dara.URL.percentEncode(group)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertDigitalEmployeeUmodelCommonSchemaRefResponse>(await this.callApi(params, req, runtime), new $_model.UpsertDigitalEmployeeUmodelCommonSchemaRefResponse({}));
  }

  /**
   * Creates or updates a public schema reference for a digital employee UModel.
   * 
   * @param request - UpsertDigitalEmployeeUmodelCommonSchemaRefRequest
   * @returns UpsertDigitalEmployeeUmodelCommonSchemaRefResponse
   */
  async upsertDigitalEmployeeUmodelCommonSchemaRef(name: string, group: string, request: $_model.UpsertDigitalEmployeeUmodelCommonSchemaRefRequest): Promise<$_model.UpsertDigitalEmployeeUmodelCommonSchemaRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upsertDigitalEmployeeUmodelCommonSchemaRefWithOptions(name, group, request, headers, runtime);
  }

}
