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
    this._productId = "QwenB2BMed";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("qwenb2bmed", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen health agent and supports medical and health Q&A and physical examination report interpretation. It uses Alibaba Cloud OpenAPI for authentication, and both requests and responses are in JSON format.
   * - Before calling this operation, activate the Qwen health service through `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Direct access to the medical agent**: `params.directAgent` is required. Valid values: `med_qa` for medical Q&A, and `medical_report` for physical examination report interpretation (supports image and PDF input) for accounts with authorization.
   * - **Streaming and deep thinking**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses (which end with a `complete` or `error` event). Use `params.deepthink` to control deep thinking.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when it is set to `GATEWAY`. Ensure the `communication.requestId` is unique for each request to facilitate troubleshooting.
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async *medicalAgentChatWithSSE(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalAgentChatResponse, any, unknown> {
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalAgentChat",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medicalQa`,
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
        yield $dara.cast<$_model.MedicalAgentChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.MedicalAgentChatResponse({}));
      }

    }
  }

  /**
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen health agent and supports medical and health Q&A and physical examination report interpretation. It uses Alibaba Cloud OpenAPI for authentication, and both requests and responses are in JSON format.
   * - Before calling this operation, activate the Qwen health service through `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Direct access to the medical agent**: `params.directAgent` is required. Valid values: `med_qa` for medical Q&A, and `medical_report` for physical examination report interpretation (supports image and PDF input) for accounts with authorization.
   * - **Streaming and deep thinking**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses (which end with a `complete` or `error` event). Use `params.deepthink` to control deep thinking.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when it is set to `GATEWAY`. Ensure the `communication.requestId` is unique for each request to facilitate troubleshooting.
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async medicalAgentChatWithOptions(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalAgentChatResponse> {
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalAgentChat",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medicalQa`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MedicalAgentChatResponse>(await this.callApi(params, req, runtime), new $_model.MedicalAgentChatResponse({}));
  }

  /**
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen health agent and supports medical and health Q&A and physical examination report interpretation. It uses Alibaba Cloud OpenAPI for authentication, and both requests and responses are in JSON format.
   * - Before calling this operation, activate the Qwen health service through `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Direct access to the medical agent**: `params.directAgent` is required. Valid values: `med_qa` for medical Q&A, and `medical_report` for physical examination report interpretation (supports image and PDF input) for accounts with authorization.
   * - **Streaming and deep thinking**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses (which end with a `complete` or `error` event). Use `params.deepthink` to control deep thinking.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when it is set to `GATEWAY`. Ensure the `communication.requestId` is unique for each request to facilitate troubleshooting.
   * 
   * @param request - MedicalAgentChatRequest
   * @returns MedicalAgentChatResponse
   */
  async medicalAgentChat(request: $_model.MedicalAgentChatRequest): Promise<$_model.MedicalAgentChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.medicalAgentChatWithOptions(request, headers, runtime);
  }

  /**
   * Performs inference by using a specified medical model.
   * 
   * @remarks
   * ## Request description
   * - This operation directly invokes the Qwen Health medical large language model for text or image-text inference. It uses Alibaba Cloud OpenAPI authentication. Both requests and responses use the JSON format.
   * - Before you call this operation, you must activate the Qwen Health service by using `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Model selection**: `params.modelName` is required. Specify an authorized exact model name, such as `med_qwen4-vl-125` or `qwen3-vl-32-fec7xzpvec`. The field must strictly use lower camel case.
   * - **Streaming and multimodality**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses, which end with a `complete` or `error` event. `data.messages[].content` supports plain text or image-text content blocks, such as HTTPS URLs or Base64-encoded images.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when this parameter is set to `GATEWAY`. We recommend that you ensure the `communication.requestId` of each request is unique to facilitate troubleshooting.
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async *medicalModelInferenceWithSSE(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalModelInferenceResponse, any, unknown> {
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalModelInference",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/directModel`,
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
        yield $dara.cast<$_model.MedicalModelInferenceResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.MedicalModelInferenceResponse({}));
      }

    }
  }

  /**
   * Performs inference by using a specified medical model.
   * 
   * @remarks
   * ## Request description
   * - This operation directly invokes the Qwen Health medical large language model for text or image-text inference. It uses Alibaba Cloud OpenAPI authentication. Both requests and responses use the JSON format.
   * - Before you call this operation, you must activate the Qwen Health service by using `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Model selection**: `params.modelName` is required. Specify an authorized exact model name, such as `med_qwen4-vl-125` or `qwen3-vl-32-fec7xzpvec`. The field must strictly use lower camel case.
   * - **Streaming and multimodality**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses, which end with a `complete` or `error` event. `data.messages[].content` supports plain text or image-text content blocks, such as HTTPS URLs or Base64-encoded images.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when this parameter is set to `GATEWAY`. We recommend that you ensure the `communication.requestId` of each request is unique to facilitate troubleshooting.
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async medicalModelInferenceWithOptions(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalModelInferenceResponse> {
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalModelInference",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/directModel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MedicalModelInferenceResponse>(await this.callApi(params, req, runtime), new $_model.MedicalModelInferenceResponse({}));
  }

  /**
   * Performs inference by using a specified medical model.
   * 
   * @remarks
   * ## Request description
   * - This operation directly invokes the Qwen Health medical large language model for text or image-text inference. It uses Alibaba Cloud OpenAPI authentication. Both requests and responses use the JSON format.
   * - Before you call this operation, you must activate the Qwen Health service by using `QwenB2BMed / OpenService`.
   * ## Key parameter guidelines
   * - **Model selection**: `params.modelName` is required. Specify an authorized exact model name, such as `med_qwen4-vl-125` or `qwen3-vl-32-fec7xzpvec`. The field must strictly use lower camel case.
   * - **Streaming and multimodality**: Set `params.responseStreaming` to `true` to enable Server-Sent Events (SSE) streaming responses, which end with a `complete` or `error` event. `data.messages[].content` supports plain text or image-text content blocks, such as HTTPS URLs or Base64-encoded images.
   * - **Session and identity**: Specify the business application ID in `communication.appId`. `communication.historyOwner` supports `CLIENT` or `GATEWAY`. The Qwen service stores historical session information only when this parameter is set to `GATEWAY`. We recommend that you ensure the `communication.requestId` of each request is unique to facilitate troubleshooting.
   * 
   * @param request - MedicalModelInferenceRequest
   * @returns MedicalModelInferenceResponse
   */
  async medicalModelInference(request: $_model.MedicalModelInferenceRequest): Promise<$_model.MedicalModelInferenceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.medicalModelInferenceWithOptions(request, headers, runtime);
  }

  /**
   * Submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Usage notes
   * - This operation submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * - Only Alibaba Cloud OpenAPI authentication (`qwenb2bmed:OpenService`) is required. This operation can be called by an Alibaba Cloud account or a RAM user (**STS temporary roles are not supported**). No additional business credentials are required.
   * - Send an HTTPS POST request with an empty body (or only an empty JSON object `{}`). No business parameters are required. **Calling this operation submits the activation request**.
   * - A return value of `OPENING` indicates that the request is accepted. `ACTIVE` or `ALREADY_OPENED` indicates that the service is activated.
   * ## Common business errors
   * - `400 INVALID_REQUEST`: Keep the request body empty or set it to `{}`. Do not pass extra fields.
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`: Use an Alibaba Cloud account or an authorized RAM user. Do not use an STS temporary role.
   * - `409 NANTIANMEN_ACCOUNT_ALREADY_BOUND` / `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT`: An ownership conflict exists for the current account or order. Provide the request ID and contact support.
   * 
   * @param request - OpenServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenServiceResponse
   */
  async openServiceWithOptions(request: $_model.OpenServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenService",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medical/openService`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenServiceResponse({}));
  }

  /**
   * Submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Usage notes
   * - This operation submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * - Only Alibaba Cloud OpenAPI authentication (`qwenb2bmed:OpenService`) is required. This operation can be called by an Alibaba Cloud account or a RAM user (**STS temporary roles are not supported**). No additional business credentials are required.
   * - Send an HTTPS POST request with an empty body (or only an empty JSON object `{}`). No business parameters are required. **Calling this operation submits the activation request**.
   * - A return value of `OPENING` indicates that the request is accepted. `ACTIVE` or `ALREADY_OPENED` indicates that the service is activated.
   * ## Common business errors
   * - `400 INVALID_REQUEST`: Keep the request body empty or set it to `{}`. Do not pass extra fields.
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`: Use an Alibaba Cloud account or an authorized RAM user. Do not use an STS temporary role.
   * - `409 NANTIANMEN_ACCOUNT_ALREADY_BOUND` / `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT`: An ownership conflict exists for the current account or order. Provide the request ID and contact support.
   * 
   * @param request - OpenServiceRequest
   * @returns OpenServiceResponse
   */
  async openService(request: $_model.OpenServiceRequest): Promise<$_model.OpenServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openServiceWithOptions(request, headers, runtime);
  }

}
