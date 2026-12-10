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
    this._productId = "ATS";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ats", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 按 WorkspaceId、SessionId、RunId 取消指定轮。
   * 
   * @remarks
   * 按 WorkspaceId、SessionId、RunId 取消指定轮。返回本次观察到的 Data.Status。重复取消可沿用原标识。cancel_requested 表示已经受理，可用 GetSession(W,S,RunId) 读取 RequestedRun.Status 或接回流观察终态。例：取消当前 ActiveRunId 后查询其最终状态。后台测试另用测试任务操作。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - CancelSessionRunRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelSessionRunResponse
   */
  async cancelSessionRunWithOptions(request: $_model.CancelSessionRunRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelSessionRunResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelSessionRun",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelSessionRunResponse>(await this.callApi(params, req, runtime), new $_model.CancelSessionRunResponse({}));
  }

  /**
   * 按 WorkspaceId、SessionId、RunId 取消指定轮。
   * 
   * @remarks
   * 按 WorkspaceId、SessionId、RunId 取消指定轮。返回本次观察到的 Data.Status。重复取消可沿用原标识。cancel_requested 表示已经受理，可用 GetSession(W,S,RunId) 读取 RequestedRun.Status 或接回流观察终态。例：取消当前 ActiveRunId 后查询其最终状态。后台测试另用测试任务操作。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - CancelSessionRunRequest
   * @returns CancelSessionRunResponse
   */
  async cancelSessionRun(request: $_model.CancelSessionRunRequest): Promise<$_model.CancelSessionRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelSessionRunWithOptions(request, runtime);
  }

  /**
   * 确认已上传的文件并查询处理状态。
   * 
   * @remarks
   * 确认已上传的文件并查询处理状态。使用 CreateUpload 返回的 UploadId 标识本次上传。上传记录不存在时返回 ResourceNotFound（HTTP 404）。上传凭证过期时返回 ResourceNotFound（HTTP 410），请重新申请上传凭证。
   * 
   * @param request - CompleteUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CompleteUploadResponse
   */
  async completeUploadWithOptions(request: $_model.CompleteUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CompleteUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.uploadId)) {
      query["UploadId"] = request.uploadId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CompleteUpload",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CompleteUploadResponse>(await this.callApi(params, req, runtime), new $_model.CompleteUploadResponse({}));
  }

  /**
   * 确认已上传的文件并查询处理状态。
   * 
   * @remarks
   * 确认已上传的文件并查询处理状态。使用 CreateUpload 返回的 UploadId 标识本次上传。上传记录不存在时返回 ResourceNotFound（HTTP 404）。上传凭证过期时返回 ResourceNotFound（HTTP 410），请重新申请上传凭证。
   * 
   * @param request - CompleteUploadRequest
   * @returns CompleteUploadResponse
   */
  async completeUpload(request: $_model.CompleteUploadRequest): Promise<$_model.CompleteUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.completeUploadWithOptions(request, runtime);
  }

  /**
   * 创建知识文件。
   * 
   * @remarks
   * 创建知识文件。
   * 
   * @param request - CreateKnowledgeFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeFileResponse
   */
  async createKnowledgeFileWithOptions(request: $_model.CreateKnowledgeFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.knowledgeBaseId)) {
      query["KnowledgeBaseId"] = request.knowledgeBaseId;
    }

    if (!$dara.isNull(request.relativePath)) {
      query["RelativePath"] = request.relativePath;
    }

    if (!$dara.isNull(request.uploadId)) {
      query["UploadId"] = request.uploadId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeFile",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeFileResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeFileResponse({}));
  }

  /**
   * 创建知识文件。
   * 
   * @remarks
   * 创建知识文件。
   * 
   * @param request - CreateKnowledgeFileRequest
   * @returns CreateKnowledgeFileResponse
   */
  async createKnowledgeFile(request: $_model.CreateKnowledgeFileRequest): Promise<$_model.CreateKnowledgeFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createKnowledgeFileWithOptions(request, runtime);
  }

  /**
   * 创建空会话并返回 Data.SessionId。
   * 
   * @remarks
   * 创建空会话并返回 Data.SessionId。每次新建生成一个 ClientToken，响应丢失时沿用该 token 和原始标题重试。IdempotencyConflict 表示同一 token 的输入已改变，请核对原请求。示例：以 WorkspaceId 和 ClientToken="create-login-001" 创建，再调用 StartSessionRun。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - CreateSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSessionResponse
   */
  async createSessionWithOptions(request: $_model.CreateSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.modelTier)) {
      query["ModelTier"] = request.modelTier;
    }

    if (!$dara.isNull(request.thinkingOption)) {
      query["ThinkingOption"] = request.thinkingOption;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSession",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSessionResponse({}));
  }

  /**
   * 创建空会话并返回 Data.SessionId。
   * 
   * @remarks
   * 创建空会话并返回 Data.SessionId。每次新建生成一个 ClientToken，响应丢失时沿用该 token 和原始标题重试。IdempotencyConflict 表示同一 token 的输入已改变，请核对原请求。示例：以 WorkspaceId 和 ClientToken="create-login-001" 创建，再调用 StartSessionRun。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - CreateSessionRequest
   * @returns CreateSessionResponse
   */
  async createSession(request: $_model.CreateSessionRequest): Promise<$_model.CreateSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSessionWithOptions(request, runtime);
  }

  /**
   * 申请文件上传授权。
   * 
   * @remarks
   * 申请文件上传授权。
   * 
   * @param tmpReq - CreateUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUploadResponse
   */
  async createUploadWithOptions(tmpReq: $_model.CreateUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUploadResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUploadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.targetRef)) {
      request.targetRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.targetRef, "TargetRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.purpose)) {
      query["Purpose"] = request.purpose;
    }

    if (!$dara.isNull(request.sha256)) {
      query["Sha256"] = request.sha256;
    }

    if (!$dara.isNull(request.sizeBytes)) {
      query["SizeBytes"] = request.sizeBytes;
    }

    if (!$dara.isNull(request.targetRefShrink)) {
      query["TargetRef"] = request.targetRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUpload",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUploadResponse>(await this.callApi(params, req, runtime), new $_model.CreateUploadResponse({}));
  }

  /**
   * 申请文件上传授权。
   * 
   * @remarks
   * 申请文件上传授权。
   * 
   * @param request - CreateUploadRequest
   * @returns CreateUploadResponse
   */
  async createUpload(request: $_model.CreateUploadRequest): Promise<$_model.CreateUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUploadWithOptions(request, runtime);
  }

  /**
   * 创建工作空间
   * 
   * @remarks
   * 创建归属已认证云主账号的 ATS 工作空间及默认知识库。同主体、地域和 ClientToken 重试返回相同结果；不同参数复用 token 返回冲突。
   * 
   * @param tmpReq - CreateWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkspaceResponse
   */
  async createWorkspaceWithOptions(tmpReq: $_model.CreateWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkspaceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkspaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.customerVSwitchIds)) {
      request.customerVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.customerVSwitchIds, "CustomerVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.probeTargets)) {
      request.probeTargetsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.probeTargets, "ProbeTargets", "json");
    }

    if (!$dara.isNull(tmpReq.securityGroupHintIds)) {
      request.securityGroupHintIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.securityGroupHintIds, "SecurityGroupHintIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.customerVSwitchIdsShrink)) {
      query["CustomerVSwitchIds"] = request.customerVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.customerVpcId)) {
      query["CustomerVpcId"] = request.customerVpcId;
    }

    if (!$dara.isNull(request.customerVpcRegion)) {
      query["CustomerVpcRegion"] = request.customerVpcRegion;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.probeTargetsShrink)) {
      query["ProbeTargets"] = request.probeTargetsShrink;
    }

    if (!$dara.isNull(request.securityGroupHintIdsShrink)) {
      query["SecurityGroupHintIds"] = request.securityGroupHintIdsShrink;
    }

    if (!$dara.isNull(request.testSubnetMode)) {
      query["TestSubnetMode"] = request.testSubnetMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkspace",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkspaceResponse({}));
  }

  /**
   * 创建工作空间
   * 
   * @remarks
   * 创建归属已认证云主账号的 ATS 工作空间及默认知识库。同主体、地域和 ClientToken 重试返回相同结果；不同参数复用 token 返回冲突。
   * 
   * @param request - CreateWorkspaceRequest
   * @returns CreateWorkspaceResponse
   */
  async createWorkspace(request: $_model.CreateWorkspaceRequest): Promise<$_model.CreateWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWorkspaceWithOptions(request, runtime);
  }

  /**
   * 删除已归档且空闲的会话，返回 Data.SessionId。
   * 
   * @remarks
   * 删除已归档且空闲的会话，返回 Data.SessionId。同一授权范围内可原样重试。示例：归档后把 UpdateSession 返回的 LifecycleETag 原样作为 ExpectedLifecycleETag。SessionNotArchived（409）时先归档。SessionBusy（409）时等待运行、任务或清理完成。SessionActivityUnknown（409）时检查关联任务。RevisionConflict（412）时刷新状态和 ETag。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - DeleteSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSessionResponse
   */
  async deleteSessionWithOptions(request: $_model.DeleteSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expectedLifecycleETag)) {
      query["ExpectedLifecycleETag"] = request.expectedLifecycleETag;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSession",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSessionResponse({}));
  }

  /**
   * 删除已归档且空闲的会话，返回 Data.SessionId。
   * 
   * @remarks
   * 删除已归档且空闲的会话，返回 Data.SessionId。同一授权范围内可原样重试。示例：归档后把 UpdateSession 返回的 LifecycleETag 原样作为 ExpectedLifecycleETag。SessionNotArchived（409）时先归档。SessionBusy（409）时等待运行、任务或清理完成。SessionActivityUnknown（409）时检查关联任务。RevisionConflict（412）时刷新状态和 ETag。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - DeleteSessionRequest
   * @returns DeleteSessionResponse
   */
  async deleteSession(request: $_model.DeleteSessionRequest): Promise<$_model.DeleteSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSessionWithOptions(request, runtime);
  }

  /**
   * 查询知识文件。
   * 
   * @remarks
   * 查询知识文件。
   * 
   * @param request - GetKnowledgeFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKnowledgeFileResponse
   */
  async getKnowledgeFileWithOptions(request: $_model.GetKnowledgeFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKnowledgeFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKnowledgeFile",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKnowledgeFileResponse>(await this.callApi(params, req, runtime), new $_model.GetKnowledgeFileResponse({}));
  }

  /**
   * 查询知识文件。
   * 
   * @remarks
   * 查询知识文件。
   * 
   * @param request - GetKnowledgeFileRequest
   * @returns GetKnowledgeFileResponse
   */
  async getKnowledgeFile(request: $_model.GetKnowledgeFileRequest): Promise<$_model.GetKnowledgeFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKnowledgeFileWithOptions(request, runtime);
  }

  /**
   * 查询报告。
   * 
   * @remarks
   * 查询报告。
   * 
   * @param tmpReq - GetReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetReportResponse
   */
  async getReportWithOptions(tmpReq: $_model.GetReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetReportResponse> {
    tmpReq.validate();
    let request = new $_model.GetReportShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.taskRef)) {
      request.taskRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskRef, "TaskRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.reportId)) {
      query["ReportId"] = request.reportId;
    }

    if (!$dara.isNull(request.revision)) {
      query["Revision"] = request.revision;
    }

    if (!$dara.isNull(request.taskRefShrink)) {
      query["TaskRef"] = request.taskRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetReport",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetReportResponse>(await this.callApi(params, req, runtime), new $_model.GetReportResponse({}));
  }

  /**
   * 查询报告。
   * 
   * @remarks
   * 查询报告。
   * 
   * @param request - GetReportRequest
   * @returns GetReportResponse
   */
  async getReport(request: $_model.GetReportRequest): Promise<$_model.GetReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getReportWithOptions(request, runtime);
  }

  /**
   * 读取会话和最近消息。
   * 
   * @remarks
   * 读取会话和最近消息。传 RunId 取得指定轮的状态及与快照一致的 RequestedRun.LastSequence。顶层 LastSequence 是会话水位。空会话返回 Messages=[]，无值的活动轮、最近轮、指定轮、待确认项及分页游标省略。示例：用 WorkspaceId、SessionId、RunId 和 MessageLimit=10 核对首包丢失的轮次。仅在确认本会话且原轮尚未找到时原样重提。PayloadTooLarge 时减小 MessageLimit，最小页仍超限时报告错误及 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - GetSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionResponse
   */
  async getSessionWithOptions(request: $_model.GetSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.messageLimit)) {
      query["MessageLimit"] = request.messageLimit;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSession",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetSessionResponse({}));
  }

  /**
   * 读取会话和最近消息。
   * 
   * @remarks
   * 读取会话和最近消息。传 RunId 取得指定轮的状态及与快照一致的 RequestedRun.LastSequence。顶层 LastSequence 是会话水位。空会话返回 Messages=[]，无值的活动轮、最近轮、指定轮、待确认项及分页游标省略。示例：用 WorkspaceId、SessionId、RunId 和 MessageLimit=10 核对首包丢失的轮次。仅在确认本会话且原轮尚未找到时原样重提。PayloadTooLarge 时减小 MessageLimit，最小页仍超限时报告错误及 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - GetSessionRequest
   * @returns GetSessionResponse
   */
  async getSession(request: $_model.GetSessionRequest): Promise<$_model.GetSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSessionWithOptions(request, runtime);
  }

  /**
   * 只读回放指定轮并接回活跃事件流。
   * 
   * @remarks
   * 只读回放指定轮并接回活跃事件流。已结束的轮回放至业务终态。示例：传 WorkspaceId、原 SessionId、原 RunId 和 AfterSequence="42"，只读大于 42 的帧。无已消费数据帧时省略 AfterSequence。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - GetSessionRunEventStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionRunEventStreamResponse
   */
  async *getSessionRunEventStreamWithSSE(request: $_model.GetSessionRunEventStreamRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.GetSessionRunEventStreamResponse, any, unknown> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterSequence)) {
      query["AfterSequence"] = request.afterSequence;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSessionRunEventStream",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.GetSessionRunEventStreamResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.GetSessionRunEventStreamResponse({}));
      }

    }
  }

  /**
   * 只读回放指定轮并接回活跃事件流。
   * 
   * @remarks
   * 只读回放指定轮并接回活跃事件流。已结束的轮回放至业务终态。示例：传 WorkspaceId、原 SessionId、原 RunId 和 AfterSequence="42"，只读大于 42 的帧。无已消费数据帧时省略 AfterSequence。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - GetSessionRunEventStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionRunEventStreamResponse
   */
  async getSessionRunEventStreamWithOptions(request: $_model.GetSessionRunEventStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSessionRunEventStreamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterSequence)) {
      query["AfterSequence"] = request.afterSequence;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSessionRunEventStream",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSessionRunEventStreamResponse>(await this.callApi(params, req, runtime), new $_model.GetSessionRunEventStreamResponse({}));
  }

  /**
   * 只读回放指定轮并接回活跃事件流。
   * 
   * @remarks
   * 只读回放指定轮并接回活跃事件流。已结束的轮回放至业务终态。示例：传 WorkspaceId、原 SessionId、原 RunId 和 AfterSequence="42"，只读大于 42 的帧。无已消费数据帧时省略 AfterSequence。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - GetSessionRunEventStreamRequest
   * @returns GetSessionRunEventStreamResponse
   */
  async getSessionRunEventStream(request: $_model.GetSessionRunEventStreamRequest): Promise<$_model.GetSessionRunEventStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSessionRunEventStreamWithOptions(request, runtime);
  }

  /**
   * 查询工作空间中当前测试对象或指定版本的智能体快照。
   * 
   * @remarks
   * 查询工作空间中当前测试对象或指定版本的智能体快照。先通过 ListTestObjects 取得 TestObjectRef，再原样传入。当前对象返回测试范围和接入配置摘要，智能体快照返回关联的知识引用。
   * 
   * @param tmpReq - GetTestObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTestObjectResponse
   */
  async getTestObjectWithOptions(tmpReq: $_model.GetTestObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTestObjectResponse> {
    tmpReq.validate();
    let request = new $_model.GetTestObjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.includeOverviewMetrics)) {
      query["IncludeOverviewMetrics"] = request.includeOverviewMetrics;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTestObject",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTestObjectResponse>(await this.callApi(params, req, runtime), new $_model.GetTestObjectResponse({}));
  }

  /**
   * 查询工作空间中当前测试对象或指定版本的智能体快照。
   * 
   * @remarks
   * 查询工作空间中当前测试对象或指定版本的智能体快照。先通过 ListTestObjects 取得 TestObjectRef，再原样传入。当前对象返回测试范围和接入配置摘要，智能体快照返回关联的知识引用。
   * 
   * @param request - GetTestObjectRequest
   * @returns GetTestObjectResponse
   */
  async getTestObject(request: $_model.GetTestObjectRequest): Promise<$_model.GetTestObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTestObjectWithOptions(request, runtime);
  }

  /**
   * 读取测试对象的固定版本用例
   * 
   * @remarks
   * 读取对象管理用例的指定版本，ContentDigest 可用于核对。返回 Git 提交、正文与脚本相对引用。
   * 
   * @param tmpReq - GetTestObjectCaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTestObjectCaseResponse
   */
  async getTestObjectCaseWithOptions(tmpReq: $_model.GetTestObjectCaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTestObjectCaseResponse> {
    tmpReq.validate();
    let request = new $_model.GetTestObjectCaseShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.caseId)) {
      query["CaseId"] = request.caseId;
    }

    if (!$dara.isNull(request.caseVersion)) {
      query["CaseVersion"] = request.caseVersion;
    }

    if (!$dara.isNull(request.contentDigest)) {
      query["ContentDigest"] = request.contentDigest;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTestObjectCase",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTestObjectCaseResponse>(await this.callApi(params, req, runtime), new $_model.GetTestObjectCaseResponse({}));
  }

  /**
   * 读取测试对象的固定版本用例
   * 
   * @remarks
   * 读取对象管理用例的指定版本，ContentDigest 可用于核对。返回 Git 提交、正文与脚本相对引用。
   * 
   * @param request - GetTestObjectCaseRequest
   * @returns GetTestObjectCaseResponse
   */
  async getTestObjectCase(request: $_model.GetTestObjectCaseRequest): Promise<$_model.GetTestObjectCaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTestObjectCaseWithOptions(request, runtime);
  }

  /**
   * 查询测试任务。
   * 
   * @remarks
   * 查询测试任务。
   * 
   * @param request - GetTestingTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTestingTaskResponse
   */
  async getTestingTaskWithOptions(request: $_model.GetTestingTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTestingTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTestingTask",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTestingTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetTestingTaskResponse({}));
  }

  /**
   * 查询测试任务。
   * 
   * @remarks
   * 查询测试任务。
   * 
   * @param request - GetTestingTaskRequest
   * @returns GetTestingTaskResponse
   */
  async getTestingTask(request: $_model.GetTestingTaskRequest): Promise<$_model.GetTestingTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTestingTaskWithOptions(request, runtime);
  }

  /**
   * 查询工作空间。
   * 
   * @remarks
   * 查询工作空间。
   * 
   * @param request - GetWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceResponse
   */
  async getWorkspaceWithOptions(request: $_model.GetWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.refreshRuntime)) {
      query["RefreshRuntime"] = request.refreshRuntime;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspace",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceResponse({}));
  }

  /**
   * 查询工作空间。
   * 
   * @remarks
   * 查询工作空间。
   * 
   * @param request - GetWorkspaceRequest
   * @returns GetWorkspaceResponse
   */
  async getWorkspace(request: $_model.GetWorkspaceRequest): Promise<$_model.GetWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWorkspaceWithOptions(request, runtime);
  }

  /**
   * 分页查询功能点关联的设计用例
   * 
   * @remarks
   * 按已存储的明确设计关联查询功能点对应的有效当前用例版本。仅在关联版本和目标匹配时返回。
   * 
   * @param tmpReq - ListFeatureDesignCasesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFeatureDesignCasesResponse
   */
  async listFeatureDesignCasesWithOptions(tmpReq: $_model.ListFeatureDesignCasesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFeatureDesignCasesResponse> {
    tmpReq.validate();
    let request = new $_model.ListFeatureDesignCasesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.featureId)) {
      query["FeatureId"] = request.featureId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFeatureDesignCases",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFeatureDesignCasesResponse>(await this.callApi(params, req, runtime), new $_model.ListFeatureDesignCasesResponse({}));
  }

  /**
   * 分页查询功能点关联的设计用例
   * 
   * @remarks
   * 按已存储的明确设计关联查询功能点对应的有效当前用例版本。仅在关联版本和目标匹配时返回。
   * 
   * @param request - ListFeatureDesignCasesRequest
   * @returns ListFeatureDesignCasesResponse
   */
  async listFeatureDesignCases(request: $_model.ListFeatureDesignCasesRequest): Promise<$_model.ListFeatureDesignCasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFeatureDesignCasesWithOptions(request, runtime);
  }

  /**
   * 分页查询功能点关联的测试引用
   * 
   * @remarks
   * 按类型读取已确认的任务范围或执行报告中冻结的功能引用。仅限当前可见会话中的同对象、同目标类型记录。
   * 
   * @param tmpReq - ListFeatureTestingReferencesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFeatureTestingReferencesResponse
   */
  async listFeatureTestingReferencesWithOptions(tmpReq: $_model.ListFeatureTestingReferencesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFeatureTestingReferencesResponse> {
    tmpReq.validate();
    let request = new $_model.ListFeatureTestingReferencesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.featureId)) {
      query["FeatureId"] = request.featureId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.referenceType)) {
      query["ReferenceType"] = request.referenceType;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFeatureTestingReferences",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFeatureTestingReferencesResponse>(await this.callApi(params, req, runtime), new $_model.ListFeatureTestingReferencesResponse({}));
  }

  /**
   * 分页查询功能点关联的测试引用
   * 
   * @remarks
   * 按类型读取已确认的任务范围或执行报告中冻结的功能引用。仅限当前可见会话中的同对象、同目标类型记录。
   * 
   * @param request - ListFeatureTestingReferencesRequest
   * @returns ListFeatureTestingReferencesResponse
   */
  async listFeatureTestingReferences(request: $_model.ListFeatureTestingReferencesRequest): Promise<$_model.ListFeatureTestingReferencesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFeatureTestingReferencesWithOptions(request, runtime);
  }

  /**
   * 查询知识库列表。
   * 
   * @remarks
   * 查询知识库列表。
   * 
   * @param request - ListKnowledgeBasesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBasesWithOptions(request: $_model.ListKnowledgeBasesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeBasesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKnowledgeBases",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeBasesResponse({}));
  }

  /**
   * 查询知识库列表。
   * 
   * @remarks
   * 查询知识库列表。
   * 
   * @param request - ListKnowledgeBasesRequest
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBases(request: $_model.ListKnowledgeBasesRequest): Promise<$_model.ListKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKnowledgeBasesWithOptions(request, runtime);
  }

  /**
   * 查询知识文件列表。
   * 
   * @remarks
   * 查询知识文件列表。
   * 
   * @param request - ListKnowledgeFilesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeFilesResponse
   */
  async listKnowledgeFilesWithOptions(request: $_model.ListKnowledgeFilesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeFilesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.directoryPath)) {
      query["DirectoryPath"] = request.directoryPath;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.knowledgeBaseId)) {
      query["KnowledgeBaseId"] = request.knowledgeBaseId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKnowledgeFiles",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeFilesResponse({}));
  }

  /**
   * 查询知识文件列表。
   * 
   * @remarks
   * 查询知识文件列表。
   * 
   * @param request - ListKnowledgeFilesRequest
   * @returns ListKnowledgeFilesResponse
   */
  async listKnowledgeFiles(request: $_model.ListKnowledgeFilesRequest): Promise<$_model.ListKnowledgeFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKnowledgeFilesWithOptions(request, runtime);
  }

  /**
   * 省略 NextToken 从最近一页开始。
   * 
   * @remarks
   * 省略 NextToken 从最近一页开始。页内按时间顺序展示，下一页包含更早的消息。示例：传 WorkspaceId、SessionId、MaxResults=10，或从 GetSession.Data.NextToken 续页。InvalidParameter 时检查目标会话、游标及分页大小，失效后重新取首页。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - ListSessionMessagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSessionMessagesResponse
   */
  async listSessionMessagesWithOptions(request: $_model.ListSessionMessagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSessionMessagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSessionMessages",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSessionMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListSessionMessagesResponse({}));
  }

  /**
   * 省略 NextToken 从最近一页开始。
   * 
   * @remarks
   * 省略 NextToken 从最近一页开始。页内按时间顺序展示，下一页包含更早的消息。示例：传 WorkspaceId、SessionId、MaxResults=10，或从 GetSession.Data.NextToken 续页。InvalidParameter 时检查目标会话、游标及分页大小，失效后重新取首页。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - ListSessionMessagesRequest
   * @returns ListSessionMessagesResponse
   */
  async listSessionMessages(request: $_model.ListSessionMessagesRequest): Promise<$_model.ListSessionMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSessionMessagesWithOptions(request, runtime);
  }

  /**
   * 按归档状态或标题关键字分页列出会话。
   * 
   * @remarks
   * 按归档状态或标题关键字分页列出会话。示例：用 WorkspaceId、Archived=true、MaxResults=10 获取归档首页。HasMore 为 true 时携带其 NextToken 和原筛选条件。游标无效或过期返回 InvalidParameter，请从相同筛选的首页重新开始。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - ListSessionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSessionsResponse
   */
  async listSessionsWithOptions(request: $_model.ListSessionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSessionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.archived)) {
      query["Archived"] = request.archived;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSessions",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSessionsResponse({}));
  }

  /**
   * 按归档状态或标题关键字分页列出会话。
   * 
   * @remarks
   * 按归档状态或标题关键字分页列出会话。示例：用 WorkspaceId、Archived=true、MaxResults=10 获取归档首页。HasMore 为 true 时携带其 NextToken 和原筛选条件。游标无效或过期返回 InvalidParameter，请从相同筛选的首页重新开始。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - ListSessionsRequest
   * @returns ListSessionsResponse
   */
  async listSessions(request: $_model.ListSessionsRequest): Promise<$_model.ListSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSessionsWithOptions(request, runtime);
  }

  /**
   * 分页查询测试对象的用例集
   * 
   * @remarks
   * 分页读取对象管理用例集及当前可见成员数。CaseSetId 可用于筛选 ListTestObjectCases。
   * 
   * @param tmpReq - ListTestObjectCaseSetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTestObjectCaseSetsResponse
   */
  async listTestObjectCaseSetsWithOptions(tmpReq: $_model.ListTestObjectCaseSetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTestObjectCaseSetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListTestObjectCaseSetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTestObjectCaseSets",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTestObjectCaseSetsResponse>(await this.callApi(params, req, runtime), new $_model.ListTestObjectCaseSetsResponse({}));
  }

  /**
   * 分页查询测试对象的用例集
   * 
   * @remarks
   * 分页读取对象管理用例集及当前可见成员数。CaseSetId 可用于筛选 ListTestObjectCases。
   * 
   * @param request - ListTestObjectCaseSetsRequest
   * @returns ListTestObjectCaseSetsResponse
   */
  async listTestObjectCaseSets(request: $_model.ListTestObjectCaseSetsRequest): Promise<$_model.ListTestObjectCaseSetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTestObjectCaseSetsWithOptions(request, runtime);
  }

  /**
   * 分页查询测试对象的用例
   * 
   * @remarks
   * 分页读取对象或指定用例集中的当前固定版本引用；CaseId、CaseVersion、ContentDigest 可传给 GetTestObjectCase。
   * 
   * @param tmpReq - ListTestObjectCasesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTestObjectCasesResponse
   */
  async listTestObjectCasesWithOptions(tmpReq: $_model.ListTestObjectCasesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTestObjectCasesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTestObjectCasesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.caseSetId)) {
      query["CaseSetId"] = request.caseSetId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTestObjectCases",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTestObjectCasesResponse>(await this.callApi(params, req, runtime), new $_model.ListTestObjectCasesResponse({}));
  }

  /**
   * 分页查询测试对象的用例
   * 
   * @remarks
   * 分页读取对象或指定用例集中的当前固定版本引用；CaseId、CaseVersion、ContentDigest 可传给 GetTestObjectCase。
   * 
   * @param request - ListTestObjectCasesRequest
   * @returns ListTestObjectCasesResponse
   */
  async listTestObjectCases(request: $_model.ListTestObjectCasesRequest): Promise<$_model.ListTestObjectCasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTestObjectCasesWithOptions(request, runtime);
  }

  /**
   * 分页查询测试对象的功能目录
   * 
   * @remarks
   * 按对象类型分页读取模块层级、功能修订与适用目标。FeatureMapStatus 返回地图可用性和新鲜度，missing 时仍可查询独立功能目录。
   * 
   * @param tmpReq - ListTestObjectFeaturesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTestObjectFeaturesResponse
   */
  async listTestObjectFeaturesWithOptions(tmpReq: $_model.ListTestObjectFeaturesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTestObjectFeaturesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTestObjectFeaturesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.testObjectRef)) {
      request.testObjectRefShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.testObjectRef, "TestObjectRef", "json");
    }

    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.moduleId)) {
      query["ModuleId"] = request.moduleId;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.targetId)) {
      query["TargetId"] = request.targetId;
    }

    if (!$dara.isNull(request.testObjectRefShrink)) {
      query["TestObjectRef"] = request.testObjectRefShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTestObjectFeatures",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTestObjectFeaturesResponse>(await this.callApi(params, req, runtime), new $_model.ListTestObjectFeaturesResponse({}));
  }

  /**
   * 分页查询测试对象的功能目录
   * 
   * @remarks
   * 按对象类型分页读取模块层级、功能修订与适用目标。FeatureMapStatus 返回地图可用性和新鲜度，missing 时仍可查询独立功能目录。
   * 
   * @param request - ListTestObjectFeaturesRequest
   * @returns ListTestObjectFeaturesResponse
   */
  async listTestObjectFeatures(request: $_model.ListTestObjectFeaturesRequest): Promise<$_model.ListTestObjectFeaturesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTestObjectFeaturesWithOptions(request, runtime);
  }

  /**
   * 查询工作空间中的测试对象及智能体快照。
   * 
   * @remarks
   * 查询工作空间中的测试对象及智能体快照。可按引用类型、对象类型或关键词筛选，返回的 TestObjectRef 可直接传给 GetTestObject。
   * 
   * @param request - ListTestObjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTestObjectsResponse
   */
  async listTestObjectsWithOptions(request: $_model.ListTestObjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTestObjectsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.objectType)) {
      query["ObjectType"] = request.objectType;
    }

    if (!$dara.isNull(request.refType)) {
      query["RefType"] = request.refType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTestObjects",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTestObjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListTestObjectsResponse({}));
  }

  /**
   * 查询工作空间中的测试对象及智能体快照。
   * 
   * @remarks
   * 查询工作空间中的测试对象及智能体快照。可按引用类型、对象类型或关键词筛选，返回的 TestObjectRef 可直接传给 GetTestObject。
   * 
   * @param request - ListTestObjectsRequest
   * @returns ListTestObjectsResponse
   */
  async listTestObjects(request: $_model.ListTestObjectsRequest): Promise<$_model.ListTestObjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTestObjectsWithOptions(request, runtime);
  }

  /**
   * 查询当前阿里云主账号可用的 ATS 工作空间
   * 
   * @remarks
   * 分页列出当前云账号有权访问的 ATS 工作空间，首次查询省略 NextToken。
   * 
   * @param request - ListWorkspacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspacesResponse
   */
  async listWorkspacesWithOptions(request: $_model.ListWorkspacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspacesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaces",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspacesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspacesResponse({}));
  }

  /**
   * 查询当前阿里云主账号可用的 ATS 工作空间
   * 
   * @remarks
   * 分页列出当前云账号有权访问的 ATS 工作空间，首次查询省略 NextToken。
   * 
   * @param request - ListWorkspacesRequest
   * @returns ListWorkspacesResponse
   */
  async listWorkspaces(request: $_model.ListWorkspacesRequest): Promise<$_model.ListWorkspacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWorkspacesWithOptions(request, runtime);
  }

  /**
   * 在已有 SessionId 中提交一轮并接收 SSE。
   * 
   * @remarks
   * 在已有 SessionId 中提交一轮并接收 SSE。Message 和 Resume 恰选一项。每个新问题或中断回复先生成并保存新的 RunId。重试复用原 RunId 和完整输入。示例：传入 WorkspaceId、SessionId、RunId 和 Message={"Text":"生成登录测试用例"}。此权限涵盖已启用的资源准备、材料采用、用例生成和测试编排。IdempotencyConflict 时核对原请求。SessionBusy 时查询 ActiveRunId。SessionArchived 时按需取消归档。InterruptExpired 或 ScopeChanged 时重新读取 PendingInterrupt。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param tmpReq - StartSessionRunRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSessionRunResponse
   */
  async *startSessionRunWithSSE(tmpReq: $_model.StartSessionRunRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.StartSessionRunResponse, any, unknown> {
    tmpReq.validate();
    let request = new $_model.StartSessionRunShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.message)) {
      request.messageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.message, "Message", "json");
    }

    if (!$dara.isNull(tmpReq.resources)) {
      request.resourcesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resources, "Resources", "json");
    }

    if (!$dara.isNull(tmpReq.resume)) {
      request.resumeShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resume, "Resume", "json");
    }

    let query = { };
    if (!$dara.isNull(request.resourcesShrink)) {
      query["Resources"] = request.resourcesShrink;
    }

    if (!$dara.isNull(request.resumeShrink)) {
      query["Resume"] = request.resumeShrink;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.messageShrink)) {
      body["Message"] = request.messageShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSessionRun",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.StartSessionRunResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.StartSessionRunResponse({}));
      }

    }
  }

  /**
   * 在已有 SessionId 中提交一轮并接收 SSE。
   * 
   * @remarks
   * 在已有 SessionId 中提交一轮并接收 SSE。Message 和 Resume 恰选一项。每个新问题或中断回复先生成并保存新的 RunId。重试复用原 RunId 和完整输入。示例：传入 WorkspaceId、SessionId、RunId 和 Message={"Text":"生成登录测试用例"}。此权限涵盖已启用的资源准备、材料采用、用例生成和测试编排。IdempotencyConflict 时核对原请求。SessionBusy 时查询 ActiveRunId。SessionArchived 时按需取消归档。InterruptExpired 或 ScopeChanged 时重新读取 PendingInterrupt。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param tmpReq - StartSessionRunRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSessionRunResponse
   */
  async startSessionRunWithOptions(tmpReq: $_model.StartSessionRunRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartSessionRunResponse> {
    tmpReq.validate();
    let request = new $_model.StartSessionRunShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.message)) {
      request.messageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.message, "Message", "json");
    }

    if (!$dara.isNull(tmpReq.resources)) {
      request.resourcesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resources, "Resources", "json");
    }

    if (!$dara.isNull(tmpReq.resume)) {
      request.resumeShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resume, "Resume", "json");
    }

    let query = { };
    if (!$dara.isNull(request.resourcesShrink)) {
      query["Resources"] = request.resourcesShrink;
    }

    if (!$dara.isNull(request.resumeShrink)) {
      query["Resume"] = request.resumeShrink;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.messageShrink)) {
      body["Message"] = request.messageShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSessionRun",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartSessionRunResponse>(await this.callApi(params, req, runtime), new $_model.StartSessionRunResponse({}));
  }

  /**
   * 在已有 SessionId 中提交一轮并接收 SSE。
   * 
   * @remarks
   * 在已有 SessionId 中提交一轮并接收 SSE。Message 和 Resume 恰选一项。每个新问题或中断回复先生成并保存新的 RunId。重试复用原 RunId 和完整输入。示例：传入 WorkspaceId、SessionId、RunId 和 Message={"Text":"生成登录测试用例"}。此权限涵盖已启用的资源准备、材料采用、用例生成和测试编排。IdempotencyConflict 时核对原请求。SessionBusy 时查询 ActiveRunId。SessionArchived 时按需取消归档。InterruptExpired 或 ScopeChanged 时重新读取 PendingInterrupt。 建流前的错误按 POP 业务错误返回。收到心跳仅保持连接。RUN_FINISHED 或 RUN_ERROR 才表示业务终态。此前 EOF 用最后处理的 Sequence 调 GetSessionRunEventStream。EventCursorExpired 或 CUSTOM/ats.snapshot_required 时用 GetSession 指定同一 RunId 替换快照。该轮仍活跃则传 RequestedRun.LastSequence 续读。快照仍返回 PayloadTooLarge 时减小 MessageLimit。最小页仍超限时向调用方报告并保留 RequestId。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - StartSessionRunRequest
   * @returns StartSessionRunResponse
   */
  async startSessionRun(request: $_model.StartSessionRunRequest): Promise<$_model.StartSessionRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startSessionRunWithOptions(request, runtime);
  }

  /**
   * 向当前仍接受补充的 RunId 提交用户消息和可选知识引用，返回 JSON 回执。
   * 
   * @remarks
   * 向当前仍接受补充的 RunId 提交用户消息和可选知识引用，返回 JSON 回执。每条补充由调用方分配 InputId，响应丢失时复用原 RunId、InputId 和全部输入原样重试。accepted 表示已受理。通过 GetSession、ListSessionMessages 或原轮 MESSAGES_SNAPSHOT 读取后续状态。IdempotencyConflict 时核对原始标识和内容。RunNotAcceptingInput 时刷新轮次并保留草稿。InputCapacityExceeded 时等待队列有空位再原样提交。CapabilityUnavailable 或 DependencyUnavailable 时查询当前能力。Forbidden 时核对此 Action 的 RAM 权限和工作空间授权。InvalidParameter 时核对字段、长度和知识引用。
   * 
   * @param tmpReq - SubmitSessionRunInputRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSessionRunInputResponse
   */
  async submitSessionRunInputWithOptions(tmpReq: $_model.SubmitSessionRunInputRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSessionRunInputResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitSessionRunInputShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.knowledgeRefs)) {
      request.knowledgeRefsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeRefs, "KnowledgeRefs", "json");
    }

    if (!$dara.isNull(tmpReq.message)) {
      request.messageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.message, "Message", "json");
    }

    let query = { };
    if (!$dara.isNull(request.inputId)) {
      query["InputId"] = request.inputId;
    }

    if (!$dara.isNull(request.knowledgeRefsShrink)) {
      query["KnowledgeRefs"] = request.knowledgeRefsShrink;
    }

    if (!$dara.isNull(request.messageShrink)) {
      query["Message"] = request.messageShrink;
    }

    if (!$dara.isNull(request.runId)) {
      query["RunId"] = request.runId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSessionRunInput",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSessionRunInputResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSessionRunInputResponse({}));
  }

  /**
   * 向当前仍接受补充的 RunId 提交用户消息和可选知识引用，返回 JSON 回执。
   * 
   * @remarks
   * 向当前仍接受补充的 RunId 提交用户消息和可选知识引用，返回 JSON 回执。每条补充由调用方分配 InputId，响应丢失时复用原 RunId、InputId 和全部输入原样重试。accepted 表示已受理。通过 GetSession、ListSessionMessages 或原轮 MESSAGES_SNAPSHOT 读取后续状态。IdempotencyConflict 时核对原始标识和内容。RunNotAcceptingInput 时刷新轮次并保留草稿。InputCapacityExceeded 时等待队列有空位再原样提交。CapabilityUnavailable 或 DependencyUnavailable 时查询当前能力。Forbidden 时核对此 Action 的 RAM 权限和工作空间授权。InvalidParameter 时核对字段、长度和知识引用。
   * 
   * @param request - SubmitSessionRunInputRequest
   * @returns SubmitSessionRunInputResponse
   */
  async submitSessionRunInput(request: $_model.SubmitSessionRunInputRequest): Promise<$_model.SubmitSessionRunInputResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitSessionRunInputWithOptions(request, runtime);
  }

  /**
   * 单次更新 Title 或 Archived，恰选一项。
   * 
   * @remarks
   * 单次更新 Title 或 Archived，恰选一项。归档与取消归档须同时提供当前 ExpectedLifecycleETag。返回更新后的元数据。示例：以 GetSession 的 LifecycleETag 和 Archived=true 归档。重命名仅传 Title 和资源标识。InvalidParameter 时检查互斥和条件字段。RevisionConflict（412）时刷新并核对状态后再提交。SessionBusy（409）时等待会话及关联任务空闲。SessionActivityUnknown（409）时刷新关联任务状态后重试。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - UpdateSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSessionResponse
   */
  async updateSessionWithOptions(request: $_model.UpdateSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.archived)) {
      query["Archived"] = request.archived;
    }

    if (!$dara.isNull(request.expectedLifecycleETag)) {
      query["ExpectedLifecycleETag"] = request.expectedLifecycleETag;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSession",
      version: "2026-11-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSessionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSessionResponse({}));
  }

  /**
   * 单次更新 Title 或 Archived，恰选一项。
   * 
   * @remarks
   * 单次更新 Title 或 Archived，恰选一项。归档与取消归档须同时提供当前 ExpectedLifecycleETag。返回更新后的元数据。示例：以 GetSession 的 LifecycleETag 和 Archived=true 归档。重命名仅传 Title 和资源标识。InvalidParameter 时检查互斥和条件字段。RevisionConflict（412）时刷新并核对状态后再提交。SessionBusy（409）时等待会话及关联任务空闲。SessionActivityUnknown（409）时刷新关联任务状态后重试。 凭证和 RAM 校验失败时检查签名和该 Action 的授权（Unauthenticated、Forbidden）。ResourceNotFound 时核对当前账号、空间和资源标识。 InvalidParameter 时核对必填项、类型和值域。
   * 
   * @param request - UpdateSessionRequest
   * @returns UpdateSessionResponse
   */
  async updateSession(request: $_model.UpdateSessionRequest): Promise<$_model.UpdateSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSessionWithOptions(request, runtime);
  }

}
