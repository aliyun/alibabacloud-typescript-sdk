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
    this._productId = "Aiad";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("aiad", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 批量查询媒资详情并列出忽略项
   * 
   * @remarks
   * MediaIds 可为空列表；最多 100 个。不可见、无效或已删除的媒资进入 IgnoredList，不代表整次请求失败。 水印功能启用且有记录时，POP 保留原始媒资/原始 MediaId，并可能附加 Watermark 状态与可用水印信息；无记录或未启用时不出现 Watermark。GetCreativeJob 的 Watermark 仅含状态/媒资 ID/错误，不交付 URL。
   * 
   * @param tmpReq - BatchGetMediaInfosRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchGetMediaInfosResponse
   */
  async batchGetMediaInfosWithOptions(tmpReq: $_model.BatchGetMediaInfosRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchGetMediaInfosResponse> {
    tmpReq.validate();
    let request = new $_model.BatchGetMediaInfosShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.mediaIds)) {
      request.mediaIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mediaIds, "MediaIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.mediaIdsShrink)) {
      query["MediaIds"] = request.mediaIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchGetMediaInfos",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchGetMediaInfosResponse>(await this.callApi(params, req, runtime), new $_model.BatchGetMediaInfosResponse({}));
  }

  /**
   * 批量查询媒资详情并列出忽略项
   * 
   * @remarks
   * MediaIds 可为空列表；最多 100 个。不可见、无效或已删除的媒资进入 IgnoredList，不代表整次请求失败。 水印功能启用且有记录时，POP 保留原始媒资/原始 MediaId，并可能附加 Watermark 状态与可用水印信息；无记录或未启用时不出现 Watermark。GetCreativeJob 的 Watermark 仅含状态/媒资 ID/错误，不交付 URL。
   * 
   * @param request - BatchGetMediaInfosRequest
   * @returns BatchGetMediaInfosResponse
   */
  async batchGetMediaInfos(request: $_model.BatchGetMediaInfosRequest): Promise<$_model.BatchGetMediaInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchGetMediaInfosWithOptions(request, runtime);
  }

  /**
   * 确认直传文件并登记上传媒资
   * 
   * @remarks
   * 必须先完成实际 OSS 上传。服务端验证文件并登记媒资；成功返回不等于所有异步媒资处理已完成。
   * 
   * @param request - ConfirmUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfirmUploadResponse
   */
  async confirmUploadWithOptions(request: $_model.ConfirmUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfirmUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.uploadRecordId)) {
      query["UploadRecordId"] = request.uploadRecordId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfirmUpload",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfirmUploadResponse>(await this.callApi(params, req, runtime), new $_model.ConfirmUploadResponse({}));
  }

  /**
   * 确认直传文件并登记上传媒资
   * 
   * @remarks
   * 必须先完成实际 OSS 上传。服务端验证文件并登记媒资；成功返回不等于所有异步媒资处理已完成。
   * 
   * @param request - ConfirmUploadRequest
   * @returns ConfirmUploadResponse
   */
  async confirmUpload(request: $_model.ConfirmUploadRequest): Promise<$_model.ConfirmUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.confirmUploadWithOptions(request, runtime);
  }

  /**
   * 申请文件直传 OSS 的临时凭证
   * 
   * @remarks
   * 只返回临时上传凭证及 UploadRecordId，不代表文件已上传。前端/客户端直传完成后调用 ConfirmUpload。响应含临时 AK/SK/STS，沿用旧包 responseLog=false。
   * 
   * @param request - CreateOssUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOssUploadResponse
   */
  async createOssUploadWithOptions(request: $_model.CreateOssUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOssUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.fileExt)) {
      query["FileExt"] = request.fileExt;
    }

    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOssUpload",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOssUploadResponse>(await this.callApi(params, req, runtime), new $_model.CreateOssUploadResponse({}));
  }

  /**
   * 申请文件直传 OSS 的临时凭证
   * 
   * @remarks
   * 只返回临时上传凭证及 UploadRecordId，不代表文件已上传。前端/客户端直传完成后调用 ConfirmUpload。响应含临时 AK/SK/STS，沿用旧包 responseLog=false。
   * 
   * @param request - CreateOssUploadRequest
   * @returns CreateOssUploadResponse
   */
  async createOssUpload(request: $_model.CreateOssUploadRequest): Promise<$_model.CreateOssUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOssUploadWithOptions(request, runtime);
  }

  /**
   * 查询单个媒资详细信息
   * 
   * @remarks
   * 按 ID 查询详情；不存在或不可访问时 ResourceNotFound。与列表查询不同，不能以列表曾出现推断详情必然存在。 水印功能启用且有记录时，POP 保留原始媒资/原始 MediaId，并可能附加 Watermark 状态与可用水印信息；无记录或未启用时不出现 Watermark。GetCreativeJob 的 Watermark 仅含状态/媒资 ID/错误，不交付 URL。
   * 
   * @param request - GetMediaInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMediaInfoResponse
   */
  async getMediaInfoWithOptions(request: $_model.GetMediaInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMediaInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMediaInfo",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMediaInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetMediaInfoResponse({}));
  }

  /**
   * 查询单个媒资详细信息
   * 
   * @remarks
   * 按 ID 查询详情；不存在或不可访问时 ResourceNotFound。与列表查询不同，不能以列表曾出现推断详情必然存在。 水印功能启用且有记录时，POP 保留原始媒资/原始 MediaId，并可能附加 Watermark 状态与可用水印信息；无记录或未启用时不出现 Watermark。GetCreativeJob 的 Watermark 仅含状态/媒资 ID/错误，不交付 URL。
   * 
   * @param request - GetMediaInfoRequest
   * @returns GetMediaInfoResponse
   */
  async getMediaInfo(request: $_model.GetMediaInfoRequest): Promise<$_model.GetMediaInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMediaInfoWithOptions(request, runtime);
  }

  /**
   * 查询视频横竖屏转换任务
   * 
   * @remarks
   * 查询视频横竖屏转换任务。字段结构以本页契约为准；请求成功与异步业务成功需分别判断。
   * 
   * @param request - GetVideoAutoFlipJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVideoAutoFlipJobResponse
   */
  async getVideoAutoFlipJobWithOptions(request: $_model.GetVideoAutoFlipJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVideoAutoFlipJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVideoAutoFlipJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVideoAutoFlipJobResponse>(await this.callApi(params, req, runtime), new $_model.GetVideoAutoFlipJobResponse({}));
  }

  /**
   * 查询视频横竖屏转换任务
   * 
   * @remarks
   * 查询视频横竖屏转换任务。字段结构以本页契约为准；请求成功与异步业务成功需分别判断。
   * 
   * @param request - GetVideoAutoFlipJobRequest
   * @returns GetVideoAutoFlipJobResponse
   */
  async getVideoAutoFlipJob(request: $_model.GetVideoAutoFlipJobRequest): Promise<$_model.GetVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVideoAutoFlipJobWithOptions(request, runtime);
  }

  /**
   * 分页查询视频横竖屏转换任务
   * 
   * @remarks
   * 分页查询视频横竖屏转换任务。字段结构以本页契约为准；请求成功与异步业务成功需分别判断。
   * 
   * @param request - ListVideoAutoFlipJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVideoAutoFlipJobResponse
   */
  async listVideoAutoFlipJobWithOptions(request: $_model.ListVideoAutoFlipJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVideoAutoFlipJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVideoAutoFlipJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVideoAutoFlipJobResponse>(await this.callApi(params, req, runtime), new $_model.ListVideoAutoFlipJobResponse({}));
  }

  /**
   * 分页查询视频横竖屏转换任务
   * 
   * @remarks
   * 分页查询视频横竖屏转换任务。字段结构以本页契约为准；请求成功与异步业务成功需分别判断。
   * 
   * @param request - ListVideoAutoFlipJobRequest
   * @returns ListVideoAutoFlipJobResponse
   */
  async listVideoAutoFlipJob(request: $_model.ListVideoAutoFlipJobRequest): Promise<$_model.ListVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVideoAutoFlipJobWithOptions(request, runtime);
  }

  /**
   * 提交视频智能横竖屏转换
   * 
   * @remarks
   * 输入 MediaId，OutputWidth/OutputHeight 为必填正整数。UserData 不支持 NotifyAddress。任务完成后输出媒资仍应按媒资可用状态使用。
   * 
   * @param request - SubmitVideoAutoFlipJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitVideoAutoFlipJobResponse
   */
  async submitVideoAutoFlipJobWithOptions(request: $_model.SubmitVideoAutoFlipJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitVideoAutoFlipJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.outputHeight)) {
      query["OutputHeight"] = request.outputHeight;
    }

    if (!$dara.isNull(request.outputWidth)) {
      query["OutputWidth"] = request.outputWidth;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitVideoAutoFlipJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitVideoAutoFlipJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitVideoAutoFlipJobResponse({}));
  }

  /**
   * 提交视频智能横竖屏转换
   * 
   * @remarks
   * 输入 MediaId，OutputWidth/OutputHeight 为必填正整数。UserData 不支持 NotifyAddress。任务完成后输出媒资仍应按媒资可用状态使用。
   * 
   * @param request - SubmitVideoAutoFlipJobRequest
   * @returns SubmitVideoAutoFlipJobResponse
   */
  async submitVideoAutoFlipJob(request: $_model.SubmitVideoAutoFlipJobRequest): Promise<$_model.SubmitVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitVideoAutoFlipJobWithOptions(request, runtime);
  }

}
