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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-12-15",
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Chat",
      version: "2026-12-15",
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
   * # ManageAgentEntitlements 管理联网 Agent 权益\n\n用于查询当前联网 Agent 服务的开通状态与生效版本，或对已生效的服务进行版本升级 / 降级。\n\n请先调用联网 Agent 的 `OpenService` 开通服务。本接口仅使用阿里云 OpenAPI 鉴权。使用阿里云 AccessKey 或 STS 临时凭据按 ACS3 协议签名，无需另行计算业务签名。\n\n## 1. 接口基本信息\n\n| 项目 | 内容 |\n| --- | --- |\n| 产品 / Action / Version | `QwenB2BChat` / `ManageAgentEntitlements` / `2026-12-15` |\n| 方法与路径 | `POST /v1/api/agent/entitlements`（HTTPS，UTF-8 JSON 正文，不带 query 参数） |\n| POP 服务域名（Endpoint） | `qwenb2bchat.cn-zhangjiakou.aliyuncs.com` |\n| 完整请求地址 | `https://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/agent/entitlements` |\n| RAM Action | `qwenb2bchat:ManageAgentEntitlements` |\n\n### 版本权益说明\n\n版本由低到高依次为：`BASIC`（基础版）→ `FLAGSHIP`（旗舰版）→ `PROFESSIONAL`（专业版）。升降级时可直接指定任意符合方向的目标版本（例如从 `BASIC` 直接升至 `PROFESSIONAL`）。\n\n| 版本代码 | 名称 | 核心能力范围 |\n| --- | --- | --- |\n| `BASIC` | 基础版 | 支持纯文本联网问答，可进行多轮对话。回答可包含 Markdown 列表和表格。 |\n| `FLAGSHIP` | 旗舰版 | 包含基础版全部能力，并支持图片输入和输出、深度思考及实时语音交互（`StreamVoice`）。 |\n| `PROFESSIONAL` | 专业版 | 包含旗舰版全部能力，并支持在对话中使用医疗问答和学习辅导能力。 |\n\n专业版用户可直接在 `Chat` 中提问，无需指定 Agent。若要指定学习 Agent（`study_qa`），须另获相应授权。若要指定医疗问答或解读体检报告，请开通千问健康并调用 `MedicalAgentChat`。\n\n## 2. 请求说明\n\n### 2.1 请求头\n\n- `Content-Type` 必填，固定为 `application/json`。使用阿里云 SDK 时，由 SDK 生成阿里云鉴权头。\n\n### 2.2 请求正文\n\n> **请求字段**　请按操作类型选择字段，多余字段或 `null` 会导致请求失败。\n> - `action: "QUERY"` 时，请求正文**只包含 `action`**（即 `{"action":"QUERY"}`），必须**省略** `edition` 和 `operationId`，不能传 `null` 或空串，否则返回 `400 INVALID_REQUEST`。\n> - `action: "UPGRADE"` 或 `"DOWNGRADE"` 时，必须同时传入 `action`、`edition`、`operationId` 3 个字段，不可省略或附加其他字段。\n\n| 字段 | 类型 | 必填 | 默认值 | 说明 |\n| --- | --- | --- | --- | --- |\n| `action` | string | 是 | 无 | 操作类型：`QUERY`（查询）、`UPGRADE`（升级）、`DOWNGRADE`（降级）。 |\n| `edition` | string | 升降级时必填；`QUERY` 时须省略 | 无 | 目标版本：`BASIC`、`FLAGSHIP` 或 `PROFESSIONAL`。 |\n| `operationId` | string | 升降级时必填；`QUERY` 时须省略 | 无 | 幂等操作标识，匹配 `^[A-Za-z0-9._-]{1,64}$`。同一次版本变更重试时复用原值；相同 `operationId` 修改目标参数返回 `409 CONFLICT`。 |\n\n## 3. 响应说明\n\n成功响应返回 HTTP 200，包含 `status`、`edition`、`effective` 三个字段（不含 `error`）；失败时返回非 2xx HTTP 状态码及 `error` 对象。\n\n| 字段 | 类型 | 说明 |\n| --- | --- | --- |\n| `status` | string | 当前权益状态：`NOT_OPENED`（未开通）、`OPENING`（开通中）、`ORDER_UNKNOWN`（创单待确认）、`REJECTED`（开通被拒）、`ACTIVE`（已生效）、`INACTIVE`（暂不可用，如停服/未激活）、`CLOSED`（已关停）。 |\n| `edition` | string | 当前版本为 `BASIC`、`FLAGSHIP` 或 `PROFESSIONAL`。没有生效版本时为 `NONE`。 |\n| `effective` | boolean | 当前权益是否可用（仅当 `status == "ACTIVE"` 且 `edition != "NONE"` 时为 `true`）。 |\n| `error` | object | 仅失败时返回。读取 `code`、`message` 和 `requestId`，其中 `request_id` 与 `requestId` 值相同。 |\n\n## 4. 错误码说明\n\n| HTTP 状态 | 错误码 | 说明与处理建议 |\n| --- | --- | --- |\n| 400 | `INVALID_REQUEST` | JSON 格式非法、`QUERY` 误传 `edition`/`operationId`（含 `null`）、升降级缺少必填项或带 query 参数。 |\n| 401、503 | `NANTIANMEN_ORIGIN_UNVERIFIED` | 确认使用本接口的完整请求地址。若仍失败，请保留请求 ID 联系服务支持。 |\n| 403 | `TENANT_DISABLED` | 服务当前已停用，请联系服务支持。 |\n| 403 | `NANTIANMEN_ACCOUNT_UNVERIFIED` | 未找到当前账号对应的有效开通绑定记录，请先确认已完成 `OpenService` 开通。 |\n| 409 | `CONFLICT` | 变更方向与当前版本冲突（如当前已是 `PROFESSIONAL` 仍请求 `UPGRADE`）、同一 `operationId` 参数不一致，或当前套餐来源不支持自助变更版本。 |\n| 409 | `NANTIANMEN_ACTIVE_INSTANCE_REQUIRED` | 升降级要求服务已处于 `ACTIVE` 生效状态（待生效、停服或释放状态均不可变更版本）。 |\n| 409 | `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT` | 订单与当前账号的归属关系不一致，请联系服务支持处理。 |\n| 413 | `PAYLOAD_TOO_LARGE` | 请精简请求正文，查询时只需发送 `{"action":"QUERY"}`。 |\n| 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` 必须为 `application/json`。 |\n| 503 | `NANTIANMEN_ORDER_UNAVAILABLE` | 暂时无法确认订单状态。请稍后查询，勿连续提交申请。 |\n| 503 | `NANTIANMEN_OPEN_UNAVAILABLE` | 服务暂不可用或并发繁忙，请稍后重试。 |\n\n请保留响应中的业务请求号和响应头 `x-acs-request-id`。以下是 HTTP 400 的失败示例。\n\n```json\n{"error":{"code":"INVALID_REQUEST","message":"service activation failed","request_id":"entitlement-001","requestId":"entitlement-001"}}\n```\n\n## 5. 请求与响应示例\n\n### 5.1 查询当前权益\n\n请求正文：\n\n```json\n{"action":"QUERY"}\n```\n\n成功响应（HTTP 200，基础版已生效）：\n\n```json\n{"status":"ACTIVE","edition":"BASIC","effective":true}\n```\n\n### 5.2 升级至专业版\n\n请求正文：\n\n```json\n{"action":"UPGRADE","edition":"PROFESSIONAL","operationId":"upgrade-20261201-001"}\n```\n\n成功响应（HTTP 200）：\n\n```json\n{"status":"ACTIVE","edition":"PROFESSIONAL","effective":true}\n```\n\n### 5.3 降级至基础版\n\n请求正文：\n\n```json\n{"action":"DOWNGRADE","edition":"BASIC","operationId":"downgrade-20261201-001"}\n```\n\n成功响应（HTTP 200）：\n\n```json\n{"status":"ACTIVE","edition":"BASIC","effective":true}\n```\n\n### 5.4 完整 Python 3 ACS3 签名调用示例\n\n将阿里云凭据设为 `POP_ACCESS_KEY_ID` 和 `POP_ACCESS_KEY_SECRET`，使用 STS 时另设 `POP_SECURITY_TOKEN`。默认执行 `QUERY`。升级时设置 `ACTION=UPGRADE`，降级时设置 `ACTION=DOWNGRADE`。变更版本时还需设置目标版本 `EDITION` 和唯一的 `OPERATION_ID`。同一次操作重试必须沿用原操作号，新的变更使用新操作号。\n\n```python\nimport datetime, hashlib, hmac, http.client, json, os, secrets, time\n\ndef sha(data: bytes) -> str:\n    return hashlib.sha256(data).hexdigest()\n\ndef mac(secret: str, value: str) -> str:\n    return hmac.new(secret.encode("utf-8"), value.encode("utf-8"), hashlib.sha256).hexdigest()\n\nhost = "qwenb2bchat.cn-zhangjiakou.aliyuncs.com"\npath = "/v1/api/agent/entitlements"\naction = os.environ.get("ACTION", "QUERY").upper()\n\nbody = {"action": action}\nif action in ("UPGRADE", "DOWNGRADE"):\n    body["edition"] = os.environ["EDITION"]\n    body["operationId"] = os.environ["OPERATION_ID"]  # 同一操作重试时复用\n\n# 使用同一份 UTF-8 字节计算阿里云请求摘要并发送请求。\npayload = json.dumps(body, ensure_ascii=False, separators=(",", ":")).encode("utf-8")\npayload_hash = sha(payload)\n\nheaders = {\n    "host": host,\n    "content-type": "application/json",\n    "x-acs-action": "ManageAgentEntitlements",\n    "x-acs-version": "2026-12-15",\n    "x-acs-date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),\n    "x-acs-signature-nonce": secrets.token_hex(16),\n    "x-acs-content-sha256": payload_hash,\n}\nif os.environ.get("POP_SECURITY_TOKEN"):\n    headers["x-acs-security-token"] = os.environ["POP_SECURITY_TOKEN"]\n\nsigned_names = sorted(k for k in headers if k in ("host", "content-type") or k.startswith("x-acs-"))\ncanonical_headers = "".join(k + ":" + headers[k].strip() + "\\n" for k in signed_names)\nsigned_headers = ";".join(signed_names)\ncanonical_request = "\\n".join(("POST", path, "", canonical_headers, signed_headers, payload_hash))\npop_sig = mac(os.environ["POP_ACCESS_KEY_SECRET"], "ACS3-HMAC-SHA256\\n" + sha(canonical_request.encode("utf-8")))\nheaders["Authorization"] = (\n    "ACS3-HMAC-SHA256 Credential=" + os.environ["POP_ACCESS_KEY_ID"]\n    + ",SignedHeaders=" + signed_headers + ",Signature=" + pop_sig\n)\n\nconn = http.client.HTTPSConnection(host, timeout=30)\ntry:\n    conn.request("POST", path, body=payload, headers=headers)\n    resp = conn.getresponse()\n    print("HTTP", resp.status, "POP RequestId:", resp.getheader("x-acs-request-id"))\n    print(resp.read().decode("utf-8"))\nfinally:\n    conn.close()\n```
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
      version: "2026-12-15",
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
   * # ManageAgentEntitlements 管理联网 Agent 权益\n\n用于查询当前联网 Agent 服务的开通状态与生效版本，或对已生效的服务进行版本升级 / 降级。\n\n请先调用联网 Agent 的 `OpenService` 开通服务。本接口仅使用阿里云 OpenAPI 鉴权。使用阿里云 AccessKey 或 STS 临时凭据按 ACS3 协议签名，无需另行计算业务签名。\n\n## 1. 接口基本信息\n\n| 项目 | 内容 |\n| --- | --- |\n| 产品 / Action / Version | `QwenB2BChat` / `ManageAgentEntitlements` / `2026-12-15` |\n| 方法与路径 | `POST /v1/api/agent/entitlements`（HTTPS，UTF-8 JSON 正文，不带 query 参数） |\n| POP 服务域名（Endpoint） | `qwenb2bchat.cn-zhangjiakou.aliyuncs.com` |\n| 完整请求地址 | `https://qwenb2bchat.cn-zhangjiakou.aliyuncs.com/v1/api/agent/entitlements` |\n| RAM Action | `qwenb2bchat:ManageAgentEntitlements` |\n\n### 版本权益说明\n\n版本由低到高依次为：`BASIC`（基础版）→ `FLAGSHIP`（旗舰版）→ `PROFESSIONAL`（专业版）。升降级时可直接指定任意符合方向的目标版本（例如从 `BASIC` 直接升至 `PROFESSIONAL`）。\n\n| 版本代码 | 名称 | 核心能力范围 |\n| --- | --- | --- |\n| `BASIC` | 基础版 | 支持纯文本联网问答，可进行多轮对话。回答可包含 Markdown 列表和表格。 |\n| `FLAGSHIP` | 旗舰版 | 包含基础版全部能力，并支持图片输入和输出、深度思考及实时语音交互（`StreamVoice`）。 |\n| `PROFESSIONAL` | 专业版 | 包含旗舰版全部能力，并支持在对话中使用医疗问答和学习辅导能力。 |\n\n专业版用户可直接在 `Chat` 中提问，无需指定 Agent。若要指定学习 Agent（`study_qa`），须另获相应授权。若要指定医疗问答或解读体检报告，请开通千问健康并调用 `MedicalAgentChat`。\n\n## 2. 请求说明\n\n### 2.1 请求头\n\n- `Content-Type` 必填，固定为 `application/json`。使用阿里云 SDK 时，由 SDK 生成阿里云鉴权头。\n\n### 2.2 请求正文\n\n> **请求字段**　请按操作类型选择字段，多余字段或 `null` 会导致请求失败。\n> - `action: "QUERY"` 时，请求正文**只包含 `action`**（即 `{"action":"QUERY"}`），必须**省略** `edition` 和 `operationId`，不能传 `null` 或空串，否则返回 `400 INVALID_REQUEST`。\n> - `action: "UPGRADE"` 或 `"DOWNGRADE"` 时，必须同时传入 `action`、`edition`、`operationId` 3 个字段，不可省略或附加其他字段。\n\n| 字段 | 类型 | 必填 | 默认值 | 说明 |\n| --- | --- | --- | --- | --- |\n| `action` | string | 是 | 无 | 操作类型：`QUERY`（查询）、`UPGRADE`（升级）、`DOWNGRADE`（降级）。 |\n| `edition` | string | 升降级时必填；`QUERY` 时须省略 | 无 | 目标版本：`BASIC`、`FLAGSHIP` 或 `PROFESSIONAL`。 |\n| `operationId` | string | 升降级时必填；`QUERY` 时须省略 | 无 | 幂等操作标识，匹配 `^[A-Za-z0-9._-]{1,64}$`。同一次版本变更重试时复用原值；相同 `operationId` 修改目标参数返回 `409 CONFLICT`。 |\n\n## 3. 响应说明\n\n成功响应返回 HTTP 200，包含 `status`、`edition`、`effective` 三个字段（不含 `error`）；失败时返回非 2xx HTTP 状态码及 `error` 对象。\n\n| 字段 | 类型 | 说明 |\n| --- | --- | --- |\n| `status` | string | 当前权益状态：`NOT_OPENED`（未开通）、`OPENING`（开通中）、`ORDER_UNKNOWN`（创单待确认）、`REJECTED`（开通被拒）、`ACTIVE`（已生效）、`INACTIVE`（暂不可用，如停服/未激活）、`CLOSED`（已关停）。 |\n| `edition` | string | 当前版本为 `BASIC`、`FLAGSHIP` 或 `PROFESSIONAL`。没有生效版本时为 `NONE`。 |\n| `effective` | boolean | 当前权益是否可用（仅当 `status == "ACTIVE"` 且 `edition != "NONE"` 时为 `true`）。 |\n| `error` | object | 仅失败时返回。读取 `code`、`message` 和 `requestId`，其中 `request_id` 与 `requestId` 值相同。 |\n\n## 4. 错误码说明\n\n| HTTP 状态 | 错误码 | 说明与处理建议 |\n| --- | --- | --- |\n| 400 | `INVALID_REQUEST` | JSON 格式非法、`QUERY` 误传 `edition`/`operationId`（含 `null`）、升降级缺少必填项或带 query 参数。 |\n| 401、503 | `NANTIANMEN_ORIGIN_UNVERIFIED` | 确认使用本接口的完整请求地址。若仍失败，请保留请求 ID 联系服务支持。 |\n| 403 | `TENANT_DISABLED` | 服务当前已停用，请联系服务支持。 |\n| 403 | `NANTIANMEN_ACCOUNT_UNVERIFIED` | 未找到当前账号对应的有效开通绑定记录，请先确认已完成 `OpenService` 开通。 |\n| 409 | `CONFLICT` | 变更方向与当前版本冲突（如当前已是 `PROFESSIONAL` 仍请求 `UPGRADE`）、同一 `operationId` 参数不一致，或当前套餐来源不支持自助变更版本。 |\n| 409 | `NANTIANMEN_ACTIVE_INSTANCE_REQUIRED` | 升降级要求服务已处于 `ACTIVE` 生效状态（待生效、停服或释放状态均不可变更版本）。 |\n| 409 | `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT` | 订单与当前账号的归属关系不一致，请联系服务支持处理。 |\n| 413 | `PAYLOAD_TOO_LARGE` | 请精简请求正文，查询时只需发送 `{"action":"QUERY"}`。 |\n| 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` 必须为 `application/json`。 |\n| 503 | `NANTIANMEN_ORDER_UNAVAILABLE` | 暂时无法确认订单状态。请稍后查询，勿连续提交申请。 |\n| 503 | `NANTIANMEN_OPEN_UNAVAILABLE` | 服务暂不可用或并发繁忙，请稍后重试。 |\n\n请保留响应中的业务请求号和响应头 `x-acs-request-id`。以下是 HTTP 400 的失败示例。\n\n```json\n{"error":{"code":"INVALID_REQUEST","message":"service activation failed","request_id":"entitlement-001","requestId":"entitlement-001"}}\n```\n\n## 5. 请求与响应示例\n\n### 5.1 查询当前权益\n\n请求正文：\n\n```json\n{"action":"QUERY"}\n```\n\n成功响应（HTTP 200，基础版已生效）：\n\n```json\n{"status":"ACTIVE","edition":"BASIC","effective":true}\n```\n\n### 5.2 升级至专业版\n\n请求正文：\n\n```json\n{"action":"UPGRADE","edition":"PROFESSIONAL","operationId":"upgrade-20261201-001"}\n```\n\n成功响应（HTTP 200）：\n\n```json\n{"status":"ACTIVE","edition":"PROFESSIONAL","effective":true}\n```\n\n### 5.3 降级至基础版\n\n请求正文：\n\n```json\n{"action":"DOWNGRADE","edition":"BASIC","operationId":"downgrade-20261201-001"}\n```\n\n成功响应（HTTP 200）：\n\n```json\n{"status":"ACTIVE","edition":"BASIC","effective":true}\n```\n\n### 5.4 完整 Python 3 ACS3 签名调用示例\n\n将阿里云凭据设为 `POP_ACCESS_KEY_ID` 和 `POP_ACCESS_KEY_SECRET`，使用 STS 时另设 `POP_SECURITY_TOKEN`。默认执行 `QUERY`。升级时设置 `ACTION=UPGRADE`，降级时设置 `ACTION=DOWNGRADE`。变更版本时还需设置目标版本 `EDITION` 和唯一的 `OPERATION_ID`。同一次操作重试必须沿用原操作号，新的变更使用新操作号。\n\n```python\nimport datetime, hashlib, hmac, http.client, json, os, secrets, time\n\ndef sha(data: bytes) -> str:\n    return hashlib.sha256(data).hexdigest()\n\ndef mac(secret: str, value: str) -> str:\n    return hmac.new(secret.encode("utf-8"), value.encode("utf-8"), hashlib.sha256).hexdigest()\n\nhost = "qwenb2bchat.cn-zhangjiakou.aliyuncs.com"\npath = "/v1/api/agent/entitlements"\naction = os.environ.get("ACTION", "QUERY").upper()\n\nbody = {"action": action}\nif action in ("UPGRADE", "DOWNGRADE"):\n    body["edition"] = os.environ["EDITION"]\n    body["operationId"] = os.environ["OPERATION_ID"]  # 同一操作重试时复用\n\n# 使用同一份 UTF-8 字节计算阿里云请求摘要并发送请求。\npayload = json.dumps(body, ensure_ascii=False, separators=(",", ":")).encode("utf-8")\npayload_hash = sha(payload)\n\nheaders = {\n    "host": host,\n    "content-type": "application/json",\n    "x-acs-action": "ManageAgentEntitlements",\n    "x-acs-version": "2026-12-15",\n    "x-acs-date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),\n    "x-acs-signature-nonce": secrets.token_hex(16),\n    "x-acs-content-sha256": payload_hash,\n}\nif os.environ.get("POP_SECURITY_TOKEN"):\n    headers["x-acs-security-token"] = os.environ["POP_SECURITY_TOKEN"]\n\nsigned_names = sorted(k for k in headers if k in ("host", "content-type") or k.startswith("x-acs-"))\ncanonical_headers = "".join(k + ":" + headers[k].strip() + "\\n" for k in signed_names)\nsigned_headers = ";".join(signed_names)\ncanonical_request = "\\n".join(("POST", path, "", canonical_headers, signed_headers, payload_hash))\npop_sig = mac(os.environ["POP_ACCESS_KEY_SECRET"], "ACS3-HMAC-SHA256\\n" + sha(canonical_request.encode("utf-8")))\nheaders["Authorization"] = (\n    "ACS3-HMAC-SHA256 Credential=" + os.environ["POP_ACCESS_KEY_ID"]\n    + ",SignedHeaders=" + signed_headers + ",Signature=" + pop_sig\n)\n\nconn = http.client.HTTPSConnection(host, timeout=30)\ntry:\n    conn.request("POST", path, body=payload, headers=headers)\n    resp = conn.getresponse()\n    print("HTTP", resp.status, "POP RequestId:", resp.getheader("x-acs-request-id"))\n    print(resp.read().decode("utf-8"))\nfinally:\n    conn.close()\n```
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
   * 为当前阿里云主账号申请开通联网 Agent服务。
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
      version: "2026-12-15",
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
   * 为当前阿里云主账号申请开通联网 Agent服务。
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
      version: "2026-12-15",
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
   * @param request - StreamVoiceRequest
   * @returns StreamVoiceResponse
   */
  async streamVoice(request: $_model.StreamVoiceRequest): Promise<$_model.StreamVoiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.streamVoiceWithOptions(request, headers, runtime);
  }

}
