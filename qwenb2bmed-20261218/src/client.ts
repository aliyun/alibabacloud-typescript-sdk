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
   * 向千问医疗 Agent 提问并获取回答
   * 
   * @remarks
   * ## 请求说明
   * - 本接口面向千问健康 Agent，支持医疗健康问答及体检报告解读，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **直达医疗 Agent**：`params.directAgent` 必填，支持 `med_qa`（医疗问答）以及已授权账号下的 `medical_report`（体检报告解读，支持图片/PDF 输入）。
   * - **流式与深度思考**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`params.deepthink` 控制深度思考。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async *medicalAgentChatWithSSE(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalAgentChatResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.appScene)) {
      body["appScene"] = request.appScene;
    }

    if (!$dara.isNull(request.historyOwner)) {
      body["historyOwner"] = request.historyOwner;
    }

    if (!$dara.isNull(request.requestId)) {
      body["requestId"] = request.requestId;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userInfo)) {
      body["userInfo"] = request.userInfo;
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
   * 向千问医疗 Agent 提问并获取回答
   * 
   * @remarks
   * ## 请求说明
   * - 本接口面向千问健康 Agent，支持医疗健康问答及体检报告解读，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **直达医疗 Agent**：`params.directAgent` 必填，支持 `med_qa`（医疗问答）以及已授权账号下的 `medical_report`（体检报告解读，支持图片/PDF 输入）。
   * - **流式与深度思考**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`params.deepthink` 控制深度思考。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async medicalAgentChatWithOptions(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalAgentChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.appScene)) {
      body["appScene"] = request.appScene;
    }

    if (!$dara.isNull(request.historyOwner)) {
      body["historyOwner"] = request.historyOwner;
    }

    if (!$dara.isNull(request.requestId)) {
      body["requestId"] = request.requestId;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userInfo)) {
      body["userInfo"] = request.userInfo;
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
   * 向千问医疗 Agent 提问并获取回答
   * 
   * @remarks
   * ## 请求说明
   * - 本接口面向千问健康 Agent，支持医疗健康问答及体检报告解读，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **直达医疗 Agent**：`params.directAgent` 必填，支持 `med_qa`（医疗问答）以及已授权账号下的 `medical_report`（体检报告解读，支持图片/PDF 输入）。
   * - **流式与深度思考**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`params.deepthink` 控制深度思考。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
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
   * 指定医疗模型进行推理
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于直接调用千问健康医疗大模型进行文本或图文推理，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **模型选择**：`params.modelName` 必填，请传入已授权的精确模型名（例如 `med_qwen4-vl-125`、`qwen3-vl-32-fec7xzpvec`），字段需严格使用小驼峰命名。
   * - **流式与多模态**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`data.messages[].content` 支持纯文本或图文内容块（HTTPS URL / Base64 图片）。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async *medicalModelInferenceWithSSE(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalModelInferenceResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.appScene)) {
      body["appScene"] = request.appScene;
    }

    if (!$dara.isNull(request.historyOwner)) {
      body["historyOwner"] = request.historyOwner;
    }

    if (!$dara.isNull(request.requestId)) {
      body["requestId"] = request.requestId;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userInfo)) {
      body["userInfo"] = request.userInfo;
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
   * 指定医疗模型进行推理
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于直接调用千问健康医疗大模型进行文本或图文推理，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **模型选择**：`params.modelName` 必填，请传入已授权的精确模型名（例如 `med_qwen4-vl-125`、`qwen3-vl-32-fec7xzpvec`），字段需严格使用小驼峰命名。
   * - **流式与多模态**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`data.messages[].content` 支持纯文本或图文内容块（HTTPS URL / Base64 图片）。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async medicalModelInferenceWithOptions(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalModelInferenceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.appScene)) {
      body["appScene"] = request.appScene;
    }

    if (!$dara.isNull(request.historyOwner)) {
      body["historyOwner"] = request.historyOwner;
    }

    if (!$dara.isNull(request.requestId)) {
      body["requestId"] = request.requestId;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userInfo)) {
      body["userInfo"] = request.userInfo;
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
   * 指定医疗模型进行推理
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于直接调用千问健康医疗大模型进行文本或图文推理，使用阿里云 OpenAPI 鉴权，请求与响应均采用 JSON 格式。
   * - 调用前需先通过 `QwenB2BMed / OpenService` 开通千问健康服务。
   * ## 关键参数要点
   * - **模型选择**：`params.modelName` 必填，请传入已授权的精确模型名（例如 `med_qwen4-vl-125`、`qwen3-vl-32-fec7xzpvec`），字段需严格使用小驼峰命名。
   * - **流式与多模态**：`params.responseStreaming` 设为 `true` 可开启 SSE 流式返回（以 `complete` / `error` 事件结束）；`data.messages[].content` 支持纯文本或图文内容块（HTTPS URL / Base64 图片）。
   * - **会话与身份**：`communication.appId` 请填写业务应用标识，`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`（仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储）；建议保证单次请求的 `communication.requestId` 唯一，便于排查。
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
   * 为当前阿里云主账号申请开通千问健康服务。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于为当前阿里云主账号申请开通千问健康服务。
   * - 仅需使用阿里云 OpenAPI 鉴权（`qwenb2bmed:OpenService`），支持阿里云主账号或 RAM 用户调用（**不支持 STS 临时角色**），无需额外业务凭据。
   * - 发送空正文的 HTTPS POST 请求（或仅传空 JSON 对象 `{}`），无需传入业务参数；**调用即提交开通申请**。
   * - 返回 `OPENING` 表示已受理，`ACTIVE` / `ALREADY_OPENED` 表示已开通。
   * ## 常见业务错误
   * - `400 INVALID_REQUEST`：请保持请求正文留空或 `{}`，勿传多余字段。
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`：请使用主账号或获授权 RAM 用户，勿使用 STS 临时角色。
   * - `409 NANTIANMEN_ACCOUNT_ALREADY_BOUND` / `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT`：当前账号或订单存在归属冲突，请提供请求号联系支持。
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
   * 为当前阿里云主账号申请开通千问健康服务。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于为当前阿里云主账号申请开通千问健康服务。
   * - 仅需使用阿里云 OpenAPI 鉴权（`qwenb2bmed:OpenService`），支持阿里云主账号或 RAM 用户调用（**不支持 STS 临时角色**），无需额外业务凭据。
   * - 发送空正文的 HTTPS POST 请求（或仅传空 JSON 对象 `{}`），无需传入业务参数；**调用即提交开通申请**。
   * - 返回 `OPENING` 表示已受理，`ACTIVE` / `ALREADY_OPENED` 表示已开通。
   * ## 常见业务错误
   * - `400 INVALID_REQUEST`：请保持请求正文留空或 `{}`，勿传多余字段。
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`：请使用主账号或获授权 RAM 用户，勿使用 STS 临时角色。
   * - `409 NANTIANMEN_ACCOUNT_ALREADY_BOUND` / `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT`：当前账号或订单存在归属冲突，请提供请求号联系支持。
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
