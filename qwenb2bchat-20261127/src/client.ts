// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';
import { WebSocketUtils }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "QwenB2BChat";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("qwenb2bchat", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Sends text or multimodal messages for web-enabled conversations, supporting deep thinking, session history management, and full JSON or Server-Sent Events (SSE) streaming responses. Available agents and media capabilities depend on your activated services.
   * 
   * @param request - ChatRequest
   * @param headers - ChatHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async *chatWithSSE(request: $_model.ChatRequest, headers: $_model.ChatHeaders, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ChatResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.accept)) {
      realHeaders["Accept"] = String(headers.accept);
    }

    if (!$dara.isNull(headers.xDashScopeSSE)) {
      realHeaders["X-DashScope-SSE"] = String(headers.xDashScopeSSE);
    }

    if (!$dara.isNull(headers.xGWAccess)) {
      realHeaders["X-GW-Access"] = String(headers.xGWAccess);
    }

    if (!$dara.isNull(headers.xGWNonce)) {
      realHeaders["X-GW-Nonce"] = String(headers.xGWNonce);
    }

    if (!$dara.isNull(headers.xGWProtocol)) {
      realHeaders["X-GW-Protocol"] = String(headers.xGWProtocol);
    }

    if (!$dara.isNull(headers.xGWSignature)) {
      realHeaders["X-GW-Signature"] = String(headers.xGWSignature);
    }

    if (!$dara.isNull(headers.xGWTimestamp)) {
      realHeaders["X-GW-Timestamp"] = String(headers.xGWTimestamp);
    }

    if (!$dara.isNull(headers.xRequestId)) {
      realHeaders["X-Request-Id"] = String(headers.xRequestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-11-27",
      protocol: "HTTPS",
      pathname: `/v1/api/chat`,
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
   * Sends text or multimodal messages for web-enabled conversations, supporting deep thinking, session history management, and full JSON or Server-Sent Events (SSE) streaming responses. Available agents and media capabilities depend on your activated services.
   * 
   * @param request - ChatRequest
   * @param headers - ChatHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async chatWithOptions(request: $_model.ChatRequest, headers: $_model.ChatHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.accept)) {
      realHeaders["Accept"] = String(headers.accept);
    }

    if (!$dara.isNull(headers.xDashScopeSSE)) {
      realHeaders["X-DashScope-SSE"] = String(headers.xDashScopeSSE);
    }

    if (!$dara.isNull(headers.xGWAccess)) {
      realHeaders["X-GW-Access"] = String(headers.xGWAccess);
    }

    if (!$dara.isNull(headers.xGWNonce)) {
      realHeaders["X-GW-Nonce"] = String(headers.xGWNonce);
    }

    if (!$dara.isNull(headers.xGWProtocol)) {
      realHeaders["X-GW-Protocol"] = String(headers.xGWProtocol);
    }

    if (!$dara.isNull(headers.xGWSignature)) {
      realHeaders["X-GW-Signature"] = String(headers.xGWSignature);
    }

    if (!$dara.isNull(headers.xGWTimestamp)) {
      realHeaders["X-GW-Timestamp"] = String(headers.xGWTimestamp);
    }

    if (!$dara.isNull(headers.xRequestId)) {
      realHeaders["X-Request-Id"] = String(headers.xRequestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-11-27",
      protocol: "HTTPS",
      pathname: `/v1/api/chat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChatResponse>(await this.callApi(params, req, runtime), new $_model.ChatResponse({}));
  }

  /**
   * Sends text or multimodal messages for web-enabled conversations, supporting deep thinking, session history management, and full JSON or Server-Sent Events (SSE) streaming responses. Available agents and media capabilities depend on your activated services.
   * 
   * @param request - ChatRequest
   * @returns ChatResponse
   */
  async chat(request: $_model.ChatRequest): Promise<$_model.ChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ChatHeaders({ });
    return await this.chatWithOptions(request, headers, runtime);
  }

  /**
   * Queries, upgrades, or downgrades the edition entitlements for the network-connected agent.
   * 
   * @remarks
   * # Query and manage network-connected agent entitlements
   * Customers who have activated the service through self-service can query their current entitlements or adjust the edition. Zhenyuan uses Alibaba Cloud OpenAPI for authentication. Customers also sign requests with the tenant AccessKey ID and AccessKey secret issued by OpenService. The management console identifies the tenant based on the tenant AccessKey ID.
   * | Item | Content |
   * | --- | --- |
   * | API | `QwenB2BChat.ManageAgentEntitlements` |
   * | Request | `POST /v1/api/agent/entitlements`, HTTPS, JSON body, no query parameters |
   * | Zhenyuan permission | `qwenb2bchat:ManageAgentEntitlements` |
   * ## Request parameters
   * | Field | Type | Required | Default value | Description |
   * | --- | --- | --- | --- | --- |
   * | `action` | string | Yes | None | `QUERY` to query, `UPGRADE` to upgrade, or `DOWNGRADE` to downgrade. |
   * | `edition` | string | Required for upgrade or downgrade | None | The target edition. The order is Basic Edition (`BASIC`), Flagship Edition (`FLAGSHIP`), and Professional Edition (`PROFESSIONAL`). You can specify any edition that matches the upgrade or downgrade direction. |
   * | `operationId` | string | Required for upgrade or downgrade | None | A string of 1 to 64 characters, including letters, digits, and `._-`. Use the same value for retries of the same operation. |
   * Set the `Content-Type: application/json` request header. Set `X-GW-Access` to the tenant AccessKey ID, `X-GW-Timestamp` to the current UNIX timestamp in milliseconds, `X-GW-Nonce` to a random string for the current request, and `X-GW-Signature` to the signature. Use the tenant AccessKey secret to calculate the HMAC-SHA256 signature for the UTF-8 bytes of the following content, and format the result in lowercase hexadecimal. Connect each segment with a line break. Do not add a line break after the last segment.
   * ```text
   * POST
   * /v1/api/agent/entitlements
   * <SHA-256 lowercase hexadecimal digest of the raw bytes of the request body>
   * <X-GW-Timestamp>
   * <X-GW-Nonce>
   * ```
   * ## Examples
   * Query: `{"action":"QUERY"}`. If the Basic Edition is active, the response is `{"status":"ACTIVE","edition":"BASIC","effective":true}`.
   * Upgrade: `{"action":"UPGRADE","edition":"PROFESSIONAL","operationId":"upgrade-001"}`. Downgrade: `{"action":"DOWNGRADE","edition":"BASIC","operationId":"downgrade-001"}`. Upgrades and downgrades require an active SP instance. If the direction conflicts with the current edition, an HTTP 409 `CONFLICT` error is returned.
   * ## Response fields
   * | Field | Type | Description |
   * | --- | --- | --- |
   * | `status` | string | The current entitlement status, such as `OPENING`, `ACTIVE`, `INACTIVE`, or `CLOSED`. |
   * | `edition` | string | The current entitlement edition. The value is `NONE` if no edition is granted or the entitlement is disabled. |
   * | `effective` | boolean | Indicates whether the current entitlement is available. |
   * | `error` | object | The error object, which includes `code`, `message`, and `requestId` when an error occurs. |
   * 
   * @param request - ManageAgentEntitlementsRequest
   * @param headers - ManageAgentEntitlementsHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ManageAgentEntitlementsResponse
   */
  async manageAgentEntitlementsWithOptions(request: $_model.ManageAgentEntitlementsRequest, headers: $_model.ManageAgentEntitlementsHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ManageAgentEntitlementsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.edition)) {
      body["edition"] = request.edition;
    }

    if (!$dara.isNull(request.operationId)) {
      body["operationId"] = request.operationId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xGWAccess)) {
      realHeaders["X-GW-Access"] = String(headers.xGWAccess);
    }

    if (!$dara.isNull(headers.xGWNonce)) {
      realHeaders["X-GW-Nonce"] = String(headers.xGWNonce);
    }

    if (!$dara.isNull(headers.xGWSignature)) {
      realHeaders["X-GW-Signature"] = String(headers.xGWSignature);
    }

    if (!$dara.isNull(headers.xGWTimestamp)) {
      realHeaders["X-GW-Timestamp"] = String(headers.xGWTimestamp);
    }

    if (!$dara.isNull(headers.xRequestId)) {
      realHeaders["X-Request-Id"] = String(headers.xRequestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ManageAgentEntitlements",
      version: "2026-11-27",
      protocol: "HTTPS",
      pathname: `/v1/api/agent/entitlements`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ManageAgentEntitlementsResponse>(await this.callApi(params, req, runtime), new $_model.ManageAgentEntitlementsResponse({}));
  }

  /**
   * Queries, upgrades, or downgrades the edition entitlements for the network-connected agent.
   * 
   * @remarks
   * # Query and manage network-connected agent entitlements
   * Customers who have activated the service through self-service can query their current entitlements or adjust the edition. Zhenyuan uses Alibaba Cloud OpenAPI for authentication. Customers also sign requests with the tenant AccessKey ID and AccessKey secret issued by OpenService. The management console identifies the tenant based on the tenant AccessKey ID.
   * | Item | Content |
   * | --- | --- |
   * | API | `QwenB2BChat.ManageAgentEntitlements` |
   * | Request | `POST /v1/api/agent/entitlements`, HTTPS, JSON body, no query parameters |
   * | Zhenyuan permission | `qwenb2bchat:ManageAgentEntitlements` |
   * ## Request parameters
   * | Field | Type | Required | Default value | Description |
   * | --- | --- | --- | --- | --- |
   * | `action` | string | Yes | None | `QUERY` to query, `UPGRADE` to upgrade, or `DOWNGRADE` to downgrade. |
   * | `edition` | string | Required for upgrade or downgrade | None | The target edition. The order is Basic Edition (`BASIC`), Flagship Edition (`FLAGSHIP`), and Professional Edition (`PROFESSIONAL`). You can specify any edition that matches the upgrade or downgrade direction. |
   * | `operationId` | string | Required for upgrade or downgrade | None | A string of 1 to 64 characters, including letters, digits, and `._-`. Use the same value for retries of the same operation. |
   * Set the `Content-Type: application/json` request header. Set `X-GW-Access` to the tenant AccessKey ID, `X-GW-Timestamp` to the current UNIX timestamp in milliseconds, `X-GW-Nonce` to a random string for the current request, and `X-GW-Signature` to the signature. Use the tenant AccessKey secret to calculate the HMAC-SHA256 signature for the UTF-8 bytes of the following content, and format the result in lowercase hexadecimal. Connect each segment with a line break. Do not add a line break after the last segment.
   * ```text
   * POST
   * /v1/api/agent/entitlements
   * <SHA-256 lowercase hexadecimal digest of the raw bytes of the request body>
   * <X-GW-Timestamp>
   * <X-GW-Nonce>
   * ```
   * ## Examples
   * Query: `{"action":"QUERY"}`. If the Basic Edition is active, the response is `{"status":"ACTIVE","edition":"BASIC","effective":true}`.
   * Upgrade: `{"action":"UPGRADE","edition":"PROFESSIONAL","operationId":"upgrade-001"}`. Downgrade: `{"action":"DOWNGRADE","edition":"BASIC","operationId":"downgrade-001"}`. Upgrades and downgrades require an active SP instance. If the direction conflicts with the current edition, an HTTP 409 `CONFLICT` error is returned.
   * ## Response fields
   * | Field | Type | Description |
   * | --- | --- | --- |
   * | `status` | string | The current entitlement status, such as `OPENING`, `ACTIVE`, `INACTIVE`, or `CLOSED`. |
   * | `edition` | string | The current entitlement edition. The value is `NONE` if no edition is granted or the entitlement is disabled. |
   * | `effective` | boolean | Indicates whether the current entitlement is available. |
   * | `error` | object | The error object, which includes `code`, `message`, and `requestId` when an error occurs. |
   * 
   * @param request - ManageAgentEntitlementsRequest
   * @returns ManageAgentEntitlementsResponse
   */
  async manageAgentEntitlements(request: $_model.ManageAgentEntitlementsRequest): Promise<$_model.ManageAgentEntitlementsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ManageAgentEntitlementsHeaders({ });
    return await this.manageAgentEntitlementsWithOptions(request, headers, runtime);
  }

  /**
   * Validates the Internet-enabled agent activation API, or applies for initial activation for the current Alibaba Cloud account.
   * 
   * @param request - OpenServiceRequest
   * @param headers - OpenServiceHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenServiceResponse
   */
  async openServiceWithOptions(request: $_model.OpenServiceRequest, headers: $_model.OpenServiceHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.OpenServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.openBenefits)) {
      body["openBenefits"] = request.openBenefits;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xGWAccess)) {
      realHeaders["X-GW-Access"] = String(headers.xGWAccess);
    }

    if (!$dara.isNull(headers.xGWNonce)) {
      realHeaders["X-GW-Nonce"] = String(headers.xGWNonce);
    }

    if (!$dara.isNull(headers.xGWSignature)) {
      realHeaders["X-GW-Signature"] = String(headers.xGWSignature);
    }

    if (!$dara.isNull(headers.xGWTimestamp)) {
      realHeaders["X-GW-Timestamp"] = String(headers.xGWTimestamp);
    }

    if (!$dara.isNull(headers.xRequestId)) {
      realHeaders["X-Request-Id"] = String(headers.xRequestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenService",
      version: "2026-11-27",
      protocol: "HTTPS",
      pathname: `/v1/api/openService`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenServiceResponse({}));
  }

  /**
   * Validates the Internet-enabled agent activation API, or applies for initial activation for the current Alibaba Cloud account.
   * 
   * @param request - OpenServiceRequest
   * @returns OpenServiceResponse
   */
  async openService(request: $_model.OpenServiceRequest): Promise<$_model.OpenServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.OpenServiceHeaders({ });
    return await this.openServiceWithOptions(request, headers, runtime);
  }

  /**
   * Streams voice audio over a WebSocket connection to receive recognized text, agent responses, and synthesized audio. Supports auxiliary image and text input, recognition context, and session history. The operation description covers the complete handshake, control frames, audio frames, response events, and error handling protocols.
   * 
   * @param request - StreamVoiceRequest
   * @param headers - StreamVoiceHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamVoiceResponse
   */
  async streamVoiceWithOptions(request: $_model.StreamVoiceRequest, headers: $_model.StreamVoiceHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.StreamVoiceResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xGWAccess)) {
      realHeaders["X-GW-Access"] = String(headers.xGWAccess);
    }

    if (!$dara.isNull(headers.xGWNonce)) {
      realHeaders["X-GW-Nonce"] = String(headers.xGWNonce);
    }

    if (!$dara.isNull(headers.xGWProtocol)) {
      realHeaders["X-GW-Protocol"] = String(headers.xGWProtocol);
    }

    if (!$dara.isNull(headers.xGWSignature)) {
      realHeaders["X-GW-Signature"] = String(headers.xGWSignature);
    }

    if (!$dara.isNull(headers.xGWTimestamp)) {
      realHeaders["X-GW-Timestamp"] = String(headers.xGWTimestamp);
    }

    if (!$dara.isNull(headers.xRequestId)) {
      realHeaders["X-Request-Id"] = String(headers.xRequestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamVoice",
      version: "2026-11-27",
      protocol: "wss",
      pathname: `/v1/api/voice`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
      websocketSubProtocol: "general",
    });
    let res = new $_model.StreamVoiceResponse({ });
    let tmp = await this.callApi(params, req, runtime);
    if (!$dara.isNull(tmp["webSocketClient"])) {
      res.webSocketClient = WebSocketUtils.createWebSocketClient(tmp["webSocketClient"]);
    }

    return res;
  }

  /**
   * Streams voice audio over a WebSocket connection to receive recognized text, agent responses, and synthesized audio. Supports auxiliary image and text input, recognition context, and session history. The operation description covers the complete handshake, control frames, audio frames, response events, and error handling protocols.
   * 
   * @param request - StreamVoiceRequest
   * @returns StreamVoiceResponse
   */
  async streamVoice(request: $_model.StreamVoiceRequest): Promise<$_model.StreamVoiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.StreamVoiceHeaders({ });
    return await this.streamVoiceWithOptions(request, headers, runtime);
  }

}
