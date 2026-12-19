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
   * 发送文本或多模态消息进行联网对话，支持深度思考、会话历史管理以及完整 JSON 响应和 SSE 流式响应。具体 Agent 及媒体能力以已开通范围为准。
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于发起联网 Agent 文本或多模态（图片/文件，视开通套餐而定）多轮对话，使用阿里云 OpenAPI 鉴权，请求与响应默认采用 JSON 格式。
   * - 需先调用 `OpenService` 开通服务；具体可用能力（深度思考、图文输入、语音播报、直达 Agent 等）以当前生效套餐为准。
   * ## 流式与关键能力
   * - **流式输出（SSE）**：请求头传入 `Accept: text/event-stream` 并将 `params.responseStreaming` 设为 `true`，服务端按事件流推送增量内容，以 `complete` 或 `error` 事件结束。
   * - **会话历史**：`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`。仅当设置为 `GATEWAY` 时，千问服务才会按 `sessionId` 存储历史会话信息；设为 `CLIENT` 时服务端不存储历史会话，需由客户端自行传入多轮 `messages`。
   * - **扩展参数**：`params.deepthink` 控制深度思考，`params.outputAudio` 控制语音播报输出，`params.directAgent` 可指定已授权的直达 Agent（如 `study_qa`）。
   * - 建议保证每次请求的 `communication.requestId` 唯一，便于问题排查与对账。
   * 
   * @param request - ChatRequest
   * @param headers - ChatHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async *chatWithSSE(request: $_model.ChatRequest, headers: $_model.ChatHeaders, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.ChatResponse, any, unknown> {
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

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.accept)) {
      realHeaders["Accept"] = String(headers.accept);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-12-18",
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
   * 发送文本或多模态消息进行联网对话，支持深度思考、会话历史管理以及完整 JSON 响应和 SSE 流式响应。具体 Agent 及媒体能力以已开通范围为准。
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于发起联网 Agent 文本或多模态（图片/文件，视开通套餐而定）多轮对话，使用阿里云 OpenAPI 鉴权，请求与响应默认采用 JSON 格式。
   * - 需先调用 `OpenService` 开通服务；具体可用能力（深度思考、图文输入、语音播报、直达 Agent 等）以当前生效套餐为准。
   * ## 流式与关键能力
   * - **流式输出（SSE）**：请求头传入 `Accept: text/event-stream` 并将 `params.responseStreaming` 设为 `true`，服务端按事件流推送增量内容，以 `complete` 或 `error` 事件结束。
   * - **会话历史**：`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`。仅当设置为 `GATEWAY` 时，千问服务才会按 `sessionId` 存储历史会话信息；设为 `CLIENT` 时服务端不存储历史会话，需由客户端自行传入多轮 `messages`。
   * - **扩展参数**：`params.deepthink` 控制深度思考，`params.outputAudio` 控制语音播报输出，`params.directAgent` 可指定已授权的直达 Agent（如 `study_qa`）。
   * - 建议保证每次请求的 `communication.requestId` 唯一，便于问题排查与对账。
   * 
   * @param request - ChatRequest
   * @param headers - ChatHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChatResponse
   */
  async chatWithOptions(request: $_model.ChatRequest, headers: $_model.ChatHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ChatResponse> {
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

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.accept)) {
      realHeaders["Accept"] = String(headers.accept);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-12-18",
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
   * 发送文本或多模态消息进行联网对话，支持深度思考、会话历史管理以及完整 JSON 响应和 SSE 流式响应。具体 Agent 及媒体能力以已开通范围为准。
   * 
   * @remarks
   * ## 请求说明
   * - 本接口用于发起联网 Agent 文本或多模态（图片/文件，视开通套餐而定）多轮对话，使用阿里云 OpenAPI 鉴权，请求与响应默认采用 JSON 格式。
   * - 需先调用 `OpenService` 开通服务；具体可用能力（深度思考、图文输入、语音播报、直达 Agent 等）以当前生效套餐为准。
   * ## 流式与关键能力
   * - **流式输出（SSE）**：请求头传入 `Accept: text/event-stream` 并将 `params.responseStreaming` 设为 `true`，服务端按事件流推送增量内容，以 `complete` 或 `error` 事件结束。
   * - **会话历史**：`communication.historyOwner` 支持 `CLIENT` 或 `GATEWAY`。仅当设置为 `GATEWAY` 时，千问服务才会按 `sessionId` 存储历史会话信息；设为 `CLIENT` 时服务端不存储历史会话，需由客户端自行传入多轮 `messages`。
   * - **扩展参数**：`params.deepthink` 控制深度思考，`params.outputAudio` 控制语音播报输出，`params.directAgent` 可指定已授权的直达 Agent（如 `study_qa`）。
   * - 建议保证每次请求的 `communication.requestId` 唯一，便于问题排查与对账。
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
   * 查询、升级或降级联网 Agent 的版本权益。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于查询联网 Agent 当前开通状态与生效版本，或在 `BASIC`（基础版）、`FLAGSHIP`（旗舰版）、`PROFESSIONAL`（专业版）之间升降配。
   * - 使用阿里云 OpenAPI 鉴权，需具备 `qwenb2bchat:ManageAgentEntitlements` 权限，请求与响应均采用 JSON 格式。
   * ## 请求与状态要点
   * - 查询权益：`action` 传 `QUERY`（无需传 `edition` 和 `operationId`）。
   * - 升级 / 降级：`action` 传 `UPGRADE` 或 `DOWNGRADE`，并同时传入目标 `edition` 及幂等号 `operationId`（1–64 位字母、数字、`.`、`_`、`-`）。
   * - 当返回 `status` 为 `ACTIVE` 且 `effective` 为 `true` 时，表示对应套餐权益已生效。
   * 
   * @param request - ManageAgentEntitlementsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ManageAgentEntitlementsResponse
   */
  async manageAgentEntitlementsWithOptions(request: $_model.ManageAgentEntitlementsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ManageAgentEntitlementsResponse> {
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ManageAgentEntitlements",
      version: "2026-12-18",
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
   * 查询、升级或降级联网 Agent 的版本权益。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于查询联网 Agent 当前开通状态与生效版本，或在 `BASIC`（基础版）、`FLAGSHIP`（旗舰版）、`PROFESSIONAL`（专业版）之间升降配。
   * - 使用阿里云 OpenAPI 鉴权，需具备 `qwenb2bchat:ManageAgentEntitlements` 权限，请求与响应均采用 JSON 格式。
   * ## 请求与状态要点
   * - 查询权益：`action` 传 `QUERY`（无需传 `edition` 和 `operationId`）。
   * - 升级 / 降级：`action` 传 `UPGRADE` 或 `DOWNGRADE`，并同时传入目标 `edition` 及幂等号 `operationId`（1–64 位字母、数字、`.`、`_`、`-`）。
   * - 当返回 `status` 为 `ACTIVE` 且 `effective` 为 `true` 时，表示对应套餐权益已生效。
   * 
   * @param request - ManageAgentEntitlementsRequest
   * @returns ManageAgentEntitlementsResponse
   */
  async manageAgentEntitlements(request: $_model.ManageAgentEntitlementsRequest): Promise<$_model.ManageAgentEntitlementsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.manageAgentEntitlementsWithOptions(request, headers, runtime);
  }

  /**
   * 为当前阿里云主账号申请首次开通联网 Agent 服务。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于为当前阿里云主账号申请首次开通联网 Agent 服务，开通后可使用基础版（`BASIC`）。
   * - 仅需使用阿里云 OpenAPI 鉴权（`qwenb2bchat:OpenService`），支持阿里云主账号或 RAM 用户调用，无需额外业务凭据。
   * - 发送空正文的 HTTPS POST 请求（或仅传空 JSON 对象 `{}`），无需传入业务参数；**调用即提交开通申请**。
   * - 返回 `OPENING` 表示已受理，请调用 `ManageAgentEntitlements` 查询生效进度；返回 `ALREADY_OPENED` 表示已完成开通。
   * ## 常见业务错误
   * - `400 INVALID_REQUEST`：请保持请求正文留空或 `{}`，勿传多余字段。
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`：请核对调用账号身份与 `qwenb2bchat:OpenService` RAM 权限。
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
   * 为当前阿里云主账号申请首次开通联网 Agent 服务。
   * 
   * @remarks
   * ## 使用说明
   * - 本接口用于为当前阿里云主账号申请首次开通联网 Agent 服务，开通后可使用基础版（`BASIC`）。
   * - 仅需使用阿里云 OpenAPI 鉴权（`qwenb2bchat:OpenService`），支持阿里云主账号或 RAM 用户调用，无需额外业务凭据。
   * - 发送空正文的 HTTPS POST 请求（或仅传空 JSON 对象 `{}`），无需传入业务参数；**调用即提交开通申请**。
   * - 返回 `OPENING` 表示已受理，请调用 `ManageAgentEntitlements` 查询生效进度；返回 `ALREADY_OPENED` 表示已完成开通。
   * ## 常见业务错误
   * - `400 INVALID_REQUEST`：请保持请求正文留空或 `{}`，勿传多余字段。
   * - `403 NANTIANMEN_ACCOUNT_UNVERIFIED`：请核对调用账号身份与 `qwenb2bchat:OpenService` RAM 权限。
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

  /**
   * 通过 WebSocket 上传语音并接收识别文字、Agent 回复及合成音频，支持图文辅助输入、识别上下文和会话历史。接口说明包含完整握手、控制帧、音频帧、返回事件与错误处理协议。
   * 
   * @remarks
   * > **接入前必读**
   * > 1. 本接口基于 **WebSocket** 协议（`wss://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/voice`），请在服务端使用支持自定义握手请求头的 WebSocket 客户端接入。OpenAPI 在线调试、普通 HTTP SDK 和浏览器原生 WebSocket 无法完成握手。
   * > 2. 首次使用前，请先调用 `OpenService` 开通服务，并通过 `ManageAgentEntitlements` 确认已开通支持实时语音的套餐（`FLAGSHIP` 或 `PROFESSIONAL` 且 `effective=true`）。
   * > 3. 每条 WebSocket 连接仅处理**一轮**语音交互；下一轮需重新建立连接并重新签名，复用 `communication.sessionId` 即可多轮续聊。
   * ## 1. 接口基本信息
   * | 项目 | 说明 |
   * | :--- | :--- |
   * | 连接地址 | `wss://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/voice` |
   * | 协议与方法 | `GET /v1/api/voice`（HTTP Upgrade 至 WebSocket，握手成功返回 `101 Switching Protocols`） |
   * | API 名称 / 版本 | `StreamVoice` / `2026-12-18` |
   * | RAM Action | `qwenb2bchat:StreamVoice` |
   * | 上行帧类型 | UTF-8 JSON 文本控制帧（`run-task` / `finish-audio` / `cancel-task`）+ 二进制音频帧 |
   * | 下行帧类型 | UTF-8 JSON 事件帧（`VoiceEvent`）+ 二进制 TTS 合成音频帧 |
   * | 能力边界 | 依次完成最终 ASR 识别、Agent 回答/卡片/过程消息、按句 TTS 合成；不支持 ASR 中间结果（partial）、全双工打断、单连接多轮或断线续传 |
   * ---
   * ## 2. 握手请求头与鉴权
   * 握手阶段使用阿里云 OpenAPI **ACS3-HMAC-SHA256** 签名（无需业务网关签名），HTTP Body 为空字节串。
   * | 请求头 | 类型 | 必填 | 说明 |
   * | :--- | :--- | :---: | :--- |
   * | `Authorization` | string | 是 | 阿里云 POP ACS3 签名（`ACS3-HMAC-SHA256 Credential=...,SignedHeaders=...,Signature=...`） |
   * | `x-acs-action` | string | 是 | 固定填 `StreamVoice` |
   * | `x-acs-version` | string | 是 | 固定填 `2026-12-18` |
   * | `x-acs-date` | string | 是 | UTC ISO 8601 时间，精确到秒，如 `2026-12-18T08:00:00Z` |
   * | `x-acs-signature-nonce` | string | 是 | 每次握手唯一随机串（UUID 或随机十六进制串） |
   * | `x-acs-content-sha256` | string | 是 | 空正文 SHA-256 摘要：`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
   * | `x-acs-security-token` | string | 否 | 使用 STS 临时凭据时必填，需参与签名 |
   * ---
   * ## 3. 上行帧协议（客户端 → 服务端）
   * 一轮交互的标准上行顺序为：**① 发送 `run-task` 文本帧 → ② 收到 `task-started` 后持续发送二进制音频帧 → ③ 发送 `finish-audio` 文本帧**（如需中途取消可发送 `cancel-task`）。
   * ### 3.1 `run-task`：开启一轮任务
   * 握手成功后 **10 秒内**发送，每条连接仅允许发送一次。
   * | 字段 | 类型 | 必填 | 默认值 | 说明 |
   * | :--- | :--- | :---: | :---: | :--- |
   * | `header.action` | string | 是 | — | 固定填 `"run-task"` |
   * | `communication.appId` | string | 是 | — | 已授权的业务应用 ID（1–128 字符） |
   * | `communication.sessionId` | string | 是 | — | 会话 ID（`[A-Za-z0-9._-]{1,128}`），多轮续聊时复用 |
   * | `communication.requestId` | string | 是 | — | 本轮业务请求 ID（`[A-Za-z0-9._-]{1,128}`，不可用 `gw-ingress-` 前缀） |
   * | `communication.historyOwner` | string | 是 | — | 会话历史托管方：`CLIENT` 或 `GATEWAY`。**仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储**；同一会话内不可切换 |
   * | `communication.userId` | string | 否 | 匿名 | 应用内用户 ID（最多 256 字符） |
   * | `params` | object | 否 | `{}` | 透传给 Agent 的业务参数（如已开通深度思考可传 `"deepthink": "true"`）；语音交互请勿传 `directAgent` |
   * | `data.messages` | array | 否 | `[]` | 本轮附加的图文 `user` 消息（仅限 1 条，支持 `text`、`image_url` 等内容块，支持 URL 或 Base64 Data URL）；历史消息不要放这里 |
   * | `payload.taskGroup` | string | 是 | — | 固定填 `"audio"` |
   * | `payload.task` | string | 是 | — | 固定填 `"voice"` |
   * | `payload.parameters.asr.format` | string | 是 | — | 输入二进制音频格式：`pcm`、`wav` 或 `opus` |
   * | `payload.parameters.asr.sampleRate` | integer | 是 | — | 输入音频采样率（Hz），如 `16000` 或 `8000`，须与实际音频一致 |
   * | `payload.parameters.asr.languageHints` | string[] | 否 | `[]` | 语言提示（最多 4 项），如 `["zh"]` |
   * | `payload.parameters.tts.voice` | string | 否 | 服务默认音色 | 已开通的音色标识 |
   * | `payload.parameters.tts.format` | string | 否 | `"mp3"` | 输出合成音频格式：`mp3` 或 `pcm` |
   * | `payload.parameters.tts.sampleRate` | integer | 否 | `22050` | 输出采样率（Hz）：`8000`/`16000`/`22050`/`24000`/`44100`/`48000` |
   * | `payload.parameters.tts.volume` | integer | 否 | `50` | 音量（`0`–`100`） |
   * | `payload.parameters.tts.rate` | number | 否 | `1.0` | 语速倍率（`0.5`–`2.0`） |
   * | `payload.input.context` | array | 否 | `[]` | ASR 识别上下文提示（人名、专业术语等），不作为 Agent 历史 |
   * | `payload.input.history` | array | 否 | `[]` | 仅 `historyOwner=CLIENT` 时可传，填入此前完整的 `user`/`assistant` 问答对（不含本轮）；`GATEWAY` 模式下请省略 |
   * **最小请求示例（`run-task`）**：
   * ```json
   * {
   *   "header": { "action": "run-task" },
   *   "communication": {
   *     "appId": "your-app",
   *     "sessionId": "session-001",
   *     "requestId": "voice-001",
   *     "historyOwner": "GATEWAY"
   *   },
   *   "payload": {
   *     "taskGroup": "audio",
   *     "task": "voice",
   *     "parameters": {
   *       "asr": { "format": "pcm", "sampleRate": 16000 },
   *       "tts": { "format": "mp3", "sampleRate": 22050 }
   *     }
   *   }
   * }
   * ```
   * ### 3.2 上传音频帧与结束/取消控制帧
   * - **音频上传（WebSocket Binary 帧）**：收到服务端 `task-started` 后，按约 100ms（16kHz 16-bit 单声道 PCM 约 3,200 字节）分片连续发送原始音频字节流（单帧不超过 64 KiB，速率不超过 50 帧/秒）。
   * - **结束音频输入（文本帧）**：音频发送完毕后发送（注意：发送后不要关闭连接，继续读取下行识别、回答与合成音频）：
   * ```json
   * { "header": { "action": "finish-audio" }, "payload": {} }
   * ```
   * - **主动取消本轮（文本帧）**：
   * ```json
   * { "header": { "action": "cancel-task" }, "payload": {} }
   * ```
   * ---
   * ## 4. 下行响应协议（服务端 → 客户端）
   * 服务端推送 **UTF-8 JSON 事件帧** 与 **二进制 TTS 音频帧**。每次出现 `tts / sentence-synthesis` 事件后，紧跟的一帧 WebSocket **Binary 帧** 即为该句的音频字节（按 `tts.format` 与 `tts.sampleRate` 解码播放）。
   * ### 4.1 事件字段说明
   * | 字段 | 类型 | 出现时机 | 说明 |
   * | :--- | :--- | :--- | :--- |
   * | `header.event` | string | 总是 | 事件类型：`task-started`、`result-generated`、`heartbeat`、`task-finished`、`task-failed`、`task-canceled` |
   * | `communication.requestId` | string | 已知合法请求号时 | 与本轮 `run-task` 中的 `requestId` 一致 |
   * | `payload.stage` | string | `task-started` / `task-failed` / `task-canceled` | 当前/终止阶段：`request`、`asr`、`agent` 或 `tts` |
   * | `payload.status` | string | `task-canceled` | 固定为 `"CANCELED"` |
   * | `payload.retryable` | boolean | `task-failed` | 是否可新建连接重试（为 `true` 时也需重连并重新签名，不支持原任务续传） |
   * | `payload.output.stage` | string | `result-generated` | 输出所属阶段：`asr`、`agent` 或 `tts` |
   * | `payload.output.type` | string | `agent` / `tts` | `agent`：`response`（完整响应，推荐）或 `progress`（过程状态栏）；`tts`：`sentence-begin`、`sentence-synthesis`、`sentence-end` |
   * | `payload.output.text` | string | `asr` 终稿 / `agent` 兼容终稿 | 最终语音识别文本或完整回答文本 |
   * | `payload.output.delta` | string | `agent` 兼容增量 | 回答文字增量片段（如已消费 `type=response`，勿重复拼接） |
   * | `payload.output.response` | object | `agent` (`type=response`) | 与 `Chat` 接口结构一致的业务响应对象（含 `data.messages` 等） |
   * | `payload.output.sentence` | object | `tts` | 句子信息：`index`（句子序号），`sentence-begin` 时含该句 `text` |
   * | `error` | object | `task-failed` | 错误详情，含 `code`、`message`、`requestId` |
   * ### 4.2 典型下行事件示例
   * ```json
   * // 1. 任务已受理（收到后开始上传二进制音频）
   * {"header":{"event":"task-started"},"communication":{"requestId":"voice-001"},"payload":{"stage":"asr"}}
   * // 2. ASR 最终识别结果
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"asr","text":"杭州今天天气怎么样？","final":true}}}
   * // 3. Agent 回答响应（推荐消费 type=response）
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"agent","type":"response","event":"message","response":{"communication":{"requestId":"voice-001","sessionId":"session-001","appId":"your-app","responseId":1},"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"杭州今天多云，气温 18°C。"}]}}}}}
   * // 4. TTS 句首 → 合成头（紧跟一帧 Binary 音频）→ 句末
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-begin","sentence":{"index":0,"text":"杭州今天多云，气温 18°C。"}}}}
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-synthesis","sentence":{"index":0}}}}
   * // [紧跟一帧 WebSocket Binary 音频数据]
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-end","sentence":{"index":0}}}}
   * // 5. 整轮完成（随后服务端关闭连接）
   * {"header":{"event":"task-finished"},"communication":{"requestId":"voice-001"},"payload":{}}
   * // 6. 整轮失败
   * {"header":{"event":"task-failed"},"communication":{"requestId":"voice-001"},"payload":{"stage":"asr","retryable":false},"error":{"code":"INVALID_REQUEST_ERROR","message":"未识别到有效语音","requestId":"voice-001"}}
   * ```
   * ---
   * ## 5. 错误码与连接约束
   * ### 5.1 常见错误码（`task-failed`）
   * | `error.code` | 常见原因 | 处理建议 |
   * | :--- | :--- | :--- |
   * | `AUTHENTICATION_ERROR` | 身份校验失败 | 核对阿里云 AK/SK 或 STS 凭据及签名后重连 |
   * | `INVALID_REQUEST_ERROR` | 参数/帧顺序错误、音频超限或超时、未识别到有效语音、内容审核拒绝 | 按 `payload.stage` 与 `error.message` 检查入参和音频数据 |
   * | `PERMISSION_ERROR` | 未开通服务、未升级支持语音的套餐或无应用权限 | 检查 `OpenService` 及 `ManageAgentEntitlements` 权益状态 |
   * | `QUOTA_EXCEED_ERROR` | 并发、速率或配额超限 | 降低并发速率并检查配额 |
   * | `SERVER_ERROR` | ASR/Agent/TTS 处理异常 | 记录 `requestId` 与 `payload.stage`，按 `retryable` 决定是否重连重试 |
   * > 握手阶段若未返回 `101`（如 `401`/`403`/`429`/`5xx`），请检查 HTTP 响应中的错误码与 `x-acs-request-id`。
   * ### 5.2 超时与限额默认值
   * | 约束项 | 默认规则 |
   * | :--- | :--- |
   * | 握手后等待 `run-task` / `task-started` 后等待首帧音频 / 音频帧间隔 / 末帧至 `finish-audio` | 各 10 秒 |
   * | 单帧上行音频大小 / 速率 | 最大 64 KiB / 最高 50 帧/秒 |
   * | 单轮累计上行音频大小 | 默认最大 2.4 MB（且受约 75 秒估算字节上限限制） |
   * | 单连接最长存活时间 | 默认 300 秒 |
   * | 空闲心跳 | 约每 10 秒下发 `heartbeat` 文本帧（无需回复）；原生 WebSocket Ping 约每 20 秒（由客户端库自动回复 Pong） |
   * 
   * @param request - StreamVoiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamVoiceResponse
   */
  async streamVoiceWithOptions(request: $_model.StreamVoiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StreamVoiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamVoice",
      version: "2026-12-18",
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
   * 通过 WebSocket 上传语音并接收识别文字、Agent 回复及合成音频，支持图文辅助输入、识别上下文和会话历史。接口说明包含完整握手、控制帧、音频帧、返回事件与错误处理协议。
   * 
   * @remarks
   * > **接入前必读**
   * > 1. 本接口基于 **WebSocket** 协议（`wss://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/voice`），请在服务端使用支持自定义握手请求头的 WebSocket 客户端接入。OpenAPI 在线调试、普通 HTTP SDK 和浏览器原生 WebSocket 无法完成握手。
   * > 2. 首次使用前，请先调用 `OpenService` 开通服务，并通过 `ManageAgentEntitlements` 确认已开通支持实时语音的套餐（`FLAGSHIP` 或 `PROFESSIONAL` 且 `effective=true`）。
   * > 3. 每条 WebSocket 连接仅处理**一轮**语音交互；下一轮需重新建立连接并重新签名，复用 `communication.sessionId` 即可多轮续聊。
   * ## 1. 接口基本信息
   * | 项目 | 说明 |
   * | :--- | :--- |
   * | 连接地址 | `wss://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/voice` |
   * | 协议与方法 | `GET /v1/api/voice`（HTTP Upgrade 至 WebSocket，握手成功返回 `101 Switching Protocols`） |
   * | API 名称 / 版本 | `StreamVoice` / `2026-12-18` |
   * | RAM Action | `qwenb2bchat:StreamVoice` |
   * | 上行帧类型 | UTF-8 JSON 文本控制帧（`run-task` / `finish-audio` / `cancel-task`）+ 二进制音频帧 |
   * | 下行帧类型 | UTF-8 JSON 事件帧（`VoiceEvent`）+ 二进制 TTS 合成音频帧 |
   * | 能力边界 | 依次完成最终 ASR 识别、Agent 回答/卡片/过程消息、按句 TTS 合成；不支持 ASR 中间结果（partial）、全双工打断、单连接多轮或断线续传 |
   * ---
   * ## 2. 握手请求头与鉴权
   * 握手阶段使用阿里云 OpenAPI **ACS3-HMAC-SHA256** 签名（无需业务网关签名），HTTP Body 为空字节串。
   * | 请求头 | 类型 | 必填 | 说明 |
   * | :--- | :--- | :---: | :--- |
   * | `Authorization` | string | 是 | 阿里云 POP ACS3 签名（`ACS3-HMAC-SHA256 Credential=...,SignedHeaders=...,Signature=...`） |
   * | `x-acs-action` | string | 是 | 固定填 `StreamVoice` |
   * | `x-acs-version` | string | 是 | 固定填 `2026-12-18` |
   * | `x-acs-date` | string | 是 | UTC ISO 8601 时间，精确到秒，如 `2026-12-18T08:00:00Z` |
   * | `x-acs-signature-nonce` | string | 是 | 每次握手唯一随机串（UUID 或随机十六进制串） |
   * | `x-acs-content-sha256` | string | 是 | 空正文 SHA-256 摘要：`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
   * | `x-acs-security-token` | string | 否 | 使用 STS 临时凭据时必填，需参与签名 |
   * ---
   * ## 3. 上行帧协议（客户端 → 服务端）
   * 一轮交互的标准上行顺序为：**① 发送 `run-task` 文本帧 → ② 收到 `task-started` 后持续发送二进制音频帧 → ③ 发送 `finish-audio` 文本帧**（如需中途取消可发送 `cancel-task`）。
   * ### 3.1 `run-task`：开启一轮任务
   * 握手成功后 **10 秒内**发送，每条连接仅允许发送一次。
   * | 字段 | 类型 | 必填 | 默认值 | 说明 |
   * | :--- | :--- | :---: | :---: | :--- |
   * | `header.action` | string | 是 | — | 固定填 `"run-task"` |
   * | `communication.appId` | string | 是 | — | 已授权的业务应用 ID（1–128 字符） |
   * | `communication.sessionId` | string | 是 | — | 会话 ID（`[A-Za-z0-9._-]{1,128}`），多轮续聊时复用 |
   * | `communication.requestId` | string | 是 | — | 本轮业务请求 ID（`[A-Za-z0-9._-]{1,128}`，不可用 `gw-ingress-` 前缀） |
   * | `communication.historyOwner` | string | 是 | — | 会话历史托管方：`CLIENT` 或 `GATEWAY`。**仅当设置为 `GATEWAY` 时，千问服务才会存储历史会话信息，否则不存储**；同一会话内不可切换 |
   * | `communication.userId` | string | 否 | 匿名 | 应用内用户 ID（最多 256 字符） |
   * | `params` | object | 否 | `{}` | 透传给 Agent 的业务参数（如已开通深度思考可传 `"deepthink": "true"`）；语音交互请勿传 `directAgent` |
   * | `data.messages` | array | 否 | `[]` | 本轮附加的图文 `user` 消息（仅限 1 条，支持 `text`、`image_url` 等内容块，支持 URL 或 Base64 Data URL）；历史消息不要放这里 |
   * | `payload.taskGroup` | string | 是 | — | 固定填 `"audio"` |
   * | `payload.task` | string | 是 | — | 固定填 `"voice"` |
   * | `payload.parameters.asr.format` | string | 是 | — | 输入二进制音频格式：`pcm`、`wav` 或 `opus` |
   * | `payload.parameters.asr.sampleRate` | integer | 是 | — | 输入音频采样率（Hz），如 `16000` 或 `8000`，须与实际音频一致 |
   * | `payload.parameters.asr.languageHints` | string[] | 否 | `[]` | 语言提示（最多 4 项），如 `["zh"]` |
   * | `payload.parameters.tts.voice` | string | 否 | 服务默认音色 | 已开通的音色标识 |
   * | `payload.parameters.tts.format` | string | 否 | `"mp3"` | 输出合成音频格式：`mp3` 或 `pcm` |
   * | `payload.parameters.tts.sampleRate` | integer | 否 | `22050` | 输出采样率（Hz）：`8000`/`16000`/`22050`/`24000`/`44100`/`48000` |
   * | `payload.parameters.tts.volume` | integer | 否 | `50` | 音量（`0`–`100`） |
   * | `payload.parameters.tts.rate` | number | 否 | `1.0` | 语速倍率（`0.5`–`2.0`） |
   * | `payload.input.context` | array | 否 | `[]` | ASR 识别上下文提示（人名、专业术语等），不作为 Agent 历史 |
   * | `payload.input.history` | array | 否 | `[]` | 仅 `historyOwner=CLIENT` 时可传，填入此前完整的 `user`/`assistant` 问答对（不含本轮）；`GATEWAY` 模式下请省略 |
   * **最小请求示例（`run-task`）**：
   * ```json
   * {
   *   "header": { "action": "run-task" },
   *   "communication": {
   *     "appId": "your-app",
   *     "sessionId": "session-001",
   *     "requestId": "voice-001",
   *     "historyOwner": "GATEWAY"
   *   },
   *   "payload": {
   *     "taskGroup": "audio",
   *     "task": "voice",
   *     "parameters": {
   *       "asr": { "format": "pcm", "sampleRate": 16000 },
   *       "tts": { "format": "mp3", "sampleRate": 22050 }
   *     }
   *   }
   * }
   * ```
   * ### 3.2 上传音频帧与结束/取消控制帧
   * - **音频上传（WebSocket Binary 帧）**：收到服务端 `task-started` 后，按约 100ms（16kHz 16-bit 单声道 PCM 约 3,200 字节）分片连续发送原始音频字节流（单帧不超过 64 KiB，速率不超过 50 帧/秒）。
   * - **结束音频输入（文本帧）**：音频发送完毕后发送（注意：发送后不要关闭连接，继续读取下行识别、回答与合成音频）：
   * ```json
   * { "header": { "action": "finish-audio" }, "payload": {} }
   * ```
   * - **主动取消本轮（文本帧）**：
   * ```json
   * { "header": { "action": "cancel-task" }, "payload": {} }
   * ```
   * ---
   * ## 4. 下行响应协议（服务端 → 客户端）
   * 服务端推送 **UTF-8 JSON 事件帧** 与 **二进制 TTS 音频帧**。每次出现 `tts / sentence-synthesis` 事件后，紧跟的一帧 WebSocket **Binary 帧** 即为该句的音频字节（按 `tts.format` 与 `tts.sampleRate` 解码播放）。
   * ### 4.1 事件字段说明
   * | 字段 | 类型 | 出现时机 | 说明 |
   * | :--- | :--- | :--- | :--- |
   * | `header.event` | string | 总是 | 事件类型：`task-started`、`result-generated`、`heartbeat`、`task-finished`、`task-failed`、`task-canceled` |
   * | `communication.requestId` | string | 已知合法请求号时 | 与本轮 `run-task` 中的 `requestId` 一致 |
   * | `payload.stage` | string | `task-started` / `task-failed` / `task-canceled` | 当前/终止阶段：`request`、`asr`、`agent` 或 `tts` |
   * | `payload.status` | string | `task-canceled` | 固定为 `"CANCELED"` |
   * | `payload.retryable` | boolean | `task-failed` | 是否可新建连接重试（为 `true` 时也需重连并重新签名，不支持原任务续传） |
   * | `payload.output.stage` | string | `result-generated` | 输出所属阶段：`asr`、`agent` 或 `tts` |
   * | `payload.output.type` | string | `agent` / `tts` | `agent`：`response`（完整响应，推荐）或 `progress`（过程状态栏）；`tts`：`sentence-begin`、`sentence-synthesis`、`sentence-end` |
   * | `payload.output.text` | string | `asr` 终稿 / `agent` 兼容终稿 | 最终语音识别文本或完整回答文本 |
   * | `payload.output.delta` | string | `agent` 兼容增量 | 回答文字增量片段（如已消费 `type=response`，勿重复拼接） |
   * | `payload.output.response` | object | `agent` (`type=response`) | 与 `Chat` 接口结构一致的业务响应对象（含 `data.messages` 等） |
   * | `payload.output.sentence` | object | `tts` | 句子信息：`index`（句子序号），`sentence-begin` 时含该句 `text` |
   * | `error` | object | `task-failed` | 错误详情，含 `code`、`message`、`requestId` |
   * ### 4.2 典型下行事件示例
   * ```json
   * // 1. 任务已受理（收到后开始上传二进制音频）
   * {"header":{"event":"task-started"},"communication":{"requestId":"voice-001"},"payload":{"stage":"asr"}}
   * // 2. ASR 最终识别结果
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"asr","text":"杭州今天天气怎么样？","final":true}}}
   * // 3. Agent 回答响应（推荐消费 type=response）
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"agent","type":"response","event":"message","response":{"communication":{"requestId":"voice-001","sessionId":"session-001","appId":"your-app","responseId":1},"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"杭州今天多云，气温 18°C。"}]}}}}}
   * // 4. TTS 句首 → 合成头（紧跟一帧 Binary 音频）→ 句末
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-begin","sentence":{"index":0,"text":"杭州今天多云，气温 18°C。"}}}}
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-synthesis","sentence":{"index":0}}}}
   * // [紧跟一帧 WebSocket Binary 音频数据]
   * {"header":{"event":"result-generated"},"communication":{"requestId":"voice-001"},"payload":{"output":{"stage":"tts","type":"sentence-end","sentence":{"index":0}}}}
   * // 5. 整轮完成（随后服务端关闭连接）
   * {"header":{"event":"task-finished"},"communication":{"requestId":"voice-001"},"payload":{}}
   * // 6. 整轮失败
   * {"header":{"event":"task-failed"},"communication":{"requestId":"voice-001"},"payload":{"stage":"asr","retryable":false},"error":{"code":"INVALID_REQUEST_ERROR","message":"未识别到有效语音","requestId":"voice-001"}}
   * ```
   * ---
   * ## 5. 错误码与连接约束
   * ### 5.1 常见错误码（`task-failed`）
   * | `error.code` | 常见原因 | 处理建议 |
   * | :--- | :--- | :--- |
   * | `AUTHENTICATION_ERROR` | 身份校验失败 | 核对阿里云 AK/SK 或 STS 凭据及签名后重连 |
   * | `INVALID_REQUEST_ERROR` | 参数/帧顺序错误、音频超限或超时、未识别到有效语音、内容审核拒绝 | 按 `payload.stage` 与 `error.message` 检查入参和音频数据 |
   * | `PERMISSION_ERROR` | 未开通服务、未升级支持语音的套餐或无应用权限 | 检查 `OpenService` 及 `ManageAgentEntitlements` 权益状态 |
   * | `QUOTA_EXCEED_ERROR` | 并发、速率或配额超限 | 降低并发速率并检查配额 |
   * | `SERVER_ERROR` | ASR/Agent/TTS 处理异常 | 记录 `requestId` 与 `payload.stage`，按 `retryable` 决定是否重连重试 |
   * > 握手阶段若未返回 `101`（如 `401`/`403`/`429`/`5xx`），请检查 HTTP 响应中的错误码与 `x-acs-request-id`。
   * ### 5.2 超时与限额默认值
   * | 约束项 | 默认规则 |
   * | :--- | :--- |
   * | 握手后等待 `run-task` / `task-started` 后等待首帧音频 / 音频帧间隔 / 末帧至 `finish-audio` | 各 10 秒 |
   * | 单帧上行音频大小 / 速率 | 最大 64 KiB / 最高 50 帧/秒 |
   * | 单轮累计上行音频大小 | 默认最大 2.4 MB（且受约 75 秒估算字节上限限制） |
   * | 单连接最长存活时间 | 默认 300 秒 |
   * | 空闲心跳 | 约每 10 秒下发 `heartbeat` 文本帧（无需回复）；原生 WebSocket Ping 约每 20 秒（由客户端库自动回复 Pong） |
   * 
   * @param request - StreamVoiceRequest
   * @returns StreamVoiceResponse
   */
  async streamVoice(request: $_model.StreamVoiceRequest): Promise<$_model.StreamVoiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.streamVoiceWithOptions(request, headers, runtime);
  }

}
