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
    this._productId = "AgentCore";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("agentcore", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Extracts memories from text or messages, or directly writes organized memories. When the extract parameter is omitted or set to true, either the text parameter or non-empty messages must be provided. When the extract parameter is set to false, the memories parameter is used. When the sync parameter is omitted or set to true, the operation waits for processing to complete and returns memory references. An empty array is returned if no new memories are generated. When the sync parameter is set to false, a task ID is returned, and you can use GetMemoryTask to query the result. Direct writes do not create extraction tasks.
   * 
   * @remarks
   * Writes messages or text to a memory store to fetch long-term memory to retrieve and use later.
   * - If `sync` is omitted or set to `true`: waits for the extraction to complete and returns `memories`. Returns an empty array if no memories are extracted.
   * - If `sync` is set to `false`: returns a `taskId`. You can use [GetMemoryTask](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMemoryTask) to query the extraction progress and results.
   * 
   * @param tmpReq - AddMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMemoriesResponse
   */
  async addMemoriesWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.AddMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddMemoriesResponse> {
    tmpReq.validate();
    let request = new $_model.AddMemoriesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMemories",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.AddMemoriesResponse({}));
  }

  /**
   * Extracts memories from text or messages, or directly writes organized memories. When the extract parameter is omitted or set to true, either the text parameter or non-empty messages must be provided. When the extract parameter is set to false, the memories parameter is used. When the sync parameter is omitted or set to true, the operation waits for processing to complete and returns memory references. An empty array is returned if no new memories are generated. When the sync parameter is set to false, a task ID is returned, and you can use GetMemoryTask to query the result. Direct writes do not create extraction tasks.
   * 
   * @remarks
   * Writes messages or text to a memory store to fetch long-term memory to retrieve and use later.
   * - If `sync` is omitted or set to `true`: waits for the extraction to complete and returns `memories`. Returns an empty array if no memories are extracted.
   * - If `sync` is set to `false`: returns a `taskId`. You can use [GetMemoryTask](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMemoryTask) to query the extraction progress and results.
   * 
   * @param request - AddMemoriesRequest
   * @returns AddMemoriesResponse
   */
  async addMemories(workspaceId: string, memoryStoreName: string, request: $_model.AddMemoriesRequest): Promise<$_model.AddMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addMemoriesWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Deletes multiple agent files or directories.
   * 
   * @remarks
   * Synchronously returns item-by-item results for up to eight files. Returns a 202 status code and a task ID when directories or more than eight items are included. A directory includes all its descendants.
   * 
   * @param tmpReq - BatchDeleteAgentFilesRequest
   * @param headers - BatchDeleteAgentFilesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteAgentFilesResponse
   */
  async batchDeleteAgentFilesWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.BatchDeleteAgentFilesRequest, headers: $_model.BatchDeleteAgentFilesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteAgentFilesResponse> {
    tmpReq.validate();
    let request = new $_model.BatchDeleteAgentFilesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.idempotencyKey)) {
      realHeaders["Idempotency-Key"] = String(headers.idempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteAgentFiles",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/actions/batch-delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteAgentFilesResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteAgentFilesResponse({}));
  }

  /**
   * Deletes multiple agent files or directories.
   * 
   * @remarks
   * Synchronously returns item-by-item results for up to eight files. Returns a 202 status code and a task ID when directories or more than eight items are included. A directory includes all its descendants.
   * 
   * @param request - BatchDeleteAgentFilesRequest
   * @returns BatchDeleteAgentFilesResponse
   */
  async batchDeleteAgentFiles(workspaceId: string, agentId: string, request: $_model.BatchDeleteAgentFilesRequest): Promise<$_model.BatchDeleteAgentFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.BatchDeleteAgentFilesHeaders({ });
    return await this.batchDeleteAgentFilesWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Deletes models from a specified workspace in batches. If any model is in use, the entire batch request fails.
   * 
   * @remarks
   * Deletes models from a specified workspace in batches. If any model is in use, the entire batch request fails.
   * 
   * @param tmpReq - BatchDeleteModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteModelsResponse
   */
  async batchDeleteModelsWithOptions(workspaceId: string, tmpReq: $_model.BatchDeleteModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteModelsResponse> {
    tmpReq.validate();
    let request = new $_model.BatchDeleteModelsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteModels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models/actions/batch-delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteModelsResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteModelsResponse({}));
  }

  /**
   * Deletes models from a specified workspace in batches. If any model is in use, the entire batch request fails.
   * 
   * @remarks
   * Deletes models from a specified workspace in batches. If any model is in use, the entire batch request fails.
   * 
   * @param request - BatchDeleteModelsRequest
   * @returns BatchDeleteModelsResponse
   */
  async batchDeleteModels(workspaceId: string, request: $_model.BatchDeleteModelsRequest): Promise<$_model.BatchDeleteModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchDeleteModelsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Uploads multiple skill ZIP packages through OSS and returns the processing result for each skill.
   * 
   * @remarks
   * Imports multiple skill ZIP packages that have been uploaded to OSS into a workspace in batches, and returns the processing result for each skill.
   * OSS is used here to temporarily store the ZIP packages to be imported. First, call [GetSkillImportFileUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetSkillImportFileUrl) to obtain the upload URL and upload the files, and then call this operation. To check the package content and name conflicts in advance, call [PrecheckSkillUploadViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/PrecheckSkillUploadViaOss).
   * 
   * @param tmpReq - BatchUploadSkillsViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchUploadSkillsViaOssResponse
   */
  async batchUploadSkillsViaOssWithOptions(workspaceId: string, tmpReq: $_model.BatchUploadSkillsViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchUploadSkillsViaOssResponse> {
    tmpReq.validate();
    let request = new $_model.BatchUploadSkillsViaOssShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchUploadSkillsViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skill-actions/batch-upload-via-oss`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchUploadSkillsViaOssResponse>(await this.callApi(params, req, runtime), new $_model.BatchUploadSkillsViaOssResponse({}));
  }

  /**
   * Uploads multiple skill ZIP packages through OSS and returns the processing result for each skill.
   * 
   * @remarks
   * Imports multiple skill ZIP packages that have been uploaded to OSS into a workspace in batches, and returns the processing result for each skill.
   * OSS is used here to temporarily store the ZIP packages to be imported. First, call [GetSkillImportFileUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetSkillImportFileUrl) to obtain the upload URL and upload the files, and then call this operation. To check the package content and name conflicts in advance, call [PrecheckSkillUploadViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/PrecheckSkillUploadViaOss).
   * 
   * @param request - BatchUploadSkillsViaOssRequest
   * @returns BatchUploadSkillsViaOssResponse
   */
  async batchUploadSkillsViaOss(workspaceId: string, request: $_model.BatchUploadSkillsViaOssRequest): Promise<$_model.BatchUploadSkillsViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchUploadSkillsViaOssWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Validates in batches whether the saved tool selections match the current tool definitions of the source MCPs based on a list of virtual MCP IDs.
   * 
   * @remarks
   * Compares the saved tools with the current tools of the source MCPs in batches based on a list of MCP IDs. After submission, GetMcp returns the validation details of the current MCP, and ListMcps returns the validation status of each MCP. You can also use the validationId to query the complete batch report. If the previous task of any MCP in the batch is in the PENDING, RUNNING, or PAUSED state, the entire batch returns a 409 error. You can re-validate immediately after the previous task reaches a terminal state.
   * 
   * @param tmpReq - BatchValidateVirtualMcpToolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchValidateVirtualMcpToolsResponse
   */
  async batchValidateVirtualMcpToolsWithOptions(workspaceId: string, tmpReq: $_model.BatchValidateVirtualMcpToolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchValidateVirtualMcpToolsResponse> {
    tmpReq.validate();
    let request = new $_model.BatchValidateVirtualMcpToolsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchValidateVirtualMcpTools",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/virtual-tools/validations`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchValidateVirtualMcpToolsResponse>(await this.callApi(params, req, runtime), new $_model.BatchValidateVirtualMcpToolsResponse({}));
  }

  /**
   * Validates in batches whether the saved tool selections match the current tool definitions of the source MCPs based on a list of virtual MCP IDs.
   * 
   * @remarks
   * Compares the saved tools with the current tools of the source MCPs in batches based on a list of MCP IDs. After submission, GetMcp returns the validation details of the current MCP, and ListMcps returns the validation status of each MCP. You can also use the validationId to query the complete batch report. If the previous task of any MCP in the batch is in the PENDING, RUNNING, or PAUSED state, the entire batch returns a 409 error. You can re-validate immediately after the previous task reaches a terminal state.
   * 
   * @param request - BatchValidateVirtualMcpToolsRequest
   * @returns BatchValidateVirtualMcpToolsResponse
   */
  async batchValidateVirtualMcpTools(workspaceId: string, request: $_model.BatchValidateVirtualMcpToolsRequest): Promise<$_model.BatchValidateVirtualMcpToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchValidateVirtualMcpToolsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * 申请知识库资产上传地址
   * 
   * @remarks
   * 登记资产上传会话，返回 assetId、uploadId 和实际状态；仅有效的 UPLOADING 会话返回限定其 original 对象的限时 PUT 地址。使用 PUT 上传文件二进制，不使用 JSON 或 multipart 包装，本期文件大小为 1 字节至 50 MiB。clientToken 可选；提供时，省略 assetId 将依据租户、工作空间、知识库和 clientToken 稳定派生资产 ID，便于首次响应丢失后的定位。同时省略 assetId 和 clientToken 时，每次请求创建新资产。未提供 clientToken 时按新的上传意图处理，不保证跨请求重试幂等。覆盖已有资产必须设置 overwrite=true；该参数仅授权覆盖，不强制重新导入。提供 clientToken 时，仅对该资产最近一次 Begin 保存的 token 幂等；后续 Begin（包括省略 clientToken 的请求）会替换最近请求标识。命中且规范化请求相同则复用上传会话，参数不同返回 409，包括 sourceETag 不同；token 不命中则按新的上传意图校验和受理，即使该 token 曾用于更早的上传。来源版本去重独立于 clientToken：指定稳定 assetId、overwrite=true 且提供 sourceETag 时，若来源身份及版本、导入参数和有效处理配置均未变化，即使未提供 clientToken，也可复用当前 uploadId 和加工代次；显式提供且命中最近 token 时仍要求完整规范化请求相同。复用有效 UPLOADING 会话时刷新同一对象路径的签名；复用 PENDING、PROCESSING 或 COMPLETED 会话时返回实际状态且不返回上传地址，PENDING 按相同 taskKey 补交调度，来源版本相同不表示处理完成。客户端 token 幂等命中后的失败状态只返回当前状态；新的上传意图遇到 FAILED、上传意图过期或来源、导入参数、有效处理配置变化时创建新的 uploadId、内部对象路径及加工代次。未提供 sourceETag 时不启用来源版本去重，可使用不同 clientToken 或不提供 clientToken，按新的上传意图重新导入；覆盖已有资产仍须 overwrite=true。新结果发布前仍使用旧发布版本。每个会话的原件对象仍必须禁止覆盖，签名头通过 headers 返回。完成 PUT 上传后，使用返回的 assetId 和 uploadId 调用 CompleteAssetUpload。携带 sourceETag 的 Begin 命中当前上传目标时，PENDING 会按相同 taskKey 补交调度，返回 PENDING、PROCESSING 或 COMPLETED 后无需再次上传或确认；显式提供相同 clientToken 且未传 sourceETag 的 PENDING 重放仍须重试 CompleteAssetUpload，以恢复受理结果未知的调度。
   * 
   * @param tmpReq - BeginAssetUploadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BeginAssetUploadResponse
   */
  async beginAssetUploadWithOptions(workspaceId: string, knowledgeBaseId: string, tmpReq: $_model.BeginAssetUploadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BeginAssetUploadResponse> {
    tmpReq.validate();
    let request = new $_model.BeginAssetUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BeginAssetUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/begin-upload`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BeginAssetUploadResponse>(await this.callApi(params, req, runtime), new $_model.BeginAssetUploadResponse({}));
  }

  /**
   * 申请知识库资产上传地址
   * 
   * @remarks
   * 登记资产上传会话，返回 assetId、uploadId 和实际状态；仅有效的 UPLOADING 会话返回限定其 original 对象的限时 PUT 地址。使用 PUT 上传文件二进制，不使用 JSON 或 multipart 包装，本期文件大小为 1 字节至 50 MiB。clientToken 可选；提供时，省略 assetId 将依据租户、工作空间、知识库和 clientToken 稳定派生资产 ID，便于首次响应丢失后的定位。同时省略 assetId 和 clientToken 时，每次请求创建新资产。未提供 clientToken 时按新的上传意图处理，不保证跨请求重试幂等。覆盖已有资产必须设置 overwrite=true；该参数仅授权覆盖，不强制重新导入。提供 clientToken 时，仅对该资产最近一次 Begin 保存的 token 幂等；后续 Begin（包括省略 clientToken 的请求）会替换最近请求标识。命中且规范化请求相同则复用上传会话，参数不同返回 409，包括 sourceETag 不同；token 不命中则按新的上传意图校验和受理，即使该 token 曾用于更早的上传。来源版本去重独立于 clientToken：指定稳定 assetId、overwrite=true 且提供 sourceETag 时，若来源身份及版本、导入参数和有效处理配置均未变化，即使未提供 clientToken，也可复用当前 uploadId 和加工代次；显式提供且命中最近 token 时仍要求完整规范化请求相同。复用有效 UPLOADING 会话时刷新同一对象路径的签名；复用 PENDING、PROCESSING 或 COMPLETED 会话时返回实际状态且不返回上传地址，PENDING 按相同 taskKey 补交调度，来源版本相同不表示处理完成。客户端 token 幂等命中后的失败状态只返回当前状态；新的上传意图遇到 FAILED、上传意图过期或来源、导入参数、有效处理配置变化时创建新的 uploadId、内部对象路径及加工代次。未提供 sourceETag 时不启用来源版本去重，可使用不同 clientToken 或不提供 clientToken，按新的上传意图重新导入；覆盖已有资产仍须 overwrite=true。新结果发布前仍使用旧发布版本。每个会话的原件对象仍必须禁止覆盖，签名头通过 headers 返回。完成 PUT 上传后，使用返回的 assetId 和 uploadId 调用 CompleteAssetUpload。携带 sourceETag 的 Begin 命中当前上传目标时，PENDING 会按相同 taskKey 补交调度，返回 PENDING、PROCESSING 或 COMPLETED 后无需再次上传或确认；显式提供相同 clientToken 且未传 sourceETag 的 PENDING 重放仍须重试 CompleteAssetUpload，以恢复受理结果未知的调度。
   * 
   * @param request - BeginAssetUploadRequest
   * @returns BeginAssetUploadResponse
   */
  async beginAssetUpload(workspaceId: string, knowledgeBaseId: string, request: $_model.BeginAssetUploadRequest): Promise<$_model.BeginAssetUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.beginAssetUploadWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Stops the file upload for an agent.
   * 
   * @remarks
   * Stops a specified upload session. Returns 200 if the session is stopped, 202 if the cancellation is in progress, and 409 if a final submission conflict occurs.
   * 
   * @param request - CancelAgentFileUploadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelAgentFileUploadResponse
   */
  async cancelAgentFileUploadWithOptions(workspaceId: string, agentId: string, uploadId: string, request: $_model.CancelAgentFileUploadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CancelAgentFileUploadResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelAgentFileUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/uploads/${$dara.URL.percentEncode(uploadId)}/cancel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelAgentFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.CancelAgentFileUploadResponse({}));
  }

  /**
   * Stops the file upload for an agent.
   * 
   * @remarks
   * Stops a specified upload session. Returns 200 if the session is stopped, 202 if the cancellation is in progress, and 409 if a final submission conflict occurs.
   * 
   * @param request - CancelAgentFileUploadRequest
   * @returns CancelAgentFileUploadResponse
   */
  async cancelAgentFileUpload(workspaceId: string, agentId: string, uploadId: string, request: $_model.CancelAgentFileUploadRequest): Promise<$_model.CancelAgentFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cancelAgentFileUploadWithOptions(workspaceId, agentId, uploadId, request, headers, runtime);
  }

  /**
   * Submits an Agent file upload.
   * 
   * @remarks
   * Verifies the staged files in the current session and processes the publication, returning a 202 status code and the original task ID.
   * 
   * @param tmpReq - CommitAgentFileUploadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CommitAgentFileUploadResponse
   */
  async commitAgentFileUploadWithOptions(workspaceId: string, agentId: string, uploadId: string, tmpReq: $_model.CommitAgentFileUploadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CommitAgentFileUploadResponse> {
    tmpReq.validate();
    let request = new $_model.CommitAgentFileUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CommitAgentFileUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/uploads/${$dara.URL.percentEncode(uploadId)}/commit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CommitAgentFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.CommitAgentFileUploadResponse({}));
  }

  /**
   * Submits an Agent file upload.
   * 
   * @remarks
   * Verifies the staged files in the current session and processes the publication, returning a 202 status code and the original task ID.
   * 
   * @param request - CommitAgentFileUploadRequest
   * @returns CommitAgentFileUploadResponse
   */
  async commitAgentFileUpload(workspaceId: string, agentId: string, uploadId: string, request: $_model.CommitAgentFileUploadRequest): Promise<$_model.CommitAgentFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.commitAgentFileUploadWithOptions(workspaceId, agentId, uploadId, request, headers, runtime);
  }

  /**
   * Confirms a specified upload session by using the workspaceId, knowledgeBaseId, and assetId in the path and the uploadId in the request body. The server verifies tenant and resource ownership, requires the uploadId to match the current upload session and the upload_epoch to equal the current next_epoch, and then performs a HEAD operation on the bound original object to verify its existence, actual size of 1 byte to 50 MiB, and content type. Using the metadata and chunking configuration saved upon acceptance, it enters the pending state through a CAS operation that includes the upload identity, target generation, UPLOADING status, and deletion marker. Repeatedly confirming the same accepted upload that is still the current target returns the existing status without incrementing the generation or creating a new task. If the scheduling acceptance result is unknown, it resubmits using the same taskKey. When a subsequent overwrite upload, edit, or rebuild replaces the target, a late Complete request returns a status conflict and must not overwrite the new task or resurrect deleted assets. Non-retryable processing failures remain FAILED and are not requeued by Complete.
   * 
   * @remarks
   * Confirms a specified upload session by using the workspaceId, knowledgeBaseId, and assetId in the path and the uploadId in the request body. The server verifies tenant and resource ownership, requires the uploadId to match the current upload session and the upload_epoch to equal the current next_epoch, and then performs a HEAD operation on the bound original object to verify its existence, actual size of 1 byte to 50 MiB, and content type. Using the metadata and chunking configuration saved upon acceptance, it enters the pending state through a CAS operation that includes the upload identity, target generation, UPLOADING status, and deletion marker. Repeatedly confirming the same accepted upload that is still the current target returns the existing status without incrementing the generation or creating a new task. If the scheduling acceptance result is unknown, it resubmits using the same taskKey. When a subsequent overwrite upload, edit, or rebuild replaces the target, a late Complete request returns a status conflict and must not overwrite the new task or resurrect deleted assets. Non-retryable processing failures remain FAILED and are not requeued by Complete.
   * 
   * @param tmpReq - CompleteAssetUploadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CompleteAssetUploadResponse
   */
  async completeAssetUploadWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.CompleteAssetUploadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CompleteAssetUploadResponse> {
    tmpReq.validate();
    let request = new $_model.CompleteAssetUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CompleteAssetUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/complete-upload`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CompleteAssetUploadResponse>(await this.callApi(params, req, runtime), new $_model.CompleteAssetUploadResponse({}));
  }

  /**
   * Confirms a specified upload session by using the workspaceId, knowledgeBaseId, and assetId in the path and the uploadId in the request body. The server verifies tenant and resource ownership, requires the uploadId to match the current upload session and the upload_epoch to equal the current next_epoch, and then performs a HEAD operation on the bound original object to verify its existence, actual size of 1 byte to 50 MiB, and content type. Using the metadata and chunking configuration saved upon acceptance, it enters the pending state through a CAS operation that includes the upload identity, target generation, UPLOADING status, and deletion marker. Repeatedly confirming the same accepted upload that is still the current target returns the existing status without incrementing the generation or creating a new task. If the scheduling acceptance result is unknown, it resubmits using the same taskKey. When a subsequent overwrite upload, edit, or rebuild replaces the target, a late Complete request returns a status conflict and must not overwrite the new task or resurrect deleted assets. Non-retryable processing failures remain FAILED and are not requeued by Complete.
   * 
   * @remarks
   * Confirms a specified upload session by using the workspaceId, knowledgeBaseId, and assetId in the path and the uploadId in the request body. The server verifies tenant and resource ownership, requires the uploadId to match the current upload session and the upload_epoch to equal the current next_epoch, and then performs a HEAD operation on the bound original object to verify its existence, actual size of 1 byte to 50 MiB, and content type. Using the metadata and chunking configuration saved upon acceptance, it enters the pending state through a CAS operation that includes the upload identity, target generation, UPLOADING status, and deletion marker. Repeatedly confirming the same accepted upload that is still the current target returns the existing status without incrementing the generation or creating a new task. If the scheduling acceptance result is unknown, it resubmits using the same taskKey. When a subsequent overwrite upload, edit, or rebuild replaces the target, a late Complete request returns a status conflict and must not overwrite the new task or resurrect deleted assets. Non-retryable processing failures remain FAILED and are not requeued by Complete.
   * 
   * @param request - CompleteAssetUploadRequest
   * @returns CompleteAssetUploadResponse
   */
  async completeAssetUpload(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.CompleteAssetUploadRequest): Promise<$_model.CompleteAssetUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.completeAssetUploadWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Submits the chunks of a protected original document in a knowledge base.
   * 
   * @remarks
   * Decrypts each chunk, verifies the original document size and SHA-256 hash, and registers the asset only after successful verification. You can retry with the same parameters. After a successful submission, initiate processing separately.
   * 
   * @param tmpReq - CompleteProtectedOriginalUploadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CompleteProtectedOriginalUploadResponse
   */
  async completeProtectedOriginalUploadWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.CompleteProtectedOriginalUploadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CompleteProtectedOriginalUploadResponse> {
    tmpReq.validate();
    let request = new $_model.CompleteProtectedOriginalUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CompleteProtectedOriginalUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/complete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CompleteProtectedOriginalUploadResponse>(await this.callApi(params, req, runtime), new $_model.CompleteProtectedOriginalUploadResponse({}));
  }

  /**
   * Submits the chunks of a protected original document in a knowledge base.
   * 
   * @remarks
   * Decrypts each chunk, verifies the original document size and SHA-256 hash, and registers the asset only after successful verification. You can retry with the same parameters. After a successful submission, initiate processing separately.
   * 
   * @param request - CompleteProtectedOriginalUploadRequest
   * @returns CompleteProtectedOriginalUploadResponse
   */
  async completeProtectedOriginalUpload(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.CompleteProtectedOriginalUploadRequest): Promise<$_model.CompleteProtectedOriginalUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.completeProtectedOriginalUploadWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Converts an MCP service to free-edit mode.
   * 
   * @remarks
   * Converts an MCP service installed from a marketplace template to free-edit mode so that you can directly modify the service configuration. After the conversion, the original source and tag information are retained, and the template editing restrictions are removed. The service no longer appears on the use case page associated with the template.
   * 
   * @param request - ConvertMcpToFreeEditRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConvertMcpToFreeEditResponse
   */
  async convertMcpToFreeEditWithOptions(workspaceId: string, mcpServerId: string, request: $_model.ConvertMcpToFreeEditRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ConvertMcpToFreeEditResponse> {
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
      action: "ConvertMcpToFreeEdit",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/convert-to-free-edit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConvertMcpToFreeEditResponse>(await this.callApi(params, req, runtime), new $_model.ConvertMcpToFreeEditResponse({}));
  }

  /**
   * Converts an MCP service to free-edit mode.
   * 
   * @remarks
   * Converts an MCP service installed from a marketplace template to free-edit mode so that you can directly modify the service configuration. After the conversion, the original source and tag information are retained, and the template editing restrictions are removed. The service no longer appears on the use case page associated with the template.
   * 
   * @param request - ConvertMcpToFreeEditRequest
   * @returns ConvertMcpToFreeEditResponse
   */
  async convertMcpToFreeEdit(workspaceId: string, mcpServerId: string, request: $_model.ConvertMcpToFreeEditRequest): Promise<$_model.ConvertMcpToFreeEditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.convertMcpToFreeEditWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Creates an agent file directory.
   * 
   * @remarks
   * Creates a subdirectory in the selected parent directory.
   * 
   * @param tmpReq - CreateAgentDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentDirectoryResponse
   */
  async createAgentDirectoryWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.CreateAgentDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentDirectoryResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentDirectoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentDirectory",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/directories`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentDirectoryResponse({}));
  }

  /**
   * Creates an agent file directory.
   * 
   * @remarks
   * Creates a subdirectory in the selected parent directory.
   * 
   * @param request - CreateAgentDirectoryRequest
   * @returns CreateAgentDirectoryResponse
   */
  async createAgentDirectory(workspaceId: string, agentId: string, request: $_model.CreateAgentDirectoryRequest): Promise<$_model.CreateAgentDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentDirectoryWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Requests the download of agent files.
   * 
   * @remarks
   * Returns the download URL directly for a single file, or returns a 202 status code and an archive task ID for a directory or multiple selections.
   * 
   * @param tmpReq - CreateAgentFileDownloadRequest
   * @param headers - CreateAgentFileDownloadHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentFileDownloadResponse
   */
  async createAgentFileDownloadWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.CreateAgentFileDownloadRequest, headers: $_model.CreateAgentFileDownloadHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentFileDownloadResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentFileDownloadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.idempotencyKey)) {
      realHeaders["Idempotency-Key"] = String(headers.idempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentFileDownload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/downloads`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentFileDownloadResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentFileDownloadResponse({}));
  }

  /**
   * Requests the download of agent files.
   * 
   * @remarks
   * Returns the download URL directly for a single file, or returns a 202 status code and an archive task ID for a directory or multiple selections.
   * 
   * @param request - CreateAgentFileDownloadRequest
   * @returns CreateAgentFileDownloadResponse
   */
  async createAgentFileDownload(workspaceId: string, agentId: string, request: $_model.CreateAgentFileDownloadRequest): Promise<$_model.CreateAgentFileDownloadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateAgentFileDownloadHeaders({ });
    return await this.createAgentFileDownloadWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Initiates a file upload request for an agent.
   * 
   * @remarks
   * Returns an independent upload session, task, and temporary upload credentials for each file after the entire batch is validated and pre-allocated.
   * 
   * @param tmpReq - CreateAgentFileUploadRequest
   * @param headers - CreateAgentFileUploadHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentFileUploadResponse
   */
  async createAgentFileUploadWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.CreateAgentFileUploadRequest, headers: $_model.CreateAgentFileUploadHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentFileUploadResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentFileUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.idempotencyKey)) {
      realHeaders["Idempotency-Key"] = String(headers.idempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentFileUpload",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/uploads`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentFileUploadResponse({}));
  }

  /**
   * Initiates a file upload request for an agent.
   * 
   * @remarks
   * Returns an independent upload session, task, and temporary upload credentials for each file after the entire batch is validated and pre-allocated.
   * 
   * @param request - CreateAgentFileUploadRequest
   * @returns CreateAgentFileUploadResponse
   */
  async createAgentFileUpload(workspaceId: string, agentId: string, request: $_model.CreateAgentFileUploadRequest): Promise<$_model.CreateAgentFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateAgentFileUploadHeaders({ });
    return await this.createAgentFileUploadWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Creates an IM channel for a specified agent and binds it to a publicly accessible ServiceEndpoint.
   * 
   * @remarks
   * Creates an IM channel for an agent to route messages from instant messaging platforms to the agent. During creation, a publicly accessible service endpoint (`ServiceEndpoint`) is bound. After the channel is created, you can query its configuration and status by calling [GetAgentIMChannel](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentIMChannel).
   * 
   * @param tmpReq - CreateAgentIMChannelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentIMChannelResponse
   */
  async createAgentIMChannelWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.CreateAgentIMChannelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentIMChannelResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentIMChannelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentIMChannel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentIMChannelResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentIMChannelResponse({}));
  }

  /**
   * Creates an IM channel for a specified agent and binds it to a publicly accessible ServiceEndpoint.
   * 
   * @remarks
   * Creates an IM channel for an agent to route messages from instant messaging platforms to the agent. During creation, a publicly accessible service endpoint (`ServiceEndpoint`) is bound. After the channel is created, you can query its configuration and status by calling [GetAgentIMChannel](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentIMChannel).
   * 
   * @param request - CreateAgentIMChannelRequest
   * @returns CreateAgentIMChannelResponse
   */
  async createAgentIMChannel(workspaceId: string, agentId: string, request: $_model.CreateAgentIMChannelRequest): Promise<$_model.CreateAgentIMChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentIMChannelWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Creates an AgentSpec in a specified workspace and generates the first draft version. Returns a resource conflict error if an AgentSpec with the same name already exists.
   * 
   * @remarks
   * Creates an agent template (AgentSpec) and generates the first draft version for editing reusable agent configurations. The creation fails if a template with the same name already exists in the same workspace. After creation, you can query the template and version information by calling [GetAgentSpec](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentSpec).
   * 
   * @param tmpReq - CreateAgentSpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentSpecResponse
   */
  async createAgentSpecWithOptions(workspaceId: string, tmpReq: $_model.CreateAgentSpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentSpecResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentSpec",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentSpecResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentSpecResponse({}));
  }

  /**
   * Creates an AgentSpec in a specified workspace and generates the first draft version. Returns a resource conflict error if an AgentSpec with the same name already exists.
   * 
   * @remarks
   * Creates an agent template (AgentSpec) and generates the first draft version for editing reusable agent configurations. The creation fails if a template with the same name already exists in the same workspace. After creation, you can query the template and version information by calling [GetAgentSpec](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentSpec).
   * 
   * @param request - CreateAgentSpecRequest
   * @returns CreateAgentSpecResponse
   */
  async createAgentSpec(workspaceId: string, request: $_model.CreateAgentSpecRequest): Promise<$_model.CreateAgentSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentSpecWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a new draft version for an existing AgentSpec. The AgentSpec must exist and cannot have a draft currently being edited.
   * 
   * @remarks
   * Creates a new draft version for an existing agent template (AgentSpec) to modify and publish the next version of the configuration.
   * The template must already exist and cannot have a draft currently being edited.
   * 
   * @param tmpReq - CreateAgentSpecVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentSpecVersionResponse
   */
  async createAgentSpecVersionWithOptions(workspaceId: string, agentSpecName: string, tmpReq: $_model.CreateAgentSpecVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentSpecVersionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentSpecVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentSpecVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/versions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentSpecVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentSpecVersionResponse({}));
  }

  /**
   * Creates a new draft version for an existing AgentSpec. The AgentSpec must exist and cannot have a draft currently being edited.
   * 
   * @remarks
   * Creates a new draft version for an existing agent template (AgentSpec) to modify and publish the next version of the configuration.
   * The template must already exist and cannot have a draft currently being edited.
   * 
   * @param request - CreateAgentSpecVersionRequest
   * @returns CreateAgentSpecVersionResponse
   */
  async createAgentSpecVersion(workspaceId: string, agentSpecName: string, request: $_model.CreateAgentSpecVersionRequest): Promise<$_model.CreateAgentSpecVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentSpecVersionWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Saves an agent version.
   * 
   * @remarks
   * Saves the currently effective configuration of a specified managed or custom agent as an immutable fixed version, and archives the version template and artifacts. This operation only saves the version and does not deploy an instance. Other types of agents, such as external agents, do not support versions and return AgentVersionSubtypeUnsupported. The latest publication of the agent must be effective, meaning latestSpecVersion is equal to effectiveSpecVersion. The system generates an incrementing version number, agentVersion, such as v1 and v2, for each agent. The version number is unique within the agent, and the sequence numbers of deleted versions are not reused. This version number is used for querying and deleting versions, and for referencing versions in service endpoints. Each agent can retain up to 50 undeleted versions. If the limit is reached, AgentVersionQuotaExceeded is returned. You can continue to save versions after deleting unused ones. Duplicate submissions with the same versionName and publication sequence number return the existing version and are not subject to the limit. If the versionName is the same but the publication sequence number is different, AgentVersionAlreadyExists is returned.
   * 
   * @param tmpReq - CreateAgentVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentVersionResponse
   */
  async createAgentVersionWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.CreateAgentVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentVersionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/versions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentVersionResponse({}));
  }

  /**
   * Saves an agent version.
   * 
   * @remarks
   * Saves the currently effective configuration of a specified managed or custom agent as an immutable fixed version, and archives the version template and artifacts. This operation only saves the version and does not deploy an instance. Other types of agents, such as external agents, do not support versions and return AgentVersionSubtypeUnsupported. The latest publication of the agent must be effective, meaning latestSpecVersion is equal to effectiveSpecVersion. The system generates an incrementing version number, agentVersion, such as v1 and v2, for each agent. The version number is unique within the agent, and the sequence numbers of deleted versions are not reused. This version number is used for querying and deleting versions, and for referencing versions in service endpoints. Each agent can retain up to 50 undeleted versions. If the limit is reached, AgentVersionQuotaExceeded is returned. You can continue to save versions after deleting unused ones. Duplicate submissions with the same versionName and publication sequence number return the existing version and are not subject to the limit. If the versionName is the same but the publication sequence number is different, AgentVersionAlreadyExists is returned.
   * 
   * @param request - CreateAgentVersionRequest
   * @returns CreateAgentVersionResponse
   */
  async createAgentVersion(workspaceId: string, agentId: string, request: $_model.CreateAgentVersionRequest): Promise<$_model.CreateAgentVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentVersionWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Creates an apiKey or mcpHeader credential in a workspace for agents or MCP to access external services. The credential content is submitted as a JSON string, and masked results are returned when queried.
   * 
   * @remarks
   * Creates an apiKey or mcpHeader credential in a workspace for agents or MCP to access external services.
   * ### Credential types
   * - `apiKey`: `credentialMetadata` is a JSON string that contains only a non-empty `apiKey`. Do not submit `resourceScope` and `resourceRefs`.
   * - `mcpHeader`: `credentialMetadata` is a JSON string that contains a non-empty `headers` array. Each item contains a non-empty `name` and `value`, which are used to configure MCP request headers.
   * ### MCP header scope
   * You must specify `resourceScope` when creating an `mcpHeader` credential:
   * - `ALL`: Applies to all MCP services. Omit `resourceRefs`.
   * - `SPECIFIED`: Applies to specified MCP services. `resourceRefs` must be a non-empty array. For each item, set `resourceType=mcpServer` and specify `resourceId`.
   * ### Subsequent queries
   * Use [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential) or [ListCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListCredentials) to query credentials. For `apiKey`, a masked value is returned. For `mcpHeader`, only the header names are returned, and the header values are not returned.
   * 
   * @param tmpReq - CreateCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCredentialResponse
   */
  async createCredentialWithOptions(workspaceId: string, tmpReq: $_model.CreateCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCredentialResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCredentialShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/credentials`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCredentialResponse>(await this.callApi(params, req, runtime), new $_model.CreateCredentialResponse({}));
  }

  /**
   * Creates an apiKey or mcpHeader credential in a workspace for agents or MCP to access external services. The credential content is submitted as a JSON string, and masked results are returned when queried.
   * 
   * @remarks
   * Creates an apiKey or mcpHeader credential in a workspace for agents or MCP to access external services.
   * ### Credential types
   * - `apiKey`: `credentialMetadata` is a JSON string that contains only a non-empty `apiKey`. Do not submit `resourceScope` and `resourceRefs`.
   * - `mcpHeader`: `credentialMetadata` is a JSON string that contains a non-empty `headers` array. Each item contains a non-empty `name` and `value`, which are used to configure MCP request headers.
   * ### MCP header scope
   * You must specify `resourceScope` when creating an `mcpHeader` credential:
   * - `ALL`: Applies to all MCP services. Omit `resourceRefs`.
   * - `SPECIFIED`: Applies to specified MCP services. `resourceRefs` must be a non-empty array. For each item, set `resourceType=mcpServer` and specify `resourceId`.
   * ### Subsequent queries
   * Use [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential) or [ListCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListCredentials) to query credentials. For `apiKey`, a masked value is returned. For `mcpHeader`, only the header names are returned, and the header values are not returned.
   * 
   * @param request - CreateCredentialRequest
   * @returns CreateCredentialResponse
   */
  async createCredential(workspaceId: string, request: $_model.CreateCredentialRequest): Promise<$_model.CreateCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCredentialWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a custom code or image agent in a specified workspace. Supports code package, ACR image, and custom image deployments, and executes the deployment asynchronously.
   * 
   * @remarks
   * Deploys a user-provided code package or container image as an agent in a workspace. This corresponds to the "Custom Code / Image" creation method in the console.
   * ### Before you begin
   * Prepare a writable workspace and submit name, roleArn, artifact, and runtime. In runtime, specify both compute and sessionPolicy. roleArn is the RAM role used by the agent to access your cloud resources.
   * ### Select a deployment method
   * | Deployment method | Required configuration |
   * | --- | --- |
   * | ACR image | artifact.port, and type=acr, instanceId, namespace, repo, and tag in artifact.container. |
   * | Custom image | artifact.port, artifact.container.type=custom, and a complete customImage. The clientToken query parameter is required. |
   * | Code package | artifact.port, and sourceUri, languageRuntime, and entrypoint in artifact.code. |
   * artifact.code and artifact.container are mutually exclusive. The service listening port ranges from 1 to 65535. You can specify a startup command for a container image through artifact.container.entrypoint. If omitted, the default startup method of the image is used.
   * ### Code package
   * - ZIP and TAR.GZ formats are supported. The compressed package size ranges from 1 to 500,000,000 bytes. Dependencies must be included in the package. The platform does not install dependencies or perform online builds.
   * - Invoke [ListAgentCodeRuntimes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListAgentCodeRuntimes) to query the currently active `languageRuntime` values.
   * - For local files, first invoke [GetAgentCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageUploadUrl). Upload the file directly by using the upload method, URL, and request headers returned in the response, and then commit `sourceUri`.
   * - `sourceUri` supports `oss://` or HTTPS object URLs with standard OSS public domain names, including signed URLs. For private OSS objects, the workspace role must have read permissions. You can first invoke [GetAgentCodePackageOssRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageOssRamAuthorizeUrl) to complete the authorization.
   * - Read permissions, object existence, and size are checked during commit, and a fixed copy is saved. If the transfer failed, the agent configuration is not created. Archive integrity and decompression are checked when the instance starts.
   * - `entrypoint` is the startup command executed in the `/code` folder, such as `python main.py`. The command does not automatically execute shell pipelines or expand environment variables. For complex startup logic, write the logic into a script within the package.
   * Sample request body for a code package (the runtime environment is subject to the query result):
   * ```json
   * {
   *   "name": "code-agent",
   *   "roleArn": "acs:ram::1234567890123456:role/AgentRuntimeRole",
   *   "artifact": {
   *     "port": 8000,
   *     "code": {
   *       "sourceUri": "oss://example-code-bucket/releases/agent.zip",
   *       "languageRuntime": "python3.12",
   *       "entrypoint": "python main.py"
   *     }
   *   },
   *   "runtime": {
   *     "compute": {
   *       "computeClass": "STANDARD"
   *     },
   *     "sessionPolicy": {
   *       "type": "AFFINITY"
   *     }
   *   }
   * }
   * ```
   * ### Custom image
   * Specify the full image address in customImage.image. Tags or digests are supported. Do not include the protocol or user information. Configure the image pull network separately in customImage.pullNetwork:
   * | Pull method | Configuration |
   * | --- | --- |
   * | Public network | type=public. Do not specify VPC fields. |
   * | VPC | type=vpc. Specify vpcId, vSwitchId, and securityGroupId. |
   * If repository authentication is required, specify both customImage.username and customImage.password. For anonymous access, omit both. The password is not returned in the response. The image pull network and the agent runtime network are configured separately.
   * useImageCache=true applies only to ACR images. For custom images and code packages, set this field to false or omit it.
   * ### Runtime configuration
   * Omitted fields in runtime.hpa use the following default values:
   * | Field | Default value | Valid values and description |
   * | --- | --- | --- |
   * | enabled | false | Specifies whether to enable auto scaling. |
   * | minSandboxCount | 1 | The minimum number of instances. Valid values: 0 to 100. |
   * | maxSandboxCount | 10 | The maximum number of instances. Valid values: 0 to 100. This value cannot be less than the minimum value. |
   * | maxConcurrentSessionsPerSandbox | 20 | The maximum number of concurrent sessions per instance. Valid values: 1 to 20. |
   * | sessionTtlSeconds | 600 | The maximum idle time for a session, in seconds. Valid values: 60 to 86400. |
   * When sessionPolicy.type=ISOLATED_HEADER_FIELD, you must provide a valid HTTP request header name in headerName. Do not specify this field for other policies.
   * When network is omitted, the default access policy on the agent side is used. Actual access is still subject to the workspace network restrictions. When submitting access items, specify the corresponding enabled field.
   * The total number of items in ossMounts and agenticFsMounts cannot exceed 10. The mount target mountPath uses an absolute path in the container, such as /data/train. It cannot conflict with platform-reserved directories, and cannot be duplicated or form parent-child directory overrides.
   * File mounts allow the agent to access persistent data. When using AgenticFS, you can call [GetWorkspaceAgenticFsMountRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAgenticFsMountRamAuthorizeUrl) to authorize the access point.
   * The path for an OSS mount must be a non-empty directory prefix in the bucket. The server for an AgenticFS mount is the AccessPoint domain name, without a protocol, port, or path. The path is an existing non-empty relative directory in the AccessPoint. You cannot mount the root directory of the AccessPoint. If readOnly is omitted, it defaults to false.
   * Environment variable names must be non-empty and unique in the list. Values are strings, and empty strings are allowed. When configuring healthCheck, you must specify port. Omitting the health check means no health check is configured. When configuring logging.sls, specify both non-empty project and logstore.
   * ### Query results and retries
   * A successful response indicates that the request has been accepted. Save the agentId and call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent). Check latestVersionStatus, latestExecutionError, status, and sandboxPhaseCounts to confirm the configuration processing and instance status.
   * You must provide the clientToken query parameter when submitting a custom image. It is optional for ACR image and code package submissions. The token length is 1 to 128 characters. Letters, digits, periods, underscores, colons, and hyphens are allowed. Reuse the original token for retries of the same submission. The same parameters return the existing accepted result. Use a new token for different submission content.
   * 
   * @param tmpReq - CreateCustomAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomAgentResponse
   */
  async createCustomAgentWithOptions(workspaceId: string, tmpReq: $_model.CreateCustomAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomAgentResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCustomAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomAgentResponse({}));
  }

  /**
   * Creates a custom code or image agent in a specified workspace. Supports code package, ACR image, and custom image deployments, and executes the deployment asynchronously.
   * 
   * @remarks
   * Deploys a user-provided code package or container image as an agent in a workspace. This corresponds to the "Custom Code / Image" creation method in the console.
   * ### Before you begin
   * Prepare a writable workspace and submit name, roleArn, artifact, and runtime. In runtime, specify both compute and sessionPolicy. roleArn is the RAM role used by the agent to access your cloud resources.
   * ### Select a deployment method
   * | Deployment method | Required configuration |
   * | --- | --- |
   * | ACR image | artifact.port, and type=acr, instanceId, namespace, repo, and tag in artifact.container. |
   * | Custom image | artifact.port, artifact.container.type=custom, and a complete customImage. The clientToken query parameter is required. |
   * | Code package | artifact.port, and sourceUri, languageRuntime, and entrypoint in artifact.code. |
   * artifact.code and artifact.container are mutually exclusive. The service listening port ranges from 1 to 65535. You can specify a startup command for a container image through artifact.container.entrypoint. If omitted, the default startup method of the image is used.
   * ### Code package
   * - ZIP and TAR.GZ formats are supported. The compressed package size ranges from 1 to 500,000,000 bytes. Dependencies must be included in the package. The platform does not install dependencies or perform online builds.
   * - Invoke [ListAgentCodeRuntimes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListAgentCodeRuntimes) to query the currently active `languageRuntime` values.
   * - For local files, first invoke [GetAgentCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageUploadUrl). Upload the file directly by using the upload method, URL, and request headers returned in the response, and then commit `sourceUri`.
   * - `sourceUri` supports `oss://` or HTTPS object URLs with standard OSS public domain names, including signed URLs. For private OSS objects, the workspace role must have read permissions. You can first invoke [GetAgentCodePackageOssRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageOssRamAuthorizeUrl) to complete the authorization.
   * - Read permissions, object existence, and size are checked during commit, and a fixed copy is saved. If the transfer failed, the agent configuration is not created. Archive integrity and decompression are checked when the instance starts.
   * - `entrypoint` is the startup command executed in the `/code` folder, such as `python main.py`. The command does not automatically execute shell pipelines or expand environment variables. For complex startup logic, write the logic into a script within the package.
   * Sample request body for a code package (the runtime environment is subject to the query result):
   * ```json
   * {
   *   "name": "code-agent",
   *   "roleArn": "acs:ram::1234567890123456:role/AgentRuntimeRole",
   *   "artifact": {
   *     "port": 8000,
   *     "code": {
   *       "sourceUri": "oss://example-code-bucket/releases/agent.zip",
   *       "languageRuntime": "python3.12",
   *       "entrypoint": "python main.py"
   *     }
   *   },
   *   "runtime": {
   *     "compute": {
   *       "computeClass": "STANDARD"
   *     },
   *     "sessionPolicy": {
   *       "type": "AFFINITY"
   *     }
   *   }
   * }
   * ```
   * ### Custom image
   * Specify the full image address in customImage.image. Tags or digests are supported. Do not include the protocol or user information. Configure the image pull network separately in customImage.pullNetwork:
   * | Pull method | Configuration |
   * | --- | --- |
   * | Public network | type=public. Do not specify VPC fields. |
   * | VPC | type=vpc. Specify vpcId, vSwitchId, and securityGroupId. |
   * If repository authentication is required, specify both customImage.username and customImage.password. For anonymous access, omit both. The password is not returned in the response. The image pull network and the agent runtime network are configured separately.
   * useImageCache=true applies only to ACR images. For custom images and code packages, set this field to false or omit it.
   * ### Runtime configuration
   * Omitted fields in runtime.hpa use the following default values:
   * | Field | Default value | Valid values and description |
   * | --- | --- | --- |
   * | enabled | false | Specifies whether to enable auto scaling. |
   * | minSandboxCount | 1 | The minimum number of instances. Valid values: 0 to 100. |
   * | maxSandboxCount | 10 | The maximum number of instances. Valid values: 0 to 100. This value cannot be less than the minimum value. |
   * | maxConcurrentSessionsPerSandbox | 20 | The maximum number of concurrent sessions per instance. Valid values: 1 to 20. |
   * | sessionTtlSeconds | 600 | The maximum idle time for a session, in seconds. Valid values: 60 to 86400. |
   * When sessionPolicy.type=ISOLATED_HEADER_FIELD, you must provide a valid HTTP request header name in headerName. Do not specify this field for other policies.
   * When network is omitted, the default access policy on the agent side is used. Actual access is still subject to the workspace network restrictions. When submitting access items, specify the corresponding enabled field.
   * The total number of items in ossMounts and agenticFsMounts cannot exceed 10. The mount target mountPath uses an absolute path in the container, such as /data/train. It cannot conflict with platform-reserved directories, and cannot be duplicated or form parent-child directory overrides.
   * File mounts allow the agent to access persistent data. When using AgenticFS, you can call [GetWorkspaceAgenticFsMountRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAgenticFsMountRamAuthorizeUrl) to authorize the access point.
   * The path for an OSS mount must be a non-empty directory prefix in the bucket. The server for an AgenticFS mount is the AccessPoint domain name, without a protocol, port, or path. The path is an existing non-empty relative directory in the AccessPoint. You cannot mount the root directory of the AccessPoint. If readOnly is omitted, it defaults to false.
   * Environment variable names must be non-empty and unique in the list. Values are strings, and empty strings are allowed. When configuring healthCheck, you must specify port. Omitting the health check means no health check is configured. When configuring logging.sls, specify both non-empty project and logstore.
   * ### Query results and retries
   * A successful response indicates that the request has been accepted. Save the agentId and call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent). Check latestVersionStatus, latestExecutionError, status, and sandboxPhaseCounts to confirm the configuration processing and instance status.
   * You must provide the clientToken query parameter when submitting a custom image. It is optional for ACR image and code package submissions. The token length is 1 to 128 characters. Letters, digits, periods, underscores, colons, and hyphens are allowed. Reuse the original token for retries of the same submission. The same parameters return the existing accepted result. Use a new token for different submission content.
   * 
   * @param request - CreateCustomAgentRequest
   * @returns CreateCustomAgentResponse
   */
  async createCustomAgent(workspaceId: string, request: $_model.CreateCustomAgentRequest): Promise<$_model.CreateCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCustomAgentWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Issues a local debugging token for a running high-code agent in a specified workspace. The latest configuration of the agent must be in effect. The workspace must have inbound access enabled for the selected network and debug routing prepared. The token is valid for 1 hour from the time of issuance. You can call this operation again to obtain a new token after the token expires.
   * 
   * @param request - CreateCustomAgentDebugTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomAgentDebugTokenResponse
   */
  async createCustomAgentDebugTokenWithOptions(workspaceId: string, agentId: string, request: $_model.CreateCustomAgentDebugTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomAgentDebugTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.networkType)) {
      query["networkType"] = request.networkType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomAgentDebugToken",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents/${$dara.URL.percentEncode(agentId)}/debug/token`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomAgentDebugTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomAgentDebugTokenResponse({}));
  }

  /**
   * Issues a local debugging token for a running high-code agent in a specified workspace. The latest configuration of the agent must be in effect. The workspace must have inbound access enabled for the selected network and debug routing prepared. The token is valid for 1 hour from the time of issuance. You can call this operation again to obtain a new token after the token expires.
   * 
   * @param request - CreateCustomAgentDebugTokenRequest
   * @returns CreateCustomAgentDebugTokenResponse
   */
  async createCustomAgentDebugToken(workspaceId: string, agentId: string, request: $_model.CreateCustomAgentDebugTokenRequest): Promise<$_model.CreateCustomAgentDebugTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCustomAgentDebugTokenWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Writes messages, summaries, or session fork events in batches. Each batch supports 1 to 100 events and returns the write result for each event in the same order as the request. A successful request does not indicate that every event is written successfully or that memory extraction is complete. The session title and metadata are set only when the session is created for the first time. Subsequent writes do not update existing session information.
   * 
   * @remarks
   * Writes messages, summaries, or session fork events in batches. Each batch supports 1 to 100 events and returns the write result for each event in the same order as the request. A successful request does not indicate that every event is written successfully or that memory extraction is complete. The session title and metadata are set only when the session is created for the first time. Subsequent writes do not update existing session information.
   * 
   * @param tmpReq - CreateEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEventsResponse
   */
  async createEventsWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.CreateEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEventsResponse> {
    tmpReq.validate();
    let request = new $_model.CreateEventsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEvents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/events`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEventsResponse>(await this.callApi(params, req, runtime), new $_model.CreateEventsResponse({}));
  }

  /**
   * Writes messages, summaries, or session fork events in batches. Each batch supports 1 to 100 events and returns the write result for each event in the same order as the request. A successful request does not indicate that every event is written successfully or that memory extraction is complete. The session title and metadata are set only when the session is created for the first time. Subsequent writes do not update existing session information.
   * 
   * @remarks
   * Writes messages, summaries, or session fork events in batches. Each batch supports 1 to 100 events and returns the write result for each event in the same order as the request. A successful request does not indicate that every event is written successfully or that memory extraction is complete. The session title and metadata are set only when the session is created for the first time. Subsequent writes do not update existing session information.
   * 
   * @param request - CreateEventsRequest
   * @returns CreateEventsResponse
   */
  async createEvents(workspaceId: string, memoryStoreName: string, request: $_model.CreateEventsRequest): Promise<$_model.CreateEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEventsWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Creates an agent that runs in an external environment, saves the configurations for the platform model, instructions, tools, and skills, and asynchronously processes the onboarding configuration.
   * 
   * @remarks
   * Registers an agent hosted in the user\\"s runtime environment, which corresponds to the "Managed Agent" in the console. After registration, you can continue to obtain onboarding information and complete the connection.
   * ### Configure a managed agent
   * Provide `name`, and select the configuration based on the model source:
   * | `modelSource` | Model configuration |
   * | --- | --- |
   * | `PLATFORM` | Uses a platform model. Provide `model.modelConnectionId` and `model.modelName`. |
   * | `RUNTIME` | The model is managed by the external runtime environment. Do not submit `model`. |
   * If `modelSource` is omitted but `model` is provided, it is processed as `PLATFORM`. If both are omitted, the agent cannot be created.
   * Configure instructions, MCP tools, and skills through `instruction`, `tools`, and `skills`. You can also reference an agent template through `template.aiRegistry`. The external process is deployed by the caller. This operation does not create a platform runtime instance.
   * ### Onboarding sequence
   * **Step 1:** After creation, save the `agentId` and call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the configuration processing result.
   * **Step 2:** After the latest configuration takes effect, call [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions) to obtain the available onboarding networks.
   * **Step 3:** Select an available network and call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain the onboarding token and CMS configuration. The external process completes the onboarding.
   * `clientToken` is a reserved query parameter and currently does not provide idempotency guarantees.
   * 
   * @param tmpReq - CreateExternalAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExternalAgentResponse
   */
  async createExternalAgentWithOptions(workspaceId: string, tmpReq: $_model.CreateExternalAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExternalAgentResponse> {
    tmpReq.validate();
    let request = new $_model.CreateExternalAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExternalAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExternalAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateExternalAgentResponse({}));
  }

  /**
   * Creates an agent that runs in an external environment, saves the configurations for the platform model, instructions, tools, and skills, and asynchronously processes the onboarding configuration.
   * 
   * @remarks
   * Registers an agent hosted in the user\\"s runtime environment, which corresponds to the "Managed Agent" in the console. After registration, you can continue to obtain onboarding information and complete the connection.
   * ### Configure a managed agent
   * Provide `name`, and select the configuration based on the model source:
   * | `modelSource` | Model configuration |
   * | --- | --- |
   * | `PLATFORM` | Uses a platform model. Provide `model.modelConnectionId` and `model.modelName`. |
   * | `RUNTIME` | The model is managed by the external runtime environment. Do not submit `model`. |
   * If `modelSource` is omitted but `model` is provided, it is processed as `PLATFORM`. If both are omitted, the agent cannot be created.
   * Configure instructions, MCP tools, and skills through `instruction`, `tools`, and `skills`. You can also reference an agent template through `template.aiRegistry`. The external process is deployed by the caller. This operation does not create a platform runtime instance.
   * ### Onboarding sequence
   * **Step 1:** After creation, save the `agentId` and call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the configuration processing result.
   * **Step 2:** After the latest configuration takes effect, call [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions) to obtain the available onboarding networks.
   * **Step 3:** Select an available network and call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain the onboarding token and CMS configuration. The external process completes the onboarding.
   * `clientToken` is a reserved query parameter and currently does not provide idempotency guarantees.
   * 
   * @param request - CreateExternalAgentRequest
   * @returns CreateExternalAgentResponse
   */
  async createExternalAgent(workspaceId: string, request: $_model.CreateExternalAgentRequest): Promise<$_model.CreateExternalAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createExternalAgentWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Issues a network access token for an active managed agent and returns the CMS configuration.
   * 
   * @remarks
   * Issues an access token and connection configurations for a registered and active managed agent to complete onboarding in the runtime environment where the agent resides.
   * ### Prerequisites and parameters
   * The managed agent must be in the running state, and the latest configuration must be in effect. First, query the available networks by calling [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions).
   * Pass `networkType` as a query parameter. Valid values: `INTRANET` (internal network) and `INTERNET` (Internet). The selected endpoint must be available.
   * ### Use the response
   * Pass the `bootstrapToken` to the external runtime process to complete onboarding. The `tokenFingerprint` is used to identify the token and cannot be used as a substitute for the token. The `cms` field contains the observability reporting configuration for the corresponding network. Configure the endpoint, workspace, and license key as provided in the response.
   * 
   * @param request - CreateExternalAgentBootstrapTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExternalAgentBootstrapTokenResponse
   */
  async createExternalAgentBootstrapTokenWithOptions(workspaceId: string, agentId: string, request: $_model.CreateExternalAgentBootstrapTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExternalAgentBootstrapTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.networkType)) {
      query["networkType"] = request.networkType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExternalAgentBootstrapToken",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents/${$dara.URL.percentEncode(agentId)}/bootstrap/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExternalAgentBootstrapTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateExternalAgentBootstrapTokenResponse({}));
  }

  /**
   * Issues a network access token for an active managed agent and returns the CMS configuration.
   * 
   * @remarks
   * Issues an access token and connection configurations for a registered and active managed agent to complete onboarding in the runtime environment where the agent resides.
   * ### Prerequisites and parameters
   * The managed agent must be in the running state, and the latest configuration must be in effect. First, query the available networks by calling [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions).
   * Pass `networkType` as a query parameter. Valid values: `INTRANET` (internal network) and `INTERNET` (Internet). The selected endpoint must be available.
   * ### Use the response
   * Pass the `bootstrapToken` to the external runtime process to complete onboarding. The `tokenFingerprint` is used to identify the token and cannot be used as a substitute for the token. The `cms` field contains the observability reporting configuration for the corresponding network. Configure the endpoint, workspace, and license key as provided in the response.
   * 
   * @param request - CreateExternalAgentBootstrapTokenRequest
   * @returns CreateExternalAgentBootstrapTokenResponse
   */
  async createExternalAgentBootstrapToken(workspaceId: string, agentId: string, request: $_model.CreateExternalAgentBootstrapTokenRequest): Promise<$_model.CreateExternalAgentBootstrapTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createExternalAgentBootstrapTokenWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Integrates DingTalk, Lark, or a custom identity source into a workspace for enterprise account logon and user synchronization.
   * 
   * @remarks
   * Integrates an enterprise identity source into a workspace to allow application users to log on with enterprise accounts or synchronize users from the enterprise address book to the workspace.
   * DingTalk, Lark, and custom identity sources (CustomSSO) are supported. A workspace can be bound to only one identity source. To change the integration method, you must unbind the current identity source first.
   * ### Select an integration method
   * | Integration method | Scenario | Task completed by this operation |
   * | --- | --- | --- |
   * | DingTalk or Lark | The enterprise already uses DingTalk or Lark and wants to integrate enterprise accounts and the address book. | Saves the enterprise application credentials and establishes a binding for subsequent logon and address book synchronization configuration. |
   * | Custom identity source (CustomSSO) | The enterprise wants to integrate its own identity authentication and user management system. | Creates a shared user pool to prepare for subsequent SAML single sign-on (SSO) and SCIM user synchronization configuration. |
   * A user pool is used to store application users and identity integration configurations. SAML handles enterprise account logon. SCIM handles provisioning users from the enterprise identity system to the user pool. You can configure these two capabilities separately.
   * ### Bind DingTalk or Lark
   * Enter the enterprise application credentials in metadata. DingTalk requires appKey, appSecret, and corpId. Lark requires appId and appSecret.
   * Logon is enabled by default. A user synchronization task is executed by default upon the first binding. If you want to select departments before synchronization, set syncOnBind to false.
   * Subsequent address book change synchronization is controlled by syncEnabled and is disabled by default. When enabled, you must also provide encryptKey and verificationToken.
   * ### Bind a custom identity source
   * When you create a CustomSSO binding, you only need to specify the identity source type:
   * ```http
   * POST /workspaces/{workspaceId}/identity-providers
   * {"identityProviderType":"CustomSSO"}
   * ```
   * This call only creates a user pool. Logon and user synchronization are disabled by default. Do not fill in metadata or enable loginEnabled and syncEnabled during creation.
   * After creation, query the progress by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). A return value of WAITING_CONFIGURATION indicates that the user pool is created and you can proceed with the integration configuration:
   * - **Integrate enterprise account logon**: Call [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) to obtain the SAML integration information of AgentCore and configure it in the enterprise identity system. Then, call [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) to save the SAML configuration of the enterprise identity system and enable logon as needed.
   * - **Integrate user synchronization**: Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to obtain the SCIM receiving endpoint and credentials, and configure them in the enterprise identity system. After the external configuration is complete, call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM) to enable AgentCore user synchronization.
   * The two processes are independent of each other. You can select one or both based on your business requirements.
   * 
   * @param tmpReq - CreateIdentityProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIdentityProviderResponse
   */
  async createIdentityProviderWithOptions(workspaceId: string, tmpReq: $_model.CreateIdentityProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIdentityProviderResponse> {
    tmpReq.validate();
    let request = new $_model.CreateIdentityProviderShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIdentityProvider",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIdentityProviderResponse>(await this.callApi(params, req, runtime), new $_model.CreateIdentityProviderResponse({}));
  }

  /**
   * Integrates DingTalk, Lark, or a custom identity source into a workspace for enterprise account logon and user synchronization.
   * 
   * @remarks
   * Integrates an enterprise identity source into a workspace to allow application users to log on with enterprise accounts or synchronize users from the enterprise address book to the workspace.
   * DingTalk, Lark, and custom identity sources (CustomSSO) are supported. A workspace can be bound to only one identity source. To change the integration method, you must unbind the current identity source first.
   * ### Select an integration method
   * | Integration method | Scenario | Task completed by this operation |
   * | --- | --- | --- |
   * | DingTalk or Lark | The enterprise already uses DingTalk or Lark and wants to integrate enterprise accounts and the address book. | Saves the enterprise application credentials and establishes a binding for subsequent logon and address book synchronization configuration. |
   * | Custom identity source (CustomSSO) | The enterprise wants to integrate its own identity authentication and user management system. | Creates a shared user pool to prepare for subsequent SAML single sign-on (SSO) and SCIM user synchronization configuration. |
   * A user pool is used to store application users and identity integration configurations. SAML handles enterprise account logon. SCIM handles provisioning users from the enterprise identity system to the user pool. You can configure these two capabilities separately.
   * ### Bind DingTalk or Lark
   * Enter the enterprise application credentials in metadata. DingTalk requires appKey, appSecret, and corpId. Lark requires appId and appSecret.
   * Logon is enabled by default. A user synchronization task is executed by default upon the first binding. If you want to select departments before synchronization, set syncOnBind to false.
   * Subsequent address book change synchronization is controlled by syncEnabled and is disabled by default. When enabled, you must also provide encryptKey and verificationToken.
   * ### Bind a custom identity source
   * When you create a CustomSSO binding, you only need to specify the identity source type:
   * ```http
   * POST /workspaces/{workspaceId}/identity-providers
   * {"identityProviderType":"CustomSSO"}
   * ```
   * This call only creates a user pool. Logon and user synchronization are disabled by default. Do not fill in metadata or enable loginEnabled and syncEnabled during creation.
   * After creation, query the progress by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). A return value of WAITING_CONFIGURATION indicates that the user pool is created and you can proceed with the integration configuration:
   * - **Integrate enterprise account logon**: Call [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) to obtain the SAML integration information of AgentCore and configure it in the enterprise identity system. Then, call [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) to save the SAML configuration of the enterprise identity system and enable logon as needed.
   * - **Integrate user synchronization**: Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to obtain the SCIM receiving endpoint and credentials, and configure them in the enterprise identity system. After the external configuration is complete, call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM) to enable AgentCore user synchronization.
   * The two processes are independent of each other. You can select one or both based on your business requirements.
   * 
   * @param request - CreateIdentityProviderRequest
   * @returns CreateIdentityProviderResponse
   */
  async createIdentityProvider(workspaceId: string, request: $_model.CreateIdentityProviderRequest): Promise<$_model.CreateIdentityProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createIdentityProviderWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Issues a SCIM credential explicitly and returns the plaintext token only for the current request. A maximum of two credentials are allowed per pool. This operation does not automatically revoke old credentials or enable AgentCore user synchronization.
   * 
   * @remarks
   * Creates a SCIM access token to authorize an enterprise identity system to send user provisioning requests to AgentCore. For example, if you plan to replace the token used by your enterprise identity system, you can create a new token first and revoke the old one after the switchover is complete.
   * SCIM is a user provisioning protocol. The enterprise identity system sends user information by using the receiving endpoint and the access token.
   * ### Before you begin
   * A `CustomSSO` binding is created, and the SCIM receiving endpoint is enabled by calling [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM).
   * A maximum of two SCIM credentials can be retained in the same user pool. If the limit is reached, call [ListIdentityProviderSCIMCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderSCIMCredentials) to view existing credentials and revoke the credentials that are no longer in use.
   * ### What to do next
   * **Step 1:** Save the plaintext of the `token` in the response. The token is returned only when it is created. You can only query the credential summary later.
   * **Step 2:** Configure the receiving endpoint and the new token in the enterprise identity system.
   * **Step 3:** After you confirm that the enterprise identity system uses the new token, call [DeleteIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteIdentityProviderSCIMCredential) to revoke the old token as needed.
   * If the creation response is lost, query the credential list to verify the creation result. This prevents duplicate creations that consume the credential quota. The user synchronization switch is configured separately by calling [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * 
   * @param request - CreateIdentityProviderSCIMCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIdentityProviderSCIMCredentialResponse
   */
  async createIdentityProviderSCIMCredentialWithOptions(workspaceId: string, request: $_model.CreateIdentityProviderSCIMCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIdentityProviderSCIMCredentialResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIdentityProviderSCIMCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning/credentials`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIdentityProviderSCIMCredentialResponse>(await this.callApi(params, req, runtime), new $_model.CreateIdentityProviderSCIMCredentialResponse({}));
  }

  /**
   * Issues a SCIM credential explicitly and returns the plaintext token only for the current request. A maximum of two credentials are allowed per pool. This operation does not automatically revoke old credentials or enable AgentCore user synchronization.
   * 
   * @remarks
   * Creates a SCIM access token to authorize an enterprise identity system to send user provisioning requests to AgentCore. For example, if you plan to replace the token used by your enterprise identity system, you can create a new token first and revoke the old one after the switchover is complete.
   * SCIM is a user provisioning protocol. The enterprise identity system sends user information by using the receiving endpoint and the access token.
   * ### Before you begin
   * A `CustomSSO` binding is created, and the SCIM receiving endpoint is enabled by calling [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM).
   * A maximum of two SCIM credentials can be retained in the same user pool. If the limit is reached, call [ListIdentityProviderSCIMCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderSCIMCredentials) to view existing credentials and revoke the credentials that are no longer in use.
   * ### What to do next
   * **Step 1:** Save the plaintext of the `token` in the response. The token is returned only when it is created. You can only query the credential summary later.
   * **Step 2:** Configure the receiving endpoint and the new token in the enterprise identity system.
   * **Step 3:** After you confirm that the enterprise identity system uses the new token, call [DeleteIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteIdentityProviderSCIMCredential) to revoke the old token as needed.
   * If the creation response is lost, query the credential list to verify the creation result. This prevents duplicate creations that consume the credential quota. The user synchronization switch is configured separately by calling [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * 
   * @param request - CreateIdentityProviderSCIMCredentialRequest
   * @returns CreateIdentityProviderSCIMCredentialResponse
   */
  async createIdentityProviderSCIMCredential(workspaceId: string, request: $_model.CreateIdentityProviderSCIMCredentialRequest): Promise<$_model.CreateIdentityProviderSCIMCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createIdentityProviderSCIMCredentialWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Initiates manual synchronization for an identity provider.
   * 
   * @remarks
   * Synchronizes users from an enterprise identity provider to a workspace based on the saved department scope. This is applicable for importing users for the first time or manually updating workspace users after adjusting the synchronization scope.
   * ### Prerequisites
   * - The identity provider is configured and its status is `READY`. You can also re-initiate synchronization if the status is `SYNC_FAILED` after a previous synchronization failure.
   * - The user pool is ready, and no identity provider operations are in progress.
   * - Manual synchronization uses the saved `syncScope`. You do not need to enable `syncEnabled`, which is used for subsequent directory change synchronization.
   * ### Steps for synchronizing by department
   * **Step 1:** Query departments by calling [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments) and select the scope to synchronize.
   * **Step 2:** Save the `syncScope` by calling [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider), and then call [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) to wait for the configuration processing to complete.
   * **Step 3:** Call this operation to initiate synchronization and save the returned `taskId`.
   * **Step 4:** Query the progress by calling [GetIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSyncJob). After the synchronization is complete, view the workspace user list.
   * If you want to select departments before the initial synchronization, set `syncOnBind=false` when creating the identity provider, and then perform the preceding steps.
   * ### Synchronization results and re-execution
   * Synchronization is subject to the maximum number of users allowed in the workspace. Narrowing the synchronization scope does not automatically delete users that have already been synchronized.
   * Each successful initiation creates a new synchronization task. If a request times out or the response is lost, check the identity provider status by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) before deciding whether to resubmit the request.
   * 
   * @param request - CreateIdentityProviderSyncJobRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIdentityProviderSyncJobResponse
   */
  async createIdentityProviderSyncJobWithOptions(workspaceId: string, identityProviderType: string, request: $_model.CreateIdentityProviderSyncJobRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIdentityProviderSyncJobResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIdentityProviderSyncJob",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}/sync-jobs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIdentityProviderSyncJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateIdentityProviderSyncJobResponse({}));
  }

  /**
   * Initiates manual synchronization for an identity provider.
   * 
   * @remarks
   * Synchronizes users from an enterprise identity provider to a workspace based on the saved department scope. This is applicable for importing users for the first time or manually updating workspace users after adjusting the synchronization scope.
   * ### Prerequisites
   * - The identity provider is configured and its status is `READY`. You can also re-initiate synchronization if the status is `SYNC_FAILED` after a previous synchronization failure.
   * - The user pool is ready, and no identity provider operations are in progress.
   * - Manual synchronization uses the saved `syncScope`. You do not need to enable `syncEnabled`, which is used for subsequent directory change synchronization.
   * ### Steps for synchronizing by department
   * **Step 1:** Query departments by calling [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments) and select the scope to synchronize.
   * **Step 2:** Save the `syncScope` by calling [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider), and then call [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) to wait for the configuration processing to complete.
   * **Step 3:** Call this operation to initiate synchronization and save the returned `taskId`.
   * **Step 4:** Query the progress by calling [GetIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSyncJob). After the synchronization is complete, view the workspace user list.
   * If you want to select departments before the initial synchronization, set `syncOnBind=false` when creating the identity provider, and then perform the preceding steps.
   * ### Synchronization results and re-execution
   * Synchronization is subject to the maximum number of users allowed in the workspace. Narrowing the synchronization scope does not automatically delete users that have already been synchronized.
   * Each successful initiation creates a new synchronization task. If a request times out or the response is lost, check the identity provider status by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) before deciding whether to resubmit the request.
   * 
   * @param request - CreateIdentityProviderSyncJobRequest
   * @returns CreateIdentityProviderSyncJobResponse
   */
  async createIdentityProviderSyncJob(workspaceId: string, identityProviderType: string, request: $_model.CreateIdentityProviderSyncJobRequest): Promise<$_model.CreateIdentityProviderSyncJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createIdentityProviderSyncJobWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Creates or reuses a cache for an ACR Enterprise Edition image in a workspace, and returns the cache status upon acceptance.
   * 
   * @remarks
   * Pre-builds or reuses an ACR Enterprise Edition image cache for custom code or image agents for subsequent deployment and startup.
   * ### Request parameters
   * regionId, workspaceId, and clientToken are passed as query parameters. The region must match the entry endpoint and the workspace.
   * The JSON request body provides acrInstanceId, namespace, repository, and tag. For repository, specify only the repository name without repeating the namespace. The source repository must have pull authorization for the workspace resource role. You can obtain the authorization URL by calling [GetWorkspaceAcrRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAcrRamAuthorizeUrl).
   * ### Transfer network
   * Both accessInternet and accessVpc must be provided, and at least one must be set to true. The server validates this based on the workspace network conditions. These parameters control the source reading and transfer for the current operation and do not modify the runtime network of the agent.
   * ### Acceptance and readiness
   * A successful response returns the current cache snapshot. PENDING indicates that the cache is being prepared, READY indicates that the cache is ready, and FAILED indicates a failure. For failures, check the error field. Save the imageId and call [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache) to query subsequent results. The digest field may be empty if the image digest has not been parsed.
   * Currently, clientToken is only validated to ensure it is not empty. It does not guarantee deduplication or recovery of the original acceptance result based on this token. If the result is not confirmed, query the existing cache first.
   * 
   * @param tmpReq - CreateImageCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageCacheResponse
   */
  async createImageCacheWithOptions(tmpReq: $_model.CreateImageCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageCacheResponse> {
    tmpReq.validate();
    let request = new $_model.CreateImageCacheShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageCache",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/image-caches`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageCacheResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageCacheResponse({}));
  }

  /**
   * Creates or reuses a cache for an ACR Enterprise Edition image in a workspace, and returns the cache status upon acceptance.
   * 
   * @remarks
   * Pre-builds or reuses an ACR Enterprise Edition image cache for custom code or image agents for subsequent deployment and startup.
   * ### Request parameters
   * regionId, workspaceId, and clientToken are passed as query parameters. The region must match the entry endpoint and the workspace.
   * The JSON request body provides acrInstanceId, namespace, repository, and tag. For repository, specify only the repository name without repeating the namespace. The source repository must have pull authorization for the workspace resource role. You can obtain the authorization URL by calling [GetWorkspaceAcrRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAcrRamAuthorizeUrl).
   * ### Transfer network
   * Both accessInternet and accessVpc must be provided, and at least one must be set to true. The server validates this based on the workspace network conditions. These parameters control the source reading and transfer for the current operation and do not modify the runtime network of the agent.
   * ### Acceptance and readiness
   * A successful response returns the current cache snapshot. PENDING indicates that the cache is being prepared, READY indicates that the cache is ready, and FAILED indicates a failure. For failures, check the error field. Save the imageId and call [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache) to query subsequent results. The digest field may be empty if the image digest has not been parsed.
   * Currently, clientToken is only validated to ensure it is not empty. It does not guarantee deduplication or recovery of the original acceptance result based on this token. If the result is not confirmed, query the existing cache first.
   * 
   * @param request - CreateImageCacheRequest
   * @returns CreateImageCacheResponse
   */
  async createImageCache(request: $_model.CreateImageCacheRequest): Promise<$_model.CreateImageCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createImageCacheWithOptions(request, headers, runtime);
  }

  /**
   * Creates a knowledge base in a specified workspace of the current tenant, and persistently binds the trusted tenantId and workspaceId. The creation process is asynchronous, and the response returns the resource status. You can query the status and lastError by calling GetKnowledgeBase or ListKnowledgeBases.
   * 
   * @remarks
   * Creates a knowledge base in a specified workspace. Multimodal capabilities are enabled by default for standard platform libraries. The creation process is asynchronous. You can query the status and lastError by calling GetKnowledgeBase or ListKnowledgeBases.
   * 
   * @param tmpReq - CreateKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseResponse
   */
  async createKnowledgeBaseWithOptions(workspaceId: string, tmpReq: $_model.CreateKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseResponse> {
    tmpReq.validate();
    let request = new $_model.CreateKnowledgeBaseShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBase",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseResponse({}));
  }

  /**
   * Creates a knowledge base in a specified workspace of the current tenant, and persistently binds the trusted tenantId and workspaceId. The creation process is asynchronous, and the response returns the resource status. You can query the status and lastError by calling GetKnowledgeBase or ListKnowledgeBases.
   * 
   * @remarks
   * Creates a knowledge base in a specified workspace. Multimodal capabilities are enabled by default for standard platform libraries. The creation process is asynchronous. You can query the status and lastError by calling GetKnowledgeBase or ListKnowledgeBases.
   * 
   * @param request - CreateKnowledgeBaseRequest
   * @returns CreateKnowledgeBaseResponse
   */
  async createKnowledgeBase(workspaceId: string, request: $_model.CreateKnowledgeBaseRequest): Promise<$_model.CreateKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a managed Harness agent in a specified workspace, configures the harness, model, skills, and runtime resources, and deploys it asynchronously.
   * 
   * @remarks
   * Creates an agent by using a platform-managed runtime framework. This corresponds to the Managed Harness creation method in the console, where you can configure models, instructions, and skills.
   * ### Required configurations
   * Submit `name`, `model`, and `runtime`. The `runtime` parameter must include both `compute` and `sessionPolicy`. The agent is deployed and run by the platform. You do not need to provide a code package or container image.
   * ### Harness and models
   * | Harness | Model and connector configurations |
   * | --- | --- |
   * | `qwenpaw` | This type is used by default if `harness` is omitted during creation. Set `model.modelConnectionId` to the workspace model connection ID, and set `model.modelName` to the name of a model created under this connection. |
   * | `qodercli` | The qodercli connector must be enabled in the workspace. Set `model.modelConnectionId` to the model identifier returned by `ListConnectorModels`. `model.modelName` can be omitted. |
   * `harness` is an object, such as `{"type":"qwenpaw"}`. For qodercli, set `harness.configuration.connectorServiceAccountKey` to the account key record ID returned by `ListConnectors`, not the original service account key. This field can be omitted if there is only one key record, but it must be specified if there are multiple records. `connectorServiceAccountName` is the account name. Do not specify these two binding fields for qwenpaw.
   * The harness type cannot be changed after creation.
   * ### Instructions, templates, and skills
   * `skills` uses the skill names in the workspace AI Registry. If `sourceType=REFERENCE`, versions are referenced by `versionSelector`: use `LABEL` with a tag name, or `VERSION` with a specific version number. If the selector is omitted, `LABEL/latest` is used. If `sourceType=STATIC`, static files included in the package are used, and no version selector is provided.
   * For `template.aiRegistry`, specify the agent template name and an optional version. If the version is omitted during creation, the published version is resolved and fixed. When a template is used, `instruction`, `promptVariables`, and `subAgents` are derived from the template, and the corresponding fields in the current request do not take effect. Explicit skills and template skills are recorded separately. You can query the target and effective versions by using `configuredSkills` and `skills`.
   * If no template is used, you can set instructions by using `instruction`, declare variables by using `promptVariables`, and configure up to 20 sub-agents by using `subAgents`. The name and instruction of each sub-agent cannot be empty, and the name of each sub-agent must be unique. Tools currently use `tools[].type=MCP`.
   * ### Runtime configurations and mounts
   * Fields omitted in `runtime.hpa` use the following default values:
   * | Field | Default value | Valid values and description |
   * | --- | --- | --- |
   * | `enabled` | `false` | Specifies whether to enable elastic scaling. |
   * | `minSandboxCount` | `1` | The minimum number of instances. Valid values: 0 to 100. |
   * | `maxSandboxCount` | `10` | The maximum number of instances. Valid values: 0 to 100. The value cannot be less than the minimum number. |
   * | `maxConcurrentSessionsPerSandbox` | `20` | The maximum number of concurrent sessions per instance. Valid values: 1 to 100. |
   * | `sessionTtlSeconds` | `600` | The maximum idle time for a session, in seconds. Valid values: 20 to 86400. |
   * If `sessionPolicy.type=ISOLATED_HEADER_FIELD`, you must provide `headerName`. Do not specify this field for other policies.
   * If `network` is provided, you must specify both `accessInternet.enabled` and `accessVpc.enabled`. Actual access is restricted by the workspace network configurations.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. The mount target `mountPath` uses an absolute path in the container, such as `/data/train`. It cannot conflict with platform-reserved directories, and it cannot be duplicated or form parent-child directory overwrites.
   * File mounts are used to allow the agent to access persistent data. When you use AgenticFS, you can first complete access point authorization by using `GetWorkspaceAgenticFsMountRamAuthorizeUrl`.
   * The `path` for an OSS mount must be a non-empty directory prefix in a bucket. The `server` for an AgenticFS mount is the access point domain name, without a protocol, port, or path. The `path` is an existing non-empty relative directory in the access point. You cannot mount the root directory of the access point. If `readOnly` is omitted, the default value is `false`.
   * `environment.variables` configures environment variables, and `environment.credentialReferences` references workspace credentials. Environment variable names must be non-empty and unique, and values must be strings.
   * ### Query deployment results
   * A successful response indicates that the request is accepted. Save the `agentId` and use `GetManagedAgent` to query `latestVersionStatus`, `status`, and `sandboxPhaseCounts` to confirm the configuration processing and instance status. `clientToken` is a reserved query parameter and currently does not provide idempotency guarantees.
   * 
   * @param tmpReq - CreateManagedAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateManagedAgentResponse
   */
  async createManagedAgentWithOptions(workspaceId: string, tmpReq: $_model.CreateManagedAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateManagedAgentResponse> {
    tmpReq.validate();
    let request = new $_model.CreateManagedAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateManagedAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateManagedAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateManagedAgentResponse({}));
  }

  /**
   * Creates a managed Harness agent in a specified workspace, configures the harness, model, skills, and runtime resources, and deploys it asynchronously.
   * 
   * @remarks
   * Creates an agent by using a platform-managed runtime framework. This corresponds to the Managed Harness creation method in the console, where you can configure models, instructions, and skills.
   * ### Required configurations
   * Submit `name`, `model`, and `runtime`. The `runtime` parameter must include both `compute` and `sessionPolicy`. The agent is deployed and run by the platform. You do not need to provide a code package or container image.
   * ### Harness and models
   * | Harness | Model and connector configurations |
   * | --- | --- |
   * | `qwenpaw` | This type is used by default if `harness` is omitted during creation. Set `model.modelConnectionId` to the workspace model connection ID, and set `model.modelName` to the name of a model created under this connection. |
   * | `qodercli` | The qodercli connector must be enabled in the workspace. Set `model.modelConnectionId` to the model identifier returned by `ListConnectorModels`. `model.modelName` can be omitted. |
   * `harness` is an object, such as `{"type":"qwenpaw"}`. For qodercli, set `harness.configuration.connectorServiceAccountKey` to the account key record ID returned by `ListConnectors`, not the original service account key. This field can be omitted if there is only one key record, but it must be specified if there are multiple records. `connectorServiceAccountName` is the account name. Do not specify these two binding fields for qwenpaw.
   * The harness type cannot be changed after creation.
   * ### Instructions, templates, and skills
   * `skills` uses the skill names in the workspace AI Registry. If `sourceType=REFERENCE`, versions are referenced by `versionSelector`: use `LABEL` with a tag name, or `VERSION` with a specific version number. If the selector is omitted, `LABEL/latest` is used. If `sourceType=STATIC`, static files included in the package are used, and no version selector is provided.
   * For `template.aiRegistry`, specify the agent template name and an optional version. If the version is omitted during creation, the published version is resolved and fixed. When a template is used, `instruction`, `promptVariables`, and `subAgents` are derived from the template, and the corresponding fields in the current request do not take effect. Explicit skills and template skills are recorded separately. You can query the target and effective versions by using `configuredSkills` and `skills`.
   * If no template is used, you can set instructions by using `instruction`, declare variables by using `promptVariables`, and configure up to 20 sub-agents by using `subAgents`. The name and instruction of each sub-agent cannot be empty, and the name of each sub-agent must be unique. Tools currently use `tools[].type=MCP`.
   * ### Runtime configurations and mounts
   * Fields omitted in `runtime.hpa` use the following default values:
   * | Field | Default value | Valid values and description |
   * | --- | --- | --- |
   * | `enabled` | `false` | Specifies whether to enable elastic scaling. |
   * | `minSandboxCount` | `1` | The minimum number of instances. Valid values: 0 to 100. |
   * | `maxSandboxCount` | `10` | The maximum number of instances. Valid values: 0 to 100. The value cannot be less than the minimum number. |
   * | `maxConcurrentSessionsPerSandbox` | `20` | The maximum number of concurrent sessions per instance. Valid values: 1 to 100. |
   * | `sessionTtlSeconds` | `600` | The maximum idle time for a session, in seconds. Valid values: 20 to 86400. |
   * If `sessionPolicy.type=ISOLATED_HEADER_FIELD`, you must provide `headerName`. Do not specify this field for other policies.
   * If `network` is provided, you must specify both `accessInternet.enabled` and `accessVpc.enabled`. Actual access is restricted by the workspace network configurations.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. The mount target `mountPath` uses an absolute path in the container, such as `/data/train`. It cannot conflict with platform-reserved directories, and it cannot be duplicated or form parent-child directory overwrites.
   * File mounts are used to allow the agent to access persistent data. When you use AgenticFS, you can first complete access point authorization by using `GetWorkspaceAgenticFsMountRamAuthorizeUrl`.
   * The `path` for an OSS mount must be a non-empty directory prefix in a bucket. The `server` for an AgenticFS mount is the access point domain name, without a protocol, port, or path. The `path` is an existing non-empty relative directory in the access point. You cannot mount the root directory of the access point. If `readOnly` is omitted, the default value is `false`.
   * `environment.variables` configures environment variables, and `environment.credentialReferences` references workspace credentials. Environment variable names must be non-empty and unique, and values must be strings.
   * ### Query deployment results
   * A successful response indicates that the request is accepted. Save the `agentId` and use `GetManagedAgent` to query `latestVersionStatus`, `status`, and `sandboxPhaseCounts` to confirm the configuration processing and instance status. `clientToken` is a reserved query parameter and currently does not provide idempotency guarantees.
   * 
   * @param request - CreateManagedAgentRequest
   * @returns CreateManagedAgentResponse
   */
  async createManagedAgent(workspaceId: string, request: $_model.CreateManagedAgentRequest): Promise<$_model.CreateManagedAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createManagedAgentWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates an MCP service in a specified workspace. The creation process is asynchronous. You can check the returned status or use the query API to confirm whether the service is ready.
   * 
   * @remarks
   * Creates an MCP service in a workspace for agents to use the tools provided by the service.
   * The creation process is executed asynchronously. After submission, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to check whether the service is ready.
   * When deploying with a local code package, first call [GetMcpCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcpCodePackageUploadUrl) to obtain the URL and upload the file, and then fill the returned code package token into the deployment configuration.
   * The clientToken parameter does not provide idempotency guarantees. If the request result is not confirmed, query existing services before deciding whether to create a new one.
   * 
   * @param tmpReq - CreateMcpRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMcpResponse
   */
  async createMcpWithOptions(workspaceId: string, tmpReq: $_model.CreateMcpRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMcpResponse> {
    tmpReq.validate();
    let request = new $_model.CreateMcpShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMcp",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMcpResponse>(await this.callApi(params, req, runtime), new $_model.CreateMcpResponse({}));
  }

  /**
   * Creates an MCP service in a specified workspace. The creation process is asynchronous. You can check the returned status or use the query API to confirm whether the service is ready.
   * 
   * @remarks
   * Creates an MCP service in a workspace for agents to use the tools provided by the service.
   * The creation process is executed asynchronously. After submission, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to check whether the service is ready.
   * When deploying with a local code package, first call [GetMcpCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcpCodePackageUploadUrl) to obtain the URL and upload the file, and then fill the returned code package token into the deployment configuration.
   * The clientToken parameter does not provide idempotency guarantees. If the request result is not confirmed, query existing services before deciding whether to create a new one.
   * 
   * @param request - CreateMcpRequest
   * @returns CreateMcpResponse
   */
  async createMcp(workspaceId: string, request: $_model.CreateMcpRequest): Promise<$_model.CreateMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMcpWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates an extraction rule for a memory store, specifying the rule name, enabling status, and extraction strategy. After the rule is enabled, extraction is triggered when 8 pending extraction events accumulate in a session or when no new pending extraction events are added for 60 consecutive seconds.
   * 
   * @remarks
   * Creates an extraction rule for a memory store, specifying the rule name, enabling status, and extraction strategy. After the rule is enabled, extraction is triggered when 8 pending extraction events accumulate in a session or when no new pending extraction events are added for 60 consecutive seconds.
   * 
   * @param tmpReq - CreateMemoryRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMemoryRuleResponse
   */
  async createMemoryRuleWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.CreateMemoryRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMemoryRuleResponse> {
    tmpReq.validate();
    let request = new $_model.CreateMemoryRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMemoryRule",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMemoryRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateMemoryRuleResponse({}));
  }

  /**
   * Creates an extraction rule for a memory store, specifying the rule name, enabling status, and extraction strategy. After the rule is enabled, extraction is triggered when 8 pending extraction events accumulate in a session or when no new pending extraction events are added for 60 consecutive seconds.
   * 
   * @remarks
   * Creates an extraction rule for a memory store, specifying the rule name, enabling status, and extraction strategy. After the rule is enabled, extraction is triggered when 8 pending extraction events accumulate in a session or when no new pending extraction events are added for 60 consecutive seconds.
   * 
   * @param request - CreateMemoryRuleRequest
   * @returns CreateMemoryRuleResponse
   */
  async createMemoryRule(workspaceId: string, memoryStoreName: string, request: $_model.CreateMemoryRuleRequest): Promise<$_model.CreateMemoryRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMemoryRuleWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Creates a long-term memory store in a specified workspace.
   * 
   * @remarks
   * Creates a long-term memory store (MemoryStore) in a workspace to organize the long-term memories and source sessions of an agent.
   * After creation, you can write messages or text by using [AddMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/AddMemories) and retrieve memories by semantics by using [SearchMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/SearchMemories).
   * 
   * @param tmpReq - CreateMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMemoryStoreResponse
   */
  async createMemoryStoreWithOptions(workspaceId: string, tmpReq: $_model.CreateMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMemoryStoreResponse> {
    tmpReq.validate();
    let request = new $_model.CreateMemoryStoreShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMemoryStore",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateMemoryStoreResponse({}));
  }

  /**
   * Creates a long-term memory store in a specified workspace.
   * 
   * @remarks
   * Creates a long-term memory store (MemoryStore) in a workspace to organize the long-term memories and source sessions of an agent.
   * After creation, you can write messages or text by using [AddMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/AddMemories) and retrieve memories by semantics by using [SearchMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/SearchMemories).
   * 
   * @param request - CreateMemoryStoreRequest
   * @returns CreateMemoryStoreResponse
   */
  async createMemoryStore(workspaceId: string, request: $_model.CreateMemoryStoreRequest): Promise<$_model.CreateMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMemoryStoreWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a model configuration under a model connection in a specified workspace for model creation.
   * 
   * @remarks
   * Creates a model configuration under a model connection in a workspace for model creation, allowing agents to select and invoke the model.
   * 
   * @param tmpReq - CreateModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelResponse
   */
  async createModelWithOptions(workspaceId: string, tmpReq: $_model.CreateModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelResponse> {
    tmpReq.validate();
    let request = new $_model.CreateModelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelResponse({}));
  }

  /**
   * Creates a model configuration under a model connection in a specified workspace for model creation.
   * 
   * @remarks
   * Creates a model configuration under a model connection in a workspace for model creation, allowing agents to select and invoke the model.
   * 
   * @param request - CreateModelRequest
   * @returns CreateModelResponse
   */
  async createModel(workspaceId: string, request: $_model.CreateModelRequest): Promise<$_model.CreateModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createModelWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a model connection in a specified workspace and configures the upstream model service endpoint, invoke protocol, and access credentials for model creation.
   * 
   * @remarks
   * Creates a model connection in a specified workspace and configures the upstream model service endpoint, invoke protocol, and access credentials for model creation.
   * 
   * @param tmpReq - CreateModelConnectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelConnectionResponse
   */
  async createModelConnectionWithOptions(workspaceId: string, tmpReq: $_model.CreateModelConnectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelConnectionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateModelConnectionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModelConnection",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/model-connections`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelConnectionResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelConnectionResponse({}));
  }

  /**
   * Creates a model connection in a specified workspace and configures the upstream model service endpoint, invoke protocol, and access credentials for model creation.
   * 
   * @remarks
   * Creates a model connection in a specified workspace and configures the upstream model service endpoint, invoke protocol, and access credentials for model creation.
   * 
   * @param request - CreateModelConnectionRequest
   * @returns CreateModelConnectionResponse
   */
  async createModelConnection(workspaceId: string, request: $_model.CreateModelConnectionRequest): Promise<$_model.CreateModelConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createModelConnectionWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates permission rules.
   * 
   * @remarks
   * Creates access rules in bulk for specified resources in a workspace to define which users or agents can or cannot access the resources.
   * 
   * @param tmpReq - CreatePermissionRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePermissionRulesResponse
   */
  async createPermissionRulesWithOptions(workspaceId: string, tmpReq: $_model.CreatePermissionRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePermissionRulesResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePermissionRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePermissionRules",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/permission-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePermissionRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreatePermissionRulesResponse({}));
  }

  /**
   * Creates permission rules.
   * 
   * @remarks
   * Creates access rules in bulk for specified resources in a workspace to define which users or agents can or cannot access the resources.
   * 
   * @param request - CreatePermissionRulesRequest
   * @returns CreatePermissionRulesResponse
   */
  async createPermissionRules(workspaceId: string, request: $_model.CreatePermissionRulesRequest): Promise<$_model.CreatePermissionRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPermissionRulesWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a service endpoint.
   * 
   * @remarks
   * Creates a named service endpoint that routes to a specific agent version within a specified workspace. For the Router type that runs independently, specifying target.agentVersion registers the independent deployment of the service endpoint. A successful response does not indicate that the deployment is complete. You must check the status of the service endpoint to confirm the deployment status. Service endpoints for collaboration components are created internally by the platform.
   * 
   * @param tmpReq - CreateServiceEndpointRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceEndpointResponse
   */
  async createServiceEndpointWithOptions(workspaceId: string, tmpReq: $_model.CreateServiceEndpointRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceEndpointResponse> {
    tmpReq.validate();
    let request = new $_model.CreateServiceEndpointShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceEndpoint",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/service-endpoints`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceEndpointResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceEndpointResponse({}));
  }

  /**
   * Creates a service endpoint.
   * 
   * @remarks
   * Creates a named service endpoint that routes to a specific agent version within a specified workspace. For the Router type that runs independently, specifying target.agentVersion registers the independent deployment of the service endpoint. A successful response does not indicate that the deployment is complete. You must check the status of the service endpoint to confirm the deployment status. Service endpoints for collaboration components are created internally by the platform.
   * 
   * @param request - CreateServiceEndpointRequest
   * @returns CreateServiceEndpointResponse
   */
  async createServiceEndpoint(workspaceId: string, request: $_model.CreateServiceEndpointRequest): Promise<$_model.CreateServiceEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceEndpointWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a skill in a specified workspace and generates an editable draft version. You can derive the draft from an existing version, or specify a target version and a commit message.
   * 
   * @remarks
   * Creates a skill and its draft in a workspace for editing skill instructions and related resources. You can derive the draft from an existing version, or specify a target version and a commit message.
   * 
   * @param tmpReq - CreateSkillDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSkillDraftResponse
   */
  async createSkillDraftWithOptions(workspaceId: string, tmpReq: $_model.CreateSkillDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSkillDraftResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSkillDraftShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSkillDraft",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSkillDraftResponse>(await this.callApi(params, req, runtime), new $_model.CreateSkillDraftResponse({}));
  }

  /**
   * Creates a skill in a specified workspace and generates an editable draft version. You can derive the draft from an existing version, or specify a target version and a commit message.
   * 
   * @remarks
   * Creates a skill and its draft in a workspace for editing skill instructions and related resources. You can derive the draft from an existing version, or specify a target version and a commit message.
   * 
   * @param request - CreateSkillDraftRequest
   * @returns CreateSkillDraftResponse
   */
  async createSkillDraft(workspaceId: string, request: $_model.CreateSkillDraftRequest): Promise<$_model.CreateSkillDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSkillDraftWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a team in a specified workspace and configures user members and agent members at the same time. The user members must include exactly one member with the ADMIN role, and the agent members can only have the LEADER or WORKER role.
   * 
   * @remarks
   * Creates a team in a specified workspace and configures user members and agent members at the same time.
   * 
   * @param tmpReq - CreateTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTeamResponse
   */
  async createTeamWithOptions(workspaceId: string, tmpReq: $_model.CreateTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTeamResponse> {
    tmpReq.validate();
    let request = new $_model.CreateTeamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTeam",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/teams`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTeamResponse>(await this.callApi(params, req, runtime), new $_model.CreateTeamResponse({}));
  }

  /**
   * Creates a team in a specified workspace and configures user members and agent members at the same time. The user members must include exactly one member with the ADMIN role, and the agent members can only have the LEADER or WORKER role.
   * 
   * @remarks
   * Creates a team in a specified workspace and configures user members and agent members at the same time.
   * 
   * @param request - CreateTeamRequest
   * @returns CreateTeamResponse
   */
  async createTeam(workspaceId: string, request: $_model.CreateTeamRequest): Promise<$_model.CreateTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTeamWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates a user in a specified workspace. The username must be unique within the workspace, can contain only lowercase letters, digits, and hyphens, and cannot be a reserved name such as manager, admin, or any name starting with worker-. If the password is not specified, the server generates an initial password and returns it in the initialPassword field of the response.
   * 
   * @remarks
   * Creates a user in a workspace for member collaboration and application access, which is used for configuring team members and user logons.
   * 
   * @param tmpReq - CreateUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserResponse
   */
  async createUserWithOptions(workspaceId: string, tmpReq: $_model.CreateUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUser",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserResponse({}));
  }

  /**
   * Creates a user in a specified workspace. The username must be unique within the workspace, can contain only lowercase letters, digits, and hyphens, and cannot be a reserved name such as manager, admin, or any name starting with worker-. If the password is not specified, the server generates an initial password and returns it in the initialPassword field of the response.
   * 
   * @remarks
   * Creates a user in a workspace for member collaboration and application access, which is used for configuring team members and user logons.
   * 
   * @param request - CreateUserRequest
   * @returns CreateUserResponse
   */
  async createUser(workspaceId: string, request: $_model.CreateUserRequest): Promise<$_model.CreateUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createUserWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Creates an AgentCore workspace as a resource scope for organizing agents, models, MCP services, and collaboration configurations.
   * 
   * @remarks
   * Creates an AgentCore workspace as a resource scope for organizing agents, models, MCP services, and collaboration configurations.
   * After the workspace is created, you can use the returned workspace ID to call [GetWorkspace](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspace) to query the details, and then manage agents and associated resources in the workspace. For network configuration fields and their dependencies, see the request parameters table.
   * 
   * @param tmpReq - CreateWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkspaceResponse
   */
  async createWorkspaceWithOptions(tmpReq: $_model.CreateWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkspaceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkspaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkspace",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkspaceResponse({}));
  }

  /**
   * Creates an AgentCore workspace as a resource scope for organizing agents, models, MCP services, and collaboration configurations.
   * 
   * @remarks
   * Creates an AgentCore workspace as a resource scope for organizing agents, models, MCP services, and collaboration configurations.
   * After the workspace is created, you can use the returned workspace ID to call [GetWorkspace](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspace) to query the details, and then manage agents and associated resources in the workspace. For network configuration fields and their dependencies, see the request parameters table.
   * 
   * @param request - CreateWorkspaceRequest
   * @returns CreateWorkspaceResponse
   */
  async createWorkspace(request: $_model.CreateWorkspaceRequest): Promise<$_model.CreateWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkspaceWithOptions(request, headers, runtime);
  }

  /**
   * Configures the ACR Enterprise instance and pull role of the account that owns the image for the current workspace.
   * 
   * @remarks
   * Queries the instance name in the workspace region by using the specified role and then creates the configuration. Only one role is allowed for the same workspace and instance. Repeated creation returns a conflict.
   * 
   * @param tmpReq - CreateWorkspaceCrossAccountAcrConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkspaceCrossAccountAcrConfigResponse
   */
  async createWorkspaceCrossAccountAcrConfigWithOptions(workspaceId: string, tmpReq: $_model.CreateWorkspaceCrossAccountAcrConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkspaceCrossAccountAcrConfigResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkspaceCrossAccountAcrConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkspaceCrossAccountAcrConfig",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/cross-account-acr-configs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkspaceCrossAccountAcrConfigResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkspaceCrossAccountAcrConfigResponse({}));
  }

  /**
   * Configures the ACR Enterprise instance and pull role of the account that owns the image for the current workspace.
   * 
   * @remarks
   * Queries the instance name in the workspace region by using the specified role and then creates the configuration. Only one role is allowed for the same workspace and instance. Repeated creation returns a conflict.
   * 
   * @param request - CreateWorkspaceCrossAccountAcrConfigRequest
   * @returns CreateWorkspaceCrossAccountAcrConfigResponse
   */
  async createWorkspaceCrossAccountAcrConfig(workspaceId: string, request: $_model.CreateWorkspaceCrossAccountAcrConfigRequest): Promise<$_model.CreateWorkspaceCrossAccountAcrConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkspaceCrossAccountAcrConfigWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Calls a specified model through a published model connection to verify whether the model invocation link is available.
   * 
   * @remarks
   * Calls a specified model through a published model connection to verify whether the model invocation link is available.
   * 
   * @param tmpReq - DebugModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DebugModelResponse
   */
  async debugModelWithOptions(workspaceId: string, modelId: string, tmpReq: $_model.DebugModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DebugModelResponse> {
    tmpReq.validate();
    let request = new $_model.DebugModelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DebugModel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models/${$dara.URL.percentEncode(modelId)}/actions/debug`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DebugModelResponse>(await this.callApi(params, req, runtime), new $_model.DebugModelResponse({}));
  }

  /**
   * Calls a specified model through a published model connection to verify whether the model invocation link is available.
   * 
   * @remarks
   * Calls a specified model through a published model connection to verify whether the model invocation link is available.
   * 
   * @param request - DebugModelRequest
   * @returns DebugModelResponse
   */
  async debugModel(workspaceId: string, modelId: string, request: $_model.DebugModelRequest): Promise<$_model.DebugModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.debugModelWithOptions(workspaceId, modelId, request, headers, runtime);
  }

  /**
   * Deletes an access application.
   * 
   * @remarks
   * Deletes a specified access application and removes the access configuration of the application from the workspace.
   * 
   * @param request - DeleteAccessApplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAccessApplicationResponse
   */
  async deleteAccessApplicationWithOptions(workspaceId: string, applicationId: string, request: $_model.DeleteAccessApplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAccessApplicationResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAccessApplication",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/access-applications/${$dara.URL.percentEncode(applicationId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAccessApplicationResponse({}));
  }

  /**
   * Deletes an access application.
   * 
   * @remarks
   * Deletes a specified access application and removes the access configuration of the application from the workspace.
   * 
   * @param request - DeleteAccessApplicationRequest
   * @returns DeleteAccessApplicationResponse
   */
  async deleteAccessApplication(workspaceId: string, applicationId: string, request: $_model.DeleteAccessApplicationRequest): Promise<$_model.DeleteAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAccessApplicationWithOptions(workspaceId, applicationId, request, headers, runtime);
  }

  /**
   * Deletes an agent file or directory.
   * 
   * @remarks
   * Directory deletion includes all descendants. Synchronous completion returns itemized results, while asynchronous processing returns a 202 status code and a task ID.
   * 
   * @param tmpReq - DeleteAgentFilesRequest
   * @param headers - DeleteAgentFilesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentFilesResponse
   */
  async deleteAgentFilesWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.DeleteAgentFilesRequest, headers: $_model.DeleteAgentFilesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentFilesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAgentFilesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.idempotencyKey)) {
      realHeaders["Idempotency-Key"] = String(headers.idempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentFiles",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/deletions`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentFilesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentFilesResponse({}));
  }

  /**
   * Deletes an agent file or directory.
   * 
   * @remarks
   * Directory deletion includes all descendants. Synchronous completion returns itemized results, while asynchronous processing returns a 202 status code and a task ID.
   * 
   * @param request - DeleteAgentFilesRequest
   * @returns DeleteAgentFilesResponse
   */
  async deleteAgentFiles(workspaceId: string, agentId: string, request: $_model.DeleteAgentFilesRequest): Promise<$_model.DeleteAgentFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteAgentFilesHeaders({ });
    return await this.deleteAgentFilesWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Deletes the IM channel of a specified agent.
   * 
   * @remarks
   * Deletes the IM channel of a specified agent.
   * 
   * @param request - DeleteAgentIMChannelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentIMChannelResponse
   */
  async deleteAgentIMChannelWithOptions(workspaceId: string, agentId: string, imChannelId: string, request: $_model.DeleteAgentIMChannelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentIMChannelResponse> {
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
      action: "DeleteAgentIMChannel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels/${$dara.URL.percentEncode(imChannelId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentIMChannelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentIMChannelResponse({}));
  }

  /**
   * Deletes the IM channel of a specified agent.
   * 
   * @remarks
   * Deletes the IM channel of a specified agent.
   * 
   * @param request - DeleteAgentIMChannelRequest
   * @returns DeleteAgentIMChannelResponse
   */
  async deleteAgentIMChannel(workspaceId: string, agentId: string, imChannelId: string, request: $_model.DeleteAgentIMChannelRequest): Promise<$_model.DeleteAgentIMChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentIMChannelWithOptions(workspaceId, agentId, imChannelId, request, headers, runtime);
  }

  /**
   * Deletes the specified AgentSpec and all its versions and metadata. The deletion operation is irreversible.
   * 
   * @remarks
   * Deletes the specified agent template and all its versions and metadata.
   * The deletion operation is irreversible.
   * 
   * @param request - DeleteAgentSpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentSpecResponse
   */
  async deleteAgentSpecWithOptions(workspaceId: string, agentSpecName: string, request: $_model.DeleteAgentSpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentSpecResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentSpec",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentSpecResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentSpecResponse({}));
  }

  /**
   * Deletes the specified AgentSpec and all its versions and metadata. The deletion operation is irreversible.
   * 
   * @remarks
   * Deletes the specified agent template and all its versions and metadata.
   * The deletion operation is irreversible.
   * 
   * @param request - DeleteAgentSpecRequest
   * @returns DeleteAgentSpecResponse
   */
  async deleteAgentSpec(workspaceId: string, agentSpecName: string, request: $_model.DeleteAgentSpecRequest): Promise<$_model.DeleteAgentSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentSpecWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Deletes the draft version of the specified AgentSpec that is currently being edited and clears the draft version pointer.
   * 
   * @remarks
   * Deletes the draft version of the agent template (AgentSpec) that is currently being edited.
   * 
   * @param request - DeleteAgentSpecVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentSpecVersionResponse
   */
  async deleteAgentSpecVersionWithOptions(workspaceId: string, agentSpecName: string, request: $_model.DeleteAgentSpecVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentSpecVersionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentSpecVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/draft`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentSpecVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentSpecVersionResponse({}));
  }

  /**
   * Deletes the draft version of the specified AgentSpec that is currently being edited and clears the draft version pointer.
   * 
   * @remarks
   * Deletes the draft version of the agent template (AgentSpec) that is currently being edited.
   * 
   * @param request - DeleteAgentSpecVersionRequest
   * @returns DeleteAgentSpecVersionResponse
   */
  async deleteAgentSpecVersion(workspaceId: string, agentSpecName: string, request: $_model.DeleteAgentSpecVersionRequest): Promise<$_model.DeleteAgentSpecVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentSpecVersionWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Deletes a saved fixed version of a specified managed or custom agent.
   * 
   * @remarks
   * Deletes a saved fixed version of a specified managed or custom agent. You cannot delete versions that are still referenced by service endpoints or the system-maintained latest version.
   * 
   * @param request - DeleteAgentVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentVersionResponse
   */
  async deleteAgentVersionWithOptions(workspaceId: string, agentId: string, agentVersion: string, request: $_model.DeleteAgentVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentVersionResponse> {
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
      action: "DeleteAgentVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/versions/${$dara.URL.percentEncode(agentVersion)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentVersionResponse({}));
  }

  /**
   * Deletes a saved fixed version of a specified managed or custom agent.
   * 
   * @remarks
   * Deletes a saved fixed version of a specified managed or custom agent. You cannot delete versions that are still referenced by service endpoints or the system-maintained latest version.
   * 
   * @param request - DeleteAgentVersionRequest
   * @returns DeleteAgentVersionResponse
   */
  async deleteAgentVersion(workspaceId: string, agentId: string, agentVersion: string, request: $_model.DeleteAgentVersionRequest): Promise<$_model.DeleteAgentVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentVersionWithOptions(workspaceId, agentId, agentVersion, request, headers, runtime);
  }

  /**
   * Writes a deletion tombstone for an asset and initiates asynchronous cleanup. The server authenticates the request, verifies tenant and resource ownership, and checks for existing DELETING or DELETED tombstones. Duplicate requests for assets already in the deletion process return the current status without retriggering the deletion. For assets that are not yet deleted and are eligible for deletion, the control plane conditionally writes a tombstone. The response returns the registered processing status, which does not indicate that the physical data cleanup is complete.
   * 
   * @remarks
   * Writes a deletion tombstone for an asset and initiates asynchronous cleanup. The server authenticates the request, verifies tenant and resource ownership, and checks for existing DELETING or DELETED tombstones. Duplicate requests for assets already in the deletion process return the current status without retriggering the deletion. For assets that are not yet deleted and are eligible for deletion, the control plane conditionally writes a tombstone. The response returns the registered processing status, which does not indicate that the physical data cleanup is complete.
   * 
   * @param request - DeleteAssetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAssetResponse
   */
  async deleteAssetWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.DeleteAssetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAssetResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAsset",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAssetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAssetResponse({}));
  }

  /**
   * Writes a deletion tombstone for an asset and initiates asynchronous cleanup. The server authenticates the request, verifies tenant and resource ownership, and checks for existing DELETING or DELETED tombstones. Duplicate requests for assets already in the deletion process return the current status without retriggering the deletion. For assets that are not yet deleted and are eligible for deletion, the control plane conditionally writes a tombstone. The response returns the registered processing status, which does not indicate that the physical data cleanup is complete.
   * 
   * @remarks
   * Writes a deletion tombstone for an asset and initiates asynchronous cleanup. The server authenticates the request, verifies tenant and resource ownership, and checks for existing DELETING or DELETED tombstones. Duplicate requests for assets already in the deletion process return the current status without retriggering the deletion. For assets that are not yet deleted and are eligible for deletion, the control plane conditionally writes a tombstone. The response returns the registered processing status, which does not indicate that the physical data cleanup is complete.
   * 
   * @param request - DeleteAssetRequest
   * @returns DeleteAssetResponse
   */
  async deleteAsset(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.DeleteAssetRequest): Promise<$_model.DeleteAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAssetWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Deletes a credential in a specified workspace and the ciphertext hosted in the credential service. After the credential is deleted, agents bound to the credential can no longer access its content.
   * 
   * @remarks
   * Deletes an access credential that is no longer used in a workspace.
   * If the credential is still bound to an MCP service, dissociate it before deletion.
   * 
   * @param request - DeleteCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCredentialResponse
   */
  async deleteCredentialWithOptions(workspaceId: string, credentialId: string, request: $_model.DeleteCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCredentialResponse> {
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
      action: "DeleteCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/credentials/${$dara.URL.percentEncode(credentialId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCredentialResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCredentialResponse({}));
  }

  /**
   * Deletes a credential in a specified workspace and the ciphertext hosted in the credential service. After the credential is deleted, agents bound to the credential can no longer access its content.
   * 
   * @remarks
   * Deletes an access credential that is no longer used in a workspace.
   * If the credential is still bound to an MCP service, dissociate it before deletion.
   * 
   * @param request - DeleteCredentialRequest
   * @returns DeleteCredentialResponse
   */
  async deleteCredential(workspaceId: string, credentialId: string, request: $_model.DeleteCredentialRequest): Promise<$_model.DeleteCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCredentialWithOptions(workspaceId, credentialId, request, headers, runtime);
  }

  /**
   * Deletes a custom code or image agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * 
   * @remarks
   * Deletes a custom code or image agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted. The response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the deletion progress. After the deletion is complete, a details query returns a resource not found error. Runtime resources are cleaned up in the background.
   * 
   * @param request - DeleteCustomAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomAgentResponse
   */
  async deleteCustomAgentWithOptions(workspaceId: string, agentId: string, request: $_model.DeleteCustomAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomAgentResponse({}));
  }

  /**
   * Deletes a custom code or image agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * 
   * @remarks
   * Deletes a custom code or image agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted. The response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the deletion progress. After the deletion is complete, a details query returns a resource not found error. Runtime resources are cleaned up in the background.
   * 
   * @param request - DeleteCustomAgentRequest
   * @returns DeleteCustomAgentResponse
   */
  async deleteCustomAgent(workspaceId: string, agentId: string, request: $_model.DeleteCustomAgentRequest): Promise<$_model.DeleteCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCustomAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Deletes events written by a specified session in batches, supporting 1 to 100 event IDs per batch. Returns the deletion result for each event. Events inherited from a parent session cannot be deleted in a child session. Deleting events does not delete extracted memories.
   * 
   * @remarks
   * Deletes events written by a specified session in batches, supporting 1 to 100 event IDs per batch. Returns the deletion result for each event. Events inherited from a parent session cannot be deleted in a child session. Deleting events does not delete extracted memories.
   * 
   * @param tmpReq - DeleteEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEventsResponse
   */
  async deleteEventsWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.DeleteEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEventsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteEventsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/events`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEventsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEventsResponse({}));
  }

  /**
   * Deletes events written by a specified session in batches, supporting 1 to 100 event IDs per batch. Returns the deletion result for each event. Events inherited from a parent session cannot be deleted in a child session. Deleting events does not delete extracted memories.
   * 
   * @remarks
   * Deletes events written by a specified session in batches, supporting 1 to 100 event IDs per batch. Returns the deletion result for each event. Events inherited from a parent session cannot be deleted in a child session. Deleting events does not delete extracted memories.
   * 
   * @param request - DeleteEventsRequest
   * @returns DeleteEventsResponse
   */
  async deleteEvents(workspaceId: string, memoryStoreName: string, request: $_model.DeleteEventsRequest): Promise<$_model.DeleteEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEventsWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Deletes a managed agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * 
   * @remarks
   * Deletes a managed agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted, and the response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the deletion progress. After the deletion is complete, a details query returns a resource not found error. The processes and runtime environments of managed agents are managed by the caller.
   * 
   * @param request - DeleteExternalAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExternalAgentResponse
   */
  async deleteExternalAgentWithOptions(workspaceId: string, agentId: string, request: $_model.DeleteExternalAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExternalAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExternalAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExternalAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExternalAgentResponse({}));
  }

  /**
   * Deletes a managed agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * 
   * @remarks
   * Deletes a managed agent in a specified workspace and asynchronously cleans up its associated platform resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted, and the response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the deletion progress. After the deletion is complete, a details query returns a resource not found error. The processes and runtime environments of managed agents are managed by the caller.
   * 
   * @param request - DeleteExternalAgentRequest
   * @returns DeleteExternalAgentResponse
   */
  async deleteExternalAgent(workspaceId: string, agentId: string, request: $_model.DeleteExternalAgentRequest): Promise<$_model.DeleteExternalAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteExternalAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Disconnects the identity source integration for a workspace. For CustomSSO, this operation clears the shared user pool and related SAML and SCIM resources. To disable only logon or synchronization, use the corresponding operations.
   * 
   * @remarks
   * Disconnects a workspace from an enterprise identity source. Use this operation to end identity federation or clear the current attachment before connecting to another identity source.
   * Disconnecting removes the AgentCore users and associated configurations imported from the identity source. For `CustomSSO`, this also clears the shared user pool and SAML and SCIM access resources. Applications created by users in the enterprise identity system must still be managed on the enterprise side.
   * ### Preparations before disconnecting
   * First, remove the reference relationships between the related users and collaboration teams. If any teams still reference these users, the operation rejects the disconnection request.
   * If you only want to temporarily disable a specific capability, you can retain the identity source binding. You can disable logon by using [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) or disable SCIM synchronization by using [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * ### Verify the disconnection result
   * The disconnection is executed in the background. After the request is accepted, the system returns `DISCONNECTING`. You can query the progress by using [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider):
   * - If the query returns `IdentityProviderNotFound`, the binding is removed and the disconnection is complete.
   * - If the query returns `DISCONNECT_FAILED`, the cleanup failed. Some resources may have already been cleared. You can initiate the disconnection again.
   * You can bind a new identity source to the workspace only after the disconnection is complete.
   * 
   * @param request - DeleteIdentityProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIdentityProviderResponse
   */
  async deleteIdentityProviderWithOptions(workspaceId: string, identityProviderType: string, request: $_model.DeleteIdentityProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIdentityProviderResponse> {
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
      action: "DeleteIdentityProvider",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIdentityProviderResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIdentityProviderResponse({}));
  }

  /**
   * Disconnects the identity source integration for a workspace. For CustomSSO, this operation clears the shared user pool and related SAML and SCIM resources. To disable only logon or synchronization, use the corresponding operations.
   * 
   * @remarks
   * Disconnects a workspace from an enterprise identity source. Use this operation to end identity federation or clear the current attachment before connecting to another identity source.
   * Disconnecting removes the AgentCore users and associated configurations imported from the identity source. For `CustomSSO`, this also clears the shared user pool and SAML and SCIM access resources. Applications created by users in the enterprise identity system must still be managed on the enterprise side.
   * ### Preparations before disconnecting
   * First, remove the reference relationships between the related users and collaboration teams. If any teams still reference these users, the operation rejects the disconnection request.
   * If you only want to temporarily disable a specific capability, you can retain the identity source binding. You can disable logon by using [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) or disable SCIM synchronization by using [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * ### Verify the disconnection result
   * The disconnection is executed in the background. After the request is accepted, the system returns `DISCONNECTING`. You can query the progress by using [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider):
   * - If the query returns `IdentityProviderNotFound`, the binding is removed and the disconnection is complete.
   * - If the query returns `DISCONNECT_FAILED`, the cleanup failed. Some resources may have already been cleared. You can initiate the disconnection again.
   * You can bind a new identity source to the workspace only after the disconnection is complete.
   * 
   * @param request - DeleteIdentityProviderRequest
   * @returns DeleteIdentityProviderResponse
   */
  async deleteIdentityProvider(workspaceId: string, identityProviderType: string, request: $_model.DeleteIdentityProviderRequest): Promise<$_model.DeleteIdentityProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteIdentityProviderWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Revokes a specified SCIM credential. This operation does not automatically create a new token, modify the access configuration synchronization switch, or disable SAML logon.
   * 
   * @remarks
   * Revokes a SCIM access token to deactivate an old token or clean up unused or expired credentials.
   * A SCIM token is used to authorize an enterprise identity system to send user provisioning requests to a user pool. After revocation, the enterprise identity system can no longer use the token to access the SCIM endpoint.
   * ### Usage
   * **Step 1:** Query the credential list by calling [ListIdentityProviderSCIMCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderSCIMCredentials) to obtain the target `credentialId`.
   * **Step 2:** If the enterprise identity system is still using the token, configure another valid token for it first.
   * **Step 3:** Call this operation to revoke the target credential, and then refresh the list to confirm the result.
   * This operation only revokes the specified token. Synchronized users, other tokens, logon configurations, and the user synchronization switch are retained. To disable user synchronization, call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * 
   * @param request - DeleteIdentityProviderSCIMCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIdentityProviderSCIMCredentialResponse
   */
  async deleteIdentityProviderSCIMCredentialWithOptions(workspaceId: string, credentialId: string, request: $_model.DeleteIdentityProviderSCIMCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIdentityProviderSCIMCredentialResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIdentityProviderSCIMCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning/credentials/${$dara.URL.percentEncode(credentialId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIdentityProviderSCIMCredentialResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIdentityProviderSCIMCredentialResponse({}));
  }

  /**
   * Revokes a specified SCIM credential. This operation does not automatically create a new token, modify the access configuration synchronization switch, or disable SAML logon.
   * 
   * @remarks
   * Revokes a SCIM access token to deactivate an old token or clean up unused or expired credentials.
   * A SCIM token is used to authorize an enterprise identity system to send user provisioning requests to a user pool. After revocation, the enterprise identity system can no longer use the token to access the SCIM endpoint.
   * ### Usage
   * **Step 1:** Query the credential list by calling [ListIdentityProviderSCIMCredentials](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderSCIMCredentials) to obtain the target `credentialId`.
   * **Step 2:** If the enterprise identity system is still using the token, configure another valid token for it first.
   * **Step 3:** Call this operation to revoke the target credential, and then refresh the list to confirm the result.
   * This operation only revokes the specified token. Synchronized users, other tokens, logon configurations, and the user synchronization switch are retained. To disable user synchronization, call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM).
   * 
   * @param request - DeleteIdentityProviderSCIMCredentialRequest
   * @returns DeleteIdentityProviderSCIMCredentialResponse
   */
  async deleteIdentityProviderSCIMCredential(workspaceId: string, credentialId: string, request: $_model.DeleteIdentityProviderSCIMCredentialRequest): Promise<$_model.DeleteIdentityProviderSCIMCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteIdentityProviderSCIMCredentialWithOptions(workspaceId, credentialId, request, headers, runtime);
  }

  /**
   * Deletes the image cache association in a workspace and checks agent references and instance usage before submission.
   * 
   * @remarks
   * Deletes the image cache association in a workspace and checks agent references and instance usage before submission.
   * ### Deletion conditions
   * The deletion request is rejected if the cache is still referenced by an agent with the cache switch enabled, or if the cache is still in use by instances or being released. You can first query agentCount, canDelete, and deleteBlockReason by calling [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache).
   * ### Query results
   * The imageId in the response corresponds to this request. The current implementation of deletionPending returns false. To confirm whether the cache is still visible, call [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache) or [ListImageCaches](https://api.aliyun.com/document/AgentCore/2026-08-04/ListImageCaches).
   * This operation deletes the cache association in the specified workspace. It does not delete the source ACR repository or the source image.
   * 
   * @param request - DeleteImageCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteImageCacheResponse
   */
  async deleteImageCacheWithOptions(imageId: string, request: $_model.DeleteImageCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteImageCacheResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "DeleteImageCache",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/image-caches/${$dara.URL.percentEncode(imageId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteImageCacheResponse>(await this.callApi(params, req, runtime), new $_model.DeleteImageCacheResponse({}));
  }

  /**
   * Deletes the image cache association in a workspace and checks agent references and instance usage before submission.
   * 
   * @remarks
   * Deletes the image cache association in a workspace and checks agent references and instance usage before submission.
   * ### Deletion conditions
   * The deletion request is rejected if the cache is still referenced by an agent with the cache switch enabled, or if the cache is still in use by instances or being released. You can first query agentCount, canDelete, and deleteBlockReason by calling [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache).
   * ### Query results
   * The imageId in the response corresponds to this request. The current implementation of deletionPending returns false. To confirm whether the cache is still visible, call [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache) or [ListImageCaches](https://api.aliyun.com/document/AgentCore/2026-08-04/ListImageCaches).
   * This operation deletes the cache association in the specified workspace. It does not delete the source ACR repository or the source image.
   * 
   * @param request - DeleteImageCacheRequest
   * @returns DeleteImageCacheResponse
   */
  async deleteImageCache(imageId: string, request: $_model.DeleteImageCacheRequest): Promise<$_model.DeleteImageCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteImageCacheWithOptions(imageId, request, headers, runtime);
  }

  /**
   * Asynchronously deletes a knowledge base. It first verifies the trusted tenant identity, workspace ownership, and knowledge base access permissions. If the resource is already in the Deleting or Deleted state, a repeated deletion request returns the current state without initiating the cleanup process again. After the deletion is accepted, GetKnowledgeBase returns that the resource does not exist, and ListKnowledgeBases no longer displays the resource. The system continues to clean up physical data in the background.
   * 
   * @remarks
   * Asynchronously deletes a knowledge base. It first verifies the trusted tenant identity, workspace ownership, and knowledge base access permissions. If the resource is already in the DELETING or DELETED state, a repeated deletion request returns the current state without initiating the cleanup process again. After the deletion is accepted, GetKnowledgeBase returns that the resource does not exist, and ListKnowledgeBases no longer displays the resource. The system continues to clean up physical data in the background.
   * 
   * @param request - DeleteKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteKnowledgeBaseResponse
   */
  async deleteKnowledgeBaseWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.DeleteKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteKnowledgeBaseResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteKnowledgeBase",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.DeleteKnowledgeBaseResponse({}));
  }

  /**
   * Asynchronously deletes a knowledge base. It first verifies the trusted tenant identity, workspace ownership, and knowledge base access permissions. If the resource is already in the Deleting or Deleted state, a repeated deletion request returns the current state without initiating the cleanup process again. After the deletion is accepted, GetKnowledgeBase returns that the resource does not exist, and ListKnowledgeBases no longer displays the resource. The system continues to clean up physical data in the background.
   * 
   * @remarks
   * Asynchronously deletes a knowledge base. It first verifies the trusted tenant identity, workspace ownership, and knowledge base access permissions. If the resource is already in the DELETING or DELETED state, a repeated deletion request returns the current state without initiating the cleanup process again. After the deletion is accepted, GetKnowledgeBase returns that the resource does not exist, and ListKnowledgeBases no longer displays the resource. The system continues to clean up physical data in the background.
   * 
   * @param request - DeleteKnowledgeBaseRequest
   * @returns DeleteKnowledgeBaseResponse
   */
  async deleteKnowledgeBase(workspaceId: string, knowledgeBaseId: string, request: $_model.DeleteKnowledgeBaseRequest): Promise<$_model.DeleteKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteKnowledgeBaseWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Deletes a managed Harness agent in a specified workspace and asynchronously cleans up its platform-associated resources.
   * 
   * @remarks
   * Deletes a managed Harness agent in a specified workspace and asynchronously cleans up its platform-associated resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted, and the response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Query the deletion progress by calling [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent). After the deletion is complete, a details query returns a resource not found error. Runtime resources are cleaned up in the background.
   * 
   * @param request - DeleteManagedAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteManagedAgentResponse
   */
  async deleteManagedAgentWithOptions(workspaceId: string, agentId: string, request: $_model.DeleteManagedAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteManagedAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteManagedAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteManagedAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteManagedAgentResponse({}));
  }

  /**
   * Deletes a managed Harness agent in a specified workspace and asynchronously cleans up its platform-associated resources.
   * 
   * @remarks
   * Deletes a managed Harness agent in a specified workspace and asynchronously cleans up its platform-associated resources.
   * ### Prerequisites
   * The workspace must be writable. If the agent is still associated with a team, dissociate it from the team first.
   * ### Deletion results
   * A successful response indicates that the deletion request has been accepted, and the response summary is typically `status=Deleting`. If the agent is already being deleted, a subsequent request returns the current summary.
   * Query the deletion progress by calling [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent). After the deletion is complete, a details query returns a resource not found error. Runtime resources are cleaned up in the background.
   * 
   * @param request - DeleteManagedAgentRequest
   * @returns DeleteManagedAgentResponse
   */
  async deleteManagedAgent(workspaceId: string, agentId: string, request: $_model.DeleteManagedAgentRequest): Promise<$_model.DeleteManagedAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteManagedAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Deletes a specified MCP service. The deletion is an asynchronous process. After the process is complete, the MCP service is no longer returned.
   * 
   * @remarks
   * Deletes a specified MCP service.
   * The deletion is an asynchronous process. After the process is complete, the MCP service is no longer returned.
   * 
   * @param request - DeleteMcpRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMcpResponse
   */
  async deleteMcpWithOptions(mcpServerId: string, workspaceId: string, request: $_model.DeleteMcpRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMcpResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMcp",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMcpResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMcpResponse({}));
  }

  /**
   * Deletes a specified MCP service. The deletion is an asynchronous process. After the process is complete, the MCP service is no longer returned.
   * 
   * @remarks
   * Deletes a specified MCP service.
   * The deletion is an asynchronous process. After the process is complete, the MCP service is no longer returned.
   * 
   * @param request - DeleteMcpRequest
   * @returns DeleteMcpResponse
   */
  async deleteMcp(mcpServerId: string, workspaceId: string, request: $_model.DeleteMcpRequest): Promise<$_model.DeleteMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMcpWithOptions(mcpServerId, workspaceId, request, headers, runtime);
  }

  /**
   * Deletes a long-term memory based on the memory ID.
   * 
   * @remarks
   * Deletes a long-term memory based on the memory ID.
   * 
   * @param request - DeleteMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryResponse
   */
  async deleteMemoryWithOptions(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.DeleteMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemory",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories/${$dara.URL.percentEncode(memoryId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryResponse({}));
  }

  /**
   * Deletes a long-term memory based on the memory ID.
   * 
   * @remarks
   * Deletes a long-term memory based on the memory ID.
   * 
   * @param request - DeleteMemoryRequest
   * @returns DeleteMemoryResponse
   */
  async deleteMemory(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.DeleteMemoryRequest): Promise<$_model.DeleteMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoryWithOptions(workspaceId, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Deletes a specified memory rule. Subsequent new content is no longer extracted by using this rule. Existing memories are retained. Repeated deletion of the same rule returns a success response.
   * 
   * @remarks
   * Deletes a specified memory rule. Subsequent new content is no longer extracted by using this rule. Existing memories are retained. Repeated deletion of the same rule returns a success response.
   * 
   * @param request - DeleteMemoryRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryRuleResponse
   */
  async deleteMemoryRuleWithOptions(workspaceId: string, memoryStoreName: string, ruleId: string, request: $_model.DeleteMemoryRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryRuleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemoryRule",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryRuleResponse({}));
  }

  /**
   * Deletes a specified memory rule. Subsequent new content is no longer extracted by using this rule. Existing memories are retained. Repeated deletion of the same rule returns a success response.
   * 
   * @remarks
   * Deletes a specified memory rule. Subsequent new content is no longer extracted by using this rule. Existing memories are retained. Repeated deletion of the same rule returns a success response.
   * 
   * @param request - DeleteMemoryRuleRequest
   * @returns DeleteMemoryRuleResponse
   */
  async deleteMemoryRule(workspaceId: string, memoryStoreName: string, ruleId: string, request: $_model.DeleteMemoryRuleRequest): Promise<$_model.DeleteMemoryRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoryRuleWithOptions(workspaceId, memoryStoreName, ruleId, request, headers, runtime);
  }

  /**
   * Deletes a session and its queryable event history within a specified association scope. If you write to the same association scope and session ID again, a new session is created. You cannot query the historical content of the deleted session. Extracted memories are retained after the session is deleted.
   * 
   * @remarks
   * Deletes a session and its queryable event history within a specified association scope. If you write to the same association scope and session ID again, a new session is created. You cannot query the historical content of the deleted session. Extracted memories are retained after the session is deleted.
   * 
   * @param request - DeleteMemorySessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemorySessionResponse
   */
  async deleteMemorySessionWithOptions(workspaceId: string, memoryStoreName: string, sessionId: string, request: $_model.DeleteMemorySessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemorySessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.teamId)) {
      query["teamId"] = request.teamId;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemorySession",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemorySessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemorySessionResponse({}));
  }

  /**
   * Deletes a session and its queryable event history within a specified association scope. If you write to the same association scope and session ID again, a new session is created. You cannot query the historical content of the deleted session. Extracted memories are retained after the session is deleted.
   * 
   * @remarks
   * Deletes a session and its queryable event history within a specified association scope. If you write to the same association scope and session ID again, a new session is created. You cannot query the historical content of the deleted session. Extracted memories are retained after the session is deleted.
   * 
   * @param request - DeleteMemorySessionRequest
   * @returns DeleteMemorySessionResponse
   */
  async deleteMemorySession(workspaceId: string, memoryStoreName: string, sessionId: string, request: $_model.DeleteMemorySessionRequest): Promise<$_model.DeleteMemorySessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemorySessionWithOptions(workspaceId, memoryStoreName, sessionId, request, headers, runtime);
  }

  /**
   * Asynchronously deletes a MemoryStore and all long-term memory within it.
   * 
   * @remarks
   * Asynchronously deletes a specified long-term memory store (MemoryStore) and all long-term memories within it.
   * 
   * @param request - DeleteMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryStoreResponse
   */
  async deleteMemoryStoreWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.DeleteMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemoryStore",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryStoreResponse({}));
  }

  /**
   * Asynchronously deletes a MemoryStore and all long-term memory within it.
   * 
   * @remarks
   * Asynchronously deletes a specified long-term memory store (MemoryStore) and all long-term memories within it.
   * 
   * @param request - DeleteMemoryStoreRequest
   * @returns DeleteMemoryStoreResponse
   */
  async deleteMemoryStore(workspaceId: string, memoryStoreName: string, request: $_model.DeleteMemoryStoreRequest): Promise<$_model.DeleteMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoryStoreWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Deletes a model in a specified workspace. Models that are in use cannot be deleted.
   * 
   * @remarks
   * Deletes a model in a specified workspace. Models that are in use cannot be deleted.
   * 
   * @param request - DeleteModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelResponse
   */
  async deleteModelWithOptions(workspaceId: string, modelId: string, request: $_model.DeleteModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelResponse> {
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
      action: "DeleteModel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models/${$dara.URL.percentEncode(modelId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelResponse({}));
  }

  /**
   * Deletes a model in a specified workspace. Models that are in use cannot be deleted.
   * 
   * @remarks
   * Deletes a model in a specified workspace. Models that are in use cannot be deleted.
   * 
   * @param request - DeleteModelRequest
   * @returns DeleteModelResponse
   */
  async deleteModel(workspaceId: string, modelId: string, request: $_model.DeleteModelRequest): Promise<$_model.DeleteModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteModelWithOptions(workspaceId, modelId, request, headers, runtime);
  }

  /**
   * Submits an asynchronous deletion task for a specified model connection. The connection cannot be deleted if associated models or runtime references exist.
   * 
   * @remarks
   * Submits an asynchronous deletion task for a specified model connection. The connection cannot be deleted if associated models or runtime references exist.
   * 
   * @param request - DeleteModelConnectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelConnectionResponse
   */
  async deleteModelConnectionWithOptions(workspaceId: string, connectionId: string, request: $_model.DeleteModelConnectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelConnectionResponse> {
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
      action: "DeleteModelConnection",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/model-connections/${$dara.URL.percentEncode(connectionId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelConnectionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelConnectionResponse({}));
  }

  /**
   * Submits an asynchronous deletion task for a specified model connection. The connection cannot be deleted if associated models or runtime references exist.
   * 
   * @remarks
   * Submits an asynchronous deletion task for a specified model connection. The connection cannot be deleted if associated models or runtime references exist.
   * 
   * @param request - DeleteModelConnectionRequest
   * @returns DeleteModelConnectionResponse
   */
  async deleteModelConnection(workspaceId: string, connectionId: string, request: $_model.DeleteModelConnectionRequest): Promise<$_model.DeleteModelConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteModelConnectionWithOptions(workspaceId, connectionId, request, headers, runtime);
  }

  /**
   * Deletes a permission rule.
   * 
   * @remarks
   * Deletes an access rule in a workspace and revokes the configuration of the rule. Repeated deletions still return a success response.
   * 
   * @param request - DeletePermissionRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePermissionRuleResponse
   */
  async deletePermissionRuleWithOptions(workspaceId: string, permissionRuleId: string, request: $_model.DeletePermissionRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePermissionRuleResponse> {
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
      action: "DeletePermissionRule",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/permission-rules/${$dara.URL.percentEncode(permissionRuleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePermissionRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeletePermissionRuleResponse({}));
  }

  /**
   * Deletes a permission rule.
   * 
   * @remarks
   * Deletes an access rule in a workspace and revokes the configuration of the rule. Repeated deletions still return a success response.
   * 
   * @param request - DeletePermissionRuleRequest
   * @returns DeletePermissionRuleResponse
   */
  async deletePermissionRule(workspaceId: string, permissionRuleId: string, request: $_model.DeletePermissionRuleRequest): Promise<$_model.DeletePermissionRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePermissionRuleWithOptions(workspaceId, permissionRuleId, request, headers, runtime);
  }

  /**
   * Deletes a skill and its related version data from the specified workspace. This operation is irreversible.
   * 
   * @remarks
   * Deletes a skill and its related version data from the specified workspace.
   * This operation is irreversible.
   * 
   * @param request - DeleteSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSkillResponse
   */
  async deleteSkillWithOptions(workspaceId: string, skillName: string, request: $_model.DeleteSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSkillResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSkill",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSkillResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSkillResponse({}));
  }

  /**
   * Deletes a skill and its related version data from the specified workspace. This operation is irreversible.
   * 
   * @remarks
   * Deletes a skill and its related version data from the specified workspace.
   * This operation is irreversible.
   * 
   * @param request - DeleteSkillRequest
   * @returns DeleteSkillResponse
   */
  async deleteSkill(workspaceId: string, skillName: string, request: $_model.DeleteSkillRequest): Promise<$_model.DeleteSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSkillWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Deletes the draft version of the specified skill that is currently being edited.
   * 
   * @remarks
   * Deletes the draft of a skill that is being edited in normal version mode.
   * In `HEAD` mode, a persistent draft is used, and draft deletion is not supported. To modify the content, continue editing the draft. To remove the entire skill, use [DeleteSkill](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteSkill).
   * 
   * @param request - DeleteSkillDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSkillDraftResponse
   */
  async deleteSkillDraftWithOptions(workspaceId: string, skillName: string, request: $_model.DeleteSkillDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSkillDraftResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSkillDraft",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/draft`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSkillDraftResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSkillDraftResponse({}));
  }

  /**
   * Deletes the draft version of the specified skill that is currently being edited.
   * 
   * @remarks
   * Deletes the draft of a skill that is being edited in normal version mode.
   * In `HEAD` mode, a persistent draft is used, and draft deletion is not supported. To modify the content, continue editing the draft. To remove the entire skill, use [DeleteSkill](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteSkill).
   * 
   * @param request - DeleteSkillDraftRequest
   * @returns DeleteSkillDraftResponse
   */
  async deleteSkillDraft(workspaceId: string, skillName: string, request: $_model.DeleteSkillDraftRequest): Promise<$_model.DeleteSkillDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSkillDraftWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Deletes a team in a specified workspace. Deleting a team does not delete the users and agents within it, but only dissociates the members.
   * 
   * @remarks
   * Deletes a team in a specified workspace.
   * 
   * @param request - DeleteTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTeamResponse
   */
  async deleteTeamWithOptions(workspaceId: string, teamId: string, request: $_model.DeleteTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTeamResponse> {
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
      action: "DeleteTeam",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/teams/${$dara.URL.percentEncode(teamId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTeamResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTeamResponse({}));
  }

  /**
   * Deletes a team in a specified workspace. Deleting a team does not delete the users and agents within it, but only dissociates the members.
   * 
   * @remarks
   * Deletes a team in a specified workspace.
   * 
   * @param request - DeleteTeamRequest
   * @returns DeleteTeamResponse
   */
  async deleteTeam(workspaceId: string, teamId: string, request: $_model.DeleteTeamRequest): Promise<$_model.DeleteTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTeamWithOptions(workspaceId, teamId, request, headers, runtime);
  }

  /**
   * Deletes a user from a specified workspace. A user cannot be deleted if they are still a member of any team. Remove the user from the team first.
   * 
   * @remarks
   * Deletes a user from a specified workspace.
   * 
   * @param request - DeleteUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserResponse
   */
  async deleteUserWithOptions(workspaceId: string, agentCoreUserId: string, request: $_model.DeleteUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserResponse> {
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
      action: "DeleteUser",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users/${$dara.URL.percentEncode(agentCoreUserId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserResponse({}));
  }

  /**
   * Deletes a user from a specified workspace. A user cannot be deleted if they are still a member of any team. Remove the user from the team first.
   * 
   * @remarks
   * Deletes a user from a specified workspace.
   * 
   * @param request - DeleteUserRequest
   * @returns DeleteUserResponse
   */
  async deleteUser(workspaceId: string, agentCoreUserId: string, request: $_model.DeleteUserRequest): Promise<$_model.DeleteUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteUserWithOptions(workspaceId, agentCoreUserId, request, headers, runtime);
  }

  /**
   * Deletes a workspace that is no longer in use and ends the management lifecycle of the workspace.
   * 
   * @remarks
   * Deletes a workspace that is no longer in use and ends the management lifecycle of the workspace.
   * Repeated requests to delete the same workspace in the `Deleting` or `Deleted` state are processed idempotently.
   * 
   * @param request - DeleteWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspaceWithOptions(workspaceId: string, request: $_model.DeleteWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkspaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkspace",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkspaceResponse({}));
  }

  /**
   * Deletes a workspace that is no longer in use and ends the management lifecycle of the workspace.
   * 
   * @remarks
   * Deletes a workspace that is no longer in use and ends the management lifecycle of the workspace.
   * Repeated requests to delete the same workspace in the `Deleting` or `Deleted` state are processed idempotently.
   * 
   * @param request - DeleteWorkspaceRequest
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspace(workspaceId: string, request: $_model.DeleteWorkspaceRequest): Promise<$_model.DeleteWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkspaceWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Deletes the shared pull configuration of the current workspace for a specified ACR instance.
   * 
   * @remarks
   * Before deletion, the system rechecks running versions, submitted versions that still depend on the configuration, in-flight deployments, release operations, or cache replication tasks. If dependencies exist, corresponding conflicts are returned. Upon success, only the configuration of the current workspace is removed.
   * 
   * @param request - DeleteWorkspaceCrossAccountAcrConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkspaceCrossAccountAcrConfigResponse
   */
  async deleteWorkspaceCrossAccountAcrConfigWithOptions(workspaceId: string, instanceId: string, request: $_model.DeleteWorkspaceCrossAccountAcrConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkspaceCrossAccountAcrConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkspaceCrossAccountAcrConfig",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/cross-account-acr-configs/${$dara.URL.percentEncode(instanceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkspaceCrossAccountAcrConfigResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkspaceCrossAccountAcrConfigResponse({}));
  }

  /**
   * Deletes the shared pull configuration of the current workspace for a specified ACR instance.
   * 
   * @remarks
   * Before deletion, the system rechecks running versions, submitted versions that still depend on the configuration, in-flight deployments, release operations, or cache replication tasks. If dependencies exist, corresponding conflicts are returned. Upon success, only the configuration of the current workspace is removed.
   * 
   * @param request - DeleteWorkspaceCrossAccountAcrConfigRequest
   * @returns DeleteWorkspaceCrossAccountAcrConfigResponse
   */
  async deleteWorkspaceCrossAccountAcrConfig(workspaceId: string, instanceId: string, request: $_model.DeleteWorkspaceCrossAccountAcrConfigRequest): Promise<$_model.DeleteWorkspaceCrossAccountAcrConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkspaceCrossAccountAcrConfigWithOptions(workspaceId, instanceId, request, headers, runtime);
  }

  /**
   * Disables the QoderCLI connector in a specified workspace. The connector can be disabled only when no agents are using it. After it is disabled, the connector and its service account key configuration are removed.
   * 
   * @remarks
   * Disables the QoderCLI connector in a workspace.
   * 
   * @param request - DisableConnectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableConnectorResponse
   */
  async disableConnectorWithOptions(workspaceId: string, connectorName: string, request: $_model.DisableConnectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableConnectorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableConnector",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors/${$dara.URL.percentEncode(connectorName)}/actions/disable`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DisableConnectorResponse({}));
  }

  /**
   * Disables the QoderCLI connector in a specified workspace. The connector can be disabled only when no agents are using it. After it is disabled, the connector and its service account key configuration are removed.
   * 
   * @remarks
   * Disables the QoderCLI connector in a workspace.
   * 
   * @param request - DisableConnectorRequest
   * @returns DisableConnectorResponse
   */
  async disableConnector(workspaceId: string, connectorName: string, request: $_model.DisableConnectorRequest): Promise<$_model.DisableConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableConnectorWithOptions(workspaceId, connectorName, request, headers, runtime);
  }

  /**
   * Retrieves the OSS presigned download URL for a specified AgentSpec to download the AgentSpec ZIP package.
   * 
   * @remarks
   * Retrieves the OSS presigned download URL for a specified agent template to download the agent template ZIP package.
   * 
   * @param request - DownloadAgentSpecViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadAgentSpecViaOssResponse
   */
  async downloadAgentSpecViaOssWithOptions(workspaceId: string, agentSpecName: string, request: $_model.DownloadAgentSpecViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadAgentSpecViaOssResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpecVersion)) {
      query["agentSpecVersion"] = request.agentSpecVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadAgentSpecViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/actions/download-via-oss`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadAgentSpecViaOssResponse>(await this.callApi(params, req, runtime), new $_model.DownloadAgentSpecViaOssResponse({}));
  }

  /**
   * Retrieves the OSS presigned download URL for a specified AgentSpec to download the AgentSpec ZIP package.
   * 
   * @remarks
   * Retrieves the OSS presigned download URL for a specified agent template to download the agent template ZIP package.
   * 
   * @param request - DownloadAgentSpecViaOssRequest
   * @returns DownloadAgentSpecViaOssResponse
   */
  async downloadAgentSpecViaOss(workspaceId: string, agentSpecName: string, request: $_model.DownloadAgentSpecViaOssRequest): Promise<$_model.DownloadAgentSpecViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.downloadAgentSpecViaOssWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Downloads the protected original file of a knowledge base.
   * 
   * @remarks
   * Reads and unseals the original file by using the customer key bound to the knowledge base. Verifies the current authorization and original file version before returning the file.
   * 
   * @param request - DownloadProtectedOriginalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadProtectedOriginalResponse
   */
  async downloadProtectedOriginalWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.DownloadProtectedOriginalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadProtectedOriginalResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadProtectedOriginal",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/content`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadProtectedOriginalResponse>(await this.callApi(params, req, runtime), new $_model.DownloadProtectedOriginalResponse({}));
  }

  /**
   * Downloads the protected original file of a knowledge base.
   * 
   * @remarks
   * Reads and unseals the original file by using the customer key bound to the knowledge base. Verifies the current authorization and original file version before returning the file.
   * 
   * @param request - DownloadProtectedOriginalRequest
   * @returns DownloadProtectedOriginalResponse
   */
  async downloadProtectedOriginal(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.DownloadProtectedOriginalRequest): Promise<$_model.DownloadProtectedOriginalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.downloadProtectedOriginalWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Downloads a part of a protected original file in a knowledge base.
   * 
   * @remarks
   * Re-verifies the authorization of the original file on each read. After concatenating the parts in sequence, verifies the SHA-256 hash of the complete file.
   * 
   * @param request - DownloadProtectedOriginalPartRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadProtectedOriginalPartResponse
   */
  async downloadProtectedOriginalPartWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, partNumber: string, request: $_model.DownloadProtectedOriginalPartRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadProtectedOriginalPartResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadProtectedOriginalPart",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/parts/${$dara.URL.percentEncode(partNumber)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadProtectedOriginalPartResponse>(await this.callApi(params, req, runtime), new $_model.DownloadProtectedOriginalPartResponse({}));
  }

  /**
   * Downloads a part of a protected original file in a knowledge base.
   * 
   * @remarks
   * Re-verifies the authorization of the original file on each read. After concatenating the parts in sequence, verifies the SHA-256 hash of the complete file.
   * 
   * @param request - DownloadProtectedOriginalPartRequest
   * @returns DownloadProtectedOriginalPartResponse
   */
  async downloadProtectedOriginalPart(workspaceId: string, knowledgeBaseId: string, assetId: string, partNumber: string, request: $_model.DownloadProtectedOriginalPartRequest): Promise<$_model.DownloadProtectedOriginalPartResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.downloadProtectedOriginalPartWithOptions(workspaceId, knowledgeBaseId, assetId, partNumber, request, headers, runtime);
  }

  /**
   * Retrieves the OSS pre-signed download URL for a specified skill version to download the corresponding skill ZIP package.
   * 
   * @remarks
   * Retrieves the OSS pre-signed download URL for a specified skill version to download the corresponding skill ZIP package.
   * 
   * @param request - DownloadSkillVersionViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadSkillVersionViaOssResponse
   */
  async downloadSkillVersionViaOssWithOptions(workspaceId: string, skillName: string, skillVersion: string, request: $_model.DownloadSkillVersionViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadSkillVersionViaOssResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadSkillVersionViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}/actions/download-via-oss`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadSkillVersionViaOssResponse>(await this.callApi(params, req, runtime), new $_model.DownloadSkillVersionViaOssResponse({}));
  }

  /**
   * Retrieves the OSS pre-signed download URL for a specified skill version to download the corresponding skill ZIP package.
   * 
   * @remarks
   * Retrieves the OSS pre-signed download URL for a specified skill version to download the corresponding skill ZIP package.
   * 
   * @param request - DownloadSkillVersionViaOssRequest
   * @returns DownloadSkillVersionViaOssResponse
   */
  async downloadSkillVersionViaOss(workspaceId: string, skillName: string, skillVersion: string, request: $_model.DownloadSkillVersionViaOssRequest): Promise<$_model.DownloadSkillVersionViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.downloadSkillVersionViaOssWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Enables the QoderCLI connector in a specified workspace. The request must provide a site, an API key, and at least one service account key. The service verifies all account keys before saving the configuration.
   * 
   * @remarks
   * Enables the QoderCLI connector in a workspace. Before enabling the connector, verify the credentials by calling [VerifyConnector](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyConnector).
   * 
   * @param tmpReq - EnableConnectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableConnectorResponse
   */
  async enableConnectorWithOptions(workspaceId: string, connectorName: string, tmpReq: $_model.EnableConnectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableConnectorResponse> {
    tmpReq.validate();
    let request = new $_model.EnableConnectorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableConnector",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors/${$dara.URL.percentEncode(connectorName)}/actions/enable`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableConnectorResponse>(await this.callApi(params, req, runtime), new $_model.EnableConnectorResponse({}));
  }

  /**
   * Enables the QoderCLI connector in a specified workspace. The request must provide a site, an API key, and at least one service account key. The service verifies all account keys before saving the configuration.
   * 
   * @remarks
   * Enables the QoderCLI connector in a workspace. Before enabling the connector, verify the credentials by calling [VerifyConnector](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyConnector).
   * 
   * @param request - EnableConnectorRequest
   * @returns EnableConnectorResponse
   */
  async enableConnector(workspaceId: string, connectorName: string, request: $_model.EnableConnectorRequest): Promise<$_model.EnableConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableConnectorWithOptions(workspaceId, connectorName, request, headers, runtime);
  }

  /**
   * Retrieves a custom image preparation task by using a submitted client token and queries the current progress.
   * 
   * @remarks
   * Uses the `clientToken` from a create or update request to retrieve a custom image preparation task. This allows you to continue querying the processing progress if the request response is lost.
   * ### Search scope
   * Pass the `clientToken` used when submitting [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent) as a query parameter, and use the original workspace.
   * The preparation task can be retrieved only if the submission result includes `imagePreparation`. If no corresponding preparation task exists, a resource not found error is returned.
   * ### Query phases
   * | `phase` | Description |
   * | --- | --- |
   * | `QUEUED`, `CHECKING` | Queued or checking the source. |
   * | `COPYING` | Copying the image. |
   * | `STARTING` | Starting the target version. |
   * | `HEALTH_CHECKING` | Waiting for the target version instances to be ready. |
   * | `SUCCEEDED` | The target version deployment succeeded. |
   * | `FAILED` | The preparation or deployment failed. Check `failedPhase` and `error`. |
   * | `CANCELLED` | The target version was replaced by a subsequent configuration or canceled. |
   * After you find the task, you can use preparationId to call [GetCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgentImagePreparation) to continuously query the task status.
   * 
   * @param request - FindCustomAgentImagePreparationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FindCustomAgentImagePreparationResponse
   */
  async findCustomAgentImagePreparationWithOptions(workspaceId: string, request: $_model.FindCustomAgentImagePreparationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.FindCustomAgentImagePreparationResponse> {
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
      action: "FindCustomAgentImagePreparation",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-image-preparations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FindCustomAgentImagePreparationResponse>(await this.callApi(params, req, runtime), new $_model.FindCustomAgentImagePreparationResponse({}));
  }

  /**
   * Retrieves a custom image preparation task by using a submitted client token and queries the current progress.
   * 
   * @remarks
   * Uses the `clientToken` from a create or update request to retrieve a custom image preparation task. This allows you to continue querying the processing progress if the request response is lost.
   * ### Search scope
   * Pass the `clientToken` used when submitting [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent) as a query parameter, and use the original workspace.
   * The preparation task can be retrieved only if the submission result includes `imagePreparation`. If no corresponding preparation task exists, a resource not found error is returned.
   * ### Query phases
   * | `phase` | Description |
   * | --- | --- |
   * | `QUEUED`, `CHECKING` | Queued or checking the source. |
   * | `COPYING` | Copying the image. |
   * | `STARTING` | Starting the target version. |
   * | `HEALTH_CHECKING` | Waiting for the target version instances to be ready. |
   * | `SUCCEEDED` | The target version deployment succeeded. |
   * | `FAILED` | The preparation or deployment failed. Check `failedPhase` and `error`. |
   * | `CANCELLED` | The target version was replaced by a subsequent configuration or canceled. |
   * After you find the task, you can use preparationId to call [GetCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgentImagePreparation) to continuously query the task status.
   * 
   * @param request - FindCustomAgentImagePreparationRequest
   * @returns FindCustomAgentImagePreparationResponse
   */
  async findCustomAgentImagePreparation(workspaceId: string, request: $_model.FindCustomAgentImagePreparationRequest): Promise<$_model.FindCustomAgentImagePreparationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.findCustomAgentImagePreparationWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Forcibly publishes the specified skill version by bypassing the standard review process.
   * 
   * @remarks
   * Forcibly publishes the specified skill version by bypassing the standard review process.
   * 
   * @param tmpReq - ForcePublishSkillVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ForcePublishSkillVersionResponse
   */
  async forcePublishSkillVersionWithOptions(workspaceId: string, skillName: string, skillVersion: string, tmpReq: $_model.ForcePublishSkillVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ForcePublishSkillVersionResponse> {
    tmpReq.validate();
    let request = new $_model.ForcePublishSkillVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ForcePublishSkillVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}/actions/force-publish`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ForcePublishSkillVersionResponse>(await this.callApi(params, req, runtime), new $_model.ForcePublishSkillVersionResponse({}));
  }

  /**
   * Forcibly publishes the specified skill version by bypassing the standard review process.
   * 
   * @remarks
   * Forcibly publishes the specified skill version by bypassing the standard review process.
   * 
   * @param request - ForcePublishSkillVersionRequest
   * @returns ForcePublishSkillVersionResponse
   */
  async forcePublishSkillVersion(workspaceId: string, skillName: string, skillVersion: string, request: $_model.ForcePublishSkillVersionRequest): Promise<$_model.ForcePublishSkillVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.forcePublishSkillVersionWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Queries the access application.
   * 
   * @remarks
   * Queries the configuration of an access application in a workspace to view the application integration information and user source settings.
   * The query result does not include the plaintext of the application secret. The secret is returned only when the application is created.
   * 
   * @param request - GetAccessApplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAccessApplicationResponse
   */
  async getAccessApplicationWithOptions(workspaceId: string, applicationId: string, request: $_model.GetAccessApplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAccessApplicationResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAccessApplication",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/access-applications/${$dara.URL.percentEncode(applicationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.GetAccessApplicationResponse({}));
  }

  /**
   * Queries the access application.
   * 
   * @remarks
   * Queries the configuration of an access application in a workspace to view the application integration information and user source settings.
   * The query result does not include the plaintext of the application secret. The secret is returned only when the application is created.
   * 
   * @param request - GetAccessApplicationRequest
   * @returns GetAccessApplicationResponse
   */
  async getAccessApplication(workspaceId: string, applicationId: string, request: $_model.GetAccessApplicationRequest): Promise<$_model.GetAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAccessApplicationWithOptions(workspaceId, applicationId, request, headers, runtime);
  }

  /**
   * Retrieves the time-limited read-only download URL of the currently saved fixed code package for a custom code or image agent.
   * 
   * @remarks
   * Retrieves the download URL of the currently saved code package for a custom code or image agent. You can use the URL to download, inspect, or reuse the fixed code package.
   * ### Download scope
   * Locates the fixed code package referenced by the currently saved configuration by using `workspaceId` and `agentId`. This applies to code packages uploaded from a local machine or imported from OSS. Arbitrary bucket names, object keys, or historical version parameters are not accepted.
   * The current configuration must be deployed as a code package and the fixed package must be available. You do not need to wait for the running instance to be ready. An error is returned if the object has been changed, is missing, or is unreadable.
   * ### Use the response
   * Use `downloadUrl` to download the file. The `fileName`, `fileSize`, `format`, `etag`, and `crc64` fields describe the corresponding fixed package. The `fileSize` is measured in bytes. The `resourceVersionId` identifies the saved configuration version that corresponds to this download.
   * The URL is valid for up to 10 minutes and does not exceed the validity period of the underlying credentials. The exact expiration time is specified by `expiresAt`. Retrieve a new URL after the current one expires.
   * 
   * @param request - GetAgentCodePackageDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentCodePackageDownloadUrlResponse
   */
  async getAgentCodePackageDownloadUrlWithOptions(workspaceId: string, agentId: string, request: $_model.GetAgentCodePackageDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentCodePackageDownloadUrlResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentCodePackageDownloadUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents/${$dara.URL.percentEncode(agentId)}/code-package/download-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentCodePackageDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentCodePackageDownloadUrlResponse({}));
  }

  /**
   * Retrieves the time-limited read-only download URL of the currently saved fixed code package for a custom code or image agent.
   * 
   * @remarks
   * Retrieves the download URL of the currently saved code package for a custom code or image agent. You can use the URL to download, inspect, or reuse the fixed code package.
   * ### Download scope
   * Locates the fixed code package referenced by the currently saved configuration by using `workspaceId` and `agentId`. This applies to code packages uploaded from a local machine or imported from OSS. Arbitrary bucket names, object keys, or historical version parameters are not accepted.
   * The current configuration must be deployed as a code package and the fixed package must be available. You do not need to wait for the running instance to be ready. An error is returned if the object has been changed, is missing, or is unreadable.
   * ### Use the response
   * Use `downloadUrl` to download the file. The `fileName`, `fileSize`, `format`, `etag`, and `crc64` fields describe the corresponding fixed package. The `fileSize` is measured in bytes. The `resourceVersionId` identifies the saved configuration version that corresponds to this download.
   * The URL is valid for up to 10 minutes and does not exceed the validity period of the underlying credentials. The exact expiration time is specified by `expiresAt`. Retrieve a new URL after the current one expires.
   * 
   * @param request - GetAgentCodePackageDownloadUrlRequest
   * @returns GetAgentCodePackageDownloadUrlResponse
   */
  async getAgentCodePackageDownloadUrl(workspaceId: string, agentId: string, request: $_model.GetAgentCodePackageDownloadUrlRequest): Promise<$_model.GetAgentCodePackageDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentCodePackageDownloadUrlWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Generates a RAM authorization link for a specified code package source bucket for the workspace resource role.
   * 
   * @remarks
   * Generates an authorization link for the workspace resource role to read the code package source bucket, which is used to complete authorization before deploying an existing OSS code package.
   * ### Authorization steps
   * **Step 1:** Provide the `ossBucketName` to obtain the `authorizeUrl` for the current workspace resource role.
   * **Step 2:** Open the returned URL and confirm the authorization.
   * **Step 3:** Call [VerifyAgentCodePackageOssRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyAgentCodePackageOssRamAuthorization) to query the policy binding status. To verify a specific code package object, call [ValidateAgentCodePackageFromOss](https://api.aliyun.com/document/AgentCore/2026-08-04/ValidateAgentCodePackageFromOss).
   * ### Authorization scope
   * The role is selected by the server and cannot be overridden by the caller. This authorization reuses the `OSSObjectRestoreCustom` template, which includes permissions such as reading, writing, and deleting objects, and is not a read-only authorization. Existing authorizations for the same role and bucket can be reused.
   * Obtaining the URL itself does not complete the authorization, transfer the code package, or modify the default OSS binding of the workspace.
   * 
   * @param request - GetAgentCodePackageOssRamAuthorizeUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentCodePackageOssRamAuthorizeUrlResponse
   */
  async getAgentCodePackageOssRamAuthorizeUrlWithOptions(workspaceId: string, request: $_model.GetAgentCodePackageOssRamAuthorizeUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentCodePackageOssRamAuthorizeUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ossBucketName)) {
      query["ossBucketName"] = request.ossBucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentCodePackageOssRamAuthorizeUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-code-packages/oss/authorize`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentCodePackageOssRamAuthorizeUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentCodePackageOssRamAuthorizeUrlResponse({}));
  }

  /**
   * Generates a RAM authorization link for a specified code package source bucket for the workspace resource role.
   * 
   * @remarks
   * Generates an authorization link for the workspace resource role to read the code package source bucket, which is used to complete authorization before deploying an existing OSS code package.
   * ### Authorization steps
   * **Step 1:** Provide the `ossBucketName` to obtain the `authorizeUrl` for the current workspace resource role.
   * **Step 2:** Open the returned URL and confirm the authorization.
   * **Step 3:** Call [VerifyAgentCodePackageOssRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyAgentCodePackageOssRamAuthorization) to query the policy binding status. To verify a specific code package object, call [ValidateAgentCodePackageFromOss](https://api.aliyun.com/document/AgentCore/2026-08-04/ValidateAgentCodePackageFromOss).
   * ### Authorization scope
   * The role is selected by the server and cannot be overridden by the caller. This authorization reuses the `OSSObjectRestoreCustom` template, which includes permissions such as reading, writing, and deleting objects, and is not a read-only authorization. Existing authorizations for the same role and bucket can be reused.
   * Obtaining the URL itself does not complete the authorization, transfer the code package, or modify the default OSS binding of the workspace.
   * 
   * @param request - GetAgentCodePackageOssRamAuthorizeUrlRequest
   * @returns GetAgentCodePackageOssRamAuthorizeUrlResponse
   */
  async getAgentCodePackageOssRamAuthorizeUrl(workspaceId: string, request: $_model.GetAgentCodePackageOssRamAuthorizeUrlRequest): Promise<$_model.GetAgentCodePackageOssRamAuthorizeUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentCodePackageOssRamAuthorizeUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Generates a time-limited upload URL for a local code package and returns the upload method, request headers, and the sourceUri for subsequent deployment.
   * 
   * @remarks
   * Obtains a time-limited direct upload URL and upload requirements for a local code package. After the upload is complete, use the returned sourceUri to submit the agent deployment.
   * ### Request conditions
   * | Field | Requirement |
   * | --- | --- |
   * | fileName | The name of the ZIP or TAR.GZ file without folders. Maximum length: 255 characters. |
   * | format | zip or tar.gz. Must match the file name extension. |
   * | fileSize | The size of the compressed package in bytes. Valid values: 1 to 500000000. |
   * ### Upload and deployment
   * **Step 1:** Use the uploadMethod, uploadUrl, and headers from the response to upload the file directly. This operation only generates the URL and does not upload the file content.
   * **Step 2:** After the upload is complete, specify the sourceUri in the artifact.code.sourceUri parameter of [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent), and provide the languageRuntime, entrypoint, and service port.
   * **Step 3:** During creation or update, the actual object and its size are verified again. The configuration is saved after the object is transferred to a fixed replica.
   * The upload URL is valid for up to 10 minutes and does not exceed the expiration time of the underlying temporary credentials. The exact expiration time is subject to expiresAt. If the URL expires, obtain a new one and use the original link and request headers from the response.
   * 
   * @param tmpReq - GetAgentCodePackageUploadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentCodePackageUploadUrlResponse
   */
  async getAgentCodePackageUploadUrlWithOptions(workspaceId: string, tmpReq: $_model.GetAgentCodePackageUploadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentCodePackageUploadUrlResponse> {
    tmpReq.validate();
    let request = new $_model.GetAgentCodePackageUploadUrlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentCodePackageUploadUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-code-packages/upload-url`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentCodePackageUploadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentCodePackageUploadUrlResponse({}));
  }

  /**
   * Generates a time-limited upload URL for a local code package and returns the upload method, request headers, and the sourceUri for subsequent deployment.
   * 
   * @remarks
   * Obtains a time-limited direct upload URL and upload requirements for a local code package. After the upload is complete, use the returned sourceUri to submit the agent deployment.
   * ### Request conditions
   * | Field | Requirement |
   * | --- | --- |
   * | fileName | The name of the ZIP or TAR.GZ file without folders. Maximum length: 255 characters. |
   * | format | zip or tar.gz. Must match the file name extension. |
   * | fileSize | The size of the compressed package in bytes. Valid values: 1 to 500000000. |
   * ### Upload and deployment
   * **Step 1:** Use the uploadMethod, uploadUrl, and headers from the response to upload the file directly. This operation only generates the URL and does not upload the file content.
   * **Step 2:** After the upload is complete, specify the sourceUri in the artifact.code.sourceUri parameter of [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent), and provide the languageRuntime, entrypoint, and service port.
   * **Step 3:** During creation or update, the actual object and its size are verified again. The configuration is saved after the object is transferred to a fixed replica.
   * The upload URL is valid for up to 10 minutes and does not exceed the expiration time of the underlying temporary credentials. The exact expiration time is subject to expiresAt. If the URL expires, obtain a new one and use the original link and request headers from the response.
   * 
   * @param request - GetAgentCodePackageUploadUrlRequest
   * @returns GetAgentCodePackageUploadUrlResponse
   */
  async getAgentCodePackageUploadUrl(workspaceId: string, request: $_model.GetAgentCodePackageUploadUrlRequest): Promise<$_model.GetAgentCodePackageUploadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentCodePackageUploadUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Previews a text file of an agent.
   * 
   * @remarks
   * Returns the text of the specified file and indicates whether the content is truncated.
   * 
   * @param request - GetAgentFilePreviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentFilePreviewResponse
   */
  async getAgentFilePreviewWithOptions(workspaceId: string, agentId: string, request: $_model.GetAgentFilePreviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentFilePreviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.path)) {
      query["path"] = request.path;
    }

    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentFilePreview",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/preview`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentFilePreviewResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentFilePreviewResponse({}));
  }

  /**
   * Previews a text file of an agent.
   * 
   * @remarks
   * Returns the text of the specified file and indicates whether the content is truncated.
   * 
   * @param request - GetAgentFilePreviewRequest
   * @returns GetAgentFilePreviewResponse
   */
  async getAgentFilePreview(workspaceId: string, agentId: string, request: $_model.GetAgentFilePreviewRequest): Promise<$_model.GetAgentFilePreviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentFilePreviewWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries agent file tasks.
   * 
   * @remarks
   * Returns the upload progress, archive download URL, or itemized deletion results based on the task type.
   * 
   * @param request - GetAgentFileTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentFileTaskResponse
   */
  async getAgentFileTaskWithOptions(workspaceId: string, agentId: string, taskId: string, request: $_model.GetAgentFileTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentFileTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentFileTask",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentFileTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentFileTaskResponse({}));
  }

  /**
   * Queries agent file tasks.
   * 
   * @remarks
   * Returns the upload progress, archive download URL, or itemized deletion results based on the task type.
   * 
   * @param request - GetAgentFileTaskRequest
   * @returns GetAgentFileTaskResponse
   */
  async getAgentFileTask(workspaceId: string, agentId: string, taskId: string, request: $_model.GetAgentFileTaskRequest): Promise<$_model.GetAgentFileTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentFileTaskWithOptions(workspaceId, agentId, taskId, request, headers, runtime);
  }

  /**
   * Queries the file space usage of an agent.
   * 
   * @remarks
   * Retrieves the latest capacity snapshot, reserved bytes, and currently allowed operations.
   * 
   * @param request - GetAgentFileUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentFileUsageResponse
   */
  async getAgentFileUsageWithOptions(workspaceId: string, agentId: string, request: $_model.GetAgentFileUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentFileUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentFileUsage",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentFileUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentFileUsageResponse({}));
  }

  /**
   * Queries the file space usage of an agent.
   * 
   * @remarks
   * Retrieves the latest capacity snapshot, reserved bytes, and currently allowed operations.
   * 
   * @param request - GetAgentFileUsageRequest
   * @returns GetAgentFileUsageResponse
   */
  async getAgentFileUsage(workspaceId: string, agentId: string, request: $_model.GetAgentFileUsageRequest): Promise<$_model.GetAgentFileUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentFileUsageWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified agent IM channel.
   * 
   * @remarks
   * Queries the details of a specified agent IM channel.
   * 
   * @param request - GetAgentIMChannelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentIMChannelResponse
   */
  async getAgentIMChannelWithOptions(workspaceId: string, agentId: string, imChannelId: string, request: $_model.GetAgentIMChannelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentIMChannelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentIMChannel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels/${$dara.URL.percentEncode(imChannelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentIMChannelResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentIMChannelResponse({}));
  }

  /**
   * Queries the details of a specified agent IM channel.
   * 
   * @remarks
   * Queries the details of a specified agent IM channel.
   * 
   * @param request - GetAgentIMChannelRequest
   * @returns GetAgentIMChannelResponse
   */
  async getAgentIMChannel(workspaceId: string, agentId: string, imChannelId: string, request: $_model.GetAgentIMChannelRequest): Promise<$_model.GetAgentIMChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentIMChannelWithOptions(workspaceId, agentId, imChannelId, request, headers, runtime);
  }

  /**
   * Queries the governance details of a specified AgentSpec, including basic information, governance pointers, and summaries of all versions.
   * 
   * @remarks
   * Queries the basic information, version status, and summaries of all versions of an agent template (AgentSpec) for viewing the template and selecting a version.
   * 
   * @param request - GetAgentSpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSpecResponse
   */
  async getAgentSpecWithOptions(workspaceId: string, agentSpecName: string, request: $_model.GetAgentSpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSpecResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSpec",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSpecResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSpecResponse({}));
  }

  /**
   * Queries the governance details of a specified AgentSpec, including basic information, governance pointers, and summaries of all versions.
   * 
   * @remarks
   * Queries the basic information, version status, and summaries of all versions of an agent template (AgentSpec) for viewing the template and selecting a version.
   * 
   * @param request - GetAgentSpecRequest
   * @returns GetAgentSpecResponse
   */
  async getAgentSpec(workspaceId: string, agentSpecName: string, request: $_model.GetAgentSpecRequest): Promise<$_model.GetAgentSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSpecWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Retrieves the OSS presigned upload URL and object name required to import an AgentSpec ZIP package. After the upload is complete, you can call the AgentSpec OSS upload API operation to complete the import.
   * 
   * @remarks
   * Retrieves the upload URL for an agent template (AgentSpec) ZIP package to import the template from a local file.
   * Files are transferred through Object Storage Service (OSS). First, upload the file by using the returned URL, and then call [UploadAgentSpecViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadAgentSpecViaOss) to complete the import.
   * 
   * @param request - GetAgentSpecImportFileUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSpecImportFileUrlResponse
   */
  async getAgentSpecImportFileUrlWithOptions(workspaceId: string, request: $_model.GetAgentSpecImportFileUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSpecImportFileUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      query["contentType"] = request.contentType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSpecImportFileUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-spec-actions/get-import-file-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSpecImportFileUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSpecImportFileUrlResponse({}));
  }

  /**
   * Retrieves the OSS presigned upload URL and object name required to import an AgentSpec ZIP package. After the upload is complete, you can call the AgentSpec OSS upload API operation to complete the import.
   * 
   * @remarks
   * Retrieves the upload URL for an agent template (AgentSpec) ZIP package to import the template from a local file.
   * Files are transferred through Object Storage Service (OSS). First, upload the file by using the returned URL, and then call [UploadAgentSpecViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadAgentSpecViaOss) to complete the import.
   * 
   * @param request - GetAgentSpecImportFileUrlRequest
   * @returns GetAgentSpecImportFileUrlResponse
   */
  async getAgentSpecImportFileUrl(workspaceId: string, request: $_model.GetAgentSpecImportFileUrlRequest): Promise<$_model.GetAgentSpecImportFileUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSpecImportFileUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the full content of the latest version of a specified AgentSpec for editing or viewing the latest version.
   * 
   * @remarks
   * Queries the full content of the latest version of an agent template (AgentSpec) for viewing or editing the latest version.
   * 
   * @param request - GetAgentSpecLatestRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSpecLatestResponse
   */
  async getAgentSpecLatestWithOptions(workspaceId: string, agentSpecName: string, request: $_model.GetAgentSpecLatestRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSpecLatestResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSpecLatest",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/latest`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSpecLatestResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSpecLatestResponse({}));
  }

  /**
   * Queries the full content of the latest version of a specified AgentSpec for editing or viewing the latest version.
   * 
   * @remarks
   * Queries the full content of the latest version of an agent template (AgentSpec) for viewing or editing the latest version.
   * 
   * @param request - GetAgentSpecLatestRequest
   * @returns GetAgentSpecLatestResponse
   */
  async getAgentSpecLatest(workspaceId: string, agentSpecName: string, request: $_model.GetAgentSpecLatestRequest): Promise<$_model.GetAgentSpecLatestResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSpecLatestWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Queries the complete content of a specified AgentSpec version, including the manifest content, resource files, and metadata.
   * 
   * @remarks
   * Queries the complete content of a specified agent template version, including the manifest content, resource files, and metadata.
   * 
   * @param request - GetAgentSpecVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSpecVersionResponse
   */
  async getAgentSpecVersionWithOptions(workspaceId: string, agentSpecName: string, agentSpecVersion: string, request: $_model.GetAgentSpecVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSpecVersionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSpecVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/versions/${$dara.URL.percentEncode(agentSpecVersion)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSpecVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSpecVersionResponse({}));
  }

  /**
   * Queries the complete content of a specified AgentSpec version, including the manifest content, resource files, and metadata.
   * 
   * @remarks
   * Queries the complete content of a specified agent template version, including the manifest content, resource files, and metadata.
   * 
   * @param request - GetAgentSpecVersionRequest
   * @returns GetAgentSpecVersionResponse
   */
  async getAgentSpecVersion(workspaceId: string, agentSpecName: string, agentSpecVersion: string, request: $_model.GetAgentSpecVersionRequest): Promise<$_model.GetAgentSpecVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSpecVersionWithOptions(workspaceId, agentSpecName, agentSpecVersion, request, headers, runtime);
  }

  /**
   * Queries the details of an agent version.
   * 
   * @remarks
   * Queries the details of a saved fixed version for a specified managed or custom agent. The configuration field returns the agent configuration at the time the version was saved.
   * 
   * @param request - GetAgentVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentVersionResponse
   */
  async getAgentVersionWithOptions(workspaceId: string, agentId: string, agentVersion: string, request: $_model.GetAgentVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentVersionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/versions/${$dara.URL.percentEncode(agentVersion)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentVersionResponse({}));
  }

  /**
   * Queries the details of an agent version.
   * 
   * @remarks
   * Queries the details of a saved fixed version for a specified managed or custom agent. The configuration field returns the agent configuration at the time the version was saved.
   * 
   * @param request - GetAgentVersionRequest
   * @returns GetAgentVersionResponse
   */
  async getAgentVersion(workspaceId: string, agentId: string, agentVersion: string, request: $_model.GetAgentVersionRequest): Promise<$_model.GetAgentVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentVersionWithOptions(workspaceId, agentId, agentVersion, request, headers, runtime);
  }

  /**
   * Queries the asset management properties and current processing status. Poll the status parameter of this operation until it returns COMPLETED or FAILED for upload, rebuild, and chunk content editing operations. Refer to lastError for failure causes. The publishedResultAvailable parameter indicates whether the published result is still available. This operation does not accept a clientToken and does not return receipts for chunk updates or historical modifications. A resource not found error is returned after a deletion request is accepted.
   * 
   * @remarks
   * Queries the asset management properties and current processing status. Poll the status parameter of this operation until it returns COMPLETED or FAILED for upload, rebuild, and chunk content editing operations. Refer to lastError for failure causes. The publishedResultAvailable parameter indicates whether the published result is still available. This operation does not accept a clientToken and does not return receipts for chunk updates or historical modifications. A resource not found error is returned after a deletion request is accepted.
   * 
   * @param request - GetAssetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAssetResponse
   */
  async getAssetWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.GetAssetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAssetResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAsset",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAssetResponse>(await this.callApi(params, req, runtime), new $_model.GetAssetResponse({}));
  }

  /**
   * Queries the asset management properties and current processing status. Poll the status parameter of this operation until it returns COMPLETED or FAILED for upload, rebuild, and chunk content editing operations. Refer to lastError for failure causes. The publishedResultAvailable parameter indicates whether the published result is still available. This operation does not accept a clientToken and does not return receipts for chunk updates or historical modifications. A resource not found error is returned after a deletion request is accepted.
   * 
   * @remarks
   * Queries the asset management properties and current processing status. Poll the status parameter of this operation until it returns COMPLETED or FAILED for upload, rebuild, and chunk content editing operations. Refer to lastError for failure causes. The publishedResultAvailable parameter indicates whether the published result is still available. This operation does not accept a clientToken and does not return receipts for chunk updates or historical modifications. A resource not found error is returned after a deletion request is accepted.
   * 
   * @param request - GetAssetRequest
   * @returns GetAssetResponse
   */
  async getAsset(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.GetAssetRequest): Promise<$_model.GetAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAssetWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Returns the time-limited download URL for the published original file of an asset by using a unified Object Storage Service (OSS) public endpoint. Returns a status conflict if the asset is not published during initial processing. The published original file remains downloadable during re-chunking or editing, subject to validation of current permissions, enabled status, and deletion status.
   * 
   * @remarks
   * Retrieves the download URL for the original file of a published asset. The URL is valid for up to 15 minutes, and each download connection is limited to 1 MB/s. Returns a status conflict before the initial publication. The published original file remains downloadable during re-chunking or editing.
   * 
   * @param request - GetAssetDownloadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAssetDownloadUrlResponse
   */
  async getAssetDownloadUrlWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.GetAssetDownloadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAssetDownloadUrlResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAssetDownloadUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/download-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAssetDownloadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetAssetDownloadUrlResponse({}));
  }

  /**
   * Returns the time-limited download URL for the published original file of an asset by using a unified Object Storage Service (OSS) public endpoint. Returns a status conflict if the asset is not published during initial processing. The published original file remains downloadable during re-chunking or editing, subject to validation of current permissions, enabled status, and deletion status.
   * 
   * @remarks
   * Retrieves the download URL for the original file of a published asset. The URL is valid for up to 15 minutes, and each download connection is limited to 1 MB/s. Returns a status conflict before the initial publication. The published original file remains downloadable during re-chunking or editing.
   * 
   * @param request - GetAssetDownloadUrlRequest
   * @returns GetAssetDownloadUrlResponse
   */
  async getAssetDownloadUrl(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.GetAssetDownloadUrlRequest): Promise<$_model.GetAssetDownloadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAssetDownloadUrlWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Queries a chunk in the currently published generation by its 1-based logical sequence number within an asset and verifies the ownership relationship between the chunk and the asset.
   * 
   * @remarks
   * Queries a published chunk by asset ID and 1-based chunk sequence number.
   * 
   * @param request - GetChunkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetChunkResponse
   */
  async getChunkWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, chunkSeq: string, request: $_model.GetChunkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetChunkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetChunk",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/chunks/${$dara.URL.percentEncode(chunkSeq)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetChunkResponse>(await this.callApi(params, req, runtime), new $_model.GetChunkResponse({}));
  }

  /**
   * Queries a chunk in the currently published generation by its 1-based logical sequence number within an asset and verifies the ownership relationship between the chunk and the asset.
   * 
   * @remarks
   * Queries a published chunk by asset ID and 1-based chunk sequence number.
   * 
   * @param request - GetChunkRequest
   * @returns GetChunkResponse
   */
  async getChunk(workspaceId: string, knowledgeBaseId: string, assetId: string, chunkSeq: string, request: $_model.GetChunkRequest): Promise<$_model.GetChunkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getChunkWithOptions(workspaceId, knowledgeBaseId, assetId, chunkSeq, request, headers, runtime);
  }

  /**
   * Retrieves a temporary signed download URL for a knowledge base chunk by using a media access token. Supported media types include images, audio clips, video clips, and representative video frames.
   * 
   * @remarks
   * ## Procedure
   * 1. Obtain the `mediaToken` of the target chunk from `data.chunks[]` in `SearchKnowledgeBase`, `data` in `GetChunk`, or `items[]` in `ListChunks`. This token is not returned for text chunks.
   * 2. Call this operation in the original workspace and knowledge base, and pass `mediaToken` as a query parameter. If `mediaVariant` is omitted, image chunks return images, and audio and video chunks return their corresponding clips. To obtain a representative frame image of a video clip, set `mediaVariant` to `FRAME`.
   * 3. Send an HTTPS GET request to `data.mediaUrl` to download the media before the time specified by `data.expiresAt`. To download the original asset, call `GetAssetDownloadUrl`.
   * ## Permissions and validity period
   * - Both Alibaba Cloud accounts and RAM users can call this operation. RAM users must have the `agentcore:GetChunkMediaUrl` permission on the target knowledge base. If you only have search permissions, you can set `mediaReturnMode=URL` when calling `SearchKnowledgeBase` to directly obtain the download URLs of media in the search results.
   * - A `mediaToken` is valid for 15 minutes from the time it is signed. The download URL has an independent timer starting from its generation and is valid for up to 15 minutes, subject to `data.expiresAt`.
   * - After a new version is released, tokens of the old version become invalid. If an asset or chunk is disabled or deleted, you can no longer obtain its download URL, although previously issued URLs may remain available until they expire. Do not log tokens, full request URLs, or download URLs.
   * ## FAQ
   * - `400 InvalidParameter` indicates an invalid parameter. Check whether `mediaToken` is empty or exceeds 512 characters, whether query parameters are duplicated, and the value and case of `mediaVariant`.
   * - `403 Forbidden.AccessDenied` or `403 NoPermission` indicates that the system will deny access. Check whether the caller has the permission to invoke the `agentcore:GetChunkMediaUrl` operation on the target knowledge base.
   * - If you receive `404 Resource.NotFound`, verify the workspace and knowledge base, re-query published and enabled chunks, and use a new token. If the request failed only when `FRAME` is requested, confirm that the video has a representative frame, or use `CLIP` to obtain the video clip.
   * 
   * @param request - GetChunkMediaUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetChunkMediaUrlResponse
   */
  async getChunkMediaUrlWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.GetChunkMediaUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetChunkMediaUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mediaToken)) {
      query["mediaToken"] = request.mediaToken;
    }

    if (!$dara.isNull(request.mediaVariant)) {
      query["mediaVariant"] = request.mediaVariant;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetChunkMediaUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/chunks/media-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetChunkMediaUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetChunkMediaUrlResponse({}));
  }

  /**
   * Retrieves a temporary signed download URL for a knowledge base chunk by using a media access token. Supported media types include images, audio clips, video clips, and representative video frames.
   * 
   * @remarks
   * ## Procedure
   * 1. Obtain the `mediaToken` of the target chunk from `data.chunks[]` in `SearchKnowledgeBase`, `data` in `GetChunk`, or `items[]` in `ListChunks`. This token is not returned for text chunks.
   * 2. Call this operation in the original workspace and knowledge base, and pass `mediaToken` as a query parameter. If `mediaVariant` is omitted, image chunks return images, and audio and video chunks return their corresponding clips. To obtain a representative frame image of a video clip, set `mediaVariant` to `FRAME`.
   * 3. Send an HTTPS GET request to `data.mediaUrl` to download the media before the time specified by `data.expiresAt`. To download the original asset, call `GetAssetDownloadUrl`.
   * ## Permissions and validity period
   * - Both Alibaba Cloud accounts and RAM users can call this operation. RAM users must have the `agentcore:GetChunkMediaUrl` permission on the target knowledge base. If you only have search permissions, you can set `mediaReturnMode=URL` when calling `SearchKnowledgeBase` to directly obtain the download URLs of media in the search results.
   * - A `mediaToken` is valid for 15 minutes from the time it is signed. The download URL has an independent timer starting from its generation and is valid for up to 15 minutes, subject to `data.expiresAt`.
   * - After a new version is released, tokens of the old version become invalid. If an asset or chunk is disabled or deleted, you can no longer obtain its download URL, although previously issued URLs may remain available until they expire. Do not log tokens, full request URLs, or download URLs.
   * ## FAQ
   * - `400 InvalidParameter` indicates an invalid parameter. Check whether `mediaToken` is empty or exceeds 512 characters, whether query parameters are duplicated, and the value and case of `mediaVariant`.
   * - `403 Forbidden.AccessDenied` or `403 NoPermission` indicates that the system will deny access. Check whether the caller has the permission to invoke the `agentcore:GetChunkMediaUrl` operation on the target knowledge base.
   * - If you receive `404 Resource.NotFound`, verify the workspace and knowledge base, re-query published and enabled chunks, and use a new token. If the request failed only when `FRAME` is requested, confirm that the video has a representative frame, or use `CLIP` to obtain the video clip.
   * 
   * @param request - GetChunkMediaUrlRequest
   * @returns GetChunkMediaUrlResponse
   */
  async getChunkMediaUrl(workspaceId: string, knowledgeBaseId: string, request: $_model.GetChunkMediaUrlRequest): Promise<$_model.GetChunkMediaUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getChunkMediaUrlWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified credential and returns the list of agents bound to the credential. The credential content is returned in a masked format.
   * 
   * @remarks
   * Queries the details of a specified credential and returns the list of agents bound to the credential.
   * ### Response content
   * Queries the credential type, description, scope of application, and binding information. The `apiKey` and `mcpHeader` types are supported.
   * - `apiKey`: The key value is returned in a masked format.
   * - `mcpHeader`: The configured header name is returned, but the header value is not returned. The `resourceType` of the applicable resource is `mcpServer`.
   * To modify the configuration, call [UpdateCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCredential).
   * 
   * @param request - GetCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCredentialResponse
   */
  async getCredentialWithOptions(workspaceId: string, credentialId: string, request: $_model.GetCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCredentialResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/credentials/${$dara.URL.percentEncode(credentialId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCredentialResponse>(await this.callApi(params, req, runtime), new $_model.GetCredentialResponse({}));
  }

  /**
   * Queries the details of a specified credential and returns the list of agents bound to the credential. The credential content is returned in a masked format.
   * 
   * @remarks
   * Queries the details of a specified credential and returns the list of agents bound to the credential.
   * ### Response content
   * Queries the credential type, description, scope of application, and binding information. The `apiKey` and `mcpHeader` types are supported.
   * - `apiKey`: The key value is returned in a masked format.
   * - `mcpHeader`: The configured header name is returned, but the header value is not returned. The `resourceType` of the applicable resource is `mcpServer`.
   * To modify the configuration, call [UpdateCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCredential).
   * 
   * @param request - GetCredentialRequest
   * @returns GetCredentialResponse
   */
  async getCredential(workspaceId: string, credentialId: string, request: $_model.GetCredentialRequest): Promise<$_model.GetCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCredentialWithOptions(workspaceId, credentialId, request, headers, runtime);
  }

  /**
   * Queries the latest deployment configuration, version processing results, code package or image information, and running instance status for a custom code or image agent.
   * 
   * @remarks
   * Queries the configuration, artifacts, and running status of a custom code or image agent to confirm the processing and activation results of creation or update operations.
   * ### Query configuration processing results
   * After a creation or update, you can poll this operation. The returned configuration belongs to the latest submitted version and may not yet be in effect.
   * | Field | Description |
   * | --- | --- |
   * | `latestSpecVersion` | The latest expected configuration version. |
   * | `effectiveSpecVersion` | The currently effective configuration version. |
   * | `latestVersionStatus` | The processing status of the latest expected version. |
   * | `latestExecutionError` | The reason why the latest version is waiting for a retry or has failed, and whether it will be automatically retried. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | The snapshot of the number of running instances in each phase. |
   * `pending`, `processing`, and `waiting_retry` indicate that processing is continuing. `succeeded` indicates that the configuration has been successfully processed. If the status is `failed`, troubleshoot the issue by referring to `latestExecutionError`. Instance status and configuration processing status are queried separately.
   * ### Code packages and images
   * In code package mode, `artifact.code.sourceUri` is the saved fixed package URL, and `codePackageInfo` provides the package information. To download the current fixed package, call [GetAgentCodePackageDownloadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageDownloadUrl).
   * In image mode, `customImage` is the most recently saved custom source, and `currentImage` is the image source of the effective version. The two may differ. You can use `imagePreparation.preparationId` to call [GetCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgentImagePreparation) to query the preparation and deployment phases of the custom image. `imageCachePreparation.statusAtAcceptance` only indicates the cache status at the time of acceptance.
   * The response does not return the image repository password. When you query an agent that does not exist, has been deleted, or does not belong to the specified workspace, a resource not found error is returned.
   * 
   * @param request - GetCustomAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomAgentResponse
   */
  async getCustomAgentWithOptions(workspaceId: string, agentId: string, request: $_model.GetCustomAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomAgentResponse({}));
  }

  /**
   * Queries the latest deployment configuration, version processing results, code package or image information, and running instance status for a custom code or image agent.
   * 
   * @remarks
   * Queries the configuration, artifacts, and running status of a custom code or image agent to confirm the processing and activation results of creation or update operations.
   * ### Query configuration processing results
   * After a creation or update, you can poll this operation. The returned configuration belongs to the latest submitted version and may not yet be in effect.
   * | Field | Description |
   * | --- | --- |
   * | `latestSpecVersion` | The latest expected configuration version. |
   * | `effectiveSpecVersion` | The currently effective configuration version. |
   * | `latestVersionStatus` | The processing status of the latest expected version. |
   * | `latestExecutionError` | The reason why the latest version is waiting for a retry or has failed, and whether it will be automatically retried. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | The snapshot of the number of running instances in each phase. |
   * `pending`, `processing`, and `waiting_retry` indicate that processing is continuing. `succeeded` indicates that the configuration has been successfully processed. If the status is `failed`, troubleshoot the issue by referring to `latestExecutionError`. Instance status and configuration processing status are queried separately.
   * ### Code packages and images
   * In code package mode, `artifact.code.sourceUri` is the saved fixed package URL, and `codePackageInfo` provides the package information. To download the current fixed package, call [GetAgentCodePackageDownloadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageDownloadUrl).
   * In image mode, `customImage` is the most recently saved custom source, and `currentImage` is the image source of the effective version. The two may differ. You can use `imagePreparation.preparationId` to call [GetCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgentImagePreparation) to query the preparation and deployment phases of the custom image. `imageCachePreparation.statusAtAcceptance` only indicates the cache status at the time of acceptance.
   * The response does not return the image repository password. When you query an agent that does not exist, has been deleted, or does not belong to the specified workspace, a resource not found error is returned.
   * 
   * @param request - GetCustomAgentRequest
   * @returns GetCustomAgentResponse
   */
  async getCustomAgent(workspaceId: string, agentId: string, request: $_model.GetCustomAgentRequest): Promise<$_model.GetCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCustomAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the preparation and deployment progress of the current submission for a custom image by preparation task ID.
   * 
   * @remarks
   * Queries the processing progress of image checking, copying, and starting by preparation task ID to track the results of the current custom image submission.
   * ### Obtain the task identifier
   * Pass the value of imagePreparation.preparationId from the response of creating or updating a custom code or image agent as is for preparationId. It identifies the task of the current submission, not the running instance ID.
   * ### Determine completion
   * | phase | Meaning |
   * | --- | --- |
   * | QUEUED, CHECKING | Queued or checking the source. |
   * | COPYING | Copying the image. |
   * | STARTING | Starting the target version. |
   * | HEALTH_CHECKING | Waiting for the target version instance to be ready. |
   * | SUCCEEDED | The target version is deployed successfully in this submission. |
   * | FAILED | The preparation or deployment failed in this submission. Check failedPhase and error. |
   * | CANCELLED | The target version in this submission has been replaced by a subsequent configuration or canceled. |
   * The query only reads the status and does not recreate the copy task. SUCCEEDED applies to the target version in this submission. Seeing only old instances running does not indicate that the current submission is complete. If the configuration version is replaced by a subsequent submission, the current task may return CANCELLED.
   * If the create or update response is lost, you can call [FindCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/FindCustomAgentImagePreparation) with the clientToken used at that time to retrieve the preparation task.
   * 
   * @param request - GetCustomAgentImagePreparationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomAgentImagePreparationResponse
   */
  async getCustomAgentImagePreparationWithOptions(workspaceId: string, preparationId: string, request: $_model.GetCustomAgentImagePreparationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomAgentImagePreparationResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomAgentImagePreparation",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-image-preparations/${$dara.URL.percentEncode(preparationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomAgentImagePreparationResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomAgentImagePreparationResponse({}));
  }

  /**
   * Queries the preparation and deployment progress of the current submission for a custom image by preparation task ID.
   * 
   * @remarks
   * Queries the processing progress of image checking, copying, and starting by preparation task ID to track the results of the current custom image submission.
   * ### Obtain the task identifier
   * Pass the value of imagePreparation.preparationId from the response of creating or updating a custom code or image agent as is for preparationId. It identifies the task of the current submission, not the running instance ID.
   * ### Determine completion
   * | phase | Meaning |
   * | --- | --- |
   * | QUEUED, CHECKING | Queued or checking the source. |
   * | COPYING | Copying the image. |
   * | STARTING | Starting the target version. |
   * | HEALTH_CHECKING | Waiting for the target version instance to be ready. |
   * | SUCCEEDED | The target version is deployed successfully in this submission. |
   * | FAILED | The preparation or deployment failed in this submission. Check failedPhase and error. |
   * | CANCELLED | The target version in this submission has been replaced by a subsequent configuration or canceled. |
   * The query only reads the status and does not recreate the copy task. SUCCEEDED applies to the target version in this submission. Seeing only old instances running does not indicate that the current submission is complete. If the configuration version is replaced by a subsequent submission, the current task may return CANCELLED.
   * If the create or update response is lost, you can call [FindCustomAgentImagePreparation](https://api.aliyun.com/document/AgentCore/2026-08-04/FindCustomAgentImagePreparation) with the clientToken used at that time to retrieve the preparation task.
   * 
   * @param request - GetCustomAgentImagePreparationRequest
   * @returns GetCustomAgentImagePreparationResponse
   */
  async getCustomAgentImagePreparation(workspaceId: string, preparationId: string, request: $_model.GetCustomAgentImagePreparationRequest): Promise<$_model.GetCustomAgentImagePreparationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCustomAgentImagePreparationWithOptions(workspaceId, preparationId, request, headers, runtime);
  }

  /**
   * Queries the configuration, model source, version processing status, and external runtime status of a managed agent.
   * 
   * @remarks
   * Queries the platform configuration, version processing status, and external runtime status of a managed agent to verify onboarding and configuration effectiveness.
   * ### Configuration processing and runtime status
   * `latestSpecVersion` and `latestVersionStatus` indicate the latest submitted configuration and its processing status. `status` represents the platform resource status, and `externalAgentStatus` represents the external runtime status. A successfully accepted configuration does not indicate that the external process is connected.
   * `modelSource=PLATFORM` indicates that the returned model configuration is used. `RUNTIME` indicates that the model is managed by the external environment. `configuredSkills` indicates explicit skill configurations, and `skills` represents the aggregated skill information.
   * ### External onboarding
   * After the configuration takes effect, call [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions) to query available networks, and then call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain onboarding information. If the agent does not exist, has been deleted, or does not belong to the workspace, a resource not found error is returned.
   * 
   * @param request - GetExternalAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExternalAgentResponse
   */
  async getExternalAgentWithOptions(workspaceId: string, agentId: string, request: $_model.GetExternalAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetExternalAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExternalAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExternalAgentResponse>(await this.callApi(params, req, runtime), new $_model.GetExternalAgentResponse({}));
  }

  /**
   * Queries the configuration, model source, version processing status, and external runtime status of a managed agent.
   * 
   * @remarks
   * Queries the platform configuration, version processing status, and external runtime status of a managed agent to verify onboarding and configuration effectiveness.
   * ### Configuration processing and runtime status
   * `latestSpecVersion` and `latestVersionStatus` indicate the latest submitted configuration and its processing status. `status` represents the platform resource status, and `externalAgentStatus` represents the external runtime status. A successfully accepted configuration does not indicate that the external process is connected.
   * `modelSource=PLATFORM` indicates that the returned model configuration is used. `RUNTIME` indicates that the model is managed by the external environment. `configuredSkills` indicates explicit skill configurations, and `skills` represents the aggregated skill information.
   * ### External onboarding
   * After the configuration takes effect, call [GetExternalAgentBootstrapOptions](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgentBootstrapOptions) to query available networks, and then call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain onboarding information. If the agent does not exist, has been deleted, or does not belong to the workspace, a resource not found error is returned.
   * 
   * @param request - GetExternalAgentRequest
   * @returns GetExternalAgentResponse
   */
  async getExternalAgent(workspaceId: string, agentId: string, request: $_model.GetExternalAgentRequest): Promise<$_model.GetExternalAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getExternalAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the available internal and public network access options for a managed agent.
   * 
   * @remarks
   * Queries the available public and internal network access methods for a managed agent to select the network for subsequent connections.
   * ### Prerequisites
   * The managed agent must be in the running state, and the latest desired configuration must have taken effect. If the configuration is still being created, updated, or has not fully taken effect, query the status first by calling [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent).
   * ### Select an access network
   * In the response, the networkType in networkOptions is INTRANET or INTERNET, and available indicates whether the corresponding access endpoint is available. Select a network where available is true and call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain the corresponding access information.
   * 
   * @param request - GetExternalAgentBootstrapOptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetExternalAgentBootstrapOptionsResponse
   */
  async getExternalAgentBootstrapOptionsWithOptions(workspaceId: string, agentId: string, request: $_model.GetExternalAgentBootstrapOptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetExternalAgentBootstrapOptionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetExternalAgentBootstrapOptions",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents/${$dara.URL.percentEncode(agentId)}/bootstrap/options`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetExternalAgentBootstrapOptionsResponse>(await this.callApi(params, req, runtime), new $_model.GetExternalAgentBootstrapOptionsResponse({}));
  }

  /**
   * Queries the available internal and public network access options for a managed agent.
   * 
   * @remarks
   * Queries the available public and internal network access methods for a managed agent to select the network for subsequent connections.
   * ### Prerequisites
   * The managed agent must be in the running state, and the latest desired configuration must have taken effect. If the configuration is still being created, updated, or has not fully taken effect, query the status first by calling [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent).
   * ### Select an access network
   * In the response, the networkType in networkOptions is INTRANET or INTERNET, and available indicates whether the corresponding access endpoint is available. Select a network where available is true and call [CreateExternalAgentBootstrapToken](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateExternalAgentBootstrapToken) to obtain the corresponding access information.
   * 
   * @param request - GetExternalAgentBootstrapOptionsRequest
   * @returns GetExternalAgentBootstrapOptionsResponse
   */
  async getExternalAgentBootstrapOptions(workspaceId: string, agentId: string, request: $_model.GetExternalAgentBootstrapOptionsRequest): Promise<$_model.GetExternalAgentBootstrapOptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getExternalAgentBootstrapOptionsWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the binding and expected configuration of a specified identity provider. When SAML is configured for CustomSSO, this operation reads back the actual upstream SSO configuration. The SCIM status is queried through a separate API operation.
   * 
   * @remarks
   * Queries the enterprise identity providers bound to a workspace. You can use this operation to view the access configuration, logon and user synchronization switches, and configuration processing progress.
   * For a custom identity provider (`CustomSSO`), this operation also retrieves the saved SAML logon configuration for viewing or modifying enterprise single sign-on (SSO) settings.
   * ### Understand the query results
   * | Information | Purpose |
   * | --- | --- |
   * | `identityProviderType` | The currently connected identity provider: DingTalk, Lark, or a custom identity provider. |
   * | `loginEnabled` | Indicates whether enterprise account logon is enabled. |
   * | `saml` | The saved SAML configuration of the enterprise identity system, which is used to backfill when you edit the configuration. |
   * | `configuration` | The actual SAML configuration read from the identity service, which is used to verify whether the logon configuration has taken effect. |
   * | `status` | The processing progress of the identity provider attachment or logon configuration. |
   * When `CustomSSO` returns `WAITING_CONFIGURATION`, the user pool is ready and the SAML logon configuration is pending. You can call [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) to obtain the access information of AgentCore and continue configuring enterprise single sign-on.
   * After you save the logon configuration, you can query `status` to track the processing progress. `READY` indicates that the configuration is processed. To check whether logon is enabled, you must also verify `loginEnabled` and `configuration`.
   * ### Query the user synchronization status
   * SAML logon and SCIM user synchronization are configured separately. SCIM is used to provision users from the enterprise identity system to the user pool in advance. You can query the receiver configuration and synchronization task results by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param request - GetIdentityProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdentityProviderResponse
   */
  async getIdentityProviderWithOptions(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdentityProviderResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdentityProvider",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdentityProviderResponse>(await this.callApi(params, req, runtime), new $_model.GetIdentityProviderResponse({}));
  }

  /**
   * Queries the binding and expected configuration of a specified identity provider. When SAML is configured for CustomSSO, this operation reads back the actual upstream SSO configuration. The SCIM status is queried through a separate API operation.
   * 
   * @remarks
   * Queries the enterprise identity providers bound to a workspace. You can use this operation to view the access configuration, logon and user synchronization switches, and configuration processing progress.
   * For a custom identity provider (`CustomSSO`), this operation also retrieves the saved SAML logon configuration for viewing or modifying enterprise single sign-on (SSO) settings.
   * ### Understand the query results
   * | Information | Purpose |
   * | --- | --- |
   * | `identityProviderType` | The currently connected identity provider: DingTalk, Lark, or a custom identity provider. |
   * | `loginEnabled` | Indicates whether enterprise account logon is enabled. |
   * | `saml` | The saved SAML configuration of the enterprise identity system, which is used to backfill when you edit the configuration. |
   * | `configuration` | The actual SAML configuration read from the identity service, which is used to verify whether the logon configuration has taken effect. |
   * | `status` | The processing progress of the identity provider attachment or logon configuration. |
   * When `CustomSSO` returns `WAITING_CONFIGURATION`, the user pool is ready and the SAML logon configuration is pending. You can call [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) to obtain the access information of AgentCore and continue configuring enterprise single sign-on.
   * After you save the logon configuration, you can query `status` to track the processing progress. `READY` indicates that the configuration is processed. To check whether logon is enabled, you must also verify `loginEnabled` and `configuration`.
   * ### Query the user synchronization status
   * SAML logon and SCIM user synchronization are configured separately. SCIM is used to provision users from the enterprise identity system to the user pool in advance. You can query the receiver configuration and synchronization task results by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param request - GetIdentityProviderRequest
   * @returns GetIdentityProviderResponse
   */
  async getIdentityProvider(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderRequest): Promise<$_model.GetIdentityProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIdentityProviderWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Queries the actual SCIM receiving configuration, the expected AgentCore synchronization switch, and the status of the most recent independent SCIM task. SAML configuration is not required in advance.
   * 
   * @remarks
   * Queries the access configuration and processing progress of SCIM user synchronization to determine whether the receiving end is ready, whether AgentCore user synchronization is enabled, and whether the most recent synchronization operation is completed.
   * SCIM is a user provisioning protocol. The enterprise identity system sends user information to the user pool through the receiving URL and access token. After AgentCore user synchronization is enabled, users in the user pool are imported into the workspace.
   * ### How to interpret query results
   * | Field | Business meaning |
   * | --- | --- |
   * | `configuration` | The actual status and accept URL of the SCIM accept endpoint. |
   * | `syncEnabled` | The expected switch for AgentCore user synchronization. |
   * | `operationStatus` | The execution result of the most recent operation to enable or disable synchronization. An empty string "" is returned if no historical tasks exist. |
   * | `status` | The SCIM accessed state derived from the accept endpoint configuration, credentials, and operation results. |
   * ### Proceed based on the status
   * | `status` | Current stage | Next step |
   * | --- | --- | --- |
   * | `UNCONFIGURED` | The receiving end is not ready. | Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to prepare for access. |
   * | `WAITING_CONFIGURATION` | The URL and valid credentials are available. Waiting for the enterprise-side configuration to be completed and synchronization to be enabled. | Configure the URL and token in the enterprise identity system, and then call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM). |
   * | `UPDATING` | Synchronization is being enabled or disabled. | Continue to query this operation and wait for the operation to complete. |
   * | `READY` | Synchronization is enabled, the current enabling task is successful, and the receiving end and credentials are still available. | You can view the synchronized workspace users. |
   * | `DISABLED` | Synchronization is disabled. Existing configurations, credentials, and users are retained. | To reconnect, check and prepare the receiving end first, and then enable synchronization. |
   * | `UPDATE_FAILED` | The operation failed, or the enabled configuration and credentials are no longer available. | Check the operation result and access configuration in combination with `operationStatus`. |
   * This operation queries the SCIM status. The SAML enterprise account logon configuration is queried through [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). `READY` reflects the result of the current enabling operation. The user assignment and provisioning status in the enterprise identity system must still be verified on the enterprise side.
   * 
   * @param request - GetIdentityProviderSCIMRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdentityProviderSCIMResponse
   */
  async getIdentityProviderSCIMWithOptions(workspaceId: string, request: $_model.GetIdentityProviderSCIMRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdentityProviderSCIMResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdentityProviderSCIM",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdentityProviderSCIMResponse>(await this.callApi(params, req, runtime), new $_model.GetIdentityProviderSCIMResponse({}));
  }

  /**
   * Queries the actual SCIM receiving configuration, the expected AgentCore synchronization switch, and the status of the most recent independent SCIM task. SAML configuration is not required in advance.
   * 
   * @remarks
   * Queries the access configuration and processing progress of SCIM user synchronization to determine whether the receiving end is ready, whether AgentCore user synchronization is enabled, and whether the most recent synchronization operation is completed.
   * SCIM is a user provisioning protocol. The enterprise identity system sends user information to the user pool through the receiving URL and access token. After AgentCore user synchronization is enabled, users in the user pool are imported into the workspace.
   * ### How to interpret query results
   * | Field | Business meaning |
   * | --- | --- |
   * | `configuration` | The actual status and accept URL of the SCIM accept endpoint. |
   * | `syncEnabled` | The expected switch for AgentCore user synchronization. |
   * | `operationStatus` | The execution result of the most recent operation to enable or disable synchronization. An empty string "" is returned if no historical tasks exist. |
   * | `status` | The SCIM accessed state derived from the accept endpoint configuration, credentials, and operation results. |
   * ### Proceed based on the status
   * | `status` | Current stage | Next step |
   * | --- | --- | --- |
   * | `UNCONFIGURED` | The receiving end is not ready. | Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to prepare for access. |
   * | `WAITING_CONFIGURATION` | The URL and valid credentials are available. Waiting for the enterprise-side configuration to be completed and synchronization to be enabled. | Configure the URL and token in the enterprise identity system, and then call [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM). |
   * | `UPDATING` | Synchronization is being enabled or disabled. | Continue to query this operation and wait for the operation to complete. |
   * | `READY` | Synchronization is enabled, the current enabling task is successful, and the receiving end and credentials are still available. | You can view the synchronized workspace users. |
   * | `DISABLED` | Synchronization is disabled. Existing configurations, credentials, and users are retained. | To reconnect, check and prepare the receiving end first, and then enable synchronization. |
   * | `UPDATE_FAILED` | The operation failed, or the enabled configuration and credentials are no longer available. | Check the operation result and access configuration in combination with `operationStatus`. |
   * This operation queries the SCIM status. The SAML enterprise account logon configuration is queried through [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). `READY` reflects the result of the current enabling operation. The user assignment and provisioning status in the enterprise identity system must still be verified on the enterprise side.
   * 
   * @param request - GetIdentityProviderSCIMRequest
   * @returns GetIdentityProviderSCIMResponse
   */
  async getIdentityProviderSCIM(workspaceId: string, request: $_model.GetIdentityProviderSCIMRequest): Promise<$_model.GetIdentityProviderSCIMResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIdentityProviderSCIMWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the SAML service provider (SP) information for CustomSSO, including the Entity ID, ACS URL, and SP metadata XML, to help users configure an external IdP.
   * 
   * @remarks
   * Retrieves the SAML service provider (SP) access information of AgentCore for configuring single sign-on (SSO) in an enterprise identity provider (IdP).
   * An SP is a service provider that receives logon assertions. An IdP is an enterprise identity provider that verifies user identities and issues logon assertions. This operation returns the SP information on the AgentCore side.
   * ### Before you begin
   * The workspace is bound to `CustomSSO`, and the shared user pool is initialized. The `protocol` parameter is required and must be set to `SAML`.
   * You can call the [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) operation to query the binding information. After the user pool becomes available, you can retrieve the SP information and then complete the SAML configuration.
   * ### Request example
   * ```http
   * GET /workspaces/{workspaceId}/identity-providers/CustomSSO/service-provider?protocol=SAML
   * ```
   * ### Response information
   * | Field | Purpose |
   * | --- | --- |
   * | `protocol` | The access protocol. This operation returns `SAML`. |
   * | `entityId` | The SP identifier of AgentCore. Configure this value as the service provider Entity ID in the enterprise IdP. |
   * | `acsUrl` | The URL where AgentCore receives SAML logon assertions. Configure this value as the ACS URL in the enterprise IdP. |
   * | `metadataXml` | The SP metadata XML. Use this file to import the SP configuration in an enterprise IdP that supports metadata import. |
   * ### Configuration procedure
   * **Step 1:** Call this operation to retrieve the SP information, and configure the SP identifier and assertion receiving URL of AgentCore in the enterprise IdP.
   * **Step 2:** Export the metadata XML from the enterprise IdP and save it to AgentCore by calling the [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) operation.
   * **Step 3:** After the configuration is complete, enable single sign-on by setting `loginEnabled` as needed.
   * 
   * @param request - GetIdentityProviderServiceProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdentityProviderServiceProviderResponse
   */
  async getIdentityProviderServiceProviderWithOptions(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderServiceProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdentityProviderServiceProviderResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.protocol)) {
      query["protocol"] = request.protocol;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdentityProviderServiceProvider",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}/service-provider`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdentityProviderServiceProviderResponse>(await this.callApi(params, req, runtime), new $_model.GetIdentityProviderServiceProviderResponse({}));
  }

  /**
   * Queries the SAML service provider (SP) information for CustomSSO, including the Entity ID, ACS URL, and SP metadata XML, to help users configure an external IdP.
   * 
   * @remarks
   * Retrieves the SAML service provider (SP) access information of AgentCore for configuring single sign-on (SSO) in an enterprise identity provider (IdP).
   * An SP is a service provider that receives logon assertions. An IdP is an enterprise identity provider that verifies user identities and issues logon assertions. This operation returns the SP information on the AgentCore side.
   * ### Before you begin
   * The workspace is bound to `CustomSSO`, and the shared user pool is initialized. The `protocol` parameter is required and must be set to `SAML`.
   * You can call the [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider) operation to query the binding information. After the user pool becomes available, you can retrieve the SP information and then complete the SAML configuration.
   * ### Request example
   * ```http
   * GET /workspaces/{workspaceId}/identity-providers/CustomSSO/service-provider?protocol=SAML
   * ```
   * ### Response information
   * | Field | Purpose |
   * | --- | --- |
   * | `protocol` | The access protocol. This operation returns `SAML`. |
   * | `entityId` | The SP identifier of AgentCore. Configure this value as the service provider Entity ID in the enterprise IdP. |
   * | `acsUrl` | The URL where AgentCore receives SAML logon assertions. Configure this value as the ACS URL in the enterprise IdP. |
   * | `metadataXml` | The SP metadata XML. Use this file to import the SP configuration in an enterprise IdP that supports metadata import. |
   * ### Configuration procedure
   * **Step 1:** Call this operation to retrieve the SP information, and configure the SP identifier and assertion receiving URL of AgentCore in the enterprise IdP.
   * **Step 2:** Export the metadata XML from the enterprise IdP and save it to AgentCore by calling the [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) operation.
   * **Step 3:** After the configuration is complete, enable single sign-on by setting `loginEnabled` as needed.
   * 
   * @param request - GetIdentityProviderServiceProviderRequest
   * @returns GetIdentityProviderServiceProviderResponse
   */
  async getIdentityProviderServiceProvider(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderServiceProviderRequest): Promise<$_model.GetIdentityProviderServiceProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIdentityProviderServiceProviderWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Queries an identity provider synchronization task.
   * 
   * @remarks
   * Queries the progress, number of processed users, and failure reasons of a user synchronization task to track whether manual synchronization is complete.
   * Use the taskId returned by [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) and keep the same workspace and identity provider.
   * ### Determine synchronization results
   * | `status` | Meaning and what to do next |
   * | --- | --- |
   * | `PENDING`, `RUNNING` | The node is not yet complete. You can continue to query it. |
   * | `PAUSED` | The node is paused and has not ended. |
   * | `SUCCESS` | The synchronization is complete. You can view the workspace users. |
   * | `FAILED` | The synchronization failed. Check `failureReason`. |
   * | `CANCELED` | The node is canceled. |
   * `syncedUserCount` is the number of processed users, including updated existing users. It is not the number of newly added users and cannot be directly used as a completion percentage. If the count is not yet available, `null` is returned.
   * 
   * @param request - GetIdentityProviderSyncJobRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdentityProviderSyncJobResponse
   */
  async getIdentityProviderSyncJobWithOptions(workspaceId: string, identityProviderType: string, taskId: string, request: $_model.GetIdentityProviderSyncJobRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdentityProviderSyncJobResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdentityProviderSyncJob",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}/sync-jobs/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdentityProviderSyncJobResponse>(await this.callApi(params, req, runtime), new $_model.GetIdentityProviderSyncJobResponse({}));
  }

  /**
   * Queries an identity provider synchronization task.
   * 
   * @remarks
   * Queries the progress, number of processed users, and failure reasons of a user synchronization task to track whether manual synchronization is complete.
   * Use the taskId returned by [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) and keep the same workspace and identity provider.
   * ### Determine synchronization results
   * | `status` | Meaning and what to do next |
   * | --- | --- |
   * | `PENDING`, `RUNNING` | The node is not yet complete. You can continue to query it. |
   * | `PAUSED` | The node is paused and has not ended. |
   * | `SUCCESS` | The synchronization is complete. You can view the workspace users. |
   * | `FAILED` | The synchronization failed. Check `failureReason`. |
   * | `CANCELED` | The node is canceled. |
   * `syncedUserCount` is the number of processed users, including updated existing users. It is not the number of newly added users and cannot be directly used as a completion percentage. If the count is not yet available, `null` is returned.
   * 
   * @param request - GetIdentityProviderSyncJobRequest
   * @returns GetIdentityProviderSyncJobResponse
   */
  async getIdentityProviderSyncJob(workspaceId: string, identityProviderType: string, taskId: string, request: $_model.GetIdentityProviderSyncJobRequest): Promise<$_model.GetIdentityProviderSyncJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIdentityProviderSyncJobWithOptions(workspaceId, identityProviderType, taskId, request, headers, runtime);
  }

  /**
   * Queries the synchronization scope of an identity provider.
   * 
   * @remarks
   * Queries the saved user synchronization scope, checks whether the selected departments are valid, and views the estimated number of departments and users involved. You can use this operation to verify the scope before initiating a manual synchronization.
   * ### View the synchronization scope
   * | `syncScope.mode` | Synchronization scope |
   * | --- | --- |
   * | `AllAuthorized` | The address book scope authorized for the enterprise application. The specific scope is determined by the enterprise\\"s authorization. |
   * | `SelectedDepartments` | The saved scope of specified departments. Use `selectedDepartments` to view the selected departments and their validity. |
   * This operation reads the saved configurations. After adjusting the department selection, save the changes by calling [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) before querying the estimated results. To browse the complete department tree, use [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments).
   * ### Use user count estimation
   * You can use `expandedDepartmentCount` and `estimatedUserCount` only when `estimateStatus` is `Ready` and the counts are not `null`. Counts that have not been obtained return `null` and must not be treated as 0.
   * After confirming the scope, initiate the synchronization by calling [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob).
   * 
   * @param request - GetIdentityProviderSyncScopeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdentityProviderSyncScopeResponse
   */
  async getIdentityProviderSyncScopeWithOptions(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderSyncScopeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdentityProviderSyncScopeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdentityProviderSyncScope",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}/sync-scope`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdentityProviderSyncScopeResponse>(await this.callApi(params, req, runtime), new $_model.GetIdentityProviderSyncScopeResponse({}));
  }

  /**
   * Queries the synchronization scope of an identity provider.
   * 
   * @remarks
   * Queries the saved user synchronization scope, checks whether the selected departments are valid, and views the estimated number of departments and users involved. You can use this operation to verify the scope before initiating a manual synchronization.
   * ### View the synchronization scope
   * | `syncScope.mode` | Synchronization scope |
   * | --- | --- |
   * | `AllAuthorized` | The address book scope authorized for the enterprise application. The specific scope is determined by the enterprise\\"s authorization. |
   * | `SelectedDepartments` | The saved scope of specified departments. Use `selectedDepartments` to view the selected departments and their validity. |
   * This operation reads the saved configurations. After adjusting the department selection, save the changes by calling [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) before querying the estimated results. To browse the complete department tree, use [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments).
   * ### Use user count estimation
   * You can use `expandedDepartmentCount` and `estimatedUserCount` only when `estimateStatus` is `Ready` and the counts are not `null`. Counts that have not been obtained return `null` and must not be treated as 0.
   * After confirming the scope, initiate the synchronization by calling [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob).
   * 
   * @param request - GetIdentityProviderSyncScopeRequest
   * @returns GetIdentityProviderSyncScopeResponse
   */
  async getIdentityProviderSyncScope(workspaceId: string, identityProviderType: string, request: $_model.GetIdentityProviderSyncScopeRequest): Promise<$_model.GetIdentityProviderSyncScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIdentityProviderSyncScopeWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Queries the status, digest, size, and deletion conditions of an image cache in a specified workspace.
   * 
   * @remarks
   * Queries the creation status and usage of an image cache to determine whether the cache is available and meets the deletion conditions.
   * ### Cache status
   * | `status` | Meaning |
   * | --- | --- |
   * | `PENDING` | Preparing. Continue to query. |
   * | `READY` | Ready. |
   * | `FAILED` | Preparation failed. Troubleshoot based on the `error` field. |
   * | `DELETING` | Deleting. |
   * | `DISABLED` | Disabled. |
   * The `digest` is provided after the source resolution is completed. The unit of `cacheSizeBytes` is bytes, and it may be empty when the cache is not yet available.
   * ### Usage and deletion
   * `agentCount` indicates the number of agents that have enabled the cache switch and reference this cache. `canDelete` and `deleteBlockReason` indicate whether the cache can be deleted and the reason for blocking deletion. Deletion requests will recheck the usage.
   * The query scope of this operation is determined by `regionId`, `workspaceId`, and `imageId`.
   * 
   * @param request - GetImageCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageCacheResponse
   */
  async getImageCacheWithOptions(imageId: string, request: $_model.GetImageCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageCacheResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "GetImageCache",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/image-caches/${$dara.URL.percentEncode(imageId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageCacheResponse>(await this.callApi(params, req, runtime), new $_model.GetImageCacheResponse({}));
  }

  /**
   * Queries the status, digest, size, and deletion conditions of an image cache in a specified workspace.
   * 
   * @remarks
   * Queries the creation status and usage of an image cache to determine whether the cache is available and meets the deletion conditions.
   * ### Cache status
   * | `status` | Meaning |
   * | --- | --- |
   * | `PENDING` | Preparing. Continue to query. |
   * | `READY` | Ready. |
   * | `FAILED` | Preparation failed. Troubleshoot based on the `error` field. |
   * | `DELETING` | Deleting. |
   * | `DISABLED` | Disabled. |
   * The `digest` is provided after the source resolution is completed. The unit of `cacheSizeBytes` is bytes, and it may be empty when the cache is not yet available.
   * ### Usage and deletion
   * `agentCount` indicates the number of agents that have enabled the cache switch and reference this cache. `canDelete` and `deleteBlockReason` indicate whether the cache can be deleted and the reason for blocking deletion. Deletion requests will recheck the usage.
   * The query scope of this operation is determined by `regionId`, `workspaceId`, and `imageId`.
   * 
   * @param request - GetImageCacheRequest
   * @returns GetImageCacheResponse
   */
  async getImageCache(imageId: string, request: $_model.GetImageCacheRequest): Promise<$_model.GetImageCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getImageCacheWithOptions(imageId, request, headers, runtime);
  }

  /**
   * Queries the public information, configuration, and current lifecycle status of a knowledge base in a specified workspace of the current tenant. Retrieves the creation and deletion progress and failure causes through the status and lastError fields.
   * 
   * @remarks
   * Queries the configuration and status of a specified knowledge base. Use the status field to check the creation progress and refer to the lastError field for why it failed. The intelligent pattern does not return specific model, vector dimensions, and chunking configurations.
   * 
   * @param request - GetKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKnowledgeBaseResponse
   */
  async getKnowledgeBaseWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.GetKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetKnowledgeBaseResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKnowledgeBase",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.GetKnowledgeBaseResponse({}));
  }

  /**
   * Queries the public information, configuration, and current lifecycle status of a knowledge base in a specified workspace of the current tenant. Retrieves the creation and deletion progress and failure causes through the status and lastError fields.
   * 
   * @remarks
   * Queries the configuration and status of a specified knowledge base. Use the status field to check the creation progress and refer to the lastError field for why it failed. The intelligent pattern does not return specific model, vector dimensions, and chunking configurations.
   * 
   * @param request - GetKnowledgeBaseRequest
   * @returns GetKnowledgeBaseResponse
   */
  async getKnowledgeBase(workspaceId: string, knowledgeBaseId: string, request: $_model.GetKnowledgeBaseRequest): Promise<$_model.GetKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getKnowledgeBaseWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Queries the latest configuration, Harness and skill versions, configuration processing status, and running instance statistics of a managed Harness agent.
   * 
   * @remarks
   * Queries the configuration, skill versions, and running status of a managed Harness agent to view the current configuration and its processing results.
   * ### Configuration and running status
   * This operation returns the latest submitted configuration, which may still be processing. Use the following fields to determine the update progress and running status:
   * | Field | Purpose |
   * | --- | --- |
   * | `latestSpecVersion` | The latest submitted expected configuration version. |
   * | `latestVersionStatus` | The processing status of the expected version. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | The current snapshot of the number of instances in each phase. |
   * Successful configuration processing does not mean that all old instances have been replaced. To view specific instances or active sessions, call [ListSandboxes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxes) and [ListSandboxSessions](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxSessions).
   * ### Harness and skill versions
   * `harness.type` indicates the runtime framework determined at creation. The `connectorServiceAccountKey` of qodercli returns the ID of the bound account key record, not the original key.
   * `configuredSkills` are explicitly configured skills. `skills` contains the aggregated results of templates and explicit configurations. `resolvedVersion` is the current target version, and `appliedVersion` is the version that has taken effect at runtime. These two versions may differ during an update. `fromTemplate=true` indicates that the skill comes from a template.
   * If you query an agent that does not exist, has been deleted, or does not belong to the specified workspace, a resource not found error is returned.
   * 
   * @param request - GetManagedAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetManagedAgentResponse
   */
  async getManagedAgentWithOptions(workspaceId: string, agentId: string, request: $_model.GetManagedAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetManagedAgentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetManagedAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetManagedAgentResponse>(await this.callApi(params, req, runtime), new $_model.GetManagedAgentResponse({}));
  }

  /**
   * Queries the latest configuration, Harness and skill versions, configuration processing status, and running instance statistics of a managed Harness agent.
   * 
   * @remarks
   * Queries the configuration, skill versions, and running status of a managed Harness agent to view the current configuration and its processing results.
   * ### Configuration and running status
   * This operation returns the latest submitted configuration, which may still be processing. Use the following fields to determine the update progress and running status:
   * | Field | Purpose |
   * | --- | --- |
   * | `latestSpecVersion` | The latest submitted expected configuration version. |
   * | `latestVersionStatus` | The processing status of the expected version. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | The current snapshot of the number of instances in each phase. |
   * Successful configuration processing does not mean that all old instances have been replaced. To view specific instances or active sessions, call [ListSandboxes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxes) and [ListSandboxSessions](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxSessions).
   * ### Harness and skill versions
   * `harness.type` indicates the runtime framework determined at creation. The `connectorServiceAccountKey` of qodercli returns the ID of the bound account key record, not the original key.
   * `configuredSkills` are explicitly configured skills. `skills` contains the aggregated results of templates and explicit configurations. `resolvedVersion` is the current target version, and `appliedVersion` is the version that has taken effect at runtime. These two versions may differ during an update. `fromTemplate=true` indicates that the skill comes from a template.
   * If you query an agent that does not exist, has been deleted, or does not belong to the specified workspace, a resource not found error is returned.
   * 
   * @param request - GetManagedAgentRequest
   * @returns GetManagedAgentResponse
   */
  async getManagedAgent(workspaceId: string, agentId: string, request: $_model.GetManagedAgentRequest): Promise<$_model.GetManagedAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getManagedAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified MCP service, such as the address, type, status, authentication configuration, and protocol.
   * 
   * @remarks
   * Queries the details of a specified MCP service, such as the address, type, status, authentication configuration, and protocol.
   * 
   * @param request - GetMcpRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMcpResponse
   */
  async getMcpWithOptions(workspaceId: string, mcpServerId: string, request: $_model.GetMcpRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMcpResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMcp",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMcpResponse>(await this.callApi(params, req, runtime), new $_model.GetMcpResponse({}));
  }

  /**
   * Queries the details of a specified MCP service, such as the address, type, status, authentication configuration, and protocol.
   * 
   * @remarks
   * Queries the details of a specified MCP service, such as the address, type, status, authentication configuration, and protocol.
   * 
   * @param request - GetMcpRequest
   * @returns GetMcpResponse
   */
  async getMcp(workspaceId: string, mcpServerId: string, request: $_model.GetMcpRequest): Promise<$_model.GetMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMcpWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Returns a time-limited presigned upload URL and a temporary code package token. After the upload is complete, the token can be directly used to create or update a code deployment.
   * 
   * @remarks
   * Retrieves a temporary upload URL for a local MCP code package to create or update an MCP service of the code deployment type.
   * ### Upload and deployment steps
   * **Step 1:** Prepare a ZIP code package, specify the file name in `fileName`, and call this operation to obtain the upload information.
   * **Step 2:** Use the returned `uploadMethod`, `uploadUrl`, and `headers` to upload the file content. The package size cannot exceed `maxSize`. The current limit is 50 MiB (52,428,800 bytes).
   * **Step 3:** After the upload is complete, submit the `codePackageToken` to the code deployment configuration in [CreateMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateMcp) or [UpdateMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateMcp).
   * **Step 4:** After submitting the deployment, query the service status through [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp).
   * ### Validity period
   * For the expiration time of the upload URL, see `expiresAt`. For the expiration time of the temporary code package, see `artifactExpiresAt`. Complete the upload and deployment within the corresponding time limits. If the upload URL expires, obtain it again.
   * 
   * @param tmpReq - GetMcpCodePackageUploadUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMcpCodePackageUploadUrlResponse
   */
  async getMcpCodePackageUploadUrlWithOptions(workspaceId: string, tmpReq: $_model.GetMcpCodePackageUploadUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMcpCodePackageUploadUrlResponse> {
    tmpReq.validate();
    let request = new $_model.GetMcpCodePackageUploadUrlShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMcpCodePackageUploadUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-server-actions/get-code-package-upload-url`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMcpCodePackageUploadUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetMcpCodePackageUploadUrlResponse({}));
  }

  /**
   * Returns a time-limited presigned upload URL and a temporary code package token. After the upload is complete, the token can be directly used to create or update a code deployment.
   * 
   * @remarks
   * Retrieves a temporary upload URL for a local MCP code package to create or update an MCP service of the code deployment type.
   * ### Upload and deployment steps
   * **Step 1:** Prepare a ZIP code package, specify the file name in `fileName`, and call this operation to obtain the upload information.
   * **Step 2:** Use the returned `uploadMethod`, `uploadUrl`, and `headers` to upload the file content. The package size cannot exceed `maxSize`. The current limit is 50 MiB (52,428,800 bytes).
   * **Step 3:** After the upload is complete, submit the `codePackageToken` to the code deployment configuration in [CreateMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateMcp) or [UpdateMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateMcp).
   * **Step 4:** After submitting the deployment, query the service status through [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp).
   * ### Validity period
   * For the expiration time of the upload URL, see `expiresAt`. For the expiration time of the temporary code package, see `artifactExpiresAt`. Complete the upload and deployment within the corresponding time limits. If the upload URL expires, obtain it again.
   * 
   * @param request - GetMcpCodePackageUploadUrlRequest
   * @returns GetMcpCodePackageUploadUrlResponse
   */
  async getMcpCodePackageUploadUrl(workspaceId: string, request: $_model.GetMcpCodePackageUploadUrlRequest): Promise<$_model.GetMcpCodePackageUploadUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMcpCodePackageUploadUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the details of an MCP marketplace template.
   * 
   * @remarks
   * Queries the capabilities, parameters, and version information of an MCP marketplace template to help you select a template and prepare for installation and configuration. Returns the current template version and the installation form schema.
   * 
   * @param request - GetMcpMarketItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMcpMarketItemResponse
   */
  async getMcpMarketItemWithOptions(workspaceId: string, marketItemId: string, request: $_model.GetMcpMarketItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMcpMarketItemResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMcpMarketItem",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-market/items/${$dara.URL.percentEncode(marketItemId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMcpMarketItemResponse>(await this.callApi(params, req, runtime), new $_model.GetMcpMarketItemResponse({}));
  }

  /**
   * Queries the details of an MCP marketplace template.
   * 
   * @remarks
   * Queries the capabilities, parameters, and version information of an MCP marketplace template to help you select a template and prepare for installation and configuration. Returns the current template version and the installation form schema.
   * 
   * @param request - GetMcpMarketItemRequest
   * @returns GetMcpMarketItemResponse
   */
  async getMcpMarketItem(workspaceId: string, marketItemId: string, request: $_model.GetMcpMarketItemRequest): Promise<$_model.GetMcpMarketItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMcpMarketItemWithOptions(workspaceId, marketItemId, request, headers, runtime);
  }

  /**
   * Queries the content, associated scope, metadata, source, type, and validity status based on the memory ID.
   * 
   * @remarks
   * Queries a long-term memory based on the memory ID.
   * 
   * @param request - GetMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryResponse
   */
  async getMemoryWithOptions(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemory",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories/${$dara.URL.percentEncode(memoryId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryResponse({}));
  }

  /**
   * Queries the content, associated scope, metadata, source, type, and validity status based on the memory ID.
   * 
   * @remarks
   * Queries a long-term memory based on the memory ID.
   * 
   * @param request - GetMemoryRequest
   * @returns GetMemoryResponse
   */
  async getMemory(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryRequest): Promise<$_model.GetMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryWithOptions(workspaceId, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Queries the configuration and task statistics of a specified memory rule, including the number of tasks and the latest execution status.
   * 
   * @remarks
   * Queries the configuration and task statistics of a specified memory rule, including the number of tasks and the latest execution status.
   * 
   * @param request - GetMemoryRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryRuleResponse
   */
  async getMemoryRuleWithOptions(workspaceId: string, memoryStoreName: string, ruleId: string, request: $_model.GetMemoryRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryRuleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryRule",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryRuleResponse({}));
  }

  /**
   * Queries the configuration and task statistics of a specified memory rule, including the number of tasks and the latest execution status.
   * 
   * @remarks
   * Queries the configuration and task statistics of a specified memory rule, including the number of tasks and the latest execution status.
   * 
   * @param request - GetMemoryRuleRequest
   * @returns GetMemoryRuleResponse
   */
  async getMemoryRule(workspaceId: string, memoryStoreName: string, ruleId: string, request: $_model.GetMemoryRuleRequest): Promise<$_model.GetMemoryRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryRuleWithOptions(workspaceId, memoryStoreName, ruleId, request, headers, runtime);
  }

  /**
   * Queries the public information and current status of a MemoryStore in a specified workspace.
   * 
   * @remarks
   * Queries the configuration and current status of a long-term memory store (MemoryStore) to view memory store information.
   * 
   * @param request - GetMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryStoreResponse
   */
  async getMemoryStoreWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.GetMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryStore",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryStoreResponse({}));
  }

  /**
   * Queries the public information and current status of a MemoryStore in a specified workspace.
   * 
   * @remarks
   * Queries the configuration and current status of a long-term memory store (MemoryStore) to view memory store information.
   * 
   * @param request - GetMemoryStoreRequest
   * @returns GetMemoryStoreResponse
   */
  async getMemoryStore(workspaceId: string, memoryStoreName: string, request: $_model.GetMemoryStoreRequest): Promise<$_model.GetMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryStoreWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Queries the status, input, execute results, and error message of a memory extraction node. A successful node may not generate new memories. If a fault occurs, check the error field for the cause.
   * 
   * @remarks
   * Queries the progress and results of a memory extraction task by using the `taskId` returned from the asynchronous write operation of [AddMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/AddMemories).
   * 
   * @param request - GetMemoryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryTaskResponse
   */
  async getMemoryTaskWithOptions(workspaceId: string, memoryStoreName: string, taskId: string, request: $_model.GetMemoryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryTask",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryTaskResponse({}));
  }

  /**
   * Queries the status, input, execute results, and error message of a memory extraction node. A successful node may not generate new memories. If a fault occurs, check the error field for the cause.
   * 
   * @remarks
   * Queries the progress and results of a memory extraction task by using the `taskId` returned from the asynchronous write operation of [AddMemories](https://api.aliyun.com/document/AgentCore/2026-08-04/AddMemories).
   * 
   * @param request - GetMemoryTaskRequest
   * @returns GetMemoryTaskResponse
   */
  async getMemoryTask(workspaceId: string, memoryStoreName: string, taskId: string, request: $_model.GetMemoryTaskRequest): Promise<$_model.GetMemoryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryTaskWithOptions(workspaceId, memoryStoreName, taskId, request, headers, runtime);
  }

  /**
   * Queries the detailed configuration and region of a model in a specified workspace.
   * 
   * @remarks
   * Queries the detailed configuration and region of a model in a specified workspace.
   * 
   * @param request - GetModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelResponse
   */
  async getModelWithOptions(workspaceId: string, modelId: string, request: $_model.GetModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models/${$dara.URL.percentEncode(modelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelResponse>(await this.callApi(params, req, runtime), new $_model.GetModelResponse({}));
  }

  /**
   * Queries the detailed configuration and region of a model in a specified workspace.
   * 
   * @remarks
   * Queries the detailed configuration and region of a model in a specified workspace.
   * 
   * @param request - GetModelRequest
   * @returns GetModelResponse
   */
  async getModel(workspaceId: string, modelId: string, request: $_model.GetModelRequest): Promise<$_model.GetModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelWithOptions(workspaceId, modelId, request, headers, runtime);
  }

  /**
   * Queries the detailed configuration, credential configuration status, publish status, and region of a specified model connection.
   * 
   * @remarks
   * Queries the detailed configuration, credential configuration status, publish status, and region of a specified model connection.
   * 
   * @param request - GetModelConnectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelConnectionResponse
   */
  async getModelConnectionWithOptions(workspaceId: string, connectionId: string, request: $_model.GetModelConnectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelConnectionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelConnection",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/model-connections/${$dara.URL.percentEncode(connectionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelConnectionResponse>(await this.callApi(params, req, runtime), new $_model.GetModelConnectionResponse({}));
  }

  /**
   * Queries the detailed configuration, credential configuration status, publish status, and region of a specified model connection.
   * 
   * @remarks
   * Queries the detailed configuration, credential configuration status, publish status, and region of a specified model connection.
   * 
   * @param request - GetModelConnectionRequest
   * @returns GetModelConnectionResponse
   */
  async getModelConnection(workspaceId: string, connectionId: string, request: $_model.GetModelConnectionRequest): Promise<$_model.GetModelConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelConnectionWithOptions(workspaceId, connectionId, request, headers, runtime);
  }

  /**
   * Queries the overall result of a specified sandbox rebuild task. Always use the initial operationId returned by RebuildSandbox without tracking the rebuild task and subsequent creation tasks separately. Only the SUCCEEDED status indicates completion. Do not treat UNKNOWN, a missing status, or query exceptions as success, and do not automatically resubmit the rebuild request.
   * 
   * @remarks
   * Always use the initial operationId returned by RebuildSandbox for the query. Magic aggregates and returns the rebuildOutcome result from Runtime Manager, so the frontend does not need to track Claim tasks. Only SUCCEEDED indicates overall completion. Do not treat UNKNOWN, missing fields, or query exceptions as success, and do not automatically resubmit the rebuild. You can specify the endpoint runtime version by using serviceEndpointId. If omitted, the default latest runtime identity is used.
   * 
   * @param request - GetSandboxRebuildOperationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSandboxRebuildOperationResponse
   */
  async getSandboxRebuildOperationWithOptions(workspaceId: string, agentId: string, sandboxId: string, operationId: string, request: $_model.GetSandboxRebuildOperationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSandboxRebuildOperationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSandboxRebuildOperation",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}/sandboxes/${$dara.URL.percentEncode(sandboxId)}/rebuild-operations/${$dara.URL.percentEncode(operationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSandboxRebuildOperationResponse>(await this.callApi(params, req, runtime), new $_model.GetSandboxRebuildOperationResponse({}));
  }

  /**
   * Queries the overall result of a specified sandbox rebuild task. Always use the initial operationId returned by RebuildSandbox without tracking the rebuild task and subsequent creation tasks separately. Only the SUCCEEDED status indicates completion. Do not treat UNKNOWN, a missing status, or query exceptions as success, and do not automatically resubmit the rebuild request.
   * 
   * @remarks
   * Always use the initial operationId returned by RebuildSandbox for the query. Magic aggregates and returns the rebuildOutcome result from Runtime Manager, so the frontend does not need to track Claim tasks. Only SUCCEEDED indicates overall completion. Do not treat UNKNOWN, missing fields, or query exceptions as success, and do not automatically resubmit the rebuild. You can specify the endpoint runtime version by using serviceEndpointId. If omitted, the default latest runtime identity is used.
   * 
   * @param request - GetSandboxRebuildOperationRequest
   * @returns GetSandboxRebuildOperationResponse
   */
  async getSandboxRebuildOperation(workspaceId: string, agentId: string, sandboxId: string, operationId: string, request: $_model.GetSandboxRebuildOperationRequest): Promise<$_model.GetSandboxRebuildOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSandboxRebuildOperationWithOptions(workspaceId, agentId, sandboxId, operationId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified service endpoint, including the target route, access address, authentication configuration, and current status.
   * 
   * @remarks
   * Queries the service endpoint of an agent or collaboration component to obtain a stable access address, authentication configuration, and current status.
   * A service endpoint associates an access address with a specified agent version or workspace collaboration component. You can use the target route and address list in the response to verify the access target.
   * 
   * @param request - GetServiceEndpointRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceEndpointResponse
   */
  async getServiceEndpointWithOptions(workspaceId: string, serviceEndpointId: string, request: $_model.GetServiceEndpointRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceEndpointResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceEndpoint",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/service-endpoints/${$dara.URL.percentEncode(serviceEndpointId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceEndpointResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceEndpointResponse({}));
  }

  /**
   * Queries the details of a specified service endpoint, including the target route, access address, authentication configuration, and current status.
   * 
   * @remarks
   * Queries the service endpoint of an agent or collaboration component to obtain a stable access address, authentication configuration, and current status.
   * A service endpoint associates an access address with a specified agent version or workspace collaboration component. You can use the target route and address list in the response to verify the access target.
   * 
   * @param request - GetServiceEndpointRequest
   * @returns GetServiceEndpointResponse
   */
  async getServiceEndpoint(workspaceId: string, serviceEndpointId: string, request: $_model.GetServiceEndpointRequest): Promise<$_model.GetServiceEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceEndpointWithOptions(workspaceId, serviceEndpointId, request, headers, runtime);
  }

  /**
   * Queries the currently active API key and its invocation method for a service endpoint in a specified workspace.
   * 
   * @remarks
   * Retrieves the currently active API key and invocation method for a service endpoint to allow external applications to access the endpoint.
   * The endpoint must have API_KEY authentication enabled and access credentials ready. Keep the returned API key secure.
   * 
   * @param request - GetServiceEndpointApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceEndpointApiKeyResponse
   */
  async getServiceEndpointApiKeyWithOptions(workspaceId: string, serviceEndpointId: string, request: $_model.GetServiceEndpointApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceEndpointApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceEndpointApiKey",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/service-endpoints/${$dara.URL.percentEncode(serviceEndpointId)}/api-key/get`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceEndpointApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceEndpointApiKeyResponse({}));
  }

  /**
   * Queries the currently active API key and its invocation method for a service endpoint in a specified workspace.
   * 
   * @remarks
   * Retrieves the currently active API key and invocation method for a service endpoint to allow external applications to access the endpoint.
   * The endpoint must have API_KEY authentication enabled and access credentials ready. Keep the returned API key secure.
   * 
   * @param request - GetServiceEndpointApiKeyRequest
   * @returns GetServiceEndpointApiKeyResponse
   */
  async getServiceEndpointApiKey(workspaceId: string, serviceEndpointId: string, request: $_model.GetServiceEndpointApiKeyRequest): Promise<$_model.GetServiceEndpointApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceEndpointApiKeyWithOptions(workspaceId, serviceEndpointId, request, headers, runtime);
  }

  /**
   * Queries the basic information, version status, tags, visibility scope, and version list of a specified skill.
   * 
   * @remarks
   * Queries the basic information, version status, tags, visibility scope, and version list of a specified skill.
   * 
   * @param request - GetSkillDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSkillDetailResponse
   */
  async getSkillDetailWithOptions(workspaceId: string, skillName: string, request: $_model.GetSkillDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSkillDetailResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSkillDetail",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSkillDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetSkillDetailResponse({}));
  }

  /**
   * Queries the basic information, version status, tags, visibility scope, and version list of a specified skill.
   * 
   * @remarks
   * Queries the basic information, version status, tags, visibility scope, and version list of a specified skill.
   * 
   * @param request - GetSkillDetailRequest
   * @returns GetSkillDetailResponse
   */
  async getSkillDetail(workspaceId: string, skillName: string, request: $_model.GetSkillDetailRequest): Promise<$_model.GetSkillDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSkillDetailWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Retrieves the OSS presigned upload URL and object name required to import a skill ZIP package. After the upload is complete, call the skill OSS upload API to complete the import.
   * 
   * @remarks
   * Retrieves the upload URL for a skill ZIP package to import a skill from a local file.
   * Files are transferred through Object Storage Service (OSS): first upload the file using the returned URL, and then call [UploadSkillViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadSkillViaOss) to complete the import. To check the package content and conflicts, call [PrecheckSkillUploadViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/PrecheckSkillUploadViaOss) first.
   * 
   * @param request - GetSkillImportFileUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSkillImportFileUrlResponse
   */
  async getSkillImportFileUrlWithOptions(workspaceId: string, request: $_model.GetSkillImportFileUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSkillImportFileUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      query["contentType"] = request.contentType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSkillImportFileUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skill-actions/get-import-file-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSkillImportFileUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetSkillImportFileUrlResponse({}));
  }

  /**
   * Retrieves the OSS presigned upload URL and object name required to import a skill ZIP package. After the upload is complete, call the skill OSS upload API to complete the import.
   * 
   * @remarks
   * Retrieves the upload URL for a skill ZIP package to import a skill from a local file.
   * Files are transferred through Object Storage Service (OSS): first upload the file using the returned URL, and then call [UploadSkillViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadSkillViaOss) to complete the import. To check the package content and conflicts, call [PrecheckSkillUploadViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/PrecheckSkillUploadViaOss) first.
   * 
   * @param request - GetSkillImportFileUrlRequest
   * @returns GetSkillImportFileUrlResponse
   */
  async getSkillImportFileUrl(workspaceId: string, request: $_model.GetSkillImportFileUrlRequest): Promise<$_model.GetSkillImportFileUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSkillImportFileUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the complete details of a specified skill version, including version metadata, skill content, and associated resources.
   * 
   * @remarks
   * Queries the complete details of a specified skill version, including version metadata, skill content, and associated resources.
   * 
   * @param request - GetSkillVersionDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSkillVersionDetailResponse
   */
  async getSkillVersionDetailWithOptions(workspaceId: string, skillName: string, skillVersion: string, request: $_model.GetSkillVersionDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSkillVersionDetailResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSkillVersionDetail",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSkillVersionDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetSkillVersionDetailResponse({}));
  }

  /**
   * Queries the complete details of a specified skill version, including version metadata, skill content, and associated resources.
   * 
   * @remarks
   * Queries the complete details of a specified skill version, including version metadata, skill content, and associated resources.
   * 
   * @param request - GetSkillVersionDetailRequest
   * @returns GetSkillVersionDetailResponse
   */
  async getSkillVersionDetail(workspaceId: string, skillName: string, skillVersion: string, request: $_model.GetSkillVersionDetailRequest): Promise<$_model.GetSkillVersionDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSkillVersionDetailWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Queries the details of a specified team. The response also returns the complete attributes and team roles of each user and agent member in the team.
   * 
   * @remarks
   * Queries the details of a specified team. The response also returns the complete attributes and team roles of each user and agent member in the team.
   * 
   * @param request - GetTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTeamResponse
   */
  async getTeamWithOptions(workspaceId: string, teamId: string, request: $_model.GetTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTeamResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTeam",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/teams/${$dara.URL.percentEncode(teamId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTeamResponse>(await this.callApi(params, req, runtime), new $_model.GetTeamResponse({}));
  }

  /**
   * Queries the details of a specified team. The response also returns the complete attributes and team roles of each user and agent member in the team.
   * 
   * @remarks
   * Queries the details of a specified team. The response also returns the complete attributes and team roles of each user and agent member in the team.
   * 
   * @param request - GetTeamRequest
   * @returns GetTeamResponse
   */
  async getTeam(workspaceId: string, teamId: string, request: $_model.GetTeamRequest): Promise<$_model.GetTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTeamWithOptions(workspaceId, teamId, request, headers, runtime);
  }

  /**
   * Queries the details of a specific user in a specified workspace. Returns an error if the user does not exist.
   * 
   * @remarks
   * Queries the details of a specific user in a specified workspace.
   * 
   * @param request - GetUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserResponse
   */
  async getUserWithOptions(workspaceId: string, agentCoreUserId: string, request: $_model.GetUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUser",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users/${$dara.URL.percentEncode(agentCoreUserId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserResponse>(await this.callApi(params, req, runtime), new $_model.GetUserResponse({}));
  }

  /**
   * Queries the details of a specific user in a specified workspace. Returns an error if the user does not exist.
   * 
   * @remarks
   * Queries the details of a specific user in a specified workspace.
   * 
   * @param request - GetUserRequest
   * @returns GetUserResponse
   */
  async getUser(workspaceId: string, agentCoreUserId: string, request: $_model.GetUserRequest): Promise<$_model.GetUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserWithOptions(workspaceId, agentCoreUserId, request, headers, runtime);
  }

  /**
   * Queries the execution status, detailed validation report, and failure causes of an asynchronous validation task for virtual MCP tools.
   * 
   * @remarks
   * Queries the status, report, and failure causes of an asynchronous validation task. You can continue to query the task before it finishes. PAUSED indicates that the task is paused. COMPLETED, PARTIAL_FAILED, FAILED, and CANCELED are terminal states. When querying a failed task, the API operation itself still succeeds. You can determine the task failure by checking data.status, failureCode, and failureMessage. The validation only returns a report and does not modify the gateway tool configurations.
   * 
   * @param request - GetVirtualMcpToolValidationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVirtualMcpToolValidationResponse
   */
  async getVirtualMcpToolValidationWithOptions(workspaceId: string, validationId: string, request: $_model.GetVirtualMcpToolValidationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetVirtualMcpToolValidationResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVirtualMcpToolValidation",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/virtual-tools/validations/${$dara.URL.percentEncode(validationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVirtualMcpToolValidationResponse>(await this.callApi(params, req, runtime), new $_model.GetVirtualMcpToolValidationResponse({}));
  }

  /**
   * Queries the execution status, detailed validation report, and failure causes of an asynchronous validation task for virtual MCP tools.
   * 
   * @remarks
   * Queries the status, report, and failure causes of an asynchronous validation task. You can continue to query the task before it finishes. PAUSED indicates that the task is paused. COMPLETED, PARTIAL_FAILED, FAILED, and CANCELED are terminal states. When querying a failed task, the API operation itself still succeeds. You can determine the task failure by checking data.status, failureCode, and failureMessage. The validation only returns a report and does not modify the gateway tool configurations.
   * 
   * @param request - GetVirtualMcpToolValidationRequest
   * @returns GetVirtualMcpToolValidationResponse
   */
  async getVirtualMcpToolValidation(workspaceId: string, validationId: string, request: $_model.GetVirtualMcpToolValidationRequest): Promise<$_model.GetVirtualMcpToolValidationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getVirtualMcpToolValidationWithOptions(workspaceId, validationId, request, headers, runtime);
  }

  /**
   * Queries the details of a workspace by workspace ID, including the lifecycle status, CMS workspace, AIRegistry namespace, and current network policies.
   * 
   * @remarks
   * Queries the basic information, associated resources, and network configurations of a workspace to check the status or verify the configurations.
   * The returned information includes the lifecycle status, associated observability workspace, AI Registry namespace, and current network policies.
   * 
   * @param request - GetWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceResponse
   */
  async getWorkspaceWithOptions(workspaceId: string, request: $_model.GetWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspace",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceResponse({}));
  }

  /**
   * Queries the details of a workspace by workspace ID, including the lifecycle status, CMS workspace, AIRegistry namespace, and current network policies.
   * 
   * @remarks
   * Queries the basic information, associated resources, and network configurations of a workspace to check the status or verify the configurations.
   * The returned information includes the lifecycle status, associated observability workspace, AI Registry namespace, and current network policies.
   * 
   * @param request - GetWorkspaceRequest
   * @returns GetWorkspaceResponse
   */
  async getWorkspace(workspaceId: string, request: $_model.GetWorkspaceRequest): Promise<$_model.GetWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspaceWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Generates a RAM authorization link for the workspace resource role to pull images from a specified ACR Enterprise Edition repository.
   * 
   * @remarks
   * Generates an authorization link for the workspace resource role to pull images from a specified ACR Enterprise Edition repository, allowing you to complete access authorization before image deployment.
   * ### Request parameters
   * `workspaceId` identifies the workspace. `acrInstanceId`, `namespace`, and `repository` are passed as query parameters. `repository` is the repository name without the namespace.
   * ### Complete authorization
   * Open the `authorizeUrl` in the response and confirm the authorization. Then, call [VerifyWorkspaceAcrRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyWorkspaceAcrRamAuthorization) to check the binding status. The role is selected by the server. `roleName` and `roleSource` indicate the selected role and its source, but do not indicate that the authorization is complete.
   * This authorization is used for ACR image deployment of custom agents and reading image cache sources. Obtaining the link itself does not pull images or create caches.
   * 
   * @param request - GetWorkspaceAcrRamAuthorizeUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceAcrRamAuthorizeUrlResponse
   */
  async getWorkspaceAcrRamAuthorizeUrlWithOptions(workspaceId: string, request: $_model.GetWorkspaceAcrRamAuthorizeUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceAcrRamAuthorizeUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acrInstanceId)) {
      query["acrInstanceId"] = request.acrInstanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.repository)) {
      query["repository"] = request.repository;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceAcrRamAuthorizeUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/acr/authorize`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceAcrRamAuthorizeUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceAcrRamAuthorizeUrlResponse({}));
  }

  /**
   * Generates a RAM authorization link for the workspace resource role to pull images from a specified ACR Enterprise Edition repository.
   * 
   * @remarks
   * Generates an authorization link for the workspace resource role to pull images from a specified ACR Enterprise Edition repository, allowing you to complete access authorization before image deployment.
   * ### Request parameters
   * `workspaceId` identifies the workspace. `acrInstanceId`, `namespace`, and `repository` are passed as query parameters. `repository` is the repository name without the namespace.
   * ### Complete authorization
   * Open the `authorizeUrl` in the response and confirm the authorization. Then, call [VerifyWorkspaceAcrRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyWorkspaceAcrRamAuthorization) to check the binding status. The role is selected by the server. `roleName` and `roleSource` indicate the selected role and its source, but do not indicate that the authorization is complete.
   * This authorization is used for ACR image deployment of custom agents and reading image cache sources. Obtaining the link itself does not pull images or create caches.
   * 
   * @param request - GetWorkspaceAcrRamAuthorizeUrlRequest
   * @returns GetWorkspaceAcrRamAuthorizeUrlResponse
   */
  async getWorkspaceAcrRamAuthorizeUrl(workspaceId: string, request: $_model.GetWorkspaceAcrRamAuthorizeUrlRequest): Promise<$_model.GetWorkspaceAcrRamAuthorizeUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspaceAcrRamAuthorizeUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Retrieves the RAM authorization page URL to grant the workspace resource role access to a specified AgenticFS access point before configuring NAS storage mounting for an agent.
   * 
   * @remarks
   * Retrieves the AgenticFS mount authorization URL to enable agents in a workspace to access a specified file space.
   * [AgenticFS](https://www.alibabacloud.com/help/en/nas/product-overview/agenticfs-overview) is a storage type of Apsara File Storage NAS designed for AI agents. It persistently stores files used by agents. AgenticSpace is the file space within AgenticFS, and an access point provides the mount entry.
   * ### Authorization and mounting steps
   * **Step 1:** Prepare a file system, an AgenticSpace, and an access point in NAS, and obtain the file system ID, access point ID, and domain name.
   * **Step 2:** Submit `fileSystemId`, `accessPointId`, and `server` as query parameters. For `server`, enter the access point domain name returned by the NAS `ListAccessPoints` operation, excluding the protocol, port, or path.
   * **Step 3:** Open the returned `authorizeUrl` to complete the authorization for the workspace resource role.
   * **Step 4:** Check the authorization status by calling [VerifyWorkspaceAgenticFsMountRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyWorkspaceAgenticFsMountRamAuthorization).
   * **Step 5:** When creating or updating a custom code or image agent, or a managed Harness agent, specify the access point domain name, the relative directory `path`, and the container mount path `mountPath` in `agenticFsMounts`.
   * The access point must reside in the VPC associated with the workspace, and VPC access must be enabled for the agent. The mount directory must already exist. Use a non-empty relative directory within the access point for `path`, and use an absolute path within the container for `mountPath`.
   * 
   * @param request - GetWorkspaceAgenticFsMountRamAuthorizeUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse
   */
  async getWorkspaceAgenticFsMountRamAuthorizeUrlWithOptions(workspaceId: string, request: $_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessPointId)) {
      query["accessPointId"] = request.accessPointId;
    }

    if (!$dara.isNull(request.fileSystemId)) {
      query["fileSystemId"] = request.fileSystemId;
    }

    if (!$dara.isNull(request.server)) {
      query["server"] = request.server;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceAgenticFsMountRamAuthorizeUrl",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agentic-fs/authorize`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse({}));
  }

  /**
   * Retrieves the RAM authorization page URL to grant the workspace resource role access to a specified AgenticFS access point before configuring NAS storage mounting for an agent.
   * 
   * @remarks
   * Retrieves the AgenticFS mount authorization URL to enable agents in a workspace to access a specified file space.
   * [AgenticFS](https://www.alibabacloud.com/help/en/nas/product-overview/agenticfs-overview) is a storage type of Apsara File Storage NAS designed for AI agents. It persistently stores files used by agents. AgenticSpace is the file space within AgenticFS, and an access point provides the mount entry.
   * ### Authorization and mounting steps
   * **Step 1:** Prepare a file system, an AgenticSpace, and an access point in NAS, and obtain the file system ID, access point ID, and domain name.
   * **Step 2:** Submit `fileSystemId`, `accessPointId`, and `server` as query parameters. For `server`, enter the access point domain name returned by the NAS `ListAccessPoints` operation, excluding the protocol, port, or path.
   * **Step 3:** Open the returned `authorizeUrl` to complete the authorization for the workspace resource role.
   * **Step 4:** Check the authorization status by calling [VerifyWorkspaceAgenticFsMountRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyWorkspaceAgenticFsMountRamAuthorization).
   * **Step 5:** When creating or updating a custom code or image agent, or a managed Harness agent, specify the access point domain name, the relative directory `path`, and the container mount path `mountPath` in `agenticFsMounts`.
   * The access point must reside in the VPC associated with the workspace, and VPC access must be enabled for the agent. The mount directory must already exist. Use a non-empty relative directory within the access point for `path`, and use an absolute path within the container for `mountPath`.
   * 
   * @param request - GetWorkspaceAgenticFsMountRamAuthorizeUrlRequest
   * @returns GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse
   */
  async getWorkspaceAgenticFsMountRamAuthorizeUrl(workspaceId: string, request: $_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlRequest): Promise<$_model.GetWorkspaceAgenticFsMountRamAuthorizeUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspaceAgenticFsMountRamAuthorizeUrlWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the activation status and configuration of a specified workspace component. The collaboration value corresponds to the Collaboration component displayed in the console.
   * 
   * @remarks
   * Queries the status and configuration of the workspace collaboration component to check whether the component is activated and whether the configuration has taken effect.
   * Use `pluginName=collaboration` to specify the collaboration component. To activate the component, call [InstallWorkspacePlugin](https://api.aliyun.com/document/AgentCore/2026-08-04/InstallWorkspacePlugin).
   * 
   * @param request - GetWorkspacePluginRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspacePluginResponse
   */
  async getWorkspacePluginWithOptions(workspaceId: string, pluginName: string, request: $_model.GetWorkspacePluginRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspacePluginResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspacePlugin",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/plugins/${$dara.URL.percentEncode(pluginName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspacePluginResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspacePluginResponse({}));
  }

  /**
   * Queries the activation status and configuration of a specified workspace component. The collaboration value corresponds to the Collaboration component displayed in the console.
   * 
   * @remarks
   * Queries the status and configuration of the workspace collaboration component to check whether the component is activated and whether the configuration has taken effect.
   * Use `pluginName=collaboration` to specify the collaboration component. To activate the component, call [InstallWorkspacePlugin](https://api.aliyun.com/document/AgentCore/2026-08-04/InstallWorkspacePlugin).
   * 
   * @param request - GetWorkspacePluginRequest
   * @returns GetWorkspacePluginResponse
   */
  async getWorkspacePlugin(workspaceId: string, pluginName: string, request: $_model.GetWorkspacePluginRequest): Promise<$_model.GetWorkspacePluginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspacePluginWithOptions(workspaceId, pluginName, request, headers, runtime);
  }

  /**
   * Installs an MCP marketplace template.
   * 
   * @remarks
   * Creates an MCP service by using a marketplace template to reuse the tool capabilities and configurations provided by the template.
   * First, call [GetMcpMarketItem](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcpMarketItem) to view the template versions and required parameters, and then submit the configuration based on the selected version. After the service is created, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to query the service status.
   * 
   * @param tmpReq - InstallMcpMarketItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallMcpMarketItemResponse
   */
  async installMcpMarketItemWithOptions(workspaceId: string, marketItemId: string, tmpReq: $_model.InstallMcpMarketItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallMcpMarketItemResponse> {
    tmpReq.validate();
    let request = new $_model.InstallMcpMarketItemShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.templateVersion)) {
      query["templateVersion"] = request.templateVersion;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallMcpMarketItem",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-market/items/${$dara.URL.percentEncode(marketItemId)}/install`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallMcpMarketItemResponse>(await this.callApi(params, req, runtime), new $_model.InstallMcpMarketItemResponse({}));
  }

  /**
   * Installs an MCP marketplace template.
   * 
   * @remarks
   * Creates an MCP service by using a marketplace template to reuse the tool capabilities and configurations provided by the template.
   * First, call [GetMcpMarketItem](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcpMarketItem) to view the template versions and required parameters, and then submit the configuration based on the selected version. After the service is created, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to query the service status.
   * 
   * @param request - InstallMcpMarketItemRequest
   * @returns InstallMcpMarketItemResponse
   */
  async installMcpMarketItem(workspaceId: string, marketItemId: string, request: $_model.InstallMcpMarketItemRequest): Promise<$_model.InstallMcpMarketItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installMcpMarketItemWithOptions(workspaceId, marketItemId, request, headers, runtime);
  }

  /**
   * Enables a component for a workspace. This operation corresponds to enabling the collaboration component in the console. After the component is enabled, you can query its status and current configuration.
   * 
   * @remarks
   * Enables the collaboration component for a workspace and configures initial settings such as the network.
   * Set `pluginName` to `collaboration` to specify the collaboration component. The enabling process is executed asynchronously. After you submit the request, call [GetWorkspacePlugin](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspacePlugin) to check the component status and processing result.
   * 
   * @param tmpReq - InstallWorkspacePluginRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallWorkspacePluginResponse
   */
  async installWorkspacePluginWithOptions(workspaceId: string, pluginName: string, tmpReq: $_model.InstallWorkspacePluginRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallWorkspacePluginResponse> {
    tmpReq.validate();
    let request = new $_model.InstallWorkspacePluginShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallWorkspacePlugin",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/plugins/${$dara.URL.percentEncode(pluginName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallWorkspacePluginResponse>(await this.callApi(params, req, runtime), new $_model.InstallWorkspacePluginResponse({}));
  }

  /**
   * Enables a component for a workspace. This operation corresponds to enabling the collaboration component in the console. After the component is enabled, you can query its status and current configuration.
   * 
   * @remarks
   * Enables the collaboration component for a workspace and configures initial settings such as the network.
   * Set `pluginName` to `collaboration` to specify the collaboration component. The enabling process is executed asynchronously. After you submit the request, call [GetWorkspacePlugin](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspacePlugin) to check the component status and processing result.
   * 
   * @param request - InstallWorkspacePluginRequest
   * @returns InstallWorkspacePluginResponse
   */
  async installWorkspacePlugin(workspaceId: string, pluginName: string, request: $_model.InstallWorkspacePluginRequest): Promise<$_model.InstallWorkspacePluginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installWorkspacePluginWithOptions(workspaceId, pluginName, request, headers, runtime);
  }

  /**
   * Queries the identity, names, and architectures of language runtime environments active for code package deployment by paged query with paging.
   * 
   * @remarks
   * Queries the available runtime environments for code package deployment of custom code or image agents, which are used to populate artifact.code.`languageRuntime`.
   * ### Select a runtime environment
   * Copy the `languageRuntime` from the response exactly as is into the `artifact.code.languageRuntime` parameter of [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent). The catalog is dynamically provided by the current platform version and does not return internal base image addresses.
   * ### Pagination rules
   * If `maxResults` is omitted or set to `0`, the default value is 10. If it is greater than 100, it is processed as 100. It cannot be a negative number. Omit `nextToken` for the first request. For subsequent requests, use the token returned in the previous response and keep the workspace unchanged. An empty token indicates that the query is complete. If the token becomes invalid due to changes in the runtime environment catalog, restart the query from the first page.
   * Regular updates, restarts, and scaling of existing agents continue to use their saved runtime images. When creating an agent or switching the language runtime environment, use the catalog currently returned by this operation.
   * 
   * @param request - ListAgentCodeRuntimesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentCodeRuntimesResponse
   */
  async listAgentCodeRuntimesWithOptions(workspaceId: string, request: $_model.ListAgentCodeRuntimesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentCodeRuntimesResponse> {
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
      action: "ListAgentCodeRuntimes",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-code-runtimes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentCodeRuntimesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentCodeRuntimesResponse({}));
  }

  /**
   * Queries the identity, names, and architectures of language runtime environments active for code package deployment by paged query with paging.
   * 
   * @remarks
   * Queries the available runtime environments for code package deployment of custom code or image agents, which are used to populate artifact.code.`languageRuntime`.
   * ### Select a runtime environment
   * Copy the `languageRuntime` from the response exactly as is into the `artifact.code.languageRuntime` parameter of [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent). The catalog is dynamically provided by the current platform version and does not return internal base image addresses.
   * ### Pagination rules
   * If `maxResults` is omitted or set to `0`, the default value is 10. If it is greater than 100, it is processed as 100. It cannot be a negative number. Omit `nextToken` for the first request. For subsequent requests, use the token returned in the previous response and keep the workspace unchanged. An empty token indicates that the query is complete. If the token becomes invalid due to changes in the runtime environment catalog, restart the query from the first page.
   * Regular updates, restarts, and scaling of existing agents continue to use their saved runtime images. When creating an agent or switching the language runtime environment, use the catalog currently returned by this operation.
   * 
   * @param request - ListAgentCodeRuntimesRequest
   * @returns ListAgentCodeRuntimesResponse
   */
  async listAgentCodeRuntimes(workspaceId: string, request: $_model.ListAgentCodeRuntimesRequest): Promise<$_model.ListAgentCodeRuntimesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentCodeRuntimesWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Lists the file directory of an agent.
   * 
   * @remarks
   * Lists only the direct children of the specified directory and returns the total number of filtered items.
   * 
   * @param request - ListAgentFileEntriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentFileEntriesResponse
   */
  async listAgentFileEntriesWithOptions(workspaceId: string, agentId: string, request: $_model.ListAgentFileEntriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentFileEntriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directory)) {
      query["directory"] = request.directory;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.kind)) {
      query["kind"] = request.kind;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    if (!$dara.isNull(request.skip)) {
      query["skip"] = request.skip;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentFileEntries",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/entries`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentFileEntriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentFileEntriesResponse({}));
  }

  /**
   * Lists the file directory of an agent.
   * 
   * @remarks
   * Lists only the direct children of the specified directory and returns the total number of filtered items.
   * 
   * @param request - ListAgentFileEntriesRequest
   * @returns ListAgentFileEntriesResponse
   */
  async listAgentFileEntries(workspaceId: string, agentId: string, request: $_model.ListAgentFileEntriesRequest): Promise<$_model.ListAgentFileEntriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentFileEntriesWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Queries the IM channels for a specified agent.
   * 
   * @remarks
   * Queries the IM channels for a specified agent.
   * 
   * @param request - ListAgentIMChannelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentIMChannelsResponse
   */
  async listAgentIMChannelsWithOptions(workspaceId: string, agentId: string, request: $_model.ListAgentIMChannelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentIMChannelsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channelType)) {
      query["channelType"] = request.channelType;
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentIMChannels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentIMChannelsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentIMChannelsResponse({}));
  }

  /**
   * Queries the IM channels for a specified agent.
   * 
   * @remarks
   * Queries the IM channels for a specified agent.
   * 
   * @param request - ListAgentIMChannelsRequest
   * @returns ListAgentIMChannelsResponse
   */
  async listAgentIMChannels(workspaceId: string, agentId: string, request: $_model.ListAgentIMChannelsRequest): Promise<$_model.ListAgentIMChannelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentIMChannelsWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Performs a paging query for AgentSpecs in a specified workspace, and supports name search, sorting, and filtering by owner, visibility scope, and business labels.
   * 
   * @remarks
   * Performs a paging query for agent templates in a specified workspace, and supports name search, sorting, and filtering by owner, visibility scope, and business labels.
   * 
   * @param request - ListAgentSpecsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentSpecsResponse
   */
  async listAgentSpecsWithOptions(workspaceId: string, request: $_model.ListAgentSpecsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentSpecsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentSpecName)) {
      query["agentSpecName"] = request.agentSpecName;
    }

    if (!$dara.isNull(request.bizTag)) {
      query["bizTag"] = request.bizTag;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.owner)) {
      query["owner"] = request.owner;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["pageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.scope)) {
      query["scope"] = request.scope;
    }

    if (!$dara.isNull(request.search)) {
      query["search"] = request.search;
    }

    if (!$dara.isNull(request.withCapabilities)) {
      query["withCapabilities"] = request.withCapabilities;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentSpecs",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentSpecsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentSpecsResponse({}));
  }

  /**
   * Performs a paging query for AgentSpecs in a specified workspace, and supports name search, sorting, and filtering by owner, visibility scope, and business labels.
   * 
   * @remarks
   * Performs a paging query for agent templates in a specified workspace, and supports name search, sorting, and filtering by owner, visibility scope, and business labels.
   * 
   * @param request - ListAgentSpecsRequest
   * @returns ListAgentSpecsResponse
   */
  async listAgentSpecs(workspaceId: string, request: $_model.ListAgentSpecsRequest): Promise<$_model.ListAgentSpecsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentSpecsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the teams to which specified agents belong. Specify the agent IDs to query by using agentIds. The operation returns the membership information of each agent in its teams, including the team ID, team name, and the role of the agent in the team.
   * 
   * @remarks
   * Queries the teams to which specified agents belong.
   * 
   * @param tmpReq - ListAgentTeamsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentTeamsResponse
   */
  async listAgentTeamsWithOptions(workspaceId: string, tmpReq: $_model.ListAgentTeamsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentTeamsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAgentTeamsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentTeams",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-team-memberships`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentTeamsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentTeamsResponse({}));
  }

  /**
   * Queries the teams to which specified agents belong. Specify the agent IDs to query by using agentIds. The operation returns the membership information of each agent in its teams, including the team ID, team name, and the role of the agent in the team.
   * 
   * @remarks
   * Queries the teams to which specified agents belong.
   * 
   * @param request - ListAgentTeamsRequest
   * @returns ListAgentTeamsResponse
   */
  async listAgentTeams(workspaceId: string, request: $_model.ListAgentTeamsRequest): Promise<$_model.ListAgentTeamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentTeamsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the list of agent versions.
   * 
   * @remarks
   * Performs a paging query for saved fixed versions of a specified managed or custom agent. The results are returned in descending order of creation time and do not include the latest version for system maintenance. The list items do not return the configuration. To view the configuration, call GetAgentVersion.
   * 
   * @param request - ListAgentVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentVersionsResponse
   */
  async listAgentVersionsWithOptions(workspaceId: string, agentId: string, request: $_model.ListAgentVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentVersionsResponse> {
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
      action: "ListAgentVersions",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/versions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentVersionsResponse({}));
  }

  /**
   * Queries the list of agent versions.
   * 
   * @remarks
   * Performs a paging query for saved fixed versions of a specified managed or custom agent. The results are returned in descending order of creation time and do not include the latest version for system maintenance. The list items do not return the configuration. To view the configuration, call GetAgentVersion.
   * 
   * @param request - ListAgentVersionsRequest
   * @returns ListAgentVersionsResponse
   */
  async listAgentVersions(workspaceId: string, agentId: string, request: $_model.ListAgentVersionsRequest): Promise<$_model.ListAgentVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentVersionsWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Performs a paged query of undeleted assets in a knowledge base based on the file name prefix and processing status. Results are sorted in descending order of the most recent upload time, and then in descending order of asset ID for assets uploaded at the same time. The upload time refers to the acceptance time of the most recent BeginAssetUpload request for a new upload. An overwrite upload updates this time, but replaying the same token or reusing the source to deduplicate does not. This is not the processing time. The list index is updated asynchronously and may experience a brief delay. The totalCount value is cached for 60 seconds based on the resource scope and filter conditions, and may be temporarily stale. Paging stops only when nextToken is empty. If a legacy table lacks the upload time column or sorting index, a ServiceUnavailable error is returned. In this case, use a newly created knowledge base.
   * 
   * @remarks
   * Performs a paged query of undeleted assets based on the file name prefix and processing status. Results are sorted in descending order of the time when the most recent upload was initiated, and then in descending order of asset ID for assets with the same upload time. An overwrite upload updates the sorting order, but reusing a session does not. List updates may experience a brief delay. An empty nextToken indicates that paging has reached the last page.
   * 
   * @param request - ListAssetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAssetsResponse
   */
  async listAssetsWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.ListAssetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAssetsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileNamePrefix)) {
      query["fileNamePrefix"] = request.fileNamePrefix;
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAssets",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAssetsResponse>(await this.callApi(params, req, runtime), new $_model.ListAssetsResponse({}));
  }

  /**
   * Performs a paged query of undeleted assets in a knowledge base based on the file name prefix and processing status. Results are sorted in descending order of the most recent upload time, and then in descending order of asset ID for assets uploaded at the same time. The upload time refers to the acceptance time of the most recent BeginAssetUpload request for a new upload. An overwrite upload updates this time, but replaying the same token or reusing the source to deduplicate does not. This is not the processing time. The list index is updated asynchronously and may experience a brief delay. The totalCount value is cached for 60 seconds based on the resource scope and filter conditions, and may be temporarily stale. Paging stops only when nextToken is empty. If a legacy table lacks the upload time column or sorting index, a ServiceUnavailable error is returned. In this case, use a newly created knowledge base.
   * 
   * @remarks
   * Performs a paged query of undeleted assets based on the file name prefix and processing status. Results are sorted in descending order of the time when the most recent upload was initiated, and then in descending order of asset ID for assets with the same upload time. An overwrite upload updates the sorting order, but reusing a session does not. List updates may experience a brief delay. An empty nextToken indicates that paging has reached the last page.
   * 
   * @param request - ListAssetsRequest
   * @returns ListAssetsResponse
   */
  async listAssets(workspaceId: string, knowledgeBaseId: string, request: $_model.ListAssetsRequest): Promise<$_model.ListAssetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAssetsWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Performs a paging query of currently published chunks in a knowledge base. You can filter the results by asset, keyword, and enabled status. If assetId is specified, the results are sorted by chunkSeq, and the nextToken is attached to the current publish result of the asset. If the publish result changes, a VersionConflict (409) error is returned. If assetId is not specified, the results are sorted by assetId and chunkSeq, and a full-knowledge-base snapshot is not guaranteed. The token is always attached to the tenant, workspace, knowledge base, filter conditions, and sorting order.
   * 
   * @remarks
   * Performs a paging query of published chunks in a knowledge base or a specified asset. It supports combined filtering by keyword, chunk type, and enabled status.
   * 
   * @param request - ListChunksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListChunksResponse
   */
  async listChunksWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.ListChunksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListChunksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assetId)) {
      query["assetId"] = request.assetId;
    }

    if (!$dara.isNull(request.chunkType)) {
      query["chunkType"] = request.chunkType;
    }

    if (!$dara.isNull(request.enabled)) {
      query["enabled"] = request.enabled;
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

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListChunks",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/chunks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListChunksResponse>(await this.callApi(params, req, runtime), new $_model.ListChunksResponse({}));
  }

  /**
   * Performs a paging query of currently published chunks in a knowledge base. You can filter the results by asset, keyword, and enabled status. If assetId is specified, the results are sorted by chunkSeq, and the nextToken is attached to the current publish result of the asset. If the publish result changes, a VersionConflict (409) error is returned. If assetId is not specified, the results are sorted by assetId and chunkSeq, and a full-knowledge-base snapshot is not guaranteed. The token is always attached to the tenant, workspace, knowledge base, filter conditions, and sorting order.
   * 
   * @remarks
   * Performs a paging query of published chunks in a knowledge base or a specified asset. It supports combined filtering by keyword, chunk type, and enabled status.
   * 
   * @param request - ListChunksRequest
   * @returns ListChunksResponse
   */
  async listChunks(workspaceId: string, knowledgeBaseId: string, request: $_model.ListChunksRequest): Promise<$_model.ListChunksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listChunksWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Queries the official and enterprise models available for the enabled QoderCLI connector. The service retrieves models in real time by using the saved API key and organization ID, and deduplicates them by model ID.
   * 
   * @remarks
   * Queries the official and enterprise models available for the enabled QoderCLI connector.
   * Queries the list of models available for a specified connector. Pagination is supported.
   * 
   * @param request - ListConnectorModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConnectorModelsResponse
   */
  async listConnectorModelsWithOptions(workspaceId: string, connectorName: string, request: $_model.ListConnectorModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConnectorModelsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectorKeyId)) {
      query["connectorKeyId"] = request.connectorKeyId;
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
      action: "ListConnectorModels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors/${$dara.URL.percentEncode(connectorName)}/models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConnectorModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListConnectorModelsResponse({}));
  }

  /**
   * Queries the official and enterprise models available for the enabled QoderCLI connector. The service retrieves models in real time by using the saved API key and organization ID, and deduplicates them by model ID.
   * 
   * @remarks
   * Queries the official and enterprise models available for the enabled QoderCLI connector.
   * Queries the list of models available for a specified connector. Pagination is supported.
   * 
   * @param request - ListConnectorModelsRequest
   * @returns ListConnectorModelsResponse
   */
  async listConnectorModels(workspaceId: string, connectorName: string, request: $_model.ListConnectorModelsRequest): Promise<$_model.ListConnectorModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConnectorModelsWithOptions(workspaceId, connectorName, request, headers, runtime);
  }

  /**
   * Queries the list of connectors supported by a specified workspace, along with their status, number of bound agents, and configurations. The current version returns the QoderCLI connector.
   * 
   * @remarks
   * Queries the connectors supported by a workspace to view their activation status, configurations, and the number of bound agents.
   * 
   * @param request - ListConnectorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConnectorsResponse
   */
  async listConnectorsWithOptions(workspaceId: string, request: $_model.ListConnectorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConnectorsResponse> {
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
      action: "ListConnectors",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListConnectorsResponse({}));
  }

  /**
   * Queries the list of connectors supported by a specified workspace, along with their status, number of bound agents, and configurations. The current version returns the QoderCLI connector.
   * 
   * @remarks
   * Queries the connectors supported by a workspace to view their activation status, configurations, and the number of bound agents.
   * 
   * @param request - ListConnectorsRequest
   * @returns ListConnectorsResponse
   */
  async listConnectors(workspaceId: string, request: $_model.ListConnectorsRequest): Promise<$_model.ListConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConnectorsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paged query for credentials in a specified workspace. Filters credentials by type using credentialType and by name using fuzzy match with nameLike. Specifies the maximum number of records per page using maxResults and retrieves the next page using nextToken. If maxResults is not specified, the server returns 10 records by default.
   * 
   * @remarks
   * Performs a paged query for credentials in a specified workspace.
   * ### Query and paging
   * Filters by `apiKey` or `mcpHeader` type using `credentialType`, and performs fuzzy filtering by name using `nameLike`.
   * Uses `maxResults` to specify the number of records per page and uses `nextToken` in the response to retrieve the next page. The returned credential content is desensitized. To query the details of a single credential, call [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential).
   * 
   * @param request - ListCredentialsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCredentialsResponse
   */
  async listCredentialsWithOptions(workspaceId: string, request: $_model.ListCredentialsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCredentialsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.credentialType)) {
      query["credentialType"] = request.credentialType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCredentials",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/credentials`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCredentialsResponse>(await this.callApi(params, req, runtime), new $_model.ListCredentialsResponse({}));
  }

  /**
   * Performs a paged query for credentials in a specified workspace. Filters credentials by type using credentialType and by name using fuzzy match with nameLike. Specifies the maximum number of records per page using maxResults and retrieves the next page using nextToken. If maxResults is not specified, the server returns 10 records by default.
   * 
   * @remarks
   * Performs a paged query for credentials in a specified workspace.
   * ### Query and paging
   * Filters by `apiKey` or `mcpHeader` type using `credentialType`, and performs fuzzy filtering by name using `nameLike`.
   * Uses `maxResults` to specify the number of records per page and uses `nextToken` in the response to retrieve the next page. The returned credential content is desensitized. To query the details of a single credential, call [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential).
   * 
   * @param request - ListCredentialsRequest
   * @returns ListCredentialsResponse
   */
  async listCredentials(workspaceId: string, request: $_model.ListCredentialsRequest): Promise<$_model.ListCredentialsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCredentialsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the identifiers, deployment methods, and status summaries of custom code or image agents in a workspace.
   * 
   * @remarks
   * Performs a paging query to retrieve the identifiers, deployment methods, and status summaries of custom code or image agents in a workspace.
   * ### Paging query
   * When using paging, if `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token from the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that there are no more pages.
   * ### Response content
   * This operation returns the summary for the current page and does not return the complete deployment configurations or the errors that occur when you execute the latest configurations. Use `items[].agentId` to invoke [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the code packages, image sources, version execution results, and the status of running instances.
   * 
   * @param request - ListCustomAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomAgentsResponse
   */
  async listCustomAgentsWithOptions(workspaceId: string, request: $_model.ListCustomAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomAgentsResponse> {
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
      action: "ListCustomAgents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomAgentsResponse({}));
  }

  /**
   * Performs a paging query to retrieve the identifiers, deployment methods, and status summaries of custom code or image agents in a workspace.
   * 
   * @remarks
   * Performs a paging query to retrieve the identifiers, deployment methods, and status summaries of custom code or image agents in a workspace.
   * ### Paging query
   * When using paging, if `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token from the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that there are no more pages.
   * ### Response content
   * This operation returns the summary for the current page and does not return the complete deployment configurations or the errors that occur when you execute the latest configurations. Use `items[].agentId` to invoke [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the code packages, image sources, version execution results, and the status of running instances.
   * 
   * @param request - ListCustomAgentsRequest
   * @returns ListCustomAgentsResponse
   */
  async listCustomAgents(workspaceId: string, request: $_model.ListCustomAgentsRequest): Promise<$_model.ListCustomAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCustomAgentsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paged query on the events of a specified session in chronological order from oldest to newest, including the parent session history referenced when a session branch is created. The sessionId parameter is required, and other scope dimensions must match those used during write operations. Write or delete operations during paging may affect the results of subsequent pages.
   * 
   * @remarks
   * Performs a paged query on the events of a specified session in chronological order from oldest to newest, including the parent session history referenced when a session branch is created. The sessionId parameter is required, and other scope dimensions must match those used during write operations. Write or delete operations during paging may affect the results of subsequent pages.
   * 
   * @param request - ListEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventsResponse
   */
  async listEventsWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.teamId)) {
      query["teamId"] = request.teamId;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListEventsResponse({}));
  }

  /**
   * Performs a paged query on the events of a specified session in chronological order from oldest to newest, including the parent session history referenced when a session branch is created. The sessionId parameter is required, and other scope dimensions must match those used during write operations. Write or delete operations during paging may affect the results of subsequent pages.
   * 
   * @remarks
   * Performs a paged query on the events of a specified session in chronological order from oldest to newest, including the parent session history referenced when a session branch is created. The sessionId parameter is required, and other scope dimensions must match those used during write operations. Write or delete operations during paging may affect the results of subsequent pages.
   * 
   * @param request - ListEventsRequest
   * @returns ListEventsResponse
   */
  async listEvents(workspaceId: string, memoryStoreName: string, request: $_model.ListEventsRequest): Promise<$_model.ListEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventsWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Queries the identity, configuration versions, and status summary of managed agents in a workspace by using paging.
   * 
   * @remarks
   * Queries the identity, configuration versions, and status summary of managed agents in a workspace by using paging.
   * ### Paging query
   * If `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token returned in the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that there are no more pages.
   * ### Response content
   * This operation returns the summary of managed agents. To query the complete models, instructions, tools, skills, and accessed state, call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent).
   * 
   * @param request - ListExternalAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListExternalAgentsResponse
   */
  async listExternalAgentsWithOptions(workspaceId: string, request: $_model.ListExternalAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListExternalAgentsResponse> {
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
      action: "ListExternalAgents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListExternalAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListExternalAgentsResponse({}));
  }

  /**
   * Queries the identity, configuration versions, and status summary of managed agents in a workspace by using paging.
   * 
   * @remarks
   * Queries the identity, configuration versions, and status summary of managed agents in a workspace by using paging.
   * ### Paging query
   * If `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token returned in the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that there are no more pages.
   * ### Response content
   * This operation returns the summary of managed agents. To query the complete models, instructions, tools, skills, and accessed state, call [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent).
   * 
   * @param request - ListExternalAgentsRequest
   * @returns ListExternalAgentsResponse
   */
  async listExternalAgents(workspaceId: string, request: $_model.ListExternalAgentsRequest): Promise<$_model.ListExternalAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listExternalAgentsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paged query for the departments of an identity provider by using paging.
   * 
   * @remarks
   * Performs a paged query for the list of DingTalk or Lark departments by parent department and paging. Use this operation when selecting or adjusting the user synchronization scope.
   * ### Prerequisites
   * The workspace is bound to a DingTalk or Lark identity provider. The user pool, application credentials, and address book read permissions are configured.
   * ### Query methods
   * - Omit parentDepartmentId to query the root level, or specify a department ID to query its direct child departments.
   * - hasChildren indicates whether a department can be expanded. After expanding a department, use its ID to query the next level.
   * - nextToken is used to retrieve the next page under the same parent department. An empty string indicates that no subsequent pages exist.
   * ### Total count and pagination
   * This operation does not calculate the total number of departments. totalCount currently returns JSON null, which does not mean the department count is 0. Use nextToken to determine whether to continue pagination.
   * ### Request example
   * ```http
   * GET /workspaces/{workspaceId}/identity-providers/{identityProviderType}/departments?maxResults=50
   * ```
   * ### Response example
   * The following example shows the response structure for an empty directory page. totalCount retains the null value actually returned by the operation.
   * ```json
   * {
   *   "requestId": "01234567-89AB-CDEF-0123-456789ABCDEF",
   *   "message": "success",
   *   "httpStatusCode": 200,
   *   "code": "SUCCESS",
   *   "success": true,
   *   "maxResults": 50,
   *   "nextToken": "",
   *   "totalCount": null,
   *   "items": []
   * }
   * ```
   * ### What to do next
   * After selecting the departments to synchronize, call [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) to save the synchronization scope, and then call [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) to initiate the synchronization as needed.
   * 
   * @param request - ListIdentityProviderDepartmentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIdentityProviderDepartmentsResponse
   */
  async listIdentityProviderDepartmentsWithOptions(workspaceId: string, identityProviderType: string, request: $_model.ListIdentityProviderDepartmentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIdentityProviderDepartmentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.parentDepartmentId)) {
      query["parentDepartmentId"] = request.parentDepartmentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIdentityProviderDepartments",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}/departments`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIdentityProviderDepartmentsResponse>(await this.callApi(params, req, runtime), new $_model.ListIdentityProviderDepartmentsResponse({}));
  }

  /**
   * Performs a paged query for the departments of an identity provider by using paging.
   * 
   * @remarks
   * Performs a paged query for the list of DingTalk or Lark departments by parent department and paging. Use this operation when selecting or adjusting the user synchronization scope.
   * ### Prerequisites
   * The workspace is bound to a DingTalk or Lark identity provider. The user pool, application credentials, and address book read permissions are configured.
   * ### Query methods
   * - Omit parentDepartmentId to query the root level, or specify a department ID to query its direct child departments.
   * - hasChildren indicates whether a department can be expanded. After expanding a department, use its ID to query the next level.
   * - nextToken is used to retrieve the next page under the same parent department. An empty string indicates that no subsequent pages exist.
   * ### Total count and pagination
   * This operation does not calculate the total number of departments. totalCount currently returns JSON null, which does not mean the department count is 0. Use nextToken to determine whether to continue pagination.
   * ### Request example
   * ```http
   * GET /workspaces/{workspaceId}/identity-providers/{identityProviderType}/departments?maxResults=50
   * ```
   * ### Response example
   * The following example shows the response structure for an empty directory page. totalCount retains the null value actually returned by the operation.
   * ```json
   * {
   *   "requestId": "01234567-89AB-CDEF-0123-456789ABCDEF",
   *   "message": "success",
   *   "httpStatusCode": 200,
   *   "code": "SUCCESS",
   *   "success": true,
   *   "maxResults": 50,
   *   "nextToken": "",
   *   "totalCount": null,
   *   "items": []
   * }
   * ```
   * ### What to do next
   * After selecting the departments to synchronize, call [UpdateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProvider) to save the synchronization scope, and then call [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) to initiate the synchronization as needed.
   * 
   * @param request - ListIdentityProviderDepartmentsRequest
   * @returns ListIdentityProviderDepartmentsResponse
   */
  async listIdentityProviderDepartments(workspaceId: string, identityProviderType: string, request: $_model.ListIdentityProviderDepartmentsRequest): Promise<$_model.ListIdentityProviderDepartmentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIdentityProviderDepartmentsWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Queries the complete summary list of up to two SCIM credentials in a shared user pool. The plaintext token is not returned and pagination is not supported.
   * 
   * @remarks
   * Queries the list of SCIM access credentials to check which tokens are still valid, when they expire, and to select credentials that need to be revoked.
   * SCIM tokens are used to authorize enterprise identity systems to send user provisioning requests to the user pool. This operation returns credential summaries, including the credential ID, status, creation time, and expiration time. The plaintext token is only returned upon creation.
   * ### How to use the query results
   * - Credentials with the Enabled status that have not expired can continue to be used.
   * - To obtain a new token, call [CreateIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSCIMCredential).
   * - To revoke a token, pass the target credentialId to [DeleteIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteIdentityProviderSCIMCredential).
   * A single user pool can retain up to two SCIM credentials. The list may contain expired or disabled credentials. Clean up unused credentials before creating a new token.
   * ### Return method
   * This operation returns the complete array of credentials at once without using pagination parameters. If no credentials exist, the following is returned:
   * ```json
   * {"data":[]}
   * ```
   * 
   * @param request - ListIdentityProviderSCIMCredentialsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIdentityProviderSCIMCredentialsResponse
   */
  async listIdentityProviderSCIMCredentialsWithOptions(workspaceId: string, request: $_model.ListIdentityProviderSCIMCredentialsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIdentityProviderSCIMCredentialsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIdentityProviderSCIMCredentials",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning/credentials`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIdentityProviderSCIMCredentialsResponse>(await this.callApi(params, req, runtime), new $_model.ListIdentityProviderSCIMCredentialsResponse({}));
  }

  /**
   * Queries the complete summary list of up to two SCIM credentials in a shared user pool. The plaintext token is not returned and pagination is not supported.
   * 
   * @remarks
   * Queries the list of SCIM access credentials to check which tokens are still valid, when they expire, and to select credentials that need to be revoked.
   * SCIM tokens are used to authorize enterprise identity systems to send user provisioning requests to the user pool. This operation returns credential summaries, including the credential ID, status, creation time, and expiration time. The plaintext token is only returned upon creation.
   * ### How to use the query results
   * - Credentials with the Enabled status that have not expired can continue to be used.
   * - To obtain a new token, call [CreateIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSCIMCredential).
   * - To revoke a token, pass the target credentialId to [DeleteIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/DeleteIdentityProviderSCIMCredential).
   * A single user pool can retain up to two SCIM credentials. The list may contain expired or disabled credentials. Clean up unused credentials before creating a new token.
   * ### Return method
   * This operation returns the complete array of credentials at once without using pagination parameters. If no credentials exist, the following is returned:
   * ```json
   * {"data":[]}
   * ```
   * 
   * @param request - ListIdentityProviderSCIMCredentialsRequest
   * @returns ListIdentityProviderSCIMCredentialsResponse
   */
  async listIdentityProviderSCIMCredentials(workspaceId: string, request: $_model.ListIdentityProviderSCIMCredentialsRequest): Promise<$_model.ListIdentityProviderSCIMCredentialsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIdentityProviderSCIMCredentialsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the summary of identity provider bindings for a workspace, including CustomSSO. Returns local binding information without querying the actual upstream SAML or SCIM configurations.
   * 
   * @remarks
   * Queries the enterprise identity providers currently connected to a workspace. You can use this operation to display the identity provider list or check whether a binding exists before configuring a connection.
   * A workspace can be bound to at most one external identity provider: DingTalk, Lark, or a custom identity provider (`CustomSSO`). If no identity provider is bound, the returned `items` is an empty array.
   * ### What you can view in the list
   * The list returns the identity provider type, binding status, and the switches for logon and user synchronization. If the status of `CustomSSO` is `WAITING_CONFIGURATION`, it indicates that the user pool is ready and you can proceed to fill in the connection configurations.
   * This operation returns a binding summary. To view specific connection configurations, use the corresponding operations:
   * - [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider): Views the identity provider details and SAML logon configurations.
   * - [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider): Retrieves the SAML connection information required to configure AgentCore in the enterprise identity system.
   * - [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM): Views the SCIM receiver configurations and user synchronization status.
   * ### Pagination
   * Currently, at most one binding is returned. `nextToken` should be omitted or passed as an empty string. The default value of `maxResults` is 10, and valid values are 1 to 100.
   * 
   * @param request - ListIdentityProvidersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIdentityProvidersResponse
   */
  async listIdentityProvidersWithOptions(workspaceId: string, request: $_model.ListIdentityProvidersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIdentityProvidersResponse> {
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
      action: "ListIdentityProviders",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIdentityProvidersResponse>(await this.callApi(params, req, runtime), new $_model.ListIdentityProvidersResponse({}));
  }

  /**
   * Queries the summary of identity provider bindings for a workspace, including CustomSSO. Returns local binding information without querying the actual upstream SAML or SCIM configurations.
   * 
   * @remarks
   * Queries the enterprise identity providers currently connected to a workspace. You can use this operation to display the identity provider list or check whether a binding exists before configuring a connection.
   * A workspace can be bound to at most one external identity provider: DingTalk, Lark, or a custom identity provider (`CustomSSO`). If no identity provider is bound, the returned `items` is an empty array.
   * ### What you can view in the list
   * The list returns the identity provider type, binding status, and the switches for logon and user synchronization. If the status of `CustomSSO` is `WAITING_CONFIGURATION`, it indicates that the user pool is ready and you can proceed to fill in the connection configurations.
   * This operation returns a binding summary. To view specific connection configurations, use the corresponding operations:
   * - [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider): Views the identity provider details and SAML logon configurations.
   * - [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider): Retrieves the SAML connection information required to configure AgentCore in the enterprise identity system.
   * - [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM): Views the SCIM receiver configurations and user synchronization status.
   * ### Pagination
   * Currently, at most one binding is returned. `nextToken` should be omitted or passed as an empty string. The default value of `maxResults` is 10, and valid values are 1 to 100.
   * 
   * @param request - ListIdentityProvidersRequest
   * @returns ListIdentityProvidersResponse
   */
  async listIdentityProviders(workspaceId: string, request: $_model.ListIdentityProvidersRequest): Promise<$_model.ListIdentityProvidersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIdentityProvidersWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paged query on image caches in a workspace, and supports paging and filtering by image source and cache status.
   * 
   * @remarks
   * Performs a paged query on image caches in a workspace, and supports paging and filtering by image source and cache status.
   * ### Filter conditions
   * Provide regionId and workspaceId in the query parameters. You can filter by ACR instance, registry, namespace, repository, tag, digest, and status. Use imageRefContains to search for image address fragments.
   * ### Pagination rules
   * The default value of maxResults is 20. Valid values are 1 to 100. Omit nextToken for the first request. For subsequent requests, use the response token as is, and keep the workspace, region, page size, and all filter conditions unchanged. An empty token indicates that no more pages are available.
   * ### Response content
   * Each item includes the imageId, source, digest, status, size, reference count, and deletion conditions. PENDING only indicates that the cache is being prepared. For the cause of failure, see error. You can query a single cache by calling [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache).
   * 
   * @param request - ListImageCachesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImageCachesResponse
   */
  async listImageCachesWithOptions(request: $_model.ListImageCachesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListImageCachesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acrInstanceId)) {
      query["acrInstanceId"] = request.acrInstanceId;
    }

    if (!$dara.isNull(request.digest)) {
      query["digest"] = request.digest;
    }

    if (!$dara.isNull(request.imageRefContains)) {
      query["imageRefContains"] = request.imageRefContains;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.registry)) {
      query["registry"] = request.registry;
    }

    if (!$dara.isNull(request.repository)) {
      query["repository"] = request.repository;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      query["tag"] = request.tag;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListImageCaches",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/image-caches`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImageCachesResponse>(await this.callApi(params, req, runtime), new $_model.ListImageCachesResponse({}));
  }

  /**
   * Performs a paged query on image caches in a workspace, and supports paging and filtering by image source and cache status.
   * 
   * @remarks
   * Performs a paged query on image caches in a workspace, and supports paging and filtering by image source and cache status.
   * ### Filter conditions
   * Provide regionId and workspaceId in the query parameters. You can filter by ACR instance, registry, namespace, repository, tag, digest, and status. Use imageRefContains to search for image address fragments.
   * ### Pagination rules
   * The default value of maxResults is 20. Valid values are 1 to 100. Omit nextToken for the first request. For subsequent requests, use the response token as is, and keep the workspace, region, page size, and all filter conditions unchanged. An empty token indicates that no more pages are available.
   * ### Response content
   * Each item includes the imageId, source, digest, status, size, reference count, and deletion conditions. PENDING only indicates that the cache is being prepared. For the cause of failure, see error. You can query a single cache by calling [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache).
   * 
   * @param request - ListImageCachesRequest
   * @returns ListImageCachesResponse
   */
  async listImageCaches(request: $_model.ListImageCachesRequest): Promise<$_model.ListImageCachesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listImageCachesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query of knowledge bases in a specified workspace of the current tenant. Each returned item includes the status and lastError fields, which can be used to query the progress of knowledge base creation and deletion, and the cause of any failures.
   * 
   * @remarks
   * Performs a paging query of knowledge bases in a specified workspace. You can use the status field to check the creation progress and the lastError field to identify the cause of a failed operation. In intelligent mode, specific models, vector dimensions, and chunking configurations are not returned.
   * 
   * @param request - ListKnowledgeBasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBasesWithOptions(workspaceId: string, request: $_model.ListKnowledgeBasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeBasesResponse> {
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
      action: "ListKnowledgeBases",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeBasesResponse({}));
  }

  /**
   * Performs a paging query of knowledge bases in a specified workspace of the current tenant. Each returned item includes the status and lastError fields, which can be used to query the progress of knowledge base creation and deletion, and the cause of any failures.
   * 
   * @remarks
   * Performs a paging query of knowledge bases in a specified workspace. You can use the status field to check the creation progress and the lastError field to identify the cause of a failed operation. In intelligent mode, specific models, vector dimensions, and chunking configurations are not returned.
   * 
   * @param request - ListKnowledgeBasesRequest
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBases(workspaceId: string, request: $_model.ListKnowledgeBasesRequest): Promise<$_model.ListKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listKnowledgeBasesWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the identity, Harness, configuration version, and status summary of managed Harness agents in a workspace by using paging.
   * 
   * @remarks
   * Queries the identity, Harness, configuration version, and status summary of managed Harness agents in a workspace by using paging.
   * ### Paged query
   * If `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token returned in the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that no more pages are available.
   * ### Response content
   * The list returns summary information, where `harness.type` indicates the runtime framework. To query the complete configuration, skill targets and effective versions, and instance status statistics, call [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent).
   * 
   * @param request - ListManagedAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListManagedAgentsResponse
   */
  async listManagedAgentsWithOptions(workspaceId: string, request: $_model.ListManagedAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListManagedAgentsResponse> {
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
      action: "ListManagedAgents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListManagedAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListManagedAgentsResponse({}));
  }

  /**
   * Queries the identity, Harness, configuration version, and status summary of managed Harness agents in a workspace by using paging.
   * 
   * @remarks
   * Queries the identity, Harness, configuration version, and status summary of managed Harness agents in a workspace by using paging.
   * ### Paged query
   * If `maxResults` is omitted or set to `0`, the default value is 20, and the maximum value is 100. Omit `nextToken` in the first request. For subsequent requests, pass the token returned in the previous response as is, and keep the same workspace and filter conditions. An empty token indicates that no more pages are available.
   * ### Response content
   * The list returns summary information, where `harness.type` indicates the runtime framework. To query the complete configuration, skill targets and effective versions, and instance status statistics, call [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent).
   * 
   * @param request - ListManagedAgentsRequest
   * @returns ListManagedAgentsResponse
   */
  async listManagedAgents(workspaceId: string, request: $_model.ListManagedAgentsRequest): Promise<$_model.ListManagedAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listManagedAgentsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries MCP marketplace templates.
   * 
   * @remarks
   * Queries installable official MCP marketplace templates for selecting required tool services. Supports filtering by keyword, usage tag, and MCP type.
   * 
   * @param request - ListMcpMarketItemsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpMarketItemsResponse
   */
  async listMcpMarketItemsWithOptions(workspaceId: string, request: $_model.ListMcpMarketItemsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpMarketItemsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.mcpType)) {
      query["mcpType"] = request.mcpType;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.officialTag)) {
      query["officialTag"] = request.officialTag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMcpMarketItems",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-market/items`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpMarketItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpMarketItemsResponse({}));
  }

  /**
   * Queries MCP marketplace templates.
   * 
   * @remarks
   * Queries installable official MCP marketplace templates for selecting required tool services. Supports filtering by keyword, usage tag, and MCP type.
   * 
   * @param request - ListMcpMarketItemsRequest
   * @returns ListMcpMarketItemsResponse
   */
  async listMcpMarketItems(workspaceId: string, request: $_model.ListMcpMarketItemsRequest): Promise<$_model.ListMcpMarketItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpMarketItemsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the list of virtual MCP or agent resources that reference a specified MCP service in the current workspace.
   * 
   * @remarks
   * Queries MCP references. Validation only returns a report and does not modify gateway tool configurations.
   * 
   * @param request - ListMcpReferencesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpReferencesResponse
   */
  async listMcpReferencesWithOptions(workspaceId: string, mcpServerId: string, request: $_model.ListMcpReferencesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpReferencesResponse> {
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
      action: "ListMcpReferences",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/references`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpReferencesResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpReferencesResponse({}));
  }

  /**
   * Queries the list of virtual MCP or agent resources that reference a specified MCP service in the current workspace.
   * 
   * @remarks
   * Queries MCP references. Validation only returns a report and does not modify gateway tool configurations.
   * 
   * @param request - ListMcpReferencesRequest
   * @returns ListMcpReferencesResponse
   */
  async listMcpReferences(workspaceId: string, mcpServerId: string, request: $_model.ListMcpReferencesRequest): Promise<$_model.ListMcpReferencesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpReferencesWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Queries the list of tools exposed by a specified MCP service and their input and output schemas.
   * 
   * @remarks
   * Queries the list of tools exposed by a specified MCP service and their input and output schemas.
   * 
   * @param request - ListMcpToolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpToolsResponse
   */
  async listMcpToolsWithOptions(workspaceId: string, mcpServerId: string, request: $_model.ListMcpToolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpToolsResponse> {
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
      action: "ListMcpTools",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/tools`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpToolsResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpToolsResponse({}));
  }

  /**
   * Queries the list of tools exposed by a specified MCP service and their input and output schemas.
   * 
   * @remarks
   * Queries the list of tools exposed by a specified MCP service and their input and output schemas.
   * 
   * @param request - ListMcpToolsRequest
   * @returns ListMcpToolsResponse
   */
  async listMcpTools(workspaceId: string, mcpServerId: string, request: $_model.ListMcpToolsRequest): Promise<$_model.ListMcpToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpToolsWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the MCP services and their configurations and status in a specified workspace with paging.
   * 
   * @remarks
   * Performs a paged query to retrieve the MCP services and their configurations and status in a specified workspace with paging.
   * 
   * @param request - ListMcpsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpsResponse
   */
  async listMcpsWithOptions(workspaceId: string, request: $_model.ListMcpsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customTag)) {
      query["customTag"] = request.customTag;
    }

    if (!$dara.isNull(request.includeVirtualConfig)) {
      query["includeVirtualConfig"] = request.includeVirtualConfig;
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

    if (!$dara.isNull(request.officialTag)) {
      query["officialTag"] = request.officialTag;
    }

    if (!$dara.isNull(request.searchType)) {
      query["searchType"] = request.searchType;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.usageActive)) {
      query["usageActive"] = request.usageActive;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMcps",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpsResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the MCP services and their configurations and status in a specified workspace with paging.
   * 
   * @remarks
   * Performs a paged query to retrieve the MCP services and their configurations and status in a specified workspace with paging.
   * 
   * @param request - ListMcpsRequest
   * @returns ListMcpsResponse
   */
  async listMcps(workspaceId: string, request: $_model.ListMcpsRequest): Promise<$_model.ListMcpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paging query for memories in a memory store. You can filter memories by associate scope, content type, source, validity status, and update time. Unspecified scope dimensions are not used for filtering. If valid is omitted, only valid memories are returned. If valid is set to false, revoked memories are returned.
   * 
   * @remarks
   * Performs a paging query for memories in a memory store. You can filter memories by associate scope, content type, source, validity status, and update time. Unspecified scope dimensions are not used for filtering. If valid is omitted, only valid memories are returned. If valid is set to false, revoked memories are returned.
   * 
   * @param request - ListMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemoriesResponse
   */
  async listMemoriesWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.teamId)) {
      query["teamId"] = request.teamId;
    }

    if (!$dara.isNull(request.types)) {
      query["types"] = request.types;
    }

    if (!$dara.isNull(request.updatedAtFrom)) {
      query["updatedAtFrom"] = request.updatedAtFrom;
    }

    if (!$dara.isNull(request.updatedAtTo)) {
      query["updatedAtTo"] = request.updatedAtTo;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    if (!$dara.isNull(request.valid)) {
      query["valid"] = request.valid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemories",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListMemoriesResponse({}));
  }

  /**
   * Performs a paging query for memories in a memory store. You can filter memories by associate scope, content type, source, validity status, and update time. Unspecified scope dimensions are not used for filtering. If valid is omitted, only valid memories are returned. If valid is set to false, revoked memories are returned.
   * 
   * @remarks
   * Performs a paging query for memories in a memory store. You can filter memories by associate scope, content type, source, validity status, and update time. Unspecified scope dimensions are not used for filtering. If valid is omitted, only valid memories are returned. If valid is set to false, revoked memories are returned.
   * 
   * @param request - ListMemoriesRequest
   * @returns ListMemoriesResponse
   */
  async listMemories(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoriesRequest): Promise<$_model.ListMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemoriesWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Queries extraction rules in a memory store by using paging. Supports filtering by name and enabled status, and returns rule configurations.
   * 
   * @remarks
   * Queries extraction rules in a memory store by using paging. Supports filtering by name and enabled status, and returns rule configurations.
   * 
   * @param request - ListMemoryRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemoryRulesResponse
   */
  async listMemoryRulesWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoryRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemoryRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.enabled)) {
      query["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemoryRules",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemoryRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListMemoryRulesResponse({}));
  }

  /**
   * Queries extraction rules in a memory store by using paging. Supports filtering by name and enabled status, and returns rule configurations.
   * 
   * @remarks
   * Queries extraction rules in a memory store by using paging. Supports filtering by name and enabled status, and returns rule configurations.
   * 
   * @param request - ListMemoryRulesRequest
   * @returns ListMemoryRulesResponse
   */
  async listMemoryRules(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoryRulesRequest): Promise<$_model.ListMemoryRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemoryRulesWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Performs a paging query for raw messages by exact scope. SessionId is required, and at least one of UserId or AgentId must be provided.
   * 
   * @remarks
   * Performs a paging query for raw messages of a specific session in a memory store to view the session content used to generate long-term memory.
   * `SessionId` is required, and at least one of `UserId` or `AgentId` must be provided to identify the target session.
   * 
   * @param request - ListMemorySessionMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemorySessionMessagesResponse
   */
  async listMemorySessionMessagesWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemorySessionMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemorySessionMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemorySessionMessages",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemorySessionMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListMemorySessionMessagesResponse({}));
  }

  /**
   * Performs a paging query for raw messages by exact scope. SessionId is required, and at least one of UserId or AgentId must be provided.
   * 
   * @remarks
   * Performs a paging query for raw messages of a specific session in a memory store to view the session content used to generate long-term memory.
   * `SessionId` is required, and at least one of `UserId` or `AgentId` must be provided to identify the target session.
   * 
   * @param request - ListMemorySessionMessagesRequest
   * @returns ListMemorySessionMessagesResponse
   */
  async listMemorySessionMessages(workspaceId: string, memoryStoreName: string, request: $_model.ListMemorySessionMessagesRequest): Promise<$_model.ListMemorySessionMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemorySessionMessagesWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Queries sessions in a memory store by using paging. You can filter sessions by user, team, or agent. Unspecified dimensions are not used for filtering.
   * 
   * @remarks
   * Queries sessions in a memory store by using paging. You can filter sessions by user, team, or agent. Unspecified dimensions are not used for filtering.
   * 
   * @param request - ListMemorySessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemorySessionsResponse
   */
  async listMemorySessionsWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemorySessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemorySessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.teamId)) {
      query["teamId"] = request.teamId;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemorySessions",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemorySessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListMemorySessionsResponse({}));
  }

  /**
   * Queries sessions in a memory store by using paging. You can filter sessions by user, team, or agent. Unspecified dimensions are not used for filtering.
   * 
   * @remarks
   * Queries sessions in a memory store by using paging. You can filter sessions by user, team, or agent. Unspecified dimensions are not used for filtering.
   * 
   * @param request - ListMemorySessionsRequest
   * @returns ListMemorySessionsResponse
   */
  async listMemorySessions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemorySessionsRequest): Promise<$_model.ListMemorySessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemorySessionsWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Performs a paged query of MemoryStores in a specified workspace with paging support.
   * 
   * @remarks
   * Performs a paged query of the long-term memory stores (MemoryStores) in a workspace for selection or management with paging support.
   * 
   * @param request - ListMemoryStoresRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemoryStoresResponse
   */
  async listMemoryStoresWithOptions(workspaceId: string, request: $_model.ListMemoryStoresRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemoryStoresResponse> {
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
      action: "ListMemoryStores",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemoryStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListMemoryStoresResponse({}));
  }

  /**
   * Performs a paged query of MemoryStores in a specified workspace with paging support.
   * 
   * @remarks
   * Performs a paged query of the long-term memory stores (MemoryStores) in a workspace for selection or management with paging support.
   * 
   * @param request - ListMemoryStoresRequest
   * @returns ListMemoryStoresResponse
   */
  async listMemoryStores(workspaceId: string, request: $_model.ListMemoryStoresRequest): Promise<$_model.ListMemoryStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemoryStoresWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paging query on memory extraction nodes for a specified rule. The ruleId parameter is required. You can further filter nodes by status. If the specified rule does not exist or is deleted, a success response with an empty list is returned.
   * 
   * @remarks
   * Performs a paging query on memory extraction nodes for a specified rule. The ruleId parameter is required. You can further filter nodes by status. If the specified rule does not exist or is deleted, a success response with an empty list is returned.
   * 
   * @param request - ListMemoryTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemoryTasksResponse
   */
  async listMemoryTasksWithOptions(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoryTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemoryTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["ruleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemoryTasks",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemoryTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListMemoryTasksResponse({}));
  }

  /**
   * Performs a paging query on memory extraction nodes for a specified rule. The ruleId parameter is required. You can further filter nodes by status. If the specified rule does not exist or is deleted, a success response with an empty list is returned.
   * 
   * @remarks
   * Performs a paging query on memory extraction nodes for a specified rule. The ruleId parameter is required. You can further filter nodes by status. If the specified rule does not exist or is deleted, a success response with an empty list is returned.
   * 
   * @param request - ListMemoryTasksRequest
   * @returns ListMemoryTasksResponse
   */
  async listMemoryTasks(workspaceId: string, memoryStoreName: string, request: $_model.ListMemoryTasksRequest): Promise<$_model.ListMemoryTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemoryTasksWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Performs a paged query for model connections in a specified workspace, supporting paging and filtering by name, provider type, and invoke protocol.
   * 
   * @remarks
   * Performs a paged query for model connections in a workspace to view configured model services with paging support.
   * - Use `Name` to filter by name and `SearchType` to specify exact match or fuzzy match.
   * - You can filter by model provider type and invoke protocol.
   * 
   * @param request - ListModelConnectionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelConnectionsResponse
   */
  async listModelConnectionsWithOptions(workspaceId: string, request: $_model.ListModelConnectionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelConnectionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeModels)) {
      query["includeModels"] = request.includeModels;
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

    if (!$dara.isNull(request.protocol)) {
      query["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.providerType)) {
      query["providerType"] = request.providerType;
    }

    if (!$dara.isNull(request.searchType)) {
      query["searchType"] = request.searchType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelConnections",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/model-connections`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelConnectionsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelConnectionsResponse({}));
  }

  /**
   * Performs a paged query for model connections in a specified workspace, supporting paging and filtering by name, provider type, and invoke protocol.
   * 
   * @remarks
   * Performs a paged query for model connections in a workspace to view configured model services with paging support.
   * - Use `Name` to filter by name and `SearchType` to specify exact match or fuzzy match.
   * - You can filter by model provider type and invoke protocol.
   * 
   * @param request - ListModelConnectionsRequest
   * @returns ListModelConnectionsResponse
   */
  async listModelConnections(workspaceId: string, request: $_model.ListModelConnectionsRequest): Promise<$_model.ListModelConnectionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelConnectionsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries models in a specified workspace by using paging and supports filtering by model connection and model name.
   * 
   * @remarks
   * Queries models in a specified workspace by using paging and supports filtering by model connection and model name.
   * 
   * @param request - ListModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelsResponse
   */
  async listModelsWithOptions(workspaceId: string, request: $_model.ListModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectionId)) {
      query["connectionId"] = request.connectionId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.modelName)) {
      query["modelName"] = request.modelName;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelsResponse({}));
  }

  /**
   * Queries models in a specified workspace by using paging and supports filtering by model connection and model name.
   * 
   * @remarks
   * Queries models in a specified workspace by using paging and supports filtering by model connection and model name.
   * 
   * @param request - ListModelsRequest
   * @returns ListModelsResponse
   */
  async listModels(workspaceId: string, request: $_model.ListModelsRequest): Promise<$_model.ListModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries permission rules.
   * 
   * @remarks
   * Performs a paging query of access rules by resource to check existing rules and their sources.
   * 
   * @param request - ListPermissionRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPermissionRulesResponse
   */
  async listPermissionRulesWithOptions(workspaceId: string, request: $_model.ListPermissionRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPermissionRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.principalId)) {
      query["principalId"] = request.principalId;
    }

    if (!$dara.isNull(request.principalName)) {
      query["principalName"] = request.principalName;
    }

    if (!$dara.isNull(request.principalType)) {
      query["principalType"] = request.principalType;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.target)) {
      query["target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPermissionRules",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/permission-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPermissionRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListPermissionRulesResponse({}));
  }

  /**
   * Queries permission rules.
   * 
   * @remarks
   * Performs a paging query of access rules by resource to check existing rules and their sources.
   * 
   * @param request - ListPermissionRulesRequest
   * @returns ListPermissionRulesResponse
   */
  async listPermissionRules(workspaceId: string, request: $_model.ListPermissionRulesRequest): Promise<$_model.ListPermissionRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPermissionRulesWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the providers supported by the AgentCore built-in model catalog and their default service configurations.
   * 
   * @remarks
   * Queries the providers supported by the AgentCore built-in model catalog and their default service configurations.
   * 
   * @param request - ListPredefinedModelProvidersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPredefinedModelProvidersResponse
   */
  async listPredefinedModelProvidersWithOptions(request: $_model.ListPredefinedModelProvidersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPredefinedModelProvidersResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPredefinedModelProviders",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/model-catalog/providers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPredefinedModelProvidersResponse>(await this.callApi(params, req, runtime), new $_model.ListPredefinedModelProvidersResponse({}));
  }

  /**
   * Queries the providers supported by the AgentCore built-in model catalog and their default service configurations.
   * 
   * @remarks
   * Queries the providers supported by the AgentCore built-in model catalog and their default service configurations.
   * 
   * @param request - ListPredefinedModelProvidersRequest
   * @returns ListPredefinedModelProvidersResponse
   */
  async listPredefinedModelProviders(request: $_model.ListPredefinedModelProvidersRequest): Promise<$_model.ListPredefinedModelProvidersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPredefinedModelProvidersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the models and their capability information in the AgentCore built-in model catalog for a specified provider.
   * 
   * @remarks
   * Queries the models and their capability information in the AgentCore built-in model catalog for a specified provider.
   * 
   * @param request - ListPredefinedModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPredefinedModelsResponse
   */
  async listPredefinedModelsWithOptions(providerType: string, request: $_model.ListPredefinedModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPredefinedModelsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPredefinedModels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/model-catalog/providers/${$dara.URL.percentEncode(providerType)}/models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPredefinedModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListPredefinedModelsResponse({}));
  }

  /**
   * Queries the models and their capability information in the AgentCore built-in model catalog for a specified provider.
   * 
   * @remarks
   * Queries the models and their capability information in the AgentCore built-in model catalog for a specified provider.
   * 
   * @param request - ListPredefinedModelsRequest
   * @returns ListPredefinedModelsResponse
   */
  async listPredefinedModels(providerType: string, request: $_model.ListPredefinedModelsRequest): Promise<$_model.ListPredefinedModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPredefinedModelsWithOptions(providerType, request, headers, runtime);
  }

  /**
   * Lists protected knowledge base assets.
   * 
   * @remarks
   * Paginates results by original asset ID. Verifies the customer key and current authorization before returning the response. Returns the registration and processing status of the original assets, and indicates whether published results are currently available.
   * 
   * @param request - ListProtectedKnowledgeBaseAssetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProtectedKnowledgeBaseAssetsResponse
   */
  async listProtectedKnowledgeBaseAssetsWithOptions(workspaceId: string, knowledgeBaseId: string, request: $_model.ListProtectedKnowledgeBaseAssetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProtectedKnowledgeBaseAssetsResponse> {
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
      action: "ListProtectedKnowledgeBaseAssets",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/protected-assets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProtectedKnowledgeBaseAssetsResponse>(await this.callApi(params, req, runtime), new $_model.ListProtectedKnowledgeBaseAssetsResponse({}));
  }

  /**
   * Lists protected knowledge base assets.
   * 
   * @remarks
   * Paginates results by original asset ID. Verifies the customer key and current authorization before returning the response. Returns the registration and processing status of the original assets, and indicates whether published results are currently available.
   * 
   * @param request - ListProtectedKnowledgeBaseAssetsRequest
   * @returns ListProtectedKnowledgeBaseAssetsResponse
   */
  async listProtectedKnowledgeBaseAssets(workspaceId: string, knowledgeBaseId: string, request: $_model.ListProtectedKnowledgeBaseAssetsRequest): Promise<$_model.ListProtectedKnowledgeBaseAssetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProtectedKnowledgeBaseAssetsWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Queries the current active sessions and their sources in a specified agent instance by using paging.
   * 
   * @remarks
   * Queries the active sessions in a specified running instance to view the current mapping between sessions and instances.
   * ### Query scope
   * Locates the instance by using workspaceId, agentId, and sandboxId. You can obtain the sandboxId from [ListSandboxes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxes). This operation queries the current active sessions.
   * ### Pagination
   * The default value of maxResults is 20. Valid values: 1 to 100. Omit nextToken in the first request. For subsequent requests, use the returned token as is and keep the workspace, agent, instance, and page size unchanged. An empty token indicates that no more pages are available.
   * ### Session sources
   * The source can be API, CONSOLE_DEBUG, EXTERNAL_CHANNEL, or UNKNOWN. For external channels, the channel type is also returned. If no source information is provided, UNKNOWN is returned.
   * 
   * @param request - ListSandboxSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSandboxSessionsResponse
   */
  async listSandboxSessionsWithOptions(workspaceId: string, agentId: string, sandboxId: string, request: $_model.ListSandboxSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSandboxSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSandboxSessions",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}/sandboxes/${$dara.URL.percentEncode(sandboxId)}/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSandboxSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSandboxSessionsResponse({}));
  }

  /**
   * Queries the current active sessions and their sources in a specified agent instance by using paging.
   * 
   * @remarks
   * Queries the active sessions in a specified running instance to view the current mapping between sessions and instances.
   * ### Query scope
   * Locates the instance by using workspaceId, agentId, and sandboxId. You can obtain the sandboxId from [ListSandboxes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxes). This operation queries the current active sessions.
   * ### Pagination
   * The default value of maxResults is 20. Valid values: 1 to 100. Omit nextToken in the first request. For subsequent requests, use the returned token as is and keep the workspace, agent, instance, and page size unchanged. An empty token indicates that no more pages are available.
   * ### Session sources
   * The source can be API, CONSOLE_DEBUG, EXTERNAL_CHANNEL, or UNKNOWN. For external channels, the channel type is also returned. If no source information is provided, UNKNOWN is returned.
   * 
   * @param request - ListSandboxSessionsRequest
   * @returns ListSandboxSessionsResponse
   */
  async listSandboxSessions(workspaceId: string, agentId: string, sandboxId: string, request: $_model.ListSandboxSessionsRequest): Promise<$_model.ListSandboxSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSandboxSessionsWithOptions(workspaceId, agentId, sandboxId, request, headers, runtime);
  }

  /**
   * Performs a paging query on the running instances of an agent, and supports filtering by Sandbox ID and current valid session ID fragments.
   * 
   * @remarks
   * Queries the running instances (sandboxes) of an agent to view the instance distribution and current running status.
   * ### Filter instances
   * searchText matches Sandbox ID fragments, and sessionId matches current valid session ID fragments. Both are case-insensitive. If both are submitted at the same time, they are combined for filtering.
   * ### Pagination and status
   * The default value of maxResults is 20, and the valid values are 1 to 100. Omit nextToken for the first request. For subsequent requests, use the response token as is, and keep workspaceId, agentId, filter conditions, and maxResults unchanged. An empty token indicates that the query is complete.
   * phase indicates the instance phase, activeSessionCount indicates the number of current active sessions, and maxConcurrentSessions indicates the configured concurrency limit for a single instance. You can query the active sessions of an instance by calling ListSandboxSessions.
   * [ListSandboxSessions](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxSessions)
   * 
   * @param request - ListSandboxesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSandboxesResponse
   */
  async listSandboxesWithOptions(workspaceId: string, agentId: string, request: $_model.ListSandboxesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSandboxesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchText)) {
      query["searchText"] = request.searchText;
    }

    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSandboxes",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}/sandboxes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSandboxesResponse>(await this.callApi(params, req, runtime), new $_model.ListSandboxesResponse({}));
  }

  /**
   * Performs a paging query on the running instances of an agent, and supports filtering by Sandbox ID and current valid session ID fragments.
   * 
   * @remarks
   * Queries the running instances (sandboxes) of an agent to view the instance distribution and current running status.
   * ### Filter instances
   * searchText matches Sandbox ID fragments, and sessionId matches current valid session ID fragments. Both are case-insensitive. If both are submitted at the same time, they are combined for filtering.
   * ### Pagination and status
   * The default value of maxResults is 20, and the valid values are 1 to 100. Omit nextToken for the first request. For subsequent requests, use the response token as is, and keep workspaceId, agentId, filter conditions, and maxResults unchanged. An empty token indicates that the query is complete.
   * phase indicates the instance phase, activeSessionCount indicates the number of current active sessions, and maxConcurrentSessions indicates the configured concurrency limit for a single instance. You can query the active sessions of an instance by calling ListSandboxSessions.
   * [ListSandboxSessions](https://api.aliyun.com/document/AgentCore/2026-08-04/ListSandboxSessions)
   * 
   * @param request - ListSandboxesRequest
   * @returns ListSandboxesResponse
   */
  async listSandboxes(workspaceId: string, agentId: string, request: $_model.ListSandboxesRequest): Promise<$_model.ListSandboxesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSandboxesWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Performs a paged query of service endpoints in a specified workspace. The paging supports filtering by target type, agent, collaboration component, and status.
   * 
   * @remarks
   * Performs a paged query of service endpoints in a workspace. The paging helps find the access entries for agents or collaboration components.
   * - Use targetType, agentId, agentVersion, resourceBindingId, collaborationComponent, and status to filter results.
   * - Use maxResults to configure the Settings for the number of entries per page. If omitted, the default value is 20.
   * - Use the returned nextToken to query the next page.
   * 
   * @param request - ListServiceEndpointsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceEndpointsResponse
   */
  async listServiceEndpointsWithOptions(workspaceId: string, request: $_model.ListServiceEndpointsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceEndpointsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.agentVersion)) {
      query["agentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.collaborationComponent)) {
      query["collaborationComponent"] = request.collaborationComponent;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceBindingId)) {
      query["resourceBindingId"] = request.resourceBindingId;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.targetType)) {
      query["targetType"] = request.targetType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceEndpoints",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/service-endpoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceEndpointsResponse({}));
  }

  /**
   * Performs a paged query of service endpoints in a specified workspace. The paging supports filtering by target type, agent, collaboration component, and status.
   * 
   * @remarks
   * Performs a paged query of service endpoints in a workspace. The paging helps find the access entries for agents or collaboration components.
   * - Use targetType, agentId, agentVersion, resourceBindingId, collaborationComponent, and status to filter results.
   * - Use maxResults to configure the Settings for the number of entries per page. If omitted, the default value is 20.
   * - Use the returned nextToken to query the next page.
   * 
   * @param request - ListServiceEndpointsRequest
   * @returns ListServiceEndpointsResponse
   */
  async listServiceEndpoints(workspaceId: string, request: $_model.ListServiceEndpointsRequest): Promise<$_model.ListServiceEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceEndpointsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the reference relationships of a skill.
   * 
   * @remarks
   * Queries the reference relationships of a specified skill to verify its usage before modifying or cleaning up skill assets.
   * 
   * @param request - ListSkillReferencesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSkillReferencesResponse
   */
  async listSkillReferencesWithOptions(workspaceId: string, skillName: string, request: $_model.ListSkillReferencesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSkillReferencesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNo)) {
      query["pageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.refType)) {
      query["refType"] = request.refType;
    }

    if (!$dara.isNull(request.selectorType)) {
      query["selectorType"] = request.selectorType;
    }

    if (!$dara.isNull(request.selectorValue)) {
      query["selectorValue"] = request.selectorValue;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSkillReferences",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/references`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSkillReferencesResponse>(await this.callApi(params, req, runtime), new $_model.ListSkillReferencesResponse({}));
  }

  /**
   * Queries the reference relationships of a skill.
   * 
   * @remarks
   * Queries the reference relationships of a specified skill to verify its usage before modifying or cleaning up skill assets.
   * 
   * @param request - ListSkillReferencesRequest
   * @returns ListSkillReferencesResponse
   */
  async listSkillReferences(workspaceId: string, skillName: string, request: $_model.ListSkillReferencesRequest): Promise<$_model.ListSkillReferencesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSkillReferencesWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Performs a paged query for skills in a specified workspace and returns the basic information, version statuses, and paging information of the skills.
   * 
   * @remarks
   * Performs a paged query for skills in a specified workspace and returns the basic information, version statuses, and paging information of the skills.
   * 
   * @param request - ListSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSkillsResponse
   */
  async listSkillsWithOptions(workspaceId: string, request: $_model.ListSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSkillsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.owner)) {
      query["owner"] = request.owner;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["pageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.scope)) {
      query["scope"] = request.scope;
    }

    if (!$dara.isNull(request.search)) {
      query["search"] = request.search;
    }

    if (!$dara.isNull(request.skillName)) {
      query["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSkills",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListSkillsResponse({}));
  }

  /**
   * Performs a paged query for skills in a specified workspace and returns the basic information, version statuses, and paging information of the skills.
   * 
   * @remarks
   * Performs a paged query for skills in a specified workspace and returns the basic information, version statuses, and paging information of the skills.
   * 
   * @param request - ListSkillsRequest
   * @returns ListSkillsResponse
   */
  async listSkills(workspaceId: string, request: $_model.ListSkillsRequest): Promise<$_model.ListSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSkillsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paging query for teams in a specified workspace. You can use nameLike to filter teams by fuzzy matching the team name, maxResults to specify the maximum number of records per page, and nextToken to retrieve the next page. If maxResults is not specified, the server returns 10 records by default. The member information in the list includes only the member identity, name, and team role.
   * 
   * @remarks
   * Performs a paging query for teams in a specified workspace.
   * 
   * @param request - ListTeamsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTeamsResponse
   */
  async listTeamsWithOptions(workspaceId: string, request: $_model.ListTeamsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTeamsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTeams",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/teams`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTeamsResponse>(await this.callApi(params, req, runtime), new $_model.ListTeamsResponse({}));
  }

  /**
   * Performs a paging query for teams in a specified workspace. You can use nameLike to filter teams by fuzzy matching the team name, maxResults to specify the maximum number of records per page, and nextToken to retrieve the next page. If maxResults is not specified, the server returns 10 records by default. The member information in the list includes only the member identity, name, and team role.
   * 
   * @remarks
   * Performs a paging query for teams in a specified workspace.
   * 
   * @param request - ListTeamsRequest
   * @returns ListTeamsResponse
   */
  async listTeams(workspaceId: string, request: $_model.ListTeamsRequest): Promise<$_model.ListTeamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTeamsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paging query for users in a specified workspace. You can use nameLike to filter users by fuzzy matching the username, maxResults to specify the maximum number of records per page, and nextToken to retrieve the next page. If maxResults is not specified, the server returns 10 records by default.
   * 
   * @remarks
   * Queries the application user directory in a workspace for viewing users and selecting team members.
   * 
   * @param request - ListUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(workspaceId: string, request: $_model.ListUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.email)) {
      query["email"] = request.email;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Performs a paging query for users in a specified workspace. You can use nameLike to filter users by fuzzy matching the username, maxResults to specify the maximum number of records per page, and nextToken to retrieve the next page. If maxResults is not specified, the server returns 10 records by default.
   * 
   * @remarks
   * Queries the application user directory in a workspace for viewing users and selecting team members.
   * 
   * @param request - ListUsersRequest
   * @returns ListUsersResponse
   */
  async listUsers(workspaceId: string, request: $_model.ListUsersRequest): Promise<$_model.ListUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUsersWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Lists the agents in the current workspace that have running versions using the instance. Each agent is returned only once.
   * 
   * @remarks
   * Collects statistics based on running versions, deduplicates by agentId, stably sorts, and then paginates the results. The current role, complete set, and pagination cursor correspond to the same snapshot.
   * 
   * @param request - ListWorkspaceCrossAccountAcrConfigAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspaceCrossAccountAcrConfigAgentsResponse
   */
  async listWorkspaceCrossAccountAcrConfigAgentsWithOptions(workspaceId: string, instanceId: string, request: $_model.ListWorkspaceCrossAccountAcrConfigAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspaceCrossAccountAcrConfigAgentsResponse> {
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
      action: "ListWorkspaceCrossAccountAcrConfigAgents",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/cross-account-acr-configs/${$dara.URL.percentEncode(instanceId)}/agents`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspaceCrossAccountAcrConfigAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspaceCrossAccountAcrConfigAgentsResponse({}));
  }

  /**
   * Lists the agents in the current workspace that have running versions using the instance. Each agent is returned only once.
   * 
   * @remarks
   * Collects statistics based on running versions, deduplicates by agentId, stably sorts, and then paginates the results. The current role, complete set, and pagination cursor correspond to the same snapshot.
   * 
   * @param request - ListWorkspaceCrossAccountAcrConfigAgentsRequest
   * @returns ListWorkspaceCrossAccountAcrConfigAgentsResponse
   */
  async listWorkspaceCrossAccountAcrConfigAgents(workspaceId: string, instanceId: string, request: $_model.ListWorkspaceCrossAccountAcrConfigAgentsRequest): Promise<$_model.ListWorkspaceCrossAccountAcrConfigAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspaceCrossAccountAcrConfigAgentsWithOptions(workspaceId, instanceId, request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the cross-account ACR Enterprise instances and their pull roles configured in the current workspace with paging.
   * 
   * @remarks
   * Searches the current workspace by instance name, ID, or role ARN, filters all matching items, and then paginates the results.
   * 
   * @param request - ListWorkspaceCrossAccountAcrConfigsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspaceCrossAccountAcrConfigsResponse
   */
  async listWorkspaceCrossAccountAcrConfigsWithOptions(workspaceId: string, request: $_model.ListWorkspaceCrossAccountAcrConfigsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspaceCrossAccountAcrConfigsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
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
      action: "ListWorkspaceCrossAccountAcrConfigs",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/cross-account-acr-configs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspaceCrossAccountAcrConfigsResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspaceCrossAccountAcrConfigsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the cross-account ACR Enterprise instances and their pull roles configured in the current workspace with paging.
   * 
   * @remarks
   * Searches the current workspace by instance name, ID, or role ARN, filters all matching items, and then paginates the results.
   * 
   * @param request - ListWorkspaceCrossAccountAcrConfigsRequest
   * @returns ListWorkspaceCrossAccountAcrConfigsResponse
   */
  async listWorkspaceCrossAccountAcrConfigs(workspaceId: string, request: $_model.ListWorkspaceCrossAccountAcrConfigsRequest): Promise<$_model.ListWorkspaceCrossAccountAcrConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspaceCrossAccountAcrConfigsWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Performs a paged query on workspaces under the current tenant with paging support. By default, the list does not return soft-deleted records whose status is Deleted. The server performs stable sorting on the results by creation order.
   * 
   * @remarks
   * Performs a paged query on workspaces accessible to the current account. This paging mechanism is used for selecting a workspace or viewing a workspace overview.
   * - Use `nameLike` to filter workspaces by name using fuzzy match.
   * - Use the `maxResults` Settings to specify the number of entries per page. If this parameter is omitted or set to `0`, the default value is 20.
   * - Use `nextToken` to query the next page, or use `skip` to skip a specified number of workspaces.
   * The list is sorted by creation order. By default, deleted (`Deleted`) workspaces are not returned.
   * 
   * @param request - ListWorkspacesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspacesResponse
   */
  async listWorkspacesWithOptions(request: $_model.ListWorkspacesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspacesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.skip)) {
      query["skip"] = request.skip;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaces",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspacesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspacesResponse({}));
  }

  /**
   * Performs a paged query on workspaces under the current tenant with paging support. By default, the list does not return soft-deleted records whose status is Deleted. The server performs stable sorting on the results by creation order.
   * 
   * @remarks
   * Performs a paged query on workspaces accessible to the current account. This paging mechanism is used for selecting a workspace or viewing a workspace overview.
   * - Use `nameLike` to filter workspaces by name using fuzzy match.
   * - Use the `maxResults` Settings to specify the number of entries per page. If this parameter is omitted or set to `0`, the default value is 20.
   * - Use `nextToken` to query the next page, or use `skip` to skip a specified number of workspaces.
   * The list is sorted by creation order. By default, deleted (`Deleted`) workspaces are not returned.
   * 
   * @param request - ListWorkspacesRequest
   * @returns ListWorkspacesResponse
   */
  async listWorkspaces(request: $_model.ListWorkspacesRequest): Promise<$_model.ListWorkspacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspacesWithOptions(request, headers, runtime);
  }

  /**
   * Takes the online version of a specified skill offline so that it is no longer used as the online version.
   * 
   * @remarks
   * Takes the online version of a specified skill offline so that it is no longer used as the online version.
   * 
   * @param tmpReq - OfflineSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineSkillResponse
   */
  async offlineSkillWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.OfflineSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineSkillResponse> {
    tmpReq.validate();
    let request = new $_model.OfflineSkillShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineSkill",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/actions/offline`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineSkillResponse>(await this.callApi(params, req, runtime), new $_model.OfflineSkillResponse({}));
  }

  /**
   * Takes the online version of a specified skill offline so that it is no longer used as the online version.
   * 
   * @remarks
   * Takes the online version of a specified skill offline so that it is no longer used as the online version.
   * 
   * @param request - OfflineSkillRequest
   * @returns OfflineSkillResponse
   */
  async offlineSkill(workspaceId: string, skillName: string, request: $_model.OfflineSkillRequest): Promise<$_model.OfflineSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.offlineSkillWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Sets the specified skill version as the online version.
   * 
   * @remarks
   * Sets the specified skill version as the online version.
   * 
   * @param tmpReq - OnlineSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnlineSkillResponse
   */
  async onlineSkillWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.OnlineSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OnlineSkillResponse> {
    tmpReq.validate();
    let request = new $_model.OnlineSkillShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnlineSkill",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/actions/online`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnlineSkillResponse>(await this.callApi(params, req, runtime), new $_model.OnlineSkillResponse({}));
  }

  /**
   * Sets the specified skill version as the online version.
   * 
   * @remarks
   * Sets the specified skill version as the online version.
   * 
   * @param request - OnlineSkillRequest
   * @returns OnlineSkillResponse
   */
  async onlineSkill(workspaceId: string, skillName: string, request: $_model.OnlineSkillRequest): Promise<$_model.OnlineSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.onlineSkillWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Parses and checks one or more skill ZIP packages uploaded to OSS, and returns the names, versions, and conflict check results.
   * 
   * @remarks
   * Checks one or more skill ZIP packages uploaded to OSS for skill names, versions, and import conflicts.
   * After the check passes, call [UploadSkillViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadSkillViaOss) or [BatchUploadSkillsViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/BatchUploadSkillsViaOss) to import the skills into the workspace.
   * 
   * @param tmpReq - PrecheckSkillUploadViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PrecheckSkillUploadViaOssResponse
   */
  async precheckSkillUploadViaOssWithOptions(workspaceId: string, tmpReq: $_model.PrecheckSkillUploadViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PrecheckSkillUploadViaOssResponse> {
    tmpReq.validate();
    let request = new $_model.PrecheckSkillUploadViaOssShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PrecheckSkillUploadViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skill-actions/precheck-upload-via-oss`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PrecheckSkillUploadViaOssResponse>(await this.callApi(params, req, runtime), new $_model.PrecheckSkillUploadViaOssResponse({}));
  }

  /**
   * Parses and checks one or more skill ZIP packages uploaded to OSS, and returns the names, versions, and conflict check results.
   * 
   * @remarks
   * Checks one or more skill ZIP packages uploaded to OSS for skill names, versions, and import conflicts.
   * After the check passes, call [UploadSkillViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/UploadSkillViaOss) or [BatchUploadSkillsViaOss](https://api.aliyun.com/document/AgentCore/2026-08-04/BatchUploadSkillsViaOss) to import the skills into the workspace.
   * 
   * @param request - PrecheckSkillUploadViaOssRequest
   * @returns PrecheckSkillUploadViaOssResponse
   */
  async precheckSkillUploadViaOss(workspaceId: string, request: $_model.PrecheckSkillUploadViaOssRequest): Promise<$_model.PrecheckSkillUploadViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.precheckSkillUploadViaOssWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Prepares the SCIM receiving configuration and returns the provisioning URL and credential summary. Issues a token if no available credentials exist and returns the plaintext only in the current response, without automatically enabling AgentCore user synchronization.
   * 
   * @remarks
   * Prepares the receiving endpoint and access token for integrating an enterprise identity system with SCIM user synchronization. The enterprise identity system uses this information to provision users to the shared user pool of AgentCore.
   * SCIM is a user provisioning protocol. The enterprise identity system sends users to the receiving endpoint first, and then AgentCore synchronizes the users from the user pool to the workspace.
   * ### Before you begin
   * A `CustomSSO` binding has been created by calling [CreateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProvider), and the shared user pool is ready. SCIM integration can be performed independently of the SAML logon configuration.
   * ### What this operation prepares
   * This operation enables the SCIM receiving endpoint and returns the receiving URL and credential summary:
   * | Current credential status | Return result |
   * | --- | --- |
   * | Valid credentials that are not expired and have the status of `Enabled` exist | Reuses the existing credentials. The `token` field returns an empty string `""`. Use the previously saved token. |
   * | No available credentials exist | Creates a new credential. The `token` field returns the plaintext of the new token, which is returned only in the current response. |
   * The plaintext of an existing token cannot be queried again. If the token is lost, you can create a new token by calling [CreateIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSCIMCredential). A single user pool can retain a maximum of two credentials. If the limit is reached, you must delete unused credentials first.
   * ### What to do next
   * **Step 1:** Configure the returned receiving URL and valid token in the SCIM user provisioning settings of the enterprise identity system.
   * **Step 2:** Complete the connection test and user assignment in the enterprise identity system.
   * **Step 3:** Enable AgentCore user synchronization by calling [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM), and then query the synchronization results by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param request - PrepareIdentityProviderSCIMRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PrepareIdentityProviderSCIMResponse
   */
  async prepareIdentityProviderSCIMWithOptions(workspaceId: string, request: $_model.PrepareIdentityProviderSCIMRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PrepareIdentityProviderSCIMResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "PrepareIdentityProviderSCIM",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning/prepare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PrepareIdentityProviderSCIMResponse>(await this.callApi(params, req, runtime), new $_model.PrepareIdentityProviderSCIMResponse({}));
  }

  /**
   * Prepares the SCIM receiving configuration and returns the provisioning URL and credential summary. Issues a token if no available credentials exist and returns the plaintext only in the current response, without automatically enabling AgentCore user synchronization.
   * 
   * @remarks
   * Prepares the receiving endpoint and access token for integrating an enterprise identity system with SCIM user synchronization. The enterprise identity system uses this information to provision users to the shared user pool of AgentCore.
   * SCIM is a user provisioning protocol. The enterprise identity system sends users to the receiving endpoint first, and then AgentCore synchronizes the users from the user pool to the workspace.
   * ### Before you begin
   * A `CustomSSO` binding has been created by calling [CreateIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProvider), and the shared user pool is ready. SCIM integration can be performed independently of the SAML logon configuration.
   * ### What this operation prepares
   * This operation enables the SCIM receiving endpoint and returns the receiving URL and credential summary:
   * | Current credential status | Return result |
   * | --- | --- |
   * | Valid credentials that are not expired and have the status of `Enabled` exist | Reuses the existing credentials. The `token` field returns an empty string `""`. Use the previously saved token. |
   * | No available credentials exist | Creates a new credential. The `token` field returns the plaintext of the new token, which is returned only in the current response. |
   * The plaintext of an existing token cannot be queried again. If the token is lost, you can create a new token by calling [CreateIdentityProviderSCIMCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSCIMCredential). A single user pool can retain a maximum of two credentials. If the limit is reached, you must delete unused credentials first.
   * ### What to do next
   * **Step 1:** Configure the returned receiving URL and valid token in the SCIM user provisioning settings of the enterprise identity system.
   * **Step 2:** Complete the connection test and user assignment in the enterprise identity system.
   * **Step 3:** Enable AgentCore user synchronization by calling [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM), and then query the synchronization results by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param request - PrepareIdentityProviderSCIMRequest
   * @returns PrepareIdentityProviderSCIMResponse
   */
  async prepareIdentityProviderSCIM(workspaceId: string, request: $_model.PrepareIdentityProviderSCIMRequest): Promise<$_model.PrepareIdentityProviderSCIMResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.prepareIdentityProviderSCIMWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Validates an MCP origin server.
   * 
   * @remarks
   * Validates a single direct-connect MCP or HTTP origin server before creating an MCP. This operation does not require an MCP resource ID, create resources, or persist probe results. For direct connections, the protocol, transport method, and version are not provided. The server discovers them automatically, prioritizing the modern protocol and falling back to the legacy protocol only if the modern one is unsupported. The returned backend protocol and transport method can be used for creation configurations and do not limit the protocol conversion compatibility of the gateway. If the direct connection protocol check passes but no capabilities are declared, the status is still SUCCESS. For HTTP, the operation validates the complete OpenAPI definition and origin server authentication configuration. It also sends a HEAD request without business parameters or origin server credentials to the configured address to check connectivity. It does not select or execute business APIs defined in the specification, nor does it verify whether the credentials are accepted by the origin server. It only accepts origin server configurations supported by the creation API, does not accept validation-specific headers, and does not execute tools/call. A success response from the API only indicates that the validation request has been processed. The actual origin server result is indicated by data.status.
   * 
   * @param tmpReq - ProbeMcpOriginRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ProbeMcpOriginResponse
   */
  async probeMcpOriginWithOptions(workspaceId: string, tmpReq: $_model.ProbeMcpOriginRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ProbeMcpOriginResponse> {
    tmpReq.validate();
    let request = new $_model.ProbeMcpOriginShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ProbeMcpOrigin",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-origin-probes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ProbeMcpOriginResponse>(await this.callApi(params, req, runtime), new $_model.ProbeMcpOriginResponse({}));
  }

  /**
   * Validates an MCP origin server.
   * 
   * @remarks
   * Validates a single direct-connect MCP or HTTP origin server before creating an MCP. This operation does not require an MCP resource ID, create resources, or persist probe results. For direct connections, the protocol, transport method, and version are not provided. The server discovers them automatically, prioritizing the modern protocol and falling back to the legacy protocol only if the modern one is unsupported. The returned backend protocol and transport method can be used for creation configurations and do not limit the protocol conversion compatibility of the gateway. If the direct connection protocol check passes but no capabilities are declared, the status is still SUCCESS. For HTTP, the operation validates the complete OpenAPI definition and origin server authentication configuration. It also sends a HEAD request without business parameters or origin server credentials to the configured address to check connectivity. It does not select or execute business APIs defined in the specification, nor does it verify whether the credentials are accepted by the origin server. It only accepts origin server configurations supported by the creation API, does not accept validation-specific headers, and does not execute tools/call. A success response from the API only indicates that the validation request has been processed. The actual origin server result is indicated by data.status.
   * 
   * @param request - ProbeMcpOriginRequest
   * @returns ProbeMcpOriginResponse
   */
  async probeMcpOrigin(workspaceId: string, request: $_model.ProbeMcpOriginRequest): Promise<$_model.ProbeMcpOriginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.probeMcpOriginWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Processes protected original documents in a knowledge base.
   * 
   * @remarks
   * Dispatches protected processing based on saved original documents after key verification. The task runs asynchronously. Query the publishedResultAvailable field of the asset to confirm that the result is published.
   * 
   * @param request - ProcessProtectedOriginalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ProcessProtectedOriginalResponse
   */
  async processProtectedOriginalWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.ProcessProtectedOriginalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ProcessProtectedOriginalResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ProcessProtectedOriginal",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/process`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ProcessProtectedOriginalResponse>(await this.callApi(params, req, runtime), new $_model.ProcessProtectedOriginalResponse({}));
  }

  /**
   * Processes protected original documents in a knowledge base.
   * 
   * @remarks
   * Dispatches protected processing based on saved original documents after key verification. The task runs asynchronously. Query the publishedResultAvailable field of the asset to confirm that the result is published.
   * 
   * @param request - ProcessProtectedOriginalRequest
   * @returns ProcessProtectedOriginalResponse
   */
  async processProtectedOriginal(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.ProcessProtectedOriginalRequest): Promise<$_model.ProcessProtectedOriginalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.processProtectedOriginalWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Publishes a specified skill version and sets its status to published.
   * 
   * @remarks
   * Publishes a specified skill version and sets its status to published.
   * 
   * @param tmpReq - PublishSkillVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishSkillVersionResponse
   */
  async publishSkillVersionWithOptions(workspaceId: string, skillName: string, skillVersion: string, tmpReq: $_model.PublishSkillVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PublishSkillVersionResponse> {
    tmpReq.validate();
    let request = new $_model.PublishSkillVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishSkillVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}/actions/publish`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishSkillVersionResponse>(await this.callApi(params, req, runtime), new $_model.PublishSkillVersionResponse({}));
  }

  /**
   * Publishes a specified skill version and sets its status to published.
   * 
   * @remarks
   * Publishes a specified skill version and sets its status to published.
   * 
   * @param request - PublishSkillVersionRequest
   * @returns PublishSkillVersionResponse
   */
  async publishSkillVersion(workspaceId: string, skillName: string, skillVersion: string, request: $_model.PublishSkillVersionRequest): Promise<$_model.PublishSkillVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.publishSkillVersionWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Submits a single sandbox image rebuild for a specified managed agent. Existing sessions may be interrupted. An HTTP 200 response only indicates that the request is accepted. Use the returned operationId to call GetSandboxRebuildOperation to query the overall result. Only a SUCCEEDED status indicates that the rebuild is complete. Do not automatically resubmit the rebuild if the query times out, returns UNKNOWN, or the result is unclear.
   * 
   * @remarks
   * Submits a single sandbox image rebuild for a specified managed agent. Existing sessions may be interrupted. An HTTP 200 response only indicates that the request is accepted. You must use the returned operationId to call GetSandboxRebuildOperation. Only an overall SUCCEEDED status indicates completion. Do not automatically resubmit the request if the query times out, returns UNKNOWN, or the result is unclear. You can specify the endpoint runtime version by using serviceEndpointId. If this parameter is omitted, the default latest runtime identity is used.
   * 
   * @param request - RebuildSandboxRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RebuildSandboxResponse
   */
  async rebuildSandboxWithOptions(workspaceId: string, agentId: string, sandboxId: string, request: $_model.RebuildSandboxRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RebuildSandboxResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RebuildSandbox",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}/sandboxes/${$dara.URL.percentEncode(sandboxId)}/rebuild`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RebuildSandboxResponse>(await this.callApi(params, req, runtime), new $_model.RebuildSandboxResponse({}));
  }

  /**
   * Submits a single sandbox image rebuild for a specified managed agent. Existing sessions may be interrupted. An HTTP 200 response only indicates that the request is accepted. Use the returned operationId to call GetSandboxRebuildOperation to query the overall result. Only a SUCCEEDED status indicates that the rebuild is complete. Do not automatically resubmit the rebuild if the query times out, returns UNKNOWN, or the result is unclear.
   * 
   * @remarks
   * Submits a single sandbox image rebuild for a specified managed agent. Existing sessions may be interrupted. An HTTP 200 response only indicates that the request is accepted. You must use the returned operationId to call GetSandboxRebuildOperation. Only an overall SUCCEEDED status indicates completion. Do not automatically resubmit the request if the query times out, returns UNKNOWN, or the result is unclear. You can specify the endpoint runtime version by using serviceEndpointId. If this parameter is omitted, the default latest runtime identity is used.
   * 
   * @param request - RebuildSandboxRequest
   * @returns RebuildSandboxResponse
   */
  async rebuildSandbox(workspaceId: string, agentId: string, sandboxId: string, request: $_model.RebuildSandboxRequest): Promise<$_model.RebuildSandboxResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rebuildSandboxWithOptions(workspaceId, agentId, sandboxId, request, headers, runtime);
  }

  /**
   * Reverts a specified skill version to an editable draft for further modification.
   * 
   * @remarks
   * Reverts a specified skill version to an editable draft for further modification.
   * 
   * @param tmpReq - RedraftSkillVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RedraftSkillVersionResponse
   */
  async redraftSkillVersionWithOptions(workspaceId: string, skillName: string, skillVersion: string, tmpReq: $_model.RedraftSkillVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RedraftSkillVersionResponse> {
    tmpReq.validate();
    let request = new $_model.RedraftSkillVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RedraftSkillVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}/actions/redraft`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RedraftSkillVersionResponse>(await this.callApi(params, req, runtime), new $_model.RedraftSkillVersionResponse({}));
  }

  /**
   * Reverts a specified skill version to an editable draft for further modification.
   * 
   * @remarks
   * Reverts a specified skill version to an editable draft for further modification.
   * 
   * @param request - RedraftSkillVersionRequest
   * @returns RedraftSkillVersionResponse
   */
  async redraftSkillVersion(workspaceId: string, skillName: string, skillVersion: string, request: $_model.RedraftSkillVersionRequest): Promise<$_model.RedraftSkillVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.redraftSkillVersionWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Refreshes the file space usage of an agent.
   * 
   * @remarks
   * Returns HTTP 202 and a refresh ID. Use the capacity query API to retrieve the refresh results.
   * 
   * @param request - RefreshAgentFileUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshAgentFileUsageResponse
   */
  async refreshAgentFileUsageWithOptions(workspaceId: string, agentId: string, request: $_model.RefreshAgentFileUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshAgentFileUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceEndpointId)) {
      query["serviceEndpointId"] = request.serviceEndpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshAgentFileUsage",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/file-space/usage/refresh`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RefreshAgentFileUsageResponse>(await this.callApi(params, req, runtime), new $_model.RefreshAgentFileUsageResponse({}));
  }

  /**
   * Refreshes the file space usage of an agent.
   * 
   * @remarks
   * Returns HTTP 202 and a refresh ID. Use the capacity query API to retrieve the refresh results.
   * 
   * @param request - RefreshAgentFileUsageRequest
   * @returns RefreshAgentFileUsageResponse
   */
  async refreshAgentFileUsage(workspaceId: string, agentId: string, request: $_model.RefreshAgentFileUsageRequest): Promise<$_model.RefreshAgentFileUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshAgentFileUsageWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Resets the logon password of a specified user. Specify the user by using agentCoreUserId or username. At least one of the two parameters is required. This operation only supports users who use local password authentication in the workspace. If the password parameter is not specified, the server generates a random password and returns it in the response.
   * 
   * @remarks
   * Resets the logon password of a specified user.
   * 
   * @param tmpReq - ResetUserPasswordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetUserPasswordResponse
   */
  async resetUserPasswordWithOptions(workspaceId: string, tmpReq: $_model.ResetUserPasswordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetUserPasswordResponse> {
    tmpReq.validate();
    let request = new $_model.ResetUserPasswordShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetUserPassword",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users/actions/reset-password`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetUserPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetUserPasswordResponse({}));
  }

  /**
   * Resets the logon password of a specified user. Specify the user by using agentCoreUserId or username. At least one of the two parameters is required. This operation only supports users who use local password authentication in the workspace. If the password parameter is not specified, the server generates a random password and returns it in the response.
   * 
   * @remarks
   * Resets the logon password of a specified user.
   * 
   * @param request - ResetUserPasswordRequest
   * @returns ResetUserPasswordResponse
   */
  async resetUserPassword(workspaceId: string, request: $_model.ResetUserPasswordRequest): Promise<$_model.ResetUserPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetUserPasswordWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Resubmits the creation request for an ACR image cache in a specified workspace.
   * 
   * @remarks
   * Resubmits the creation request for an existing image cache to recreate caches that have not been successfully created.
   * ### Scope
   * Pass regionId, workspaceId, and clientToken as query parameters, and use imageId to locate the cache. This operation targets ACR-sourced caches and revalidates the source repository authorization before submission.
   * ### Query retry results
   * A successful response indicates that a retry acceptance snapshot is returned, which does not mean the creation is complete. Query through [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache). READY indicates that the cache is ready. If the status is FAILED, check error.
   * Currently, clientToken is only validated to ensure it is not empty. It does not provide deduplication based on this identifier or guarantee the restoration of the original acceptance result.
   * 
   * @param tmpReq - RetryImageCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryImageCacheResponse
   */
  async retryImageCacheWithOptions(imageId: string, tmpReq: $_model.RetryImageCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryImageCacheResponse> {
    tmpReq.validate();
    let request = new $_model.RetryImageCacheShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryImageCache",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/image-caches/${$dara.URL.percentEncode(imageId)}/retry`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryImageCacheResponse>(await this.callApi(params, req, runtime), new $_model.RetryImageCacheResponse({}));
  }

  /**
   * Resubmits the creation request for an ACR image cache in a specified workspace.
   * 
   * @remarks
   * Resubmits the creation request for an existing image cache to recreate caches that have not been successfully created.
   * ### Scope
   * Pass regionId, workspaceId, and clientToken as query parameters, and use imageId to locate the cache. This operation targets ACR-sourced caches and revalidates the source repository authorization before submission.
   * ### Query retry results
   * A successful response indicates that a retry acceptance snapshot is returned, which does not mean the creation is complete. Query through [GetImageCache](https://api.aliyun.com/document/AgentCore/2026-08-04/GetImageCache). READY indicates that the cache is ready. If the status is FAILED, check error.
   * Currently, clientToken is only validated to ensure it is not empty. It does not provide deduplication based on this identifier or guarantee the restoration of the original acceptance result.
   * 
   * @param request - RetryImageCacheRequest
   * @returns RetryImageCacheResponse
   */
  async retryImageCache(imageId: string, request: $_model.RetryImageCacheRequest): Promise<$_model.RetryImageCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryImageCacheWithOptions(imageId, request, headers, runtime);
  }

  /**
   * Retries a failed memory task by reusing the original task ID, input, and extraction configuration. Only tasks in the FAILED state can be retried. After the retry, you can query the progress by calling GetMemoryTask.
   * 
   * @remarks
   * Only tasks in the FAILED state can be retried. In most cases, the original task ID is reused. If the previous failure was caused by an unavailable customer key, retrying after restoring authorization retains the failure record and returns a new task ID. Use the returned taskId to call GetMemoryTask and query the progress.
   * 
   * @param request - RetryMemoryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryMemoryTaskResponse
   */
  async retryMemoryTaskWithOptions(workspaceId: string, memoryStoreName: string, taskId: string, request: $_model.RetryMemoryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryMemoryTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryMemoryTask",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-tasks/${$dara.URL.percentEncode(taskId)}/actions/retry`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryMemoryTaskResponse>(await this.callApi(params, req, runtime), new $_model.RetryMemoryTaskResponse({}));
  }

  /**
   * Retries a failed memory task by reusing the original task ID, input, and extraction configuration. Only tasks in the FAILED state can be retried. After the retry, you can query the progress by calling GetMemoryTask.
   * 
   * @remarks
   * Only tasks in the FAILED state can be retried. In most cases, the original task ID is reused. If the previous failure was caused by an unavailable customer key, retrying after restoring authorization retains the failure record and returns a new task ID. Use the returned taskId to call GetMemoryTask and query the progress.
   * 
   * @param request - RetryMemoryTaskRequest
   * @returns RetryMemoryTaskResponse
   */
  async retryMemoryTask(workspaceId: string, memoryStoreName: string, taskId: string, request: $_model.RetryMemoryTaskRequest): Promise<$_model.RetryMemoryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryMemoryTaskWithOptions(workspaceId, memoryStoreName, taskId, request, headers, runtime);
  }

  /**
   * Invalidates the specified memory while retaining its content. After revocation, the memory no longer participates in retrieval as a valid memory. You can query it by setting valid=false in ListMemories. Repeated revocations return a success response.
   * 
   * @remarks
   * Invalidates the specified memory while retaining its content. After revocation, the memory no longer participates in retrieval as a valid memory. You can query it by setting valid=false in ListMemories. Repeated revocations return a success response.
   * 
   * @param request - RevokeMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeMemoryResponse
   */
  async revokeMemoryWithOptions(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.RevokeMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeMemoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeMemory",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories/${$dara.URL.percentEncode(memoryId)}/actions/revoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeMemoryResponse>(await this.callApi(params, req, runtime), new $_model.RevokeMemoryResponse({}));
  }

  /**
   * Invalidates the specified memory while retaining its content. After revocation, the memory no longer participates in retrieval as a valid memory. You can query it by setting valid=false in ListMemories. Repeated revocations return a success response.
   * 
   * @remarks
   * Invalidates the specified memory while retaining its content. After revocation, the memory no longer participates in retrieval as a valid memory. You can query it by setting valid=false in ListMemories. Repeated revocations return a success response.
   * 
   * @param request - RevokeMemoryRequest
   * @returns RevokeMemoryResponse
   */
  async revokeMemory(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.RevokeMemoryRequest): Promise<$_model.RevokeMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revokeMemoryWithOptions(workspaceId, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Executes keyword, vector, or hybrid search on published and authorized results in a specified knowledge base. Search parameters take effect in the following order: the current request, the knowledge base search configuration, and system default values. Metadata filtering uses a JSON expression tree and does not accept OTS DSL or tenant fields. The actual number of results may be less than the topK value after filtering and permission verification. Phase I search provides eventual consistency. Newly published results can be searched after index synchronization. Reading candidates still verifies the current publish pointer and permissions.
   * 
   * @remarks
   * Executes keyword, vector, or hybrid search on published and authorized results in a specified knowledge base. Search parameters take effect in the following order: the current request, the knowledge base search configuration, and system default values. Metadata filtering uses a JSON expression tree and does not accept OTS DSL or tenant fields. The actual number of results may be less than the topK value after filtering and permission verification. Phase I search provides eventual consistency. Newly published results can be searched after index synchronization. Reading candidates still verifies the current publish pointer and permissions.
   * 
   * @param tmpReq - SearchKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchKnowledgeBaseResponse
   */
  async searchKnowledgeBaseWithOptions(workspaceId: string, knowledgeBaseId: string, tmpReq: $_model.SearchKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchKnowledgeBaseResponse> {
    tmpReq.validate();
    let request = new $_model.SearchKnowledgeBaseShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchKnowledgeBase",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/search`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.SearchKnowledgeBaseResponse({}));
  }

  /**
   * Executes keyword, vector, or hybrid search on published and authorized results in a specified knowledge base. Search parameters take effect in the following order: the current request, the knowledge base search configuration, and system default values. Metadata filtering uses a JSON expression tree and does not accept OTS DSL or tenant fields. The actual number of results may be less than the topK value after filtering and permission verification. Phase I search provides eventual consistency. Newly published results can be searched after index synchronization. Reading candidates still verifies the current publish pointer and permissions.
   * 
   * @remarks
   * Executes keyword, vector, or hybrid search on published and authorized results in a specified knowledge base. Search parameters take effect in the following order: the current request, the knowledge base search configuration, and system default values. Metadata filtering uses a JSON expression tree and does not accept OTS DSL or tenant fields. The actual number of results may be less than the topK value after filtering and permission verification. Phase I search provides eventual consistency. Newly published results can be searched after index synchronization. Reading candidates still verifies the current publish pointer and permissions.
   * 
   * @param request - SearchKnowledgeBaseRequest
   * @returns SearchKnowledgeBaseResponse
   */
  async searchKnowledgeBase(workspaceId: string, knowledgeBaseId: string, request: $_model.SearchKnowledgeBaseRequest): Promise<$_model.SearchKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchKnowledgeBaseWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Retrieves relevant memories based on the query text. Supports filtering by association scope, type, and metadata, and sets result thresholds through similarity and relevance scores. If topK is omitted or set to 0, the default value 10 is used, with a maximum of 200.
   * 
   * @remarks
   * Retrieves relevant memories semantically from a long-term memory store (MemoryStore) for an agent to obtain information required for subsequent tasks.
   * 
   * @param tmpReq - SearchMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchMemoriesResponse
   */
  async searchMemoriesWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.SearchMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchMemoriesResponse> {
    tmpReq.validate();
    let request = new $_model.SearchMemoriesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchMemories",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories/search`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.SearchMemoriesResponse({}));
  }

  /**
   * Retrieves relevant memories based on the query text. Supports filtering by association scope, type, and metadata, and sets result thresholds through similarity and relevance scores. If topK is omitted or set to 0, the default value 10 is used, with a maximum of 200.
   * 
   * @remarks
   * Retrieves relevant memories semantically from a long-term memory store (MemoryStore) for an agent to obtain information required for subsequent tasks.
   * 
   * @param request - SearchMemoriesRequest
   * @returns SearchMemoriesResponse
   */
  async searchMemories(workspaceId: string, memoryStoreName: string, request: $_model.SearchMemoriesRequest): Promise<$_model.SearchMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchMemoriesWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Submits a specified draft version of an AgentSpec for review. If no release pipeline is configured, the version is directly published online.
   * 
   * @remarks
   * Submits a specified draft version of an agent template for review.
   * If no release pipeline is configured, the version is directly published online.
   * 
   * @param tmpReq - SubmitAgentSpecVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAgentSpecVersionResponse
   */
  async submitAgentSpecVersionWithOptions(workspaceId: string, agentSpecName: string, agentSpecVersion: string, tmpReq: $_model.SubmitAgentSpecVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAgentSpecVersionResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitAgentSpecVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAgentSpecVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}/versions/${$dara.URL.percentEncode(agentSpecVersion)}/actions/submit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAgentSpecVersionResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAgentSpecVersionResponse({}));
  }

  /**
   * Submits a specified draft version of an AgentSpec for review. If no release pipeline is configured, the version is directly published online.
   * 
   * @remarks
   * Submits a specified draft version of an agent template for review.
   * If no release pipeline is configured, the version is directly published online.
   * 
   * @param request - SubmitAgentSpecVersionRequest
   * @returns SubmitAgentSpecVersionResponse
   */
  async submitAgentSpecVersion(workspaceId: string, agentSpecName: string, agentSpecVersion: string, request: $_model.SubmitAgentSpecVersionRequest): Promise<$_model.SubmitAgentSpecVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitAgentSpecVersionWithOptions(workspaceId, agentSpecName, agentSpecVersion, request, headers, runtime);
  }

  /**
   * Submits a specified draft version of a skill for review.
   * 
   * @remarks
   * Submits a specified draft version of a skill for review.
   * 
   * @param tmpReq - SubmitSkillVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSkillVersionResponse
   */
  async submitSkillVersionWithOptions(workspaceId: string, skillName: string, skillVersion: string, tmpReq: $_model.SubmitSkillVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSkillVersionResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitSkillVersionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSkillVersion",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/versions/${$dara.URL.percentEncode(skillVersion)}/actions/submit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSkillVersionResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSkillVersionResponse({}));
  }

  /**
   * Submits a specified draft version of a skill for review.
   * 
   * @remarks
   * Submits a specified draft version of a skill for review.
   * 
   * @param request - SubmitSkillVersionRequest
   * @returns SubmitSkillVersionResponse
   */
  async submitSkillVersion(workspaceId: string, skillName: string, skillVersion: string, request: $_model.SubmitSkillVersionRequest): Promise<$_model.SubmitSkillVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitSkillVersionWithOptions(workspaceId, skillName, skillVersion, request, headers, runtime);
  }

  /**
   * Updates an access application.
   * 
   * @remarks
   * Modifies the configuration of an access application in a workspace to adjust application integration and identity source settings.
   * 
   * @param tmpReq - UpdateAccessApplicationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAccessApplicationResponse
   */
  async updateAccessApplicationWithOptions(workspaceId: string, applicationId: string, tmpReq: $_model.UpdateAccessApplicationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAccessApplicationResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAccessApplicationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAccessApplication",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/access-applications/${$dara.URL.percentEncode(applicationId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAccessApplicationResponse({}));
  }

  /**
   * Updates an access application.
   * 
   * @remarks
   * Modifies the configuration of an access application in a workspace to adjust application integration and identity source settings.
   * 
   * @param request - UpdateAccessApplicationRequest
   * @returns UpdateAccessApplicationResponse
   */
  async updateAccessApplication(workspaceId: string, applicationId: string, request: $_model.UpdateAccessApplicationRequest): Promise<$_model.UpdateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAccessApplicationWithOptions(workspaceId, applicationId, request, headers, runtime);
  }

  /**
   * Updates the ServiceEndpoint, enablement status, or channel behavior configuration bound to an IM channel. At least one updatable field must be provided.
   * 
   * @remarks
   * Updates the ServiceEndpoint, enablement status, or channel behavior configuration bound to an IM channel.
   * At least one updatable field must be provided.
   * 
   * @param tmpReq - UpdateAgentIMChannelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentIMChannelResponse
   */
  async updateAgentIMChannelWithOptions(workspaceId: string, agentId: string, imChannelId: string, tmpReq: $_model.UpdateAgentIMChannelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentIMChannelResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAgentIMChannelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentIMChannel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels/${$dara.URL.percentEncode(imChannelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentIMChannelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentIMChannelResponse({}));
  }

  /**
   * Updates the ServiceEndpoint, enablement status, or channel behavior configuration bound to an IM channel. At least one updatable field must be provided.
   * 
   * @remarks
   * Updates the ServiceEndpoint, enablement status, or channel behavior configuration bound to an IM channel.
   * At least one updatable field must be provided.
   * 
   * @param request - UpdateAgentIMChannelRequest
   * @returns UpdateAgentIMChannelResponse
   */
  async updateAgentIMChannel(workspaceId: string, agentId: string, imChannelId: string, request: $_model.UpdateAgentIMChannelRequest): Promise<$_model.UpdateAgentIMChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentIMChannelWithOptions(workspaceId, agentId, imChannelId, request, headers, runtime);
  }

  /**
   * Updates all channel credentials for a specified IM channel. Secrets are not returned in the response.
   * 
   * @remarks
   * Replaces all access credentials for an IM channel to rotate keys or correct authentication configurations.
   * Submit complete new credentials. The response does not return secrets in plaintext.
   * 
   * @param tmpReq - UpdateAgentIMChannelCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentIMChannelCredentialResponse
   */
  async updateAgentIMChannelCredentialWithOptions(workspaceId: string, agentId: string, imChannelId: string, tmpReq: $_model.UpdateAgentIMChannelCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentIMChannelCredentialResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAgentIMChannelCredentialShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentIMChannelCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agents/${$dara.URL.percentEncode(agentId)}/im-channels/${$dara.URL.percentEncode(imChannelId)}/actions/update-credential`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentIMChannelCredentialResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentIMChannelCredentialResponse({}));
  }

  /**
   * Updates all channel credentials for a specified IM channel. Secrets are not returned in the response.
   * 
   * @remarks
   * Replaces all access credentials for an IM channel to rotate keys or correct authentication configurations.
   * Submit complete new credentials. The response does not return secrets in plaintext.
   * 
   * @param request - UpdateAgentIMChannelCredentialRequest
   * @returns UpdateAgentIMChannelCredentialResponse
   */
  async updateAgentIMChannelCredential(workspaceId: string, agentId: string, imChannelId: string, request: $_model.UpdateAgentIMChannelCredentialRequest): Promise<$_model.UpdateAgentIMChannelCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentIMChannelCredentialWithOptions(workspaceId, agentId, imChannelId, request, headers, runtime);
  }

  /**
   * Updates the business tags, version tags, and visibility scope of a specified AgentSpec. Fields not passed remain unchanged.
   * 
   * @remarks
   * Updates the business tags, version tags, and visibility scope of a specified agent template. Fields not passed remain unchanged.
   * 
   * @param tmpReq - UpdateAgentSpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentSpecResponse
   */
  async updateAgentSpecWithOptions(workspaceId: string, agentSpecName: string, tmpReq: $_model.UpdateAgentSpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentSpecResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAgentSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentSpec",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-specs/${$dara.URL.percentEncode(agentSpecName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentSpecResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentSpecResponse({}));
  }

  /**
   * Updates the business tags, version tags, and visibility scope of a specified AgentSpec. Fields not passed remain unchanged.
   * 
   * @remarks
   * Updates the business tags, version tags, and visibility scope of a specified agent template. Fields not passed remain unchanged.
   * 
   * @param request - UpdateAgentSpecRequest
   * @returns UpdateAgentSpecResponse
   */
  async updateAgentSpec(workspaceId: string, agentSpecName: string, request: $_model.UpdateAgentSpecRequest): Promise<$_model.UpdateAgentSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentSpecWithOptions(workspaceId, agentSpecName, request, headers, runtime);
  }

  /**
   * Updates the asset name, enabled status, metadata patch, or asset-level chunking configuration. At least one of these fields must be provided in the request. Metadata is incrementally merged, and chunkConfiguration triggers asynchronous rechunking. Changes that affect retrieval projections are published conditionally by the backend in a new generation. Before publication, previously published results remain readable if the asset is not disabled, not deleted, and authorization is still valid. Published results are not modified in place. Retries are not performed after processing failures in the current phase. For assets in the FAILED state, only the name or enabled field can be modified. Submitting metadata or chunkConfiguration returns InvalidAssetState.
   * 
   * @remarks
   * Updates the name, enabled status, tags, metadata, or chunking configuration of an asset. Modifying the chunking configuration triggers asynchronous reprocessing of the asset. Before new results are published, the original results of enabled assets remain retrievable. For assets in the FAILED state, only the name or enabled field can be modified.
   * 
   * @param tmpReq - UpdateAssetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAssetResponse
   */
  async updateAssetWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.UpdateAssetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAssetResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAssetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAsset",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAssetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAssetResponse({}));
  }

  /**
   * Updates the asset name, enabled status, metadata patch, or asset-level chunking configuration. At least one of these fields must be provided in the request. Metadata is incrementally merged, and chunkConfiguration triggers asynchronous rechunking. Changes that affect retrieval projections are published conditionally by the backend in a new generation. Before publication, previously published results remain readable if the asset is not disabled, not deleted, and authorization is still valid. Published results are not modified in place. Retries are not performed after processing failures in the current phase. For assets in the FAILED state, only the name or enabled field can be modified. Submitting metadata or chunkConfiguration returns InvalidAssetState.
   * 
   * @remarks
   * Updates the name, enabled status, tags, metadata, or chunking configuration of an asset. Modifying the chunking configuration triggers asynchronous reprocessing of the asset. Before new results are published, the original results of enabled assets remain retrievable. For assets in the FAILED state, only the name or enabled field can be modified.
   * 
   * @param request - UpdateAssetRequest
   * @returns UpdateAssetResponse
   */
  async updateAsset(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.UpdateAssetRequest): Promise<$_model.UpdateAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAssetWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Updates the content or enabled status of a chunk by its logical sequence number. The opaque chunkToken returned by the query must be passed back. When only the enabled status is modified, Magic synchronously writes to OTS after reading the current published result, verifying the token, and fixing the target at the beginning of the request. Enabling or disabling is allowed when a published result exists and is not deleted, including the PENDING, PROCESSING, and FAILED states, without waiting for FC. New results published during this period are not followed, rolled back, or appended to avoid version conflicts after writing. New results are not guaranteed to inherit concurrent enable or disable operations. Indexes are synchronized asynchronously, and retrieval may experience brief delays. Modifying the content is only allowed in the COMPLETED state. Target vectors are calculated asynchronously and the complete result is published. You can query the current status, lastError, and publishedResultAvailable of the document by calling GetAsset. Content editing with the same clientToken idempotently replays the original result. An expired token at the beginning of the request returns Chunk.VersionConflict. Execution generations are managed only on the backend.
   * 
   * @remarks
   * Updates the content or enabled status of a chunk by its logical sequence number. The opaque chunkToken returned by the query must be passed back. When only the enabled status is modified, Magic synchronously writes to OTS after reading the current published result, verifying the token, and fixing the target at the beginning of the request. Enabling or disabling is allowed when a published result exists and is not deleted, including the PENDING, PROCESSING, and FAILED states, without waiting for FC. New results published during this period are not followed, rolled back, or appended to avoid version conflicts after writing. New results are not guaranteed to inherit concurrent enable or disable operations. Indexes are synchronized asynchronously, and retrieval may experience brief delays. Modifying the content is only allowed in the COMPLETED state. Target vectors are calculated asynchronously and the complete result is published. You can query the current status, lastError, and publishedResultAvailable of the document by calling GetAsset. Content editing with the same clientToken idempotently replays the original result. An expired token at the beginning of the request returns Chunk.VersionConflict. Execution generations are managed only on the backend.
   * 
   * @param tmpReq - UpdateChunkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateChunkResponse
   */
  async updateChunkWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, chunkSeq: string, tmpReq: $_model.UpdateChunkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateChunkResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateChunkShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateChunk",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/chunks/${$dara.URL.percentEncode(chunkSeq)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateChunkResponse>(await this.callApi(params, req, runtime), new $_model.UpdateChunkResponse({}));
  }

  /**
   * Updates the content or enabled status of a chunk by its logical sequence number. The opaque chunkToken returned by the query must be passed back. When only the enabled status is modified, Magic synchronously writes to OTS after reading the current published result, verifying the token, and fixing the target at the beginning of the request. Enabling or disabling is allowed when a published result exists and is not deleted, including the PENDING, PROCESSING, and FAILED states, without waiting for FC. New results published during this period are not followed, rolled back, or appended to avoid version conflicts after writing. New results are not guaranteed to inherit concurrent enable or disable operations. Indexes are synchronized asynchronously, and retrieval may experience brief delays. Modifying the content is only allowed in the COMPLETED state. Target vectors are calculated asynchronously and the complete result is published. You can query the current status, lastError, and publishedResultAvailable of the document by calling GetAsset. Content editing with the same clientToken idempotently replays the original result. An expired token at the beginning of the request returns Chunk.VersionConflict. Execution generations are managed only on the backend.
   * 
   * @remarks
   * Updates the content or enabled status of a chunk by its logical sequence number. The opaque chunkToken returned by the query must be passed back. When only the enabled status is modified, Magic synchronously writes to OTS after reading the current published result, verifying the token, and fixing the target at the beginning of the request. Enabling or disabling is allowed when a published result exists and is not deleted, including the PENDING, PROCESSING, and FAILED states, without waiting for FC. New results published during this period are not followed, rolled back, or appended to avoid version conflicts after writing. New results are not guaranteed to inherit concurrent enable or disable operations. Indexes are synchronized asynchronously, and retrieval may experience brief delays. Modifying the content is only allowed in the COMPLETED state. Target vectors are calculated asynchronously and the complete result is published. You can query the current status, lastError, and publishedResultAvailable of the document by calling GetAsset. Content editing with the same clientToken idempotently replays the original result. An expired token at the beginning of the request returns Chunk.VersionConflict. Execution generations are managed only on the backend.
   * 
   * @param request - UpdateChunkRequest
   * @returns UpdateChunkResponse
   */
  async updateChunk(workspaceId: string, knowledgeBaseId: string, assetId: string, chunkSeq: string, request: $_model.UpdateChunkRequest): Promise<$_model.UpdateChunkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateChunkWithOptions(workspaceId, knowledgeBaseId, assetId, chunkSeq, request, headers, runtime);
  }

  /**
   * Synchronously enables or disables 1 to 100 chunks within the same asset. Each item requires chunkSeq, chunkToken, and enabled. Sequence numbers must be unique, and the request body is not supported. The request reads the currently published results at the start, validates all tokens, and fixes the targets. If any token has expired, the entire request returns Chunk.VersionConflict. Chunks can be enabled or disabled if they have published results and are not deleted, including those in the PENDING, PROCESSING, or FAILED state, without waiting for function compute (FC). New results published during this process are not followed, rolled back, or appended with post-write version conflicts. New results are not guaranteed to inherit concurrent enablement or disablement. Partial success is allowed for writes. Check results and failedCount. Indexes are synchronized asynchronously, and retrieval may experience brief delays. FC is not called, and clientToken or polling is not required.
   * 
   * @remarks
   * Synchronously enables or disables 1 to 100 chunks within the same asset. Each item requires chunkSeq, chunkToken, and enabled. Sequence numbers must be unique, and the request body is not supported. The request reads the currently published results at the start, validates all tokens, and fixes the targets. If any token has expired, the entire request returns Chunk.VersionConflict. Chunks can be enabled or disabled if they have published results and are not deleted, including those in the PENDING, PROCESSING, or FAILED state, without waiting for function compute (FC). New results published during this process are not followed, rolled back, or appended with post-write version conflicts. New results are not guaranteed to inherit concurrent enablement or disablement. Partial success is allowed for writes. Check results and failedCount. Indexes are synchronized asynchronously, and retrieval may experience brief delays. FC is not called, and clientToken or polling is not required.
   * 
   * @param tmpReq - UpdateChunksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateChunksResponse
   */
  async updateChunksWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.UpdateChunksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateChunksResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateChunksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateChunks",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/chunks`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateChunksResponse>(await this.callApi(params, req, runtime), new $_model.UpdateChunksResponse({}));
  }

  /**
   * Synchronously enables or disables 1 to 100 chunks within the same asset. Each item requires chunkSeq, chunkToken, and enabled. Sequence numbers must be unique, and the request body is not supported. The request reads the currently published results at the start, validates all tokens, and fixes the targets. If any token has expired, the entire request returns Chunk.VersionConflict. Chunks can be enabled or disabled if they have published results and are not deleted, including those in the PENDING, PROCESSING, or FAILED state, without waiting for function compute (FC). New results published during this process are not followed, rolled back, or appended with post-write version conflicts. New results are not guaranteed to inherit concurrent enablement or disablement. Partial success is allowed for writes. Check results and failedCount. Indexes are synchronized asynchronously, and retrieval may experience brief delays. FC is not called, and clientToken or polling is not required.
   * 
   * @remarks
   * Synchronously enables or disables 1 to 100 chunks within the same asset. Each item requires chunkSeq, chunkToken, and enabled. Sequence numbers must be unique, and the request body is not supported. The request reads the currently published results at the start, validates all tokens, and fixes the targets. If any token has expired, the entire request returns Chunk.VersionConflict. Chunks can be enabled or disabled if they have published results and are not deleted, including those in the PENDING, PROCESSING, or FAILED state, without waiting for function compute (FC). New results published during this process are not followed, rolled back, or appended with post-write version conflicts. New results are not guaranteed to inherit concurrent enablement or disablement. Partial success is allowed for writes. Check results and failedCount. Indexes are synchronized asynchronously, and retrieval may experience brief delays. FC is not called, and clientToken or polling is not required.
   * 
   * @param request - UpdateChunksRequest
   * @returns UpdateChunksResponse
   */
  async updateChunks(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.UpdateChunksRequest): Promise<$_model.UpdateChunksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateChunksWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Updates the API key or service account key collection for an enabled QoderCLI connector. When serviceAccountKeys is submitted, the service treats it as the updated complete key collection to perform additions, renames, rotations, and deletions.
   * 
   * @remarks
   * Updates the API key or service account key collection for an enabled QoderCLI connector.
   * When updating service account keys, the service matches existing keys by their id.
   * 
   * @param tmpReq - UpdateConnectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConnectorResponse
   */
  async updateConnectorWithOptions(workspaceId: string, connectorName: string, tmpReq: $_model.UpdateConnectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConnectorResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateConnectorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConnector",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors/${$dara.URL.percentEncode(connectorName)}/actions/update`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConnectorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConnectorResponse({}));
  }

  /**
   * Updates the API key or service account key collection for an enabled QoderCLI connector. When serviceAccountKeys is submitted, the service treats it as the updated complete key collection to perform additions, renames, rotations, and deletions.
   * 
   * @remarks
   * Updates the API key or service account key collection for an enabled QoderCLI connector.
   * When updating service account keys, the service matches existing keys by their id.
   * 
   * @param request - UpdateConnectorRequest
   * @returns UpdateConnectorResponse
   */
  async updateConnector(workspaceId: string, connectorName: string, request: $_model.UpdateConnectorRequest): Promise<$_model.UpdateConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConnectorWithOptions(workspaceId, connectorName, request, headers, runtime);
  }

  /**
   * Updates the content, description, or MCP header application scope of a specified credential. Unspecified configurations retain their original values. The credential name and type cannot be modified.
   * 
   * @remarks
   * Updates the content, description, or MCP header application scope of a specified credential.
   * ### Update rules
   * You must modify at least one of the following: credential content, description, or application scope. If you only modify the application scope, you do not need to submit `credentialMetadata` or `description`.
   * - Omit `credentialMetadata`: The original credential content is retained. If provided, submit a JSON string based on the original credential type.
   * - Omit `description`: The original description is retained.
   * - The credential name and `credentialType` cannot be modified.
   * ### MCP header application scope
   * Only `mcpHeader` supports updating the application scope. Do not submit `resourceScope` or `resourceRefs` for `apiKey`.
   * - Omit both the scope and the resource list: The original configuration is retained.
   * - Submit `resourceRefs`: You must also submit `resourceScope`.
   * - `resourceScope=ALL`: Omit `resourceRefs`.
   * - `resourceScope=SPECIFIED`: Submit `resourceRefs`. An empty array `[]` is allowed during updates. For each item, specify `resourceType=mcpServer` and `resourceId`.
   * ### Query results
   * After the update, call [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential) to query the current configuration and the masked credential content.
   * 
   * @param tmpReq - UpdateCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCredentialResponse
   */
  async updateCredentialWithOptions(workspaceId: string, credentialId: string, tmpReq: $_model.UpdateCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCredentialResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateCredentialShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCredential",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/credentials/${$dara.URL.percentEncode(credentialId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCredentialResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCredentialResponse({}));
  }

  /**
   * Updates the content, description, or MCP header application scope of a specified credential. Unspecified configurations retain their original values. The credential name and type cannot be modified.
   * 
   * @remarks
   * Updates the content, description, or MCP header application scope of a specified credential.
   * ### Update rules
   * You must modify at least one of the following: credential content, description, or application scope. If you only modify the application scope, you do not need to submit `credentialMetadata` or `description`.
   * - Omit `credentialMetadata`: The original credential content is retained. If provided, submit a JSON string based on the original credential type.
   * - Omit `description`: The original description is retained.
   * - The credential name and `credentialType` cannot be modified.
   * ### MCP header application scope
   * Only `mcpHeader` supports updating the application scope. Do not submit `resourceScope` or `resourceRefs` for `apiKey`.
   * - Omit both the scope and the resource list: The original configuration is retained.
   * - Submit `resourceRefs`: You must also submit `resourceScope`.
   * - `resourceScope=ALL`: Omit `resourceRefs`.
   * - `resourceScope=SPECIFIED`: Submit `resourceRefs`. An empty array `[]` is allowed during updates. For each item, specify `resourceType=mcpServer` and `resourceId`.
   * ### Query results
   * After the update, call [GetCredential](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCredential) to query the current configuration and the masked credential content.
   * 
   * @param request - UpdateCredentialRequest
   * @returns UpdateCredentialResponse
   */
  async updateCredential(workspaceId: string, credentialId: string, request: $_model.UpdateCredentialRequest): Promise<$_model.UpdateCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCredentialWithOptions(workspaceId, credentialId, request, headers, runtime);
  }

  /**
   * Updates the configuration of a custom code or image agent in a specified workspace and executes the update asynchronously. Omitted top-level fields retain their original configurations. You can call GetCustomAgent to query the update result.
   * 
   * @remarks
   * Updates the deployment artifact or runtime configuration of a custom code or image agent to release new code, images, or configurations.
   * ### Update rules
   * Updates a custom code or image agent in a specified workspace. You must provide at least one top-level field to update. Omitted top-level fields retain their original configurations.
   * The update rules for each configuration are as follows.
   * | Configuration | Update method and precautions |
   * | --- | --- |
   * | `name` | Omitted to retain the original name. It cannot be `null` or a blank string. |
   * | `description` | Omitted to retain the original description. Pass `null` to clear the description. |
   * | `artifact` | When submitting, specify `port` and the required fields for the selected source. To retain a custom startup command, also specify `entrypoint`. `code` and `container` are mutually exclusive. |
   * | `runtime` | If a complete configuration already exists, submit only the fields to be modified. When setting for the first time or resetting after clearing, you must submit both `compute` and `sessionPolicy`. |
   * | `environment` | The environment variable list is replaced as a whole. It must include all variables to be retained. |
   * | `network` | When submitting, omitted access items are treated as allowed. To retain access restrictions, specify both `accessInternet` and `accessVpc`. |
   * | `healthCheck` | When submitting, `port` is required. Other unspecified configurations use default values. Pass `null` to remove the health check. |
   * | `logging` | When submitting `logging.sls`, specify non-empty `project` and `logstore` at the same time. |
   * | `protocol`, `ossMounts`, `agenticFsMounts` | When submitting, the corresponding list is replaced as a whole. Pass `[]` to clear the corresponding list. `agenticFsMounts` does not accept `null`. |
   * ### Deployment artifacts
   * Three deployment methods are supported: code package, ACR image, and custom image. When updating or switching the deployment method, provide the configuration according to the target method.
   * | Deployment method | Configuration requirements |
   * | --- | --- |
   * | ACR image | When updating the image tag, provide `artifact.port`, as well as `type=acr`, `instanceId`, `namespace`, `repo`, and `tag` in `artifact.container`. To retain a custom startup command, also provide `entrypoint`. |
   * | Custom image | Set `artifact.container.type=custom`, provide the complete `customImage`, and provide `clientToken` in the query parameters. When switching to this method, also specify `artifact.port`. Do not include ACR instance, namespace, repository, and tag fields in `container`. |
   * | Code package | Provide `artifact.port`, as well as `sourceUri`, `languageRuntime`, and `entrypoint` in `artifact.code`. Do not submit `container` at the same time. |
   * **Custom image**
   * - `customImage` must include the complete image address `image` and the independent pull network `pullNetwork`. The image address does not include a protocol or user information, and supports addresses with tags or summary.
   * - For public network pulling, specify `pullNetwork.type=public` and do not include VPC fields. For VPC pulling, specify `type=vpc` and provide `vpcId`, `vSwitchId`, and `securityGroupId` at the same time. The image pull network and the agent runtime network are configured separately.
   * - When repository authentication is required, provide non-empty `username` and `password` at the same time. For anonymous access, omit both. The response does not return the password.
   * - Omitting the entire `customImage` retains the saved image source. Submit the complete object when updating the custom image source. You do not need to resubmit this object when only adjusting the runtime configuration.
   * - Custom images and code packages do not support enabling `useImageCache`. The value in the final configuration must be `false`. When omitted for a custom image, it is treated as `false`. When switching to a code package, if the original configuration is `true`, you must explicitly change it to `false`. When updating other sources, omitting this field retains the original value.
   * **Code package**
   * - Supports ZIP or TAR.GZ. The compressed package size cannot exceed `500000000` bytes. Dependencies are packaged by the caller. The platform does not execute online building or dependency installation.
   * - Query available `languageRuntime` values through [ListAgentCodeRuntimes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListAgentCodeRuntimes).
   * - `sourceUri` supports `oss://` addresses or HTTPS object addresses of standard OSS public domain names, including signed URLs.
   * - For local code packages, first call [GetAgentCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageUploadUrl), upload the file according to the response information, and then submit the returned `sourceUri`.
   * - The new source verifies read permissions, objects, and sizes before acceptance, and transfers them to a fixed platform copy. If the transfer fails, the current agent configuration is not saved. Normal updates can reuse the saved fixed code package address.
   * ### Runtime configuration and elasticity
   * If a complete configuration already exists, you can update `compute`, `sessionPolicy`, or `hpa` individually. The server validates after merging. Unsubmitted fields retain their original values. Explicitly passing `runtime` as `null` purges the entire runtime configuration.
   * For Router and hybrid entry points, switch the elasticity switch of the default endpoint through `UpdateServiceEndpoint`. When you invoke this operation, omit `enabled` or keep the original value. Direct switching returns `InvalidParameter.Runtime.Hpa.Enabled`. Pure `GATEWAY_API` default entry points can be switched through this operation.
   * To be compatible with legacy forms, when the Router and hybrid entry points submit `runtime.compute.computeClass`, `hpa.enabled=true`, and the following four non-empty fields in the table at the same time, the server retains the original switch. If the original switch is turned off, it remains turned off after a successful update. If the default endpoint already has an independent elastic policy, the original upper and lower limits of the number of instances are also retained.
   * | hpa field | Update rule |
   * | --- | --- |
   * | `minSandboxCount` | The lower limit of the number of instances. Valid values: 0 to 100. It cannot exceed the upper limit. |
   * | `maxSandboxCount` | The upper limit of the number of instances. Valid values: 0 to 100. It cannot be less than the lower limit. |
   * | `maxConcurrentSessionsPerSandbox` | The upper limit of the number of concurrent sessions per instance. Valid values: 1 to 100. Explicitly passing `null` restores it to 20. |
   * | `sessionTtlSeconds` | The idle timeout of a session. Valid values: 20 to 86400 seconds. Explicitly passing `null` restores it to 600 seconds. |
   * The upper and lower limits of the number of instances are configuration values. Query the current number of instances through `sandboxPhaseCounts`.
   * When `sessionPolicy.type=ISOLATED_HEADER_FIELD`, you must specify a valid HTTP request header name `headerName`. Do not specify `headerName` for other session policies.
   * ### Network and mounts
   * Omitting the entire `network` retains the original configuration. When submitting this object, omitted access items are treated as allowed on the agent side. Actual access is restricted by the workspace network configuration.
   * To retain the original restrictions, submit both `accessInternet.enabled` and `accessVpc.enabled` at the same time. Do not submit only one of them.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. When updating either list, you must include all mount items to be retained in that list. The two lists are updated separately. `agenticFsMounts=[]` can clear AgenticFS mounts. You cannot use `null` to clear them.
   * In this operation, ACR images, custom images, and code packages all use the same user mount target rules: `mountPath` is an absolute path in the container, such as `/data/train`. It must not conflict with platform reserved directories. Mount targets must not be duplicated or form parent-child directory overrides.
   * ### Environment variables
   * Omitting the entire `environment` retains the original configuration. When submitting `environment.variables`, the original list is replaced as a whole with the current list. It must include all variables to be retained.
   * The following methods all clear the environment variables configured by the user:
   * - `environment.variables=[]`.
   * - `environment=null`.
   * - Submitting `environment` but omitting `variables`, such as `environment={}`.
   * Variable names must be non-empty and unique in the list. Variable values must be strings. Empty strings are allowed.
   * ### Health check and logging
   * Omitting the entire `healthCheck` retains the original configuration. Passing `null` removes the health check. When submitting this object, `port` is required. Other unspecified items use the following default values.
   * | Field | Default value |
   * | --- | --- |
   * | `path` | `/healthz` |
   * | `intervalSeconds` | `10` seconds |
   * | `timeoutSeconds` | `2` seconds |
   * | `unhealthyThreshold` | `3` times |
   * The health check port ranges from 1 to 65535. Health Check Interval, timeout period, and failure threshold must be positive integers, and the timeout period must be less than Health Check Interval. Do not submit `healthyThreshold`.
   * When configuring log delivery, `logging.sls.project` and `logging.sls.logstore` must be provided at the same time and cannot be empty.
   * ### Asynchronous results and retries
   * `success=true` indicates that the update request has been accepted. Call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the configuration processing result.
   * | Field | Purpose |
   * | --- | --- |
   * | `latestSpecVersion` | The latest expected configuration version. |
   * | `effectiveSpecVersion` | The configuration version that took effect most recently. It can be omitted or null before the first time it takes effect. |
   * | `latestVersionStatus` | The processing status of the latest expected configuration version. |
   * | `latestExecutionError` | The reason why the latest configuration is waiting for a retry or fails to execute, and whether it is automatically retried. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | A snapshot of the number of instances counted by phase. |
   * When `latestVersionStatus` is `pending`, `processing`, or `waiting_retry`, you can continue to query later. `succeeded` indicates that the configuration is processed successfully. When it is `failed`, troubleshoot the configuration based on `latestExecutionError`.
   * When explicitly submitting `customImage` or explicitly setting `artifact.container.type=custom`, you must provide `clientToken` in the query parameters. You can also optionally pass this parameter when updating ACR images or code packages to reuse the acceptance result of the same submission. The identifier is 1 to 128 characters in length and allows letters, digits, periods, underscores, colons, and hyphens.
   * When retrying the same submission, reuse the original `clientToken`. The server returns the existing acceptance result based on the tenant, workspace, and this identifier. Use a new identifier when modifying the submission content.
   * 
   * @param tmpReq - UpdateCustomAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCustomAgentResponse
   */
  async updateCustomAgentWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.UpdateCustomAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCustomAgentResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateCustomAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCustomAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/custom-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCustomAgentResponse({}));
  }

  /**
   * Updates the configuration of a custom code or image agent in a specified workspace and executes the update asynchronously. Omitted top-level fields retain their original configurations. You can call GetCustomAgent to query the update result.
   * 
   * @remarks
   * Updates the deployment artifact or runtime configuration of a custom code or image agent to release new code, images, or configurations.
   * ### Update rules
   * Updates a custom code or image agent in a specified workspace. You must provide at least one top-level field to update. Omitted top-level fields retain their original configurations.
   * The update rules for each configuration are as follows.
   * | Configuration | Update method and precautions |
   * | --- | --- |
   * | `name` | Omitted to retain the original name. It cannot be `null` or a blank string. |
   * | `description` | Omitted to retain the original description. Pass `null` to clear the description. |
   * | `artifact` | When submitting, specify `port` and the required fields for the selected source. To retain a custom startup command, also specify `entrypoint`. `code` and `container` are mutually exclusive. |
   * | `runtime` | If a complete configuration already exists, submit only the fields to be modified. When setting for the first time or resetting after clearing, you must submit both `compute` and `sessionPolicy`. |
   * | `environment` | The environment variable list is replaced as a whole. It must include all variables to be retained. |
   * | `network` | When submitting, omitted access items are treated as allowed. To retain access restrictions, specify both `accessInternet` and `accessVpc`. |
   * | `healthCheck` | When submitting, `port` is required. Other unspecified configurations use default values. Pass `null` to remove the health check. |
   * | `logging` | When submitting `logging.sls`, specify non-empty `project` and `logstore` at the same time. |
   * | `protocol`, `ossMounts`, `agenticFsMounts` | When submitting, the corresponding list is replaced as a whole. Pass `[]` to clear the corresponding list. `agenticFsMounts` does not accept `null`. |
   * ### Deployment artifacts
   * Three deployment methods are supported: code package, ACR image, and custom image. When updating or switching the deployment method, provide the configuration according to the target method.
   * | Deployment method | Configuration requirements |
   * | --- | --- |
   * | ACR image | When updating the image tag, provide `artifact.port`, as well as `type=acr`, `instanceId`, `namespace`, `repo`, and `tag` in `artifact.container`. To retain a custom startup command, also provide `entrypoint`. |
   * | Custom image | Set `artifact.container.type=custom`, provide the complete `customImage`, and provide `clientToken` in the query parameters. When switching to this method, also specify `artifact.port`. Do not include ACR instance, namespace, repository, and tag fields in `container`. |
   * | Code package | Provide `artifact.port`, as well as `sourceUri`, `languageRuntime`, and `entrypoint` in `artifact.code`. Do not submit `container` at the same time. |
   * **Custom image**
   * - `customImage` must include the complete image address `image` and the independent pull network `pullNetwork`. The image address does not include a protocol or user information, and supports addresses with tags or summary.
   * - For public network pulling, specify `pullNetwork.type=public` and do not include VPC fields. For VPC pulling, specify `type=vpc` and provide `vpcId`, `vSwitchId`, and `securityGroupId` at the same time. The image pull network and the agent runtime network are configured separately.
   * - When repository authentication is required, provide non-empty `username` and `password` at the same time. For anonymous access, omit both. The response does not return the password.
   * - Omitting the entire `customImage` retains the saved image source. Submit the complete object when updating the custom image source. You do not need to resubmit this object when only adjusting the runtime configuration.
   * - Custom images and code packages do not support enabling `useImageCache`. The value in the final configuration must be `false`. When omitted for a custom image, it is treated as `false`. When switching to a code package, if the original configuration is `true`, you must explicitly change it to `false`. When updating other sources, omitting this field retains the original value.
   * **Code package**
   * - Supports ZIP or TAR.GZ. The compressed package size cannot exceed `500000000` bytes. Dependencies are packaged by the caller. The platform does not execute online building or dependency installation.
   * - Query available `languageRuntime` values through [ListAgentCodeRuntimes](https://api.aliyun.com/document/AgentCore/2026-08-04/ListAgentCodeRuntimes).
   * - `sourceUri` supports `oss://` addresses or HTTPS object addresses of standard OSS public domain names, including signed URLs.
   * - For local code packages, first call [GetAgentCodePackageUploadUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageUploadUrl), upload the file according to the response information, and then submit the returned `sourceUri`.
   * - The new source verifies read permissions, objects, and sizes before acceptance, and transfers them to a fixed platform copy. If the transfer fails, the current agent configuration is not saved. Normal updates can reuse the saved fixed code package address.
   * ### Runtime configuration and elasticity
   * If a complete configuration already exists, you can update `compute`, `sessionPolicy`, or `hpa` individually. The server validates after merging. Unsubmitted fields retain their original values. Explicitly passing `runtime` as `null` purges the entire runtime configuration.
   * For Router and hybrid entry points, switch the elasticity switch of the default endpoint through `UpdateServiceEndpoint`. When you invoke this operation, omit `enabled` or keep the original value. Direct switching returns `InvalidParameter.Runtime.Hpa.Enabled`. Pure `GATEWAY_API` default entry points can be switched through this operation.
   * To be compatible with legacy forms, when the Router and hybrid entry points submit `runtime.compute.computeClass`, `hpa.enabled=true`, and the following four non-empty fields in the table at the same time, the server retains the original switch. If the original switch is turned off, it remains turned off after a successful update. If the default endpoint already has an independent elastic policy, the original upper and lower limits of the number of instances are also retained.
   * | hpa field | Update rule |
   * | --- | --- |
   * | `minSandboxCount` | The lower limit of the number of instances. Valid values: 0 to 100. It cannot exceed the upper limit. |
   * | `maxSandboxCount` | The upper limit of the number of instances. Valid values: 0 to 100. It cannot be less than the lower limit. |
   * | `maxConcurrentSessionsPerSandbox` | The upper limit of the number of concurrent sessions per instance. Valid values: 1 to 100. Explicitly passing `null` restores it to 20. |
   * | `sessionTtlSeconds` | The idle timeout of a session. Valid values: 20 to 86400 seconds. Explicitly passing `null` restores it to 600 seconds. |
   * The upper and lower limits of the number of instances are configuration values. Query the current number of instances through `sandboxPhaseCounts`.
   * When `sessionPolicy.type=ISOLATED_HEADER_FIELD`, you must specify a valid HTTP request header name `headerName`. Do not specify `headerName` for other session policies.
   * ### Network and mounts
   * Omitting the entire `network` retains the original configuration. When submitting this object, omitted access items are treated as allowed on the agent side. Actual access is restricted by the workspace network configuration.
   * To retain the original restrictions, submit both `accessInternet.enabled` and `accessVpc.enabled` at the same time. Do not submit only one of them.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. When updating either list, you must include all mount items to be retained in that list. The two lists are updated separately. `agenticFsMounts=[]` can clear AgenticFS mounts. You cannot use `null` to clear them.
   * In this operation, ACR images, custom images, and code packages all use the same user mount target rules: `mountPath` is an absolute path in the container, such as `/data/train`. It must not conflict with platform reserved directories. Mount targets must not be duplicated or form parent-child directory overrides.
   * ### Environment variables
   * Omitting the entire `environment` retains the original configuration. When submitting `environment.variables`, the original list is replaced as a whole with the current list. It must include all variables to be retained.
   * The following methods all clear the environment variables configured by the user:
   * - `environment.variables=[]`.
   * - `environment=null`.
   * - Submitting `environment` but omitting `variables`, such as `environment={}`.
   * Variable names must be non-empty and unique in the list. Variable values must be strings. Empty strings are allowed.
   * ### Health check and logging
   * Omitting the entire `healthCheck` retains the original configuration. Passing `null` removes the health check. When submitting this object, `port` is required. Other unspecified items use the following default values.
   * | Field | Default value |
   * | --- | --- |
   * | `path` | `/healthz` |
   * | `intervalSeconds` | `10` seconds |
   * | `timeoutSeconds` | `2` seconds |
   * | `unhealthyThreshold` | `3` times |
   * The health check port ranges from 1 to 65535. Health Check Interval, timeout period, and failure threshold must be positive integers, and the timeout period must be less than Health Check Interval. Do not submit `healthyThreshold`.
   * When configuring log delivery, `logging.sls.project` and `logging.sls.logstore` must be provided at the same time and cannot be empty.
   * ### Asynchronous results and retries
   * `success=true` indicates that the update request has been accepted. Call [GetCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetCustomAgent) to query the configuration processing result.
   * | Field | Purpose |
   * | --- | --- |
   * | `latestSpecVersion` | The latest expected configuration version. |
   * | `effectiveSpecVersion` | The configuration version that took effect most recently. It can be omitted or null before the first time it takes effect. |
   * | `latestVersionStatus` | The processing status of the latest expected configuration version. |
   * | `latestExecutionError` | The reason why the latest configuration is waiting for a retry or fails to execute, and whether it is automatically retried. |
   * | `status` | The overall status of the agent. |
   * | `sandboxPhaseCounts` | A snapshot of the number of instances counted by phase. |
   * When `latestVersionStatus` is `pending`, `processing`, or `waiting_retry`, you can continue to query later. `succeeded` indicates that the configuration is processed successfully. When it is `failed`, troubleshoot the configuration based on `latestExecutionError`.
   * When explicitly submitting `customImage` or explicitly setting `artifact.container.type=custom`, you must provide `clientToken` in the query parameters. You can also optionally pass this parameter when updating ACR images or code packages to reuse the acceptance result of the same submission. The identifier is 1 to 128 characters in length and allows letters, digits, periods, underscores, colons, and hyphens.
   * When retrying the same submission, reuse the original `clientToken`. The server returns the existing acceptance result based on the tenant, workspace, and this identifier. Use a new identifier when modifying the submission content.
   * 
   * @param request - UpdateCustomAgentRequest
   * @returns UpdateCustomAgentResponse
   */
  async updateCustomAgent(workspaceId: string, agentId: string, request: $_model.UpdateCustomAgentRequest): Promise<$_model.UpdateCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCustomAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Updates the model source, instructions, tools, and skills of a managed agent, and processes the configuration asynchronously.
   * 
   * @remarks
   * Updates the model, instruction, tool, or skill configurations saved on the platform for a managed agent to adjust its capability configurations after integration.
   * ### Update rules
   * Provide at least one updatable field. Omitted top-level fields retain their original configurations. You can set description to null to clear the description. The tools and skills fields are replaced in their entirety upon submission. You must include the items that you want to retain. Pass [] to clear the corresponding explicit lists.
   * ### Switch model sources
   * - To switch to PLATFORM, provide modelSource=PLATFORM and a valid model configuration, including the model connection ID and model name.
   * - To switch to RUNTIME, change the Settings to modelSource=RUNTIME and do not commit the platform model. The original platform model configuration is removed when the source is switched.
   * When a template is used, configurations such as instructions that belong to the template are read from the template. A successful update indicates that the request is accepted. Invoke [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the configuration version and external accessed state. The clientToken parameter does not provide idempotency guarantees at this time.
   * 
   * @param tmpReq - UpdateExternalAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateExternalAgentResponse
   */
  async updateExternalAgentWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.UpdateExternalAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateExternalAgentResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateExternalAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateExternalAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/external-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateExternalAgentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateExternalAgentResponse({}));
  }

  /**
   * Updates the model source, instructions, tools, and skills of a managed agent, and processes the configuration asynchronously.
   * 
   * @remarks
   * Updates the model, instruction, tool, or skill configurations saved on the platform for a managed agent to adjust its capability configurations after integration.
   * ### Update rules
   * Provide at least one updatable field. Omitted top-level fields retain their original configurations. You can set description to null to clear the description. The tools and skills fields are replaced in their entirety upon submission. You must include the items that you want to retain. Pass [] to clear the corresponding explicit lists.
   * ### Switch model sources
   * - To switch to PLATFORM, provide modelSource=PLATFORM and a valid model configuration, including the model connection ID and model name.
   * - To switch to RUNTIME, change the Settings to modelSource=RUNTIME and do not commit the platform model. The original platform model configuration is removed when the source is switched.
   * When a template is used, configurations such as instructions that belong to the template are read from the template. A successful update indicates that the request is accepted. Invoke [GetExternalAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetExternalAgent) to query the configuration version and external accessed state. The clientToken parameter does not provide idempotency guarantees at this time.
   * 
   * @param request - UpdateExternalAgentRequest
   * @returns UpdateExternalAgentResponse
   */
  async updateExternalAgent(workspaceId: string, agentId: string, request: $_model.UpdateExternalAgentRequest): Promise<$_model.UpdateExternalAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateExternalAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Updates the bound DingTalk, Lark, WeCom, or custom identity provider in a specified workspace. The update takes effect asynchronously. Call GetIdentityProvider to query the processing result.
   * 
   * @remarks
   * Modifies the logon or address book configurations of a bound enterprise identity provider to update enterprise application credentials, adjust synchronized departments, or configure custom single sign-on (SSO).
   * ### Select the configurations to modify
   * | Identity provider | Updatable content |
   * | --- | --- |
   * | DingTalk (DingTalk), Lark (Feishu) | Enterprise application credentials metadata, logon switch loginEnabled, address book change synchronization switch syncEnabled, and synchronization scope syncScope. You must submit at least one item. |
   * | WeCom (WeCom) | Self-built application credentials, proxy server URL, QR code logon switch, address book synchronization switch, and incremental callback credentials. |
   * | Custom identity provider (CustomSSO) | Logon protocol protocol (SAML or OIDC), the corresponding saml or oidc configuration for the protocol, and logon switch loginEnabled. SAML and OIDC are mutually exclusive logon protocols. SCIM-based user synchronization is configured independently through [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM). |
   * ### Update DingTalk or Lark
   * metadata is updated by field: submit only the fields that need to be modified. Omitted fields and existing keys remain unchanged. The provided values must be non-empty strings. When you enable address book change synchronization, the configuration must include encryptKey and verificationToken.
   * To adjust synchronized departments:
   * **Step 1:** Query and select departments by calling [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments).
   * **Step 2:** Save syncScope by calling this operation. If you omit this field or pass null, the current scope is retained.
   * **Step 3:** Wait for the configuration processing to complete by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and then call [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) to synchronize users based on the new scope.
   * Saving the scope does not automatically trigger a full synchronization. syncEnabled controls subsequent address book change events. The initial synchronization and manual synchronization are executed separately.
   * ### Update WeCom
   * Set the path parameter identityProviderType to WeCom. Use loginEnabled to control WeCom QR code logon and syncEnabled to control address book synchronization. You can update the two switches separately. WeCom does not support specifying the synchronization scope by department. Omit syncScope.
   * When you update metadata, submit only the fields that need to be modified. Omitted fields retain the saved values. Do not pass null, empty strings, strings with only spaces, or the key masks displayed in the console. The response does not return the plaintext of keys.
   * | metadata field | Description |
   * | --- | --- |
   * | corpId | The enterprise ID in the "My Enterprise" section of the WeCom management console. |
   * | agentId | The AgentId on the details page of the WeCom self-built application. Pass it as a string. |
   * | appSecret | The secret of the self-built application, which is used for application authorization. |
   * | proxyUrl | The HTTP or HTTPS base URL used to proxy WeCom API requests. Use HTTPS, such as https://proxy.example.com. Do not enter the address book callback path. |
   * | contactSyncSecret | The secret in "Management Tools > Address Book Synchronization" of WeCom. Configure it separately from the secret of the self-built application. |
   * | callbackToken | When you configure incremental synchronization, enter the token of the WeCom address book event receiving server to verify the callback signature. |
   * | encodingAesKey | When you configure incremental synchronization, enter the 43-character EncodingAESKey in the same server configuration to decrypt callback messages. |
   * The first five configurations must be retained after the update. When you receive incremental events, the two callback credentials must be consistent with those on the WeCom side. If existing credentials are not changed, you can omit them. When you configure callbacks for the first time, generate the two credentials on the WeCom side first, call this operation to save them, confirm the update success by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and then save the callback configuration on the WeCom side.
   * ### Configure SAML single sign-on
   * CustomSSO uses the SAML protocol to allow users to log on through the enterprise identity system. First, obtain the access information of AgentCore by calling [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) and configure it in the enterprise identity system. Then, enter the enterprise-side information in saml.
   * Choose one of the following two methods:
   * | Method | Required configurations |
   * | --- | --- |
   * | Import metadata | metadataXml: a single IdP metadata XML text exported from the enterprise identity provider. The maximum size is 1 MiB. Enter the XML content instead of the download URL or file path. |
   * | Manual entry | Provide entityId, loginUrl, bindingType, and x509Certificates at the same time. Use an HTTPS logon URL and a valid signing certificate. Set bindingType to HTTP-Redirect or HTTP-POST. You can provide up to two certificates. |
   * The entityId cannot be changed after it is saved. If the XML contains both binding methods at the same time, HTTP-POST and its corresponding URL are used first.
   * After you save the configuration, set loginEnabled=true to enable logon. You can also enable it when you submit a valid SAML configuration. Setting it to false disables logon and retains the existing configuration.
   * ### Configure OIDC single sign-on
   * 1. First, obtain the Redirect URI by calling [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) (protocol=OIDC) and configure it as the web callback URL of the enterprise IdP as is. Do not use loginCallbackUrl instead of the OIDC Redirect URI.
   * 2. Submit protocol=OIDC and the oidc configuration, including the issuer issuer, client identifier clientId, client authentication method clientAuthMethod, and the Discovery URL or corresponding endpoints. When you use Discovery, you can omit the manual endpoints provided by Discovery. scopes must include openid.
   * 3. When you use client secret authentication, submit clientSecret. The secret is used only as sensitive input and is not echoed in the response. When you use private key JWT, enter the corresponding client private key.
   * 4. ssoMappingClaim is used to associate existing synchronized users. For example, when Microsoft Entra ID uses oid, the SCIM externalId should be mapped to the objectId of the user in the same tenant. SCIM requires actual user provisioning, and OIDC does not automatically import the address book.
   * 5. After the configuration and user synchronization are ready, enable logon through loginEnabled. After the submission is accepted, continue to query the status by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and verify the actual logon and synchronization results separately.
   * ### Confirm that the configuration takes effect
   * After the request is accepted, UPDATING is usually returned. Query the progress by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). READY indicates that the configuration processing is complete. If it fails, check the returned status and configuration.
   * If the request times out, query the current configuration and processing status first, and then decide whether to retry. Query the SCIM processing result by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param tmpReq - UpdateIdentityProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIdentityProviderResponse
   */
  async updateIdentityProviderWithOptions(workspaceId: string, identityProviderType: string, tmpReq: $_model.UpdateIdentityProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIdentityProviderResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateIdentityProviderShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIdentityProvider",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/identity-providers/${$dara.URL.percentEncode(identityProviderType)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIdentityProviderResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIdentityProviderResponse({}));
  }

  /**
   * Updates the bound DingTalk, Lark, WeCom, or custom identity provider in a specified workspace. The update takes effect asynchronously. Call GetIdentityProvider to query the processing result.
   * 
   * @remarks
   * Modifies the logon or address book configurations of a bound enterprise identity provider to update enterprise application credentials, adjust synchronized departments, or configure custom single sign-on (SSO).
   * ### Select the configurations to modify
   * | Identity provider | Updatable content |
   * | --- | --- |
   * | DingTalk (DingTalk), Lark (Feishu) | Enterprise application credentials metadata, logon switch loginEnabled, address book change synchronization switch syncEnabled, and synchronization scope syncScope. You must submit at least one item. |
   * | WeCom (WeCom) | Self-built application credentials, proxy server URL, QR code logon switch, address book synchronization switch, and incremental callback credentials. |
   * | Custom identity provider (CustomSSO) | Logon protocol protocol (SAML or OIDC), the corresponding saml or oidc configuration for the protocol, and logon switch loginEnabled. SAML and OIDC are mutually exclusive logon protocols. SCIM-based user synchronization is configured independently through [UpdateIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateIdentityProviderSCIM). |
   * ### Update DingTalk or Lark
   * metadata is updated by field: submit only the fields that need to be modified. Omitted fields and existing keys remain unchanged. The provided values must be non-empty strings. When you enable address book change synchronization, the configuration must include encryptKey and verificationToken.
   * To adjust synchronized departments:
   * **Step 1:** Query and select departments by calling [ListIdentityProviderDepartments](https://api.aliyun.com/document/AgentCore/2026-08-04/ListIdentityProviderDepartments).
   * **Step 2:** Save syncScope by calling this operation. If you omit this field or pass null, the current scope is retained.
   * **Step 3:** Wait for the configuration processing to complete by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and then call [CreateIdentityProviderSyncJob](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateIdentityProviderSyncJob) to synchronize users based on the new scope.
   * Saving the scope does not automatically trigger a full synchronization. syncEnabled controls subsequent address book change events. The initial synchronization and manual synchronization are executed separately.
   * ### Update WeCom
   * Set the path parameter identityProviderType to WeCom. Use loginEnabled to control WeCom QR code logon and syncEnabled to control address book synchronization. You can update the two switches separately. WeCom does not support specifying the synchronization scope by department. Omit syncScope.
   * When you update metadata, submit only the fields that need to be modified. Omitted fields retain the saved values. Do not pass null, empty strings, strings with only spaces, or the key masks displayed in the console. The response does not return the plaintext of keys.
   * | metadata field | Description |
   * | --- | --- |
   * | corpId | The enterprise ID in the "My Enterprise" section of the WeCom management console. |
   * | agentId | The AgentId on the details page of the WeCom self-built application. Pass it as a string. |
   * | appSecret | The secret of the self-built application, which is used for application authorization. |
   * | proxyUrl | The HTTP or HTTPS base URL used to proxy WeCom API requests. Use HTTPS, such as https://proxy.example.com. Do not enter the address book callback path. |
   * | contactSyncSecret | The secret in "Management Tools > Address Book Synchronization" of WeCom. Configure it separately from the secret of the self-built application. |
   * | callbackToken | When you configure incremental synchronization, enter the token of the WeCom address book event receiving server to verify the callback signature. |
   * | encodingAesKey | When you configure incremental synchronization, enter the 43-character EncodingAESKey in the same server configuration to decrypt callback messages. |
   * The first five configurations must be retained after the update. When you receive incremental events, the two callback credentials must be consistent with those on the WeCom side. If existing credentials are not changed, you can omit them. When you configure callbacks for the first time, generate the two credentials on the WeCom side first, call this operation to save them, confirm the update success by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and then save the callback configuration on the WeCom side.
   * ### Configure SAML single sign-on
   * CustomSSO uses the SAML protocol to allow users to log on through the enterprise identity system. First, obtain the access information of AgentCore by calling [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) and configure it in the enterprise identity system. Then, enter the enterprise-side information in saml.
   * Choose one of the following two methods:
   * | Method | Required configurations |
   * | --- | --- |
   * | Import metadata | metadataXml: a single IdP metadata XML text exported from the enterprise identity provider. The maximum size is 1 MiB. Enter the XML content instead of the download URL or file path. |
   * | Manual entry | Provide entityId, loginUrl, bindingType, and x509Certificates at the same time. Use an HTTPS logon URL and a valid signing certificate. Set bindingType to HTTP-Redirect or HTTP-POST. You can provide up to two certificates. |
   * The entityId cannot be changed after it is saved. If the XML contains both binding methods at the same time, HTTP-POST and its corresponding URL are used first.
   * After you save the configuration, set loginEnabled=true to enable logon. You can also enable it when you submit a valid SAML configuration. Setting it to false disables logon and retains the existing configuration.
   * ### Configure OIDC single sign-on
   * 1. First, obtain the Redirect URI by calling [GetIdentityProviderServiceProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderServiceProvider) (protocol=OIDC) and configure it as the web callback URL of the enterprise IdP as is. Do not use loginCallbackUrl instead of the OIDC Redirect URI.
   * 2. Submit protocol=OIDC and the oidc configuration, including the issuer issuer, client identifier clientId, client authentication method clientAuthMethod, and the Discovery URL or corresponding endpoints. When you use Discovery, you can omit the manual endpoints provided by Discovery. scopes must include openid.
   * 3. When you use client secret authentication, submit clientSecret. The secret is used only as sensitive input and is not echoed in the response. When you use private key JWT, enter the corresponding client private key.
   * 4. ssoMappingClaim is used to associate existing synchronized users. For example, when Microsoft Entra ID uses oid, the SCIM externalId should be mapped to the objectId of the user in the same tenant. SCIM requires actual user provisioning, and OIDC does not automatically import the address book.
   * 5. After the configuration and user synchronization are ready, enable logon through loginEnabled. After the submission is accepted, continue to query the status by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider), and verify the actual logon and synchronization results separately.
   * ### Confirm that the configuration takes effect
   * After the request is accepted, UPDATING is usually returned. Query the progress by calling [GetIdentityProvider](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProvider). READY indicates that the configuration processing is complete. If it fails, check the returned status and configuration.
   * If the request times out, query the current configuration and processing status first, and then decide whether to retry. Query the SCIM processing result by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM).
   * 
   * @param request - UpdateIdentityProviderRequest
   * @returns UpdateIdentityProviderResponse
   */
  async updateIdentityProvider(workspaceId: string, identityProviderType: string, request: $_model.UpdateIdentityProviderRequest): Promise<$_model.UpdateIdentityProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateIdentityProviderWithOptions(workspaceId, identityProviderType, request, headers, runtime);
  }

  /**
   * Enables or disables SCIM user synchronization. When enabled, the system asynchronously performs the initial full import. You can query the results by calling GetIdentityProviderSCIM. The SAML logon configuration is retained.
   * 
   * @remarks
   * Enables or disables SCIM user synchronization for AgentCore. When enabled, the system performs a full import of existing users from the shared user pool into the workspace. Users in the user pool are provisioned by the enterprise identity system through SCIM.
   * ### Preparations
   * **Step 1:** Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to enable the receiving endpoint and obtain the receiving URL and a valid token.
   * **Step 2:** Complete the SCIM configuration, connection test, and user assignment in the enterprise identity system.
   * **Step 3:** Call this operation and set `syncEnabled` to `true`.
   * ```http
   * PUT /workspaces/{workspaceId}/scim-provisioning
   * {"syncEnabled":true}
   * ```
   * When the enablement task runs, the system checks whether the receiving endpoint is enabled and whether valid credentials exist. If the enterprise identity system has not provisioned any users, the initial import may succeed but contain no user records.
   * ### Impact of disabling
   * Setting `syncEnabled` to `false` disables user synchronization and the upstream SCIM receiving endpoint. Imported users, existing credentials, and the SAML logon configuration are retained.
   * To re-enable the feature later, call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to prepare the receiving endpoint before you enable synchronization.
   * ### Verify operation results
   * After this operation accepts the request, it runs the enablement or disablement task in the background. You can query the progress by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM):
   * - `syncEnabled`: Indicates whether synchronization is expected to be enabled or disabled.
   * - `operationStatus`: Indicates the execution result of the most recent operation.
   * - The `status` field in the query response comprehensively indicates the current stage of SCIM, such as pending configuration, processing, available, or disabled.
   * If the operation fails, the saved `syncEnabled` value is not automatically rolled back. Check the configuration based on the operation results before you decide on subsequent actions.
   * 
   * @param tmpReq - UpdateIdentityProviderSCIMRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIdentityProviderSCIMResponse
   */
  async updateIdentityProviderSCIMWithOptions(workspaceId: string, tmpReq: $_model.UpdateIdentityProviderSCIMRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIdentityProviderSCIMResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateIdentityProviderSCIMShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIdentityProviderSCIM",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/scim-provisioning`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIdentityProviderSCIMResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIdentityProviderSCIMResponse({}));
  }

  /**
   * Enables or disables SCIM user synchronization. When enabled, the system asynchronously performs the initial full import. You can query the results by calling GetIdentityProviderSCIM. The SAML logon configuration is retained.
   * 
   * @remarks
   * Enables or disables SCIM user synchronization for AgentCore. When enabled, the system performs a full import of existing users from the shared user pool into the workspace. Users in the user pool are provisioned by the enterprise identity system through SCIM.
   * ### Preparations
   * **Step 1:** Call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to enable the receiving endpoint and obtain the receiving URL and a valid token.
   * **Step 2:** Complete the SCIM configuration, connection test, and user assignment in the enterprise identity system.
   * **Step 3:** Call this operation and set `syncEnabled` to `true`.
   * ```http
   * PUT /workspaces/{workspaceId}/scim-provisioning
   * {"syncEnabled":true}
   * ```
   * When the enablement task runs, the system checks whether the receiving endpoint is enabled and whether valid credentials exist. If the enterprise identity system has not provisioned any users, the initial import may succeed but contain no user records.
   * ### Impact of disabling
   * Setting `syncEnabled` to `false` disables user synchronization and the upstream SCIM receiving endpoint. Imported users, existing credentials, and the SAML logon configuration are retained.
   * To re-enable the feature later, call [PrepareIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/PrepareIdentityProviderSCIM) to prepare the receiving endpoint before you enable synchronization.
   * ### Verify operation results
   * After this operation accepts the request, it runs the enablement or disablement task in the background. You can query the progress by calling [GetIdentityProviderSCIM](https://api.aliyun.com/document/AgentCore/2026-08-04/GetIdentityProviderSCIM):
   * - `syncEnabled`: Indicates whether synchronization is expected to be enabled or disabled.
   * - `operationStatus`: Indicates the execution result of the most recent operation.
   * - The `status` field in the query response comprehensively indicates the current stage of SCIM, such as pending configuration, processing, available, or disabled.
   * If the operation fails, the saved `syncEnabled` value is not automatically rolled back. Check the configuration based on the operation results before you decide on subsequent actions.
   * 
   * @param request - UpdateIdentityProviderSCIMRequest
   * @returns UpdateIdentityProviderSCIMResponse
   */
  async updateIdentityProviderSCIM(workspaceId: string, request: $_model.UpdateIdentityProviderSCIMRequest): Promise<$_model.UpdateIdentityProviderSCIMResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateIdentityProviderSCIMWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Updates the name, description, chunking configuration, or retrieval configuration of a knowledge base. The metadataSchema, embeddingModel, and embeddingDimension parameters cannot be modified after creation. The chunking configuration applies only to subsequently uploaded assets and does not implicitly rebuild existing assets.
   * 
   * @remarks
   * Updates the name, description, chunking configuration, or retrieval configuration of a knowledge base. The configuration mode (configurationMode), upload type, metadata definition, embedding model, and embedding dimensions cannot be modified after creation. Modifying the chunking configuration is not supported in intelligent mode. In custom mode, the new chunking configuration applies only to subsequently uploaded or reprocessed assets and does not automatically reprocess existing assets.
   * 
   * @param tmpReq - UpdateKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseResponse
   */
  async updateKnowledgeBaseWithOptions(workspaceId: string, knowledgeBaseId: string, tmpReq: $_model.UpdateKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateKnowledgeBaseShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBase",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseResponse({}));
  }

  /**
   * Updates the name, description, chunking configuration, or retrieval configuration of a knowledge base. The metadataSchema, embeddingModel, and embeddingDimension parameters cannot be modified after creation. The chunking configuration applies only to subsequently uploaded assets and does not implicitly rebuild existing assets.
   * 
   * @remarks
   * Updates the name, description, chunking configuration, or retrieval configuration of a knowledge base. The configuration mode (configurationMode), upload type, metadata definition, embedding model, and embedding dimensions cannot be modified after creation. Modifying the chunking configuration is not supported in intelligent mode. In custom mode, the new chunking configuration applies only to subsequently uploaded or reprocessed assets and does not automatically reprocess existing assets.
   * 
   * @param request - UpdateKnowledgeBaseRequest
   * @returns UpdateKnowledgeBaseResponse
   */
  async updateKnowledgeBase(workspaceId: string, knowledgeBaseId: string, request: $_model.UpdateKnowledgeBaseRequest): Promise<$_model.UpdateKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateKnowledgeBaseWithOptions(workspaceId, knowledgeBaseId, request, headers, runtime);
  }

  /**
   * Updates the model, instructions, skills, and runtime configuration of a managed Harness agent and executes the update asynchronously. Omitted top-level fields retain their original configuration.
   * 
   * @remarks
   * Updates the model, instructions, skills, or runtime configuration of a managed Harness agent to adjust the capabilities and runtime behavior of an existing agent.
   * ### Update rules
   * At least one updatable field must be provided. Omitted top-level fields retain their original configuration. You can set `description=null` to clear the description.
   * | Configuration | Update method |
   * | --- | --- |
   * | `harness` | The type cannot be changed. When updating the qodercli account binding, keep the original `type` and submit the corresponding `configuration`. |
   * | `model` | Provide a model configuration that matches the current Harness. For qwenpaw, specify the model connection ID and model name. For qodercli, use the available model identifier of the connector. |
   * | `runtime` | If a complete configuration already exists, submit only the fields to be modified. When setting for the first time or resetting after clearing, you must submit both `compute` and `sessionPolicy`. |
   * | `tools`, `skills`, `promptVariables`, `subAgents` | The corresponding list is entirely replaced upon submission and must include the items to be retained. Pass `[]` to clear the corresponding explicit list. |
   * | `environment` | The variable list and credential reference list are entirely replaced respectively. Submit the items to be retained together. |
   * | `network` | Specify both `accessInternet.enabled` and `accessVpc.enabled` upon submission. |
   * | `ossMounts`, `agenticFsMounts` | Entirely replaced respectively. Pass `[]` to clear the corresponding list. `agenticFsMounts` does not accept `null`. |
   * ### Harness, templates, and skills
   * | Harness | Model and connector configuration |
   * | --- | --- |
   * | `qwenpaw` | This type is used by default if `harness` is omitted during creation. Set `model.modelConnectionId` to the workspace model connection ID, and `model.modelName` to the name of the model created under this connection. |
   * | `qodercli` | The qodercli Connector must be enabled in the workspace. Set `model.modelConnectionId` to the model identifier returned by [ListConnectorModels](https://api.aliyun.com/document/AgentCore/2026-08-04/ListConnectorModels). `model.modelName` can be omitted. |
   * `harness` is an object, such as `{"type":"qwenpaw"}`. For qodercli, set `harness.configuration.connectorServiceAccountKey` to the account key record ID returned by [ListConnectors](https://api.aliyun.com/document/AgentCore/2026-08-04/ListConnectors), not the original Service Account Key. This field can be omitted if there is only one key record, but must be specified if there are multiple records. `connectorServiceAccountName` is the account name. Do not specify these two binding fields for qwenpaw.
   * `skills` uses the Skill names in the workspace AI Registry. If `sourceType=REFERENCE`, the version is referenced by `versionSelector`: use `LABEL` with a tag name, or `VERSION` with a specific version number. If the selector is omitted, `LABEL/latest` is used. If `sourceType=STATIC`, static files bundled with the package are used, and no version selector is provided.
   * For `template.aiRegistry`, specify the agent template name and an optional version. If the version is omitted during creation, the published version is resolved and fixed. When a template is used, `instruction`, `promptVariables`, and `subAgents` are derived from the template, and the corresponding fields in the current request do not take effect. Explicit Skills and template Skills are recorded separately. You can query the target and effective versions through `configuredSkills` and `skills`.
   * ### Elasticity and instances
   * If a complete configuration already exists, you can update `compute`, `sessionPolicy`, or `hpa` individually. The server validates the merged configuration, and uncommitted fields retain their original values. Explicitly passing `runtime` as `null` purges the entire runtime configuration.
   * For Router and hybrid ingress, switch the elasticity toggle of the default endpoint through `UpdateServiceEndpoint`. Omit `enabled` or keep its original value when you invoke this operation. Directly switching it returns `InvalidParameter.Runtime.Hpa.Enabled`. The default ingress of pure `GATEWAY_API` can be switched through this operation.
   * To be compatible with legacy forms, when committing `runtime.compute.computeClass`, `hpa.enabled=true`, and the four non-empty fields in the following table simultaneously for the Router and hybrid ingress, the server retains the original toggle. If the original toggle is shutdown, it remains shutdown after a successful update. If the default endpoint already has an independent elastic policy, the original upper and lower limits of the instance count are also retained.
   * | hpa field | Update rule |
   * | --- | --- |
   * | `minSandboxCount` | The lower limit of the instance count. Valid values: 0 to 100. It cannot exceed the upper limit. |
   * | `maxSandboxCount` | The upper limit of the instance count. Valid values: 0 to 100. It cannot be less than the lower limit. |
   * | `maxConcurrentSessionsPerSandbox` | The upper limit of concurrent sessions per instance. Valid values: 1 to 100. Explicitly passing `null` recovers it to 20. |
   * | `sessionTtlSeconds` | The idle timeout of a session. Valid values: 20 to 86400 seconds. Explicitly passing `null` recovers it to 600 seconds. |
   * When modifying only instructions, models, or skills, you can omit the entire `runtime`, and the original runtime configuration remains unchanged. The upper and lower limits of the instance count are configuration borders. Query the actual count through `sandboxPhaseCounts`.
   * ### Environment and mounts
   * Omitting the entire `environment` retains the original configuration. Submitting `environment={}` or `environment=null` clears the environment configuration. Environment variable values must be strings, and variable names must be non-empty and unique.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. The mount target `mountPath` uses an absolute path within the container, such as `/data/train`. It cannot conflict with platform-reserved directories, nor can it be duplicated or form parent-child directory overrides.
   * The `path` for OSS mounts must be a non-empty directory prefix within the bucket. For AgenticFS mounts, `server` is the AccessPoint domain name, without a protocol, port, or path. `path` is an existing non-empty relative directory within the AccessPoint, and the root directory of the AccessPoint cannot be mounted. `readOnly` defaults to `false` if omitted.
   * ### Query update results
   * A successful response indicates that the update request has been accepted. Call [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent) to query `latestSpecVersion`, `latestVersionStatus`, `status`, and `sandboxPhaseCounts` to confirm the configuration processing and instance status. `clientToken` currently does not provide idempotency guarantees.
   * 
   * @param tmpReq - UpdateManagedAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateManagedAgentResponse
   */
  async updateManagedAgentWithOptions(workspaceId: string, agentId: string, tmpReq: $_model.UpdateManagedAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateManagedAgentResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateManagedAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateManagedAgent",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/managed-agents/${$dara.URL.percentEncode(agentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateManagedAgentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateManagedAgentResponse({}));
  }

  /**
   * Updates the model, instructions, skills, and runtime configuration of a managed Harness agent and executes the update asynchronously. Omitted top-level fields retain their original configuration.
   * 
   * @remarks
   * Updates the model, instructions, skills, or runtime configuration of a managed Harness agent to adjust the capabilities and runtime behavior of an existing agent.
   * ### Update rules
   * At least one updatable field must be provided. Omitted top-level fields retain their original configuration. You can set `description=null` to clear the description.
   * | Configuration | Update method |
   * | --- | --- |
   * | `harness` | The type cannot be changed. When updating the qodercli account binding, keep the original `type` and submit the corresponding `configuration`. |
   * | `model` | Provide a model configuration that matches the current Harness. For qwenpaw, specify the model connection ID and model name. For qodercli, use the available model identifier of the connector. |
   * | `runtime` | If a complete configuration already exists, submit only the fields to be modified. When setting for the first time or resetting after clearing, you must submit both `compute` and `sessionPolicy`. |
   * | `tools`, `skills`, `promptVariables`, `subAgents` | The corresponding list is entirely replaced upon submission and must include the items to be retained. Pass `[]` to clear the corresponding explicit list. |
   * | `environment` | The variable list and credential reference list are entirely replaced respectively. Submit the items to be retained together. |
   * | `network` | Specify both `accessInternet.enabled` and `accessVpc.enabled` upon submission. |
   * | `ossMounts`, `agenticFsMounts` | Entirely replaced respectively. Pass `[]` to clear the corresponding list. `agenticFsMounts` does not accept `null`. |
   * ### Harness, templates, and skills
   * | Harness | Model and connector configuration |
   * | --- | --- |
   * | `qwenpaw` | This type is used by default if `harness` is omitted during creation. Set `model.modelConnectionId` to the workspace model connection ID, and `model.modelName` to the name of the model created under this connection. |
   * | `qodercli` | The qodercli Connector must be enabled in the workspace. Set `model.modelConnectionId` to the model identifier returned by [ListConnectorModels](https://api.aliyun.com/document/AgentCore/2026-08-04/ListConnectorModels). `model.modelName` can be omitted. |
   * `harness` is an object, such as `{"type":"qwenpaw"}`. For qodercli, set `harness.configuration.connectorServiceAccountKey` to the account key record ID returned by [ListConnectors](https://api.aliyun.com/document/AgentCore/2026-08-04/ListConnectors), not the original Service Account Key. This field can be omitted if there is only one key record, but must be specified if there are multiple records. `connectorServiceAccountName` is the account name. Do not specify these two binding fields for qwenpaw.
   * `skills` uses the Skill names in the workspace AI Registry. If `sourceType=REFERENCE`, the version is referenced by `versionSelector`: use `LABEL` with a tag name, or `VERSION` with a specific version number. If the selector is omitted, `LABEL/latest` is used. If `sourceType=STATIC`, static files bundled with the package are used, and no version selector is provided.
   * For `template.aiRegistry`, specify the agent template name and an optional version. If the version is omitted during creation, the published version is resolved and fixed. When a template is used, `instruction`, `promptVariables`, and `subAgents` are derived from the template, and the corresponding fields in the current request do not take effect. Explicit Skills and template Skills are recorded separately. You can query the target and effective versions through `configuredSkills` and `skills`.
   * ### Elasticity and instances
   * If a complete configuration already exists, you can update `compute`, `sessionPolicy`, or `hpa` individually. The server validates the merged configuration, and uncommitted fields retain their original values. Explicitly passing `runtime` as `null` purges the entire runtime configuration.
   * For Router and hybrid ingress, switch the elasticity toggle of the default endpoint through `UpdateServiceEndpoint`. Omit `enabled` or keep its original value when you invoke this operation. Directly switching it returns `InvalidParameter.Runtime.Hpa.Enabled`. The default ingress of pure `GATEWAY_API` can be switched through this operation.
   * To be compatible with legacy forms, when committing `runtime.compute.computeClass`, `hpa.enabled=true`, and the four non-empty fields in the following table simultaneously for the Router and hybrid ingress, the server retains the original toggle. If the original toggle is shutdown, it remains shutdown after a successful update. If the default endpoint already has an independent elastic policy, the original upper and lower limits of the instance count are also retained.
   * | hpa field | Update rule |
   * | --- | --- |
   * | `minSandboxCount` | The lower limit of the instance count. Valid values: 0 to 100. It cannot exceed the upper limit. |
   * | `maxSandboxCount` | The upper limit of the instance count. Valid values: 0 to 100. It cannot be less than the lower limit. |
   * | `maxConcurrentSessionsPerSandbox` | The upper limit of concurrent sessions per instance. Valid values: 1 to 100. Explicitly passing `null` recovers it to 20. |
   * | `sessionTtlSeconds` | The idle timeout of a session. Valid values: 20 to 86400 seconds. Explicitly passing `null` recovers it to 600 seconds. |
   * When modifying only instructions, models, or skills, you can omit the entire `runtime`, and the original runtime configuration remains unchanged. The upper and lower limits of the instance count are configuration borders. Query the actual count through `sandboxPhaseCounts`.
   * ### Environment and mounts
   * Omitting the entire `environment` retains the original configuration. Submitting `environment={}` or `environment=null` clears the environment configuration. Environment variable values must be strings, and variable names must be non-empty and unique.
   * The total number of `ossMounts` and `agenticFsMounts` cannot exceed 10. The mount target `mountPath` uses an absolute path within the container, such as `/data/train`. It cannot conflict with platform-reserved directories, nor can it be duplicated or form parent-child directory overrides.
   * The `path` for OSS mounts must be a non-empty directory prefix within the bucket. For AgenticFS mounts, `server` is the AccessPoint domain name, without a protocol, port, or path. `path` is an existing non-empty relative directory within the AccessPoint, and the root directory of the AccessPoint cannot be mounted. `readOnly` defaults to `false` if omitted.
   * ### Query update results
   * A successful response indicates that the update request has been accepted. Call [GetManagedAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/GetManagedAgent) to query `latestSpecVersion`, `latestVersionStatus`, `status`, and `sandboxPhaseCounts` to confirm the configuration processing and instance status. `clientToken` currently does not provide idempotency guarantees.
   * 
   * @param request - UpdateManagedAgentRequest
   * @returns UpdateManagedAgentResponse
   */
  async updateManagedAgent(workspaceId: string, agentId: string, request: $_model.UpdateManagedAgentRequest): Promise<$_model.UpdateManagedAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateManagedAgentWithOptions(workspaceId, agentId, request, headers, runtime);
  }

  /**
   * Updates the address, description, authentication, or Swagger configuration of a specified MCP service. The MCP type and protocol cannot be modified after creation. The update process is asynchronous.
   * 
   * @remarks
   * Updates the address, description, authentication, or Swagger configuration of an MCP service. The service type and protocol cannot be modified after creation.
   * The update process is executed asynchronously. After submission, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to query the processing result. The clientToken parameter does not currently provide idempotency guarantees. If the request result is not confirmed, query the current configuration and status first.
   * 
   * @param tmpReq - UpdateMcpRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMcpResponse
   */
  async updateMcpWithOptions(workspaceId: string, mcpServerId: string, tmpReq: $_model.UpdateMcpRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMcpResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMcpShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMcp",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMcpResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMcpResponse({}));
  }

  /**
   * Updates the address, description, authentication, or Swagger configuration of a specified MCP service. The MCP type and protocol cannot be modified after creation. The update process is asynchronous.
   * 
   * @remarks
   * Updates the address, description, authentication, or Swagger configuration of an MCP service. The service type and protocol cannot be modified after creation.
   * The update process is executed asynchronously. After submission, call [GetMcp](https://api.aliyun.com/document/AgentCore/2026-08-04/GetMcp) to query the processing result. The clientToken parameter does not currently provide idempotency guarantees. If the request result is not confirmed, query the current configuration and status first.
   * 
   * @param request - UpdateMcpRequest
   * @returns UpdateMcpResponse
   */
  async updateMcp(workspaceId: string, mcpServerId: string, request: $_model.UpdateMcpRequest): Promise<$_model.UpdateMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMcpWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Updates MCP parameters based on a template.
   * 
   * @remarks
   * Updates parameters based on the marketplace template bound to the MCP service to adjust the configuration of the templated service.
   * Updates the parameters exposed by the schema using the same template version bound during MCP creation, without upgrading the template version.
   * 
   * @param tmpReq - UpdateMcpTemplateConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMcpTemplateConfigResponse
   */
  async updateMcpTemplateConfigWithOptions(workspaceId: string, mcpServerId: string, tmpReq: $_model.UpdateMcpTemplateConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMcpTemplateConfigResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMcpTemplateConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.templateVersion)) {
      query["templateVersion"] = request.templateVersion;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMcpTemplateConfig",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/template-config`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMcpTemplateConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMcpTemplateConfigResponse({}));
  }

  /**
   * Updates MCP parameters based on a template.
   * 
   * @remarks
   * Updates parameters based on the marketplace template bound to the MCP service to adjust the configuration of the templated service.
   * Updates the parameters exposed by the schema using the same template version bound during MCP creation, without upgrading the template version.
   * 
   * @param request - UpdateMcpTemplateConfigRequest
   * @returns UpdateMcpTemplateConfigResponse
   */
  async updateMcpTemplateConfig(workspaceId: string, mcpServerId: string, request: $_model.UpdateMcpTemplateConfigRequest): Promise<$_model.UpdateMcpTemplateConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMcpTemplateConfigWithOptions(workspaceId, mcpServerId, request, headers, runtime);
  }

  /**
   * Updates the content or metadata of a specified memory. At least one field must be provided for the update, and unprovided fields retain their original values. The metadata is fully replaced. Pass an empty object to clear the metadata.
   * 
   * @remarks
   * Updates the text or metadata of a long-term memory based on the memory ID.
   * 
   * @param tmpReq - UpdateMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryResponse
   */
  async updateMemoryWithOptions(workspaceId: string, memoryStoreName: string, memoryId: string, tmpReq: $_model.UpdateMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMemoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemory",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memories/${$dara.URL.percentEncode(memoryId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryResponse({}));
  }

  /**
   * Updates the content or metadata of a specified memory. At least one field must be provided for the update, and unprovided fields retain their original values. The metadata is fully replaced. Pass an empty object to clear the metadata.
   * 
   * @remarks
   * Updates the text or metadata of a long-term memory based on the memory ID.
   * 
   * @param request - UpdateMemoryRequest
   * @returns UpdateMemoryResponse
   */
  async updateMemory(workspaceId: string, memoryStoreName: string, memoryId: string, request: $_model.UpdateMemoryRequest): Promise<$_model.UpdateMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryWithOptions(workspaceId, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Updates the name, description, enabled status, or extraction strategy of a memory rule. You must specify at least one field to update. Unspecified fields remain unchanged.
   * 
   * @remarks
   * Updates the name, description, enabled status, or extraction strategy of a memory rule. You must specify at least one field to update. Unspecified fields remain unchanged.
   * 
   * @param tmpReq - UpdateMemoryRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryRuleResponse
   */
  async updateMemoryRuleWithOptions(workspaceId: string, memoryStoreName: string, ruleId: string, tmpReq: $_model.UpdateMemoryRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryRuleResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMemoryRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemoryRule",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}/memory-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryRuleResponse({}));
  }

  /**
   * Updates the name, description, enabled status, or extraction strategy of a memory rule. You must specify at least one field to update. Unspecified fields remain unchanged.
   * 
   * @remarks
   * Updates the name, description, enabled status, or extraction strategy of a memory rule. You must specify at least one field to update. Unspecified fields remain unchanged.
   * 
   * @param request - UpdateMemoryRuleRequest
   * @returns UpdateMemoryRuleResponse
   */
  async updateMemoryRule(workspaceId: string, memoryStoreName: string, ruleId: string, request: $_model.UpdateMemoryRuleRequest): Promise<$_model.UpdateMemoryRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryRuleWithOptions(workspaceId, memoryStoreName, ruleId, request, headers, runtime);
  }

  /**
   * Updates a memory store.
   * 
   * @remarks
   * Updates the mutable configurations of a long-term memory store to adjust the settings of an existing memory store.
   * 
   * @param tmpReq - UpdateMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryStoreResponse
   */
  async updateMemoryStoreWithOptions(workspaceId: string, memoryStoreName: string, tmpReq: $_model.UpdateMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryStoreResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMemoryStoreShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemoryStore",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/memorystores/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryStoreResponse({}));
  }

  /**
   * Updates a memory store.
   * 
   * @remarks
   * Updates the mutable configurations of a long-term memory store to adjust the settings of an existing memory store.
   * 
   * @param request - UpdateMemoryStoreRequest
   * @returns UpdateMemoryStoreResponse
   */
  async updateMemoryStore(workspaceId: string, memoryStoreName: string, request: $_model.UpdateMemoryStoreRequest): Promise<$_model.UpdateMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryStoreWithOptions(workspaceId, memoryStoreName, request, headers, runtime);
  }

  /**
   * Updates the description, context token limit, maximum output token count, or capability configuration of a specified model.
   * 
   * @remarks
   * Updates the description, context length, maximum output length, or capability configuration of a model.
   * ### Update rules
   * - Provide at least one non-`null` field among `description`, `contextSize`, `maxTokens`, and `capabilities`.
   * - Omitted fields or fields passed as `null` retain their original values.
   * - The `capabilities` object is replaced as a whole. Unsubmitted capabilities within the object are treated as `false`.
   * ### Impact on agents
   * After `contextSize`, `maxTokens`, or `capabilities` actually change, the platform asynchronously refreshes the managed Harness agents that reference this model, as well as the managed agents that use platform models (`modelSource=PLATFORM`). Modifying only the description or repeatedly submitting the same configuration does not trigger a refresh.
   * A successful response indicates that the model configuration has been saved. Verify the configuration by calling [GetModel](https://api.aliyun.com/document/AgentCore/2026-08-04/GetModel), and then check whether the configuration takes effect by calling the corresponding agent details API operation.
   * 
   * @param tmpReq - UpdateModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelResponse
   */
  async updateModelWithOptions(workspaceId: string, modelId: string, tmpReq: $_model.UpdateModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateModelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModel",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/models/${$dara.URL.percentEncode(modelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelResponse({}));
  }

  /**
   * Updates the description, context token limit, maximum output token count, or capability configuration of a specified model.
   * 
   * @remarks
   * Updates the description, context length, maximum output length, or capability configuration of a model.
   * ### Update rules
   * - Provide at least one non-`null` field among `description`, `contextSize`, `maxTokens`, and `capabilities`.
   * - Omitted fields or fields passed as `null` retain their original values.
   * - The `capabilities` object is replaced as a whole. Unsubmitted capabilities within the object are treated as `false`.
   * ### Impact on agents
   * After `contextSize`, `maxTokens`, or `capabilities` actually change, the platform asynchronously refreshes the managed Harness agents that reference this model, as well as the managed agents that use platform models (`modelSource=PLATFORM`). Modifying only the description or repeatedly submitting the same configuration does not trigger a refresh.
   * A successful response indicates that the model configuration has been saved. Verify the configuration by calling [GetModel](https://api.aliyun.com/document/AgentCore/2026-08-04/GetModel), and then check whether the configuration takes effect by calling the corresponding agent details API operation.
   * 
   * @param request - UpdateModelRequest
   * @returns UpdateModelResponse
   */
  async updateModel(workspaceId: string, modelId: string, request: $_model.UpdateModelRequest): Promise<$_model.UpdateModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelWithOptions(workspaceId, modelId, request, headers, runtime);
  }

  /**
   * Updates the mutable configurations of a specified model connection and resubmits the publishing task. The invocation protocol cannot be modified after creation.
   * 
   * @remarks
   * Updates the mutable configurations of a specified model connection and resubmits the publishing task. The invocation protocol cannot be modified after creation.
   * The request body must contain at least one non-null update field. Omitted fields or fields set to null retain their original values. When apiKeys is submitted, the provided list completely replaces all existing keys.
   * 
   * @param tmpReq - UpdateModelConnectionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelConnectionResponse
   */
  async updateModelConnectionWithOptions(workspaceId: string, connectionId: string, tmpReq: $_model.UpdateModelConnectionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelConnectionResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateModelConnectionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelConnection",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/model-connections/${$dara.URL.percentEncode(connectionId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelConnectionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelConnectionResponse({}));
  }

  /**
   * Updates the mutable configurations of a specified model connection and resubmits the publishing task. The invocation protocol cannot be modified after creation.
   * 
   * @remarks
   * Updates the mutable configurations of a specified model connection and resubmits the publishing task. The invocation protocol cannot be modified after creation.
   * The request body must contain at least one non-null update field. Omitted fields or fields set to null retain their original values. When apiKeys is submitted, the provided list completely replaces all existing keys.
   * 
   * @param request - UpdateModelConnectionRequest
   * @returns UpdateModelConnectionResponse
   */
  async updateModelConnection(workspaceId: string, connectionId: string, request: $_model.UpdateModelConnectionRequest): Promise<$_model.UpdateModelConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelConnectionWithOptions(workspaceId, connectionId, request, headers, runtime);
  }

  /**
   * Updates a service endpoint.
   * 
   * @remarks
   * Updates the name, bound version, authentication method, or elastic policy of a service endpoint. The top-level agentVersion is used to rebind the runtime source of the service endpoint. Router-type service endpoints and DEFAULT service endpoints of the GATEWAY_API_WITH_VPC_INGRESS or GATEWAY_API_WITH_PUBLIC_INGRESS type support independent operation. Rebinding or changing the elastic policy triggers an independent deployment of the service endpoint. DEFAULT service endpoints of the GATEWAY_API type support rebinding the agentVersion to switch to the target version within the namespace of the original gateway runtime instance. If the original gateway runtime instance is unavailable, ServiceEndpointTargetNotReady is returned. This type does not support elasticity updates. If updateElasticity is set to true, InvalidParameter is returned, and the elasticity configuration of the bound version is retained. When a DEFAULT service endpoint is rebound from latest to another version, if the same agent still has a service endpoint bound to latest that is not running independently, Operation.Conflict is returned. Runtimes with the same target and normalized configuration are not repeatedly published. An explicit submission can trigger initial initialization or a retry of a failed task. A successful response does not indicate that the deployment is complete. You must check the status of the service endpoint to confirm the deployment status.
   * 
   * @param tmpReq - UpdateServiceEndpointRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceEndpointResponse
   */
  async updateServiceEndpointWithOptions(workspaceId: string, serviceEndpointId: string, tmpReq: $_model.UpdateServiceEndpointRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceEndpointResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateServiceEndpointShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceEndpoint",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/service-endpoints/${$dara.URL.percentEncode(serviceEndpointId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceEndpointResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceEndpointResponse({}));
  }

  /**
   * Updates a service endpoint.
   * 
   * @remarks
   * Updates the name, bound version, authentication method, or elastic policy of a service endpoint. The top-level agentVersion is used to rebind the runtime source of the service endpoint. Router-type service endpoints and DEFAULT service endpoints of the GATEWAY_API_WITH_VPC_INGRESS or GATEWAY_API_WITH_PUBLIC_INGRESS type support independent operation. Rebinding or changing the elastic policy triggers an independent deployment of the service endpoint. DEFAULT service endpoints of the GATEWAY_API type support rebinding the agentVersion to switch to the target version within the namespace of the original gateway runtime instance. If the original gateway runtime instance is unavailable, ServiceEndpointTargetNotReady is returned. This type does not support elasticity updates. If updateElasticity is set to true, InvalidParameter is returned, and the elasticity configuration of the bound version is retained. When a DEFAULT service endpoint is rebound from latest to another version, if the same agent still has a service endpoint bound to latest that is not running independently, Operation.Conflict is returned. Runtimes with the same target and normalized configuration are not repeatedly published. An explicit submission can trigger initial initialization or a retry of a failed task. A successful response does not indicate that the deployment is complete. You must check the status of the service endpoint to confirm the deployment status.
   * 
   * @param request - UpdateServiceEndpointRequest
   * @returns UpdateServiceEndpointResponse
   */
  async updateServiceEndpoint(workspaceId: string, serviceEndpointId: string, request: $_model.UpdateServiceEndpointRequest): Promise<$_model.UpdateServiceEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceEndpointWithOptions(workspaceId, serviceEndpointId, request, headers, runtime);
  }

  /**
   * Updates the business tags of a specified skill. Other attributes that are not specified remain unchanged.
   * 
   * @remarks
   * Updates the business tags of a specified skill. Other attributes that are not specified remain unchanged.
   * 
   * @param tmpReq - UpdateSkillBizTagsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSkillBizTagsResponse
   */
  async updateSkillBizTagsWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.UpdateSkillBizTagsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSkillBizTagsResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSkillBizTagsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSkillBizTags",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/biz-tags`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSkillBizTagsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSkillBizTagsResponse({}));
  }

  /**
   * Updates the business tags of a specified skill. Other attributes that are not specified remain unchanged.
   * 
   * @remarks
   * Updates the business tags of a specified skill. Other attributes that are not specified remain unchanged.
   * 
   * @param request - UpdateSkillBizTagsRequest
   * @returns UpdateSkillBizTagsResponse
   */
  async updateSkillBizTags(workspaceId: string, skillName: string, request: $_model.UpdateSkillBizTagsRequest): Promise<$_model.UpdateSkillBizTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSkillBizTagsWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Updates the version labels and their mappings for a specified skill.
   * 
   * @remarks
   * Updates the version labels and their mappings for a specified skill.
   * 
   * @param tmpReq - UpdateSkillLabelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSkillLabelsResponse
   */
  async updateSkillLabelsWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.UpdateSkillLabelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSkillLabelsResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSkillLabelsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSkillLabels",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/labels`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSkillLabelsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSkillLabelsResponse({}));
  }

  /**
   * Updates the version labels and their mappings for a specified skill.
   * 
   * @remarks
   * Updates the version labels and their mappings for a specified skill.
   * 
   * @param request - UpdateSkillLabelsRequest
   * @returns UpdateSkillLabelsResponse
   */
  async updateSkillLabels(workspaceId: string, skillName: string, request: $_model.UpdateSkillLabelsRequest): Promise<$_model.UpdateSkillLabelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSkillLabelsWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Updates the metadata of a skill in a specified workspace. Currently, this operation supports setting or clearing the display name.
   * 
   * @param tmpReq - UpdateSkillMetaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSkillMetaResponse
   */
  async updateSkillMetaWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.UpdateSkillMetaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSkillMetaResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSkillMetaShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSkillMeta",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/meta`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSkillMetaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSkillMetaResponse({}));
  }

  /**
   * Updates the metadata of a skill in a specified workspace. Currently, this operation supports setting or clearing the display name.
   * 
   * @param request - UpdateSkillMetaRequest
   * @returns UpdateSkillMetaResponse
   */
  async updateSkillMeta(workspaceId: string, skillName: string, request: $_model.UpdateSkillMetaRequest): Promise<$_model.UpdateSkillMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSkillMetaWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Updates the visibility scope of a specified skill.
   * 
   * @remarks
   * Updates the visibility scope of a specified skill.
   * 
   * @param tmpReq - UpdateSkillScopeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSkillScopeResponse
   */
  async updateSkillScopeWithOptions(workspaceId: string, skillName: string, tmpReq: $_model.UpdateSkillScopeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSkillScopeResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSkillScopeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSkillScope",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skills/${$dara.URL.percentEncode(skillName)}/scope`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSkillScopeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSkillScopeResponse({}));
  }

  /**
   * Updates the visibility scope of a specified skill.
   * 
   * @remarks
   * Updates the visibility scope of a specified skill.
   * 
   * @param request - UpdateSkillScopeRequest
   * @returns UpdateSkillScopeResponse
   */
  async updateSkillScope(workspaceId: string, skillName: string, request: $_model.UpdateSkillScopeRequest): Promise<$_model.UpdateSkillScopeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSkillScopeWithOptions(workspaceId, skillName, request, headers, runtime);
  }

  /**
   * Updates the description and members of a specified team. When users or agents are passed, the corresponding member list is replaced based on full overwrite semantics. Member lists that are not passed remain unchanged. The team name cannot be modified after creation.
   * 
   * @remarks
   * Updates the description and members of a specified team.
   * 
   * @param tmpReq - UpdateTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTeamResponse
   */
  async updateTeamWithOptions(workspaceId: string, teamId: string, tmpReq: $_model.UpdateTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTeamResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateTeamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTeam",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/teams/${$dara.URL.percentEncode(teamId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTeamResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTeamResponse({}));
  }

  /**
   * Updates the description and members of a specified team. When users or agents are passed, the corresponding member list is replaced based on full overwrite semantics. Member lists that are not passed remain unchanged. The team name cannot be modified after creation.
   * 
   * @remarks
   * Updates the description and members of a specified team.
   * 
   * @param request - UpdateTeamRequest
   * @returns UpdateTeamResponse
   */
  async updateTeam(workspaceId: string, teamId: string, request: $_model.UpdateTeamRequest): Promise<$_model.UpdateTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTeamWithOptions(workspaceId, teamId, request, headers, runtime);
  }

  /**
   * Updates the display name, email address, or note of a specified user. You must specify at least one of the displayName, email, and note parameters. Unspecified attributes remain unchanged. The username cannot be modified after creation.
   * 
   * @remarks
   * Updates the display name, email address, or note of a specified user.
   * 
   * @param tmpReq - UpdateUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserResponse
   */
  async updateUserWithOptions(workspaceId: string, agentCoreUserId: string, tmpReq: $_model.UpdateUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUser",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/users/${$dara.URL.percentEncode(agentCoreUserId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserResponse({}));
  }

  /**
   * Updates the display name, email address, or note of a specified user. You must specify at least one of the displayName, email, and note parameters. Unspecified attributes remain unchanged. The username cannot be modified after creation.
   * 
   * @remarks
   * Updates the display name, email address, or note of a specified user.
   * 
   * @param request - UpdateUserRequest
   * @returns UpdateUserResponse
   */
  async updateUser(workspaceId: string, agentCoreUserId: string, request: $_model.UpdateUserRequest): Promise<$_model.UpdateUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUserWithOptions(workspaceId, agentCoreUserId, request, headers, runtime);
  }

  /**
   * Updates the name or network configuration of a workspace. Only workspaces in the Initialized state can be updated. Status, TenantId, and RegionId are maintained by the server and cannot be modified through this operation.
   * 
   * @remarks
   * Updates the name or network configuration of a workspace to adjust workspace information and the private network access environment for agents.
   * The workspace must be in the `Initialized` state. To enable VPC networking, set `Enabled` in the network configuration to `true`, and provide both `VpcId` and at least one `VSwitchIds`.
   * 
   * @param tmpReq - UpdateWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWorkspaceResponse
   */
  async updateWorkspaceWithOptions(workspaceId: string, tmpReq: $_model.UpdateWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWorkspaceResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWorkspaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWorkspace",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWorkspaceResponse({}));
  }

  /**
   * Updates the name or network configuration of a workspace. Only workspaces in the Initialized state can be updated. Status, TenantId, and RegionId are maintained by the server and cannot be modified through this operation.
   * 
   * @remarks
   * Updates the name or network configuration of a workspace to adjust workspace information and the private network access environment for agents.
   * The workspace must be in the `Initialized` state. To enable VPC networking, set `Enabled` in the network configuration to `true`, and provide both `VpcId` and at least one `VSwitchIds`.
   * 
   * @param request - UpdateWorkspaceRequest
   * @returns UpdateWorkspaceResponse
   */
  async updateWorkspace(workspaceId: string, request: $_model.UpdateWorkspaceRequest): Promise<$_model.UpdateWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWorkspaceWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Replaces the pull role by using the confirmed list of associated agents. Re-confirmation is required if the role or the list changes.
   * 
   * @remarks
   * Verifies that the target role can access the instance. During write operations, it atomically checks the role revision and the complete set of agent IDs corresponding to the impactToken. If either changes, a 409 error is returned and the effective role is retained. If both change, AcrConfigRoleChanged is returned with higher priority. After the role takes effect, subsequent pulls and newly created cache replication tasks use the new role. Existing replication tasks continue to use the role from their startup time, and the image digest of the agent version remains unchanged.
   * 
   * @param tmpReq - UpdateWorkspaceCrossAccountAcrConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWorkspaceCrossAccountAcrConfigResponse
   */
  async updateWorkspaceCrossAccountAcrConfigWithOptions(workspaceId: string, instanceId: string, tmpReq: $_model.UpdateWorkspaceCrossAccountAcrConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWorkspaceCrossAccountAcrConfigResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWorkspaceCrossAccountAcrConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWorkspaceCrossAccountAcrConfig",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/cross-account-acr-configs/${$dara.URL.percentEncode(instanceId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWorkspaceCrossAccountAcrConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWorkspaceCrossAccountAcrConfigResponse({}));
  }

  /**
   * Replaces the pull role by using the confirmed list of associated agents. Re-confirmation is required if the role or the list changes.
   * 
   * @remarks
   * Verifies that the target role can access the instance. During write operations, it atomically checks the role revision and the complete set of agent IDs corresponding to the impactToken. If either changes, a 409 error is returned and the effective role is retained. If both change, AcrConfigRoleChanged is returned with higher priority. After the role takes effect, subsequent pulls and newly created cache replication tasks use the new role. Existing replication tasks continue to use the role from their startup time, and the image digest of the agent version remains unchanged.
   * 
   * @param request - UpdateWorkspaceCrossAccountAcrConfigRequest
   * @returns UpdateWorkspaceCrossAccountAcrConfigResponse
   */
  async updateWorkspaceCrossAccountAcrConfig(workspaceId: string, instanceId: string, request: $_model.UpdateWorkspaceCrossAccountAcrConfigRequest): Promise<$_model.UpdateWorkspaceCrossAccountAcrConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWorkspaceCrossAccountAcrConfigWithOptions(workspaceId, instanceId, request, headers, runtime);
  }

  /**
   * Retrieves an uploaded AgentSpec ZIP package from OSS, parses it, and imports the AgentSpec into the current workspace.
   * 
   * @remarks
   * Retrieves an uploaded agent template ZIP package from OSS, parses it, and imports the agent template into the current workspace.
   * 
   * @param tmpReq - UploadAgentSpecViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadAgentSpecViaOssResponse
   */
  async uploadAgentSpecViaOssWithOptions(workspaceId: string, tmpReq: $_model.UploadAgentSpecViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadAgentSpecViaOssResponse> {
    tmpReq.validate();
    let request = new $_model.UploadAgentSpecViaOssShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadAgentSpecViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-spec-actions/upload-via-oss`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadAgentSpecViaOssResponse>(await this.callApi(params, req, runtime), new $_model.UploadAgentSpecViaOssResponse({}));
  }

  /**
   * Retrieves an uploaded AgentSpec ZIP package from OSS, parses it, and imports the AgentSpec into the current workspace.
   * 
   * @remarks
   * Retrieves an uploaded agent template ZIP package from OSS, parses it, and imports the agent template into the current workspace.
   * 
   * @param request - UploadAgentSpecViaOssRequest
   * @returns UploadAgentSpecViaOssResponse
   */
  async uploadAgentSpecViaOss(workspaceId: string, request: $_model.UploadAgentSpecViaOssRequest): Promise<$_model.UploadAgentSpecViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadAgentSpecViaOssWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Uploads a protected original document to a knowledge base.
   * 
   * @remarks
   * Verifies the customer key and current authorization, and submits the original document after envelope encryption with the bound key. Only the same file can be replayed for the same asset ID. Accepted uploads are not automatically processed.
   * 
   * @param tmpReq - UploadProtectedOriginalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadProtectedOriginalResponse
   */
  async uploadProtectedOriginalWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.UploadProtectedOriginalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadProtectedOriginalResponse> {
    tmpReq.validate();
    let request = new $_model.UploadProtectedOriginalShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadProtectedOriginal",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/content`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadProtectedOriginalResponse>(await this.callApi(params, req, runtime), new $_model.UploadProtectedOriginalResponse({}));
  }

  /**
   * Uploads a protected original document to a knowledge base.
   * 
   * @remarks
   * Verifies the customer key and current authorization, and submits the original document after envelope encryption with the bound key. Only the same file can be replayed for the same asset ID. Accepted uploads are not automatically processed.
   * 
   * @param request - UploadProtectedOriginalRequest
   * @returns UploadProtectedOriginalResponse
   */
  async uploadProtectedOriginal(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.UploadProtectedOriginalRequest): Promise<$_model.UploadProtectedOriginalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadProtectedOriginalWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Uploads a part of a protected original file for a knowledge base.
   * 
   * @remarks
   * Each part is independently authenticated and encrypted for temporary storage. After all parts are uploaded, call CompleteProtectedOriginalUpload.
   * 
   * @param tmpReq - UploadProtectedOriginalPartRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadProtectedOriginalPartResponse
   */
  async uploadProtectedOriginalPartWithOptions(workspaceId: string, knowledgeBaseId: string, assetId: string, tmpReq: $_model.UploadProtectedOriginalPartRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadProtectedOriginalPartResponse> {
    tmpReq.validate();
    let request = new $_model.UploadProtectedOriginalPartShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadProtectedOriginalPart",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/knowledge-bases/${$dara.URL.percentEncode(knowledgeBaseId)}/assets/${$dara.URL.percentEncode(assetId)}/original/parts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadProtectedOriginalPartResponse>(await this.callApi(params, req, runtime), new $_model.UploadProtectedOriginalPartResponse({}));
  }

  /**
   * Uploads a part of a protected original file for a knowledge base.
   * 
   * @remarks
   * Each part is independently authenticated and encrypted for temporary storage. After all parts are uploaded, call CompleteProtectedOriginalUpload.
   * 
   * @param request - UploadProtectedOriginalPartRequest
   * @returns UploadProtectedOriginalPartResponse
   */
  async uploadProtectedOriginalPart(workspaceId: string, knowledgeBaseId: string, assetId: string, request: $_model.UploadProtectedOriginalPartRequest): Promise<$_model.UploadProtectedOriginalPartResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadProtectedOriginalPartWithOptions(workspaceId, knowledgeBaseId, assetId, request, headers, runtime);
  }

  /**
   * Imports a skill into the current workspace by retrieving and parsing an uploaded skill ZIP package from OSS.
   * 
   * @remarks
   * Imports a skill into the current workspace by retrieving and parsing an uploaded skill ZIP package from OSS.
   * 
   * @param tmpReq - UploadSkillViaOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadSkillViaOssResponse
   */
  async uploadSkillViaOssWithOptions(workspaceId: string, tmpReq: $_model.UploadSkillViaOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadSkillViaOssResponse> {
    tmpReq.validate();
    let request = new $_model.UploadSkillViaOssShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadSkillViaOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/skill-actions/upload-via-oss`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadSkillViaOssResponse>(await this.callApi(params, req, runtime), new $_model.UploadSkillViaOssResponse({}));
  }

  /**
   * Imports a skill into the current workspace by retrieving and parsing an uploaded skill ZIP package from OSS.
   * 
   * @remarks
   * Imports a skill into the current workspace by retrieving and parsing an uploaded skill ZIP package from OSS.
   * 
   * @param request - UploadSkillViaOssRequest
   * @returns UploadSkillViaOssResponse
   */
  async uploadSkillViaOss(workspaceId: string, request: $_model.UploadSkillViaOssRequest): Promise<$_model.UploadSkillViaOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadSkillViaOssWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Validates the read permissions of the workspace role on a specified OSS code package object, and returns the source URI and package information.
   * 
   * @remarks
   * Checks the read conditions and package information of a specified OSS object before submitting the code package for deployment, and obtains the source URI for subsequent deployment.
   * ### Request and validation scope
   * In the JSON request body, specify `ossBucketName` and the complete `ossObjectName`. Do not specify the HTTPS download URL. The object extension must be ZIP or TAR.GZ, and the compressed size must be between 1 and 500,000,000 bytes.
   * This operation uses the workspace role to check the object metadata and read permissions, and returns the `sourceUri`, file name, size, and format.
   * ### Subsequent deployment
   * Passing the validation indicates that the object check is successful, but does not mean that the archive content is complete or ready to start. Submit the returned `sourceUri` to [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent). The system will recheck the object and save a fixed copy upon submission.
   * This operation is an optional precheck and is not a required step for creating or updating an agent.
   * 
   * @param tmpReq - ValidateAgentCodePackageFromOssRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateAgentCodePackageFromOssResponse
   */
  async validateAgentCodePackageFromOssWithOptions(workspaceId: string, tmpReq: $_model.ValidateAgentCodePackageFromOssRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateAgentCodePackageFromOssResponse> {
    tmpReq.validate();
    let request = new $_model.ValidateAgentCodePackageFromOssShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateAgentCodePackageFromOss",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-code-packages/validate-from-oss`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateAgentCodePackageFromOssResponse>(await this.callApi(params, req, runtime), new $_model.ValidateAgentCodePackageFromOssResponse({}));
  }

  /**
   * Validates the read permissions of the workspace role on a specified OSS code package object, and returns the source URI and package information.
   * 
   * @remarks
   * Checks the read conditions and package information of a specified OSS object before submitting the code package for deployment, and obtains the source URI for subsequent deployment.
   * ### Request and validation scope
   * In the JSON request body, specify `ossBucketName` and the complete `ossObjectName`. Do not specify the HTTPS download URL. The object extension must be ZIP or TAR.GZ, and the compressed size must be between 1 and 500,000,000 bytes.
   * This operation uses the workspace role to check the object metadata and read permissions, and returns the `sourceUri`, file name, size, and format.
   * ### Subsequent deployment
   * Passing the validation indicates that the object check is successful, but does not mean that the archive content is complete or ready to start. Submit the returned `sourceUri` to [CreateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/CreateCustomAgent) or [UpdateCustomAgent](https://api.aliyun.com/document/AgentCore/2026-08-04/UpdateCustomAgent). The system will recheck the object and save a fixed copy upon submission.
   * This operation is an optional precheck and is not a required step for creating or updating an agent.
   * 
   * @param request - ValidateAgentCodePackageFromOssRequest
   * @returns ValidateAgentCodePackageFromOssResponse
   */
  async validateAgentCodePackageFromOss(workspaceId: string, request: $_model.ValidateAgentCodePackageFromOssRequest): Promise<$_model.ValidateAgentCodePackageFromOssResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.validateAgentCodePackageFromOssWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries the binding status of the authorization policy for the code package source bucket to the current workspace resource role.
   * 
   * @remarks
   * Queries whether the read authorization for the code package source bucket is bound to the workspace resource role to determine whether supplementary authorization is required.
   * ### Query results
   * `ossBucketName` is passed as a query parameter. `authorizationStatus=AUTHORIZED` indicates that the policy is bound, and `UNAUTHORIZED` indicates that it is not bound.
   * A bound policy does not mean that a specific code package object definitely exists or is readable. To check an object, call [ValidateAgentCodePackageFromOss](https://api.aliyun.com/document/AgentCore/2026-08-04/ValidateAgentCodePackageFromOss). To obtain an authorization link, call [GetAgentCodePackageOssRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageOssRamAuthorizeUrl).
   * 
   * @param request - VerifyAgentCodePackageOssRamAuthorizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyAgentCodePackageOssRamAuthorizationResponse
   */
  async verifyAgentCodePackageOssRamAuthorizationWithOptions(workspaceId: string, request: $_model.VerifyAgentCodePackageOssRamAuthorizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyAgentCodePackageOssRamAuthorizationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ossBucketName)) {
      query["ossBucketName"] = request.ossBucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyAgentCodePackageOssRamAuthorization",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agent-code-packages/oss/authorize/verify`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyAgentCodePackageOssRamAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.VerifyAgentCodePackageOssRamAuthorizationResponse({}));
  }

  /**
   * Queries the binding status of the authorization policy for the code package source bucket to the current workspace resource role.
   * 
   * @remarks
   * Queries whether the read authorization for the code package source bucket is bound to the workspace resource role to determine whether supplementary authorization is required.
   * ### Query results
   * `ossBucketName` is passed as a query parameter. `authorizationStatus=AUTHORIZED` indicates that the policy is bound, and `UNAUTHORIZED` indicates that it is not bound.
   * A bound policy does not mean that a specific code package object definitely exists or is readable. To check an object, call [ValidateAgentCodePackageFromOss](https://api.aliyun.com/document/AgentCore/2026-08-04/ValidateAgentCodePackageFromOss). To obtain an authorization link, call [GetAgentCodePackageOssRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetAgentCodePackageOssRamAuthorizeUrl).
   * 
   * @param request - VerifyAgentCodePackageOssRamAuthorizationRequest
   * @returns VerifyAgentCodePackageOssRamAuthorizationResponse
   */
  async verifyAgentCodePackageOssRamAuthorization(workspaceId: string, request: $_model.VerifyAgentCodePackageOssRamAuthorizationRequest): Promise<$_model.VerifyAgentCodePackageOssRamAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyAgentCodePackageOssRamAuthorizationWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Validates whether one or more Qoder service account keys are available at a specified site. This operation does not save the keys or modify the connector status.
   * 
   * @remarks
   * Validates Qoder service account keys at a specified site to check whether the credentials are available before you enable or update a connector. You can submit multiple keys at the same time. The response returns a list of invalid service account keys.
   * 
   * @param tmpReq - VerifyConnectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyConnectorResponse
   */
  async verifyConnectorWithOptions(workspaceId: string, connectorName: string, tmpReq: $_model.VerifyConnectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyConnectorResponse> {
    tmpReq.validate();
    let request = new $_model.VerifyConnectorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyConnector",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/connectors/${$dara.URL.percentEncode(connectorName)}/actions/verify`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyConnectorResponse>(await this.callApi(params, req, runtime), new $_model.VerifyConnectorResponse({}));
  }

  /**
   * Validates whether one or more Qoder service account keys are available at a specified site. This operation does not save the keys or modify the connector status.
   * 
   * @remarks
   * Validates Qoder service account keys at a specified site to check whether the credentials are available before you enable or update a connector. You can submit multiple keys at the same time. The response returns a list of invalid service account keys.
   * 
   * @param request - VerifyConnectorRequest
   * @returns VerifyConnectorResponse
   */
  async verifyConnector(workspaceId: string, connectorName: string, request: $_model.VerifyConnectorRequest): Promise<$_model.VerifyConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyConnectorWithOptions(workspaceId, connectorName, request, headers, runtime);
  }

  /**
   * Queries the authorization status of a workspace resource role for a specified Container Registry Enterprise Edition repository.
   * 
   * @remarks
   * Queries the authorization status of a workspace resource role for a specified Container Registry Enterprise Edition image repository to determine whether to proceed with image preparation or grant additional authorizations.
   * ### Request parameters
   * The `acrInstanceId`, `namespace`, and `repository` parameters use Query parameters and must be consistent with the target used when obtaining the authorization URL.
   * ### Authorization and deployment
   * `authorizationStatus=AUTHORIZED` indicates that the target authorization for the selected role is satisfied, and `UNAUTHORIZED` indicates that it is not yet satisfied. If authorization is required, call [GetWorkspaceAcrRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAcrRamAuthorizeUrl) and confirm on the RAM page.
   * The authorization status is checked separately from whether the specific image tag exists and whether the pull network is reachable.
   * 
   * @param request - VerifyWorkspaceAcrRamAuthorizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyWorkspaceAcrRamAuthorizationResponse
   */
  async verifyWorkspaceAcrRamAuthorizationWithOptions(workspaceId: string, request: $_model.VerifyWorkspaceAcrRamAuthorizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyWorkspaceAcrRamAuthorizationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acrInstanceId)) {
      query["acrInstanceId"] = request.acrInstanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.repository)) {
      query["repository"] = request.repository;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyWorkspaceAcrRamAuthorization",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/acr/authorize/verify`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyWorkspaceAcrRamAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.VerifyWorkspaceAcrRamAuthorizationResponse({}));
  }

  /**
   * Queries the authorization status of a workspace resource role for a specified Container Registry Enterprise Edition repository.
   * 
   * @remarks
   * Queries the authorization status of a workspace resource role for a specified Container Registry Enterprise Edition image repository to determine whether to proceed with image preparation or grant additional authorizations.
   * ### Request parameters
   * The `acrInstanceId`, `namespace`, and `repository` parameters use Query parameters and must be consistent with the target used when obtaining the authorization URL.
   * ### Authorization and deployment
   * `authorizationStatus=AUTHORIZED` indicates that the target authorization for the selected role is satisfied, and `UNAUTHORIZED` indicates that it is not yet satisfied. If authorization is required, call [GetWorkspaceAcrRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAcrRamAuthorizeUrl) and confirm on the RAM page.
   * The authorization status is checked separately from whether the specific image tag exists and whether the pull network is reachable.
   * 
   * @param request - VerifyWorkspaceAcrRamAuthorizationRequest
   * @returns VerifyWorkspaceAcrRamAuthorizationResponse
   */
  async verifyWorkspaceAcrRamAuthorization(workspaceId: string, request: $_model.VerifyWorkspaceAcrRamAuthorizationRequest): Promise<$_model.VerifyWorkspaceAcrRamAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyWorkspaceAcrRamAuthorizationWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Queries whether the workspace resource role has been granted access to the specified NAS (AgenticFS) access point for subsequent agent mount configurations.
   * 
   * @remarks
   * Checks whether the workspace has been granted access to the specified AgenticFS access point for subsequent agent file mount configurations.
   * [AgenticFS](https://www.alibabacloud.com/help/en/nas/product-overview/agenticfs-overview) is a storage type of File Storage NAS designed for AI agents. Access points provide mount entries for file spaces.
   * ### Query and what to do next
   * For the `server` query parameter, specify the access point domain name without the protocol, port, or path. Keep it consistent with the value used when obtaining the authorization link.
   * | `authorizationStatus` | What to do next |
   * | --- | --- |
   * | `AUTHORIZED` | Authorization is complete. You can continue to configure `agenticFsMounts` for the agent. |
   * | `UNAUTHORIZED` | Obtain the link by calling [GetWorkspaceAgenticFsMountRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAgenticFsMountRamAuthorizeUrl), complete the authorization, and then query again. |
   * After the authorization is complete, you must still commit the mount configuration in the agent and check the configuration processing result in the agent details. The mount folder must already exist, the access point must be in the VPC associated with the workspace, and VPC access must be enabled for the agent.
   * 
   * @param request - VerifyWorkspaceAgenticFsMountRamAuthorizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyWorkspaceAgenticFsMountRamAuthorizationResponse
   */
  async verifyWorkspaceAgenticFsMountRamAuthorizationWithOptions(workspaceId: string, request: $_model.VerifyWorkspaceAgenticFsMountRamAuthorizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyWorkspaceAgenticFsMountRamAuthorizationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.server)) {
      query["server"] = request.server;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyWorkspaceAgenticFsMountRamAuthorization",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/agentic-fs/authorize/verify`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyWorkspaceAgenticFsMountRamAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.VerifyWorkspaceAgenticFsMountRamAuthorizationResponse({}));
  }

  /**
   * Queries whether the workspace resource role has been granted access to the specified NAS (AgenticFS) access point for subsequent agent mount configurations.
   * 
   * @remarks
   * Checks whether the workspace has been granted access to the specified AgenticFS access point for subsequent agent file mount configurations.
   * [AgenticFS](https://www.alibabacloud.com/help/en/nas/product-overview/agenticfs-overview) is a storage type of File Storage NAS designed for AI agents. Access points provide mount entries for file spaces.
   * ### Query and what to do next
   * For the `server` query parameter, specify the access point domain name without the protocol, port, or path. Keep it consistent with the value used when obtaining the authorization link.
   * | `authorizationStatus` | What to do next |
   * | --- | --- |
   * | `AUTHORIZED` | Authorization is complete. You can continue to configure `agenticFsMounts` for the agent. |
   * | `UNAUTHORIZED` | Obtain the link by calling [GetWorkspaceAgenticFsMountRamAuthorizeUrl](https://api.aliyun.com/document/AgentCore/2026-08-04/GetWorkspaceAgenticFsMountRamAuthorizeUrl), complete the authorization, and then query again. |
   * After the authorization is complete, you must still commit the mount configuration in the agent and check the configuration processing result in the agent details. The mount folder must already exist, the access point must be in the VPC associated with the workspace, and VPC access must be enabled for the agent.
   * 
   * @param request - VerifyWorkspaceAgenticFsMountRamAuthorizationRequest
   * @returns VerifyWorkspaceAgenticFsMountRamAuthorizationResponse
   */
  async verifyWorkspaceAgenticFsMountRamAuthorization(workspaceId: string, request: $_model.VerifyWorkspaceAgenticFsMountRamAuthorizationRequest): Promise<$_model.VerifyWorkspaceAgenticFsMountRamAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyWorkspaceAgenticFsMountRamAuthorizationWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Verifies the OSS mount authorization for a workspace, or checks and updates the authorization status of the default OSS storage for the workspace.
   * 
   * @remarks
   * Verifies the OSS mount authorization for a workspace, or checks and updates the authorization status of the default OSS storage for the workspace.
   * ### Two query scopes
   * | Query parameter `bucketName` | Behavior |
   * | --- | --- |
   * | Bucket name provided | Checks the mount authorization of the bucket for the workspace resource role without modifying the default OSS binding. |
   * | Omitted | Checks the authorization of the default private OSS storage for the workspace and updates its authorization status. |
   * ### Return status
   * `AUTHORIZED` indicates authorized, `UNAUTHORIZED` indicates unauthorized, and `NOT_REQUIRED` indicates no authorization required. The authorization status does not indicate whether the specific mount directory exists or the instance has completed the mount.
   * If the target is to read from a code package source, use [VerifyAgentCodePackageOssRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyAgentCodePackageOssRamAuthorization). Do not mix code package verification with runtime directory mounting.
   * 
   * @param request - VerifyWorkspaceOssMountRamAuthorizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyWorkspaceOssMountRamAuthorizationResponse
   */
  async verifyWorkspaceOssMountRamAuthorizationWithOptions(workspaceId: string, request: $_model.VerifyWorkspaceOssMountRamAuthorizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyWorkspaceOssMountRamAuthorizationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bucketName)) {
      query["bucketName"] = request.bucketName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyWorkspaceOssMountRamAuthorization",
      version: "2026-08-04",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspaceId)}/oss-mount/authorize/verify`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyWorkspaceOssMountRamAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.VerifyWorkspaceOssMountRamAuthorizationResponse({}));
  }

  /**
   * Verifies the OSS mount authorization for a workspace, or checks and updates the authorization status of the default OSS storage for the workspace.
   * 
   * @remarks
   * Verifies the OSS mount authorization for a workspace, or checks and updates the authorization status of the default OSS storage for the workspace.
   * ### Two query scopes
   * | Query parameter `bucketName` | Behavior |
   * | --- | --- |
   * | Bucket name provided | Checks the mount authorization of the bucket for the workspace resource role without modifying the default OSS binding. |
   * | Omitted | Checks the authorization of the default private OSS storage for the workspace and updates its authorization status. |
   * ### Return status
   * `AUTHORIZED` indicates authorized, `UNAUTHORIZED` indicates unauthorized, and `NOT_REQUIRED` indicates no authorization required. The authorization status does not indicate whether the specific mount directory exists or the instance has completed the mount.
   * If the target is to read from a code package source, use [VerifyAgentCodePackageOssRamAuthorization](https://api.aliyun.com/document/AgentCore/2026-08-04/VerifyAgentCodePackageOssRamAuthorization). Do not mix code package verification with runtime directory mounting.
   * 
   * @param request - VerifyWorkspaceOssMountRamAuthorizationRequest
   * @returns VerifyWorkspaceOssMountRamAuthorizationResponse
   */
  async verifyWorkspaceOssMountRamAuthorization(workspaceId: string, request: $_model.VerifyWorkspaceOssMountRamAuthorizationRequest): Promise<$_model.VerifyWorkspaceOssMountRamAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyWorkspaceOssMountRamAuthorizationWithOptions(workspaceId, request, headers, runtime);
  }

}
