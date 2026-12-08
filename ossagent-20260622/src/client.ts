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
    this._productId = "OssAgent";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ossagent", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Streams chat messages.
   * 
   * @param request - ChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async *chatWithSSE(request: $_model.ChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ChatResponse, any, unknown> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/chat/stream`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.ChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.ChatResponse({}));
      }

    }
  }

  /**
   * Streams chat messages.
   * 
   * @param request - ChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async chatWithOptions(request: $_model.ChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChatResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/chat/stream`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    return $dara.cast<$_model.ChatResponse>(await this.callApi(params, req, runtime), new $_model.ChatResponse({}));
  }

  /**
   * Streams chat messages.
   * 
   * @param request - ChatRequest
   * @returns ChatResponse
   */
  async chat(request: $_model.ChatRequest): Promise<$_model.ChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.chatWithOptions(request, headers, runtime);
  }

  /**
   * Confirms a tool call.
   * 
   * @param request - ConfirmRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfirmResponse
   */
  async *confirmWithSSE(request: $_model.ConfirmRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ConfirmResponse, any, unknown> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.confirmed)) {
      body["confirmed"] = request.confirmed;
    }

    if (!$dara.isNull(request.phase)) {
      body["phase"] = request.phase;
    }

    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.toolCalls)) {
      body["toolCalls"] = request.toolCalls;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Confirm",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/chat/confirm`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.ConfirmResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.ConfirmResponse({}));
      }

    }
  }

  /**
   * Confirms a tool call.
   * 
   * @param request - ConfirmRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfirmResponse
   */
  async confirmWithOptions(request: $_model.ConfirmRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ConfirmResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.confirmed)) {
      body["confirmed"] = request.confirmed;
    }

    if (!$dara.isNull(request.phase)) {
      body["phase"] = request.phase;
    }

    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.toolCalls)) {
      body["toolCalls"] = request.toolCalls;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Confirm",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/chat/confirm`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    return $dara.cast<$_model.ConfirmResponse>(await this.callApi(params, req, runtime), new $_model.ConfirmResponse({}));
  }

  /**
   * Confirms a tool call.
   * 
   * @param request - ConfirmRequest
   * @returns ConfirmResponse
   */
  async confirm(request: $_model.ConfirmRequest): Promise<$_model.ConfirmResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.confirmWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the monthly Credits usage quota configuration for the Alibaba Cloud account.
   * 
   * @param request - GetCreditsQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCreditsQuotaResponse
   */
  async getCreditsQuotaWithOptions(request: $_model.GetCreditsQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCreditsQuotaResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCreditsQuota",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/oss/agent/get_credits_quota.json`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCreditsQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetCreditsQuotaResponse({}));
  }

  /**
   * Retrieves the monthly Credits usage quota configuration for the Alibaba Cloud account.
   * 
   * @param request - GetCreditsQuotaRequest
   * @returns GetCreditsQuotaResponse
   */
  async getCreditsQuota(request: $_model.GetCreditsQuotaRequest): Promise<$_model.GetCreditsQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCreditsQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the monthly credits usage of OSS Agent.
   * 
   * @param request - GetCreditsUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCreditsUsageResponse
   */
  async getCreditsUsageWithOptions(request: $_model.GetCreditsUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCreditsUsageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCreditsUsage",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/oss/agent/get_credits_usage.json`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCreditsUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetCreditsUsageResponse({}));
  }

  /**
   * Retrieves the monthly credits usage of OSS Agent.
   * 
   * @param request - GetCreditsUsageRequest
   * @returns GetCreditsUsageResponse
   */
  async getCreditsUsage(request: $_model.GetCreditsUsageRequest): Promise<$_model.GetCreditsUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCreditsUsageWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the detailed content of a session. Only sessions generated by the current account can be queried.
   * 
   * @param request - GetSessionContentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionContentResponse
   */
  async getSessionContentWithOptions(request: $_model.GetSessionContentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSessionContentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSessionContent",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/oss/agent/get_session_content.json`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSessionContentResponse>(await this.callApi(params, req, runtime), new $_model.GetSessionContentResponse({}));
  }

  /**
   * Retrieves the detailed content of a session. Only sessions generated by the current account can be queried.
   * 
   * @param request - GetSessionContentRequest
   * @returns GetSessionContentResponse
   */
  async getSessionContent(request: $_model.GetSessionContentRequest): Promise<$_model.GetSessionContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSessionContentWithOptions(request, headers, runtime);
  }

  /**
   * Interrupts a chat session.
   * 
   * @param request - InterruptRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InterruptResponse
   */
  async interruptWithOptions(sessionId: string, request: $_model.InterruptRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InterruptResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.env)) {
      query["env"] = request.env;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "Interrupt",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/chat/interrupt/${$dara.URL.percentEncode(sessionId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    return $dara.cast<$_model.InterruptResponse>(await this.callApi(params, req, runtime), new $_model.InterruptResponse({}));
  }

  /**
   * Interrupts a chat session.
   * 
   * @param request - InterruptRequest
   * @returns InterruptResponse
   */
  async interrupt(sessionId: string, request: $_model.InterruptRequest): Promise<$_model.InterruptResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.interruptWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Sets the monthly Credits usage quota for the Alibaba Cloud account.
   * 
   * @param request - SetCreditsQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetCreditsQuotaResponse
   */
  async setCreditsQuotaWithOptions(request: $_model.SetCreditsQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetCreditsQuotaResponse> {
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
      action: "SetCreditsQuota",
      version: "2026-06-22",
      protocol: "HTTPS",
      pathname: `/api/oss/agent/set_credits_quota.json`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetCreditsQuotaResponse>(await this.callApi(params, req, runtime), new $_model.SetCreditsQuotaResponse({}));
  }

  /**
   * Sets the monthly Credits usage quota for the Alibaba Cloud account.
   * 
   * @param request - SetCreditsQuotaRequest
   * @returns SetCreditsQuotaResponse
   */
  async setCreditsQuota(request: $_model.SetCreditsQuotaRequest): Promise<$_model.SetCreditsQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setCreditsQuotaWithOptions(request, headers, runtime);
  }

}
