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
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-shanghai': "aiadinner-pre.cn-shanghai.aliyuncs.com",
    };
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
   * Queries the details of up to 100 media assets in a batch and lists the ignored items.
   * 
   * @remarks
   * Queries up to 100 items at a time. If an empty array is passed, both MediaInfos and IgnoredList are empty. If some media assets are not found, deleted, inaccessible, or temporarily unavailable, their IDs may appear in IgnoredList, and the remaining visible results are returned as usual.
   * When the original asset is available and watermark processing information exists, the outer MediaId identifies the original asset, and Watermark.Status indicates whether the watermark is being processed, available, or failed. Read the file URL of the watermarked version only when the status is SUCCESS. File and cover URLs are temporary. Query them again after they expire.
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
   * Queries the details of up to 100 media assets in a batch and lists the ignored items.
   * 
   * @remarks
   * Queries up to 100 items at a time. If an empty array is passed, both MediaInfos and IgnoredList are empty. If some media assets are not found, deleted, inaccessible, or temporarily unavailable, their IDs may appear in IgnoredList, and the remaining visible results are returned as usual.
   * When the original asset is available and watermark processing information exists, the outer MediaId identifies the original asset, and Watermark.Status indicates whether the watermark is being processed, available, or failed. Read the file URL of the watermarked version only when the status is SUCCESS. File and cover URLs are temporary. Query them again after they expire.
   * 
   * @param request - BatchGetMediaInfosRequest
   * @returns BatchGetMediaInfosResponse
   */
  async batchGetMediaInfos(request: $_model.BatchGetMediaInfosRequest): Promise<$_model.BatchGetMediaInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchGetMediaInfosWithOptions(request, runtime);
  }

  /**
   * Confirms a directly uploaded file and registers the uploaded media asset.
   * 
   * @remarks
   * After you upload a file to OSS, confirm the upload by using the `UploadRecordId`. The media asset is available for use once it is ready.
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
   * Confirms a directly uploaded file and registers the uploaded media asset.
   * 
   * @remarks
   * After you upload a file to OSS, confirm the upload by using the `UploadRecordId`. The media asset is available for use once it is ready.
   * 
   * @param request - ConfirmUploadRequest
   * @returns ConfirmUploadResponse
   */
  async confirmUpload(request: $_model.ConfirmUploadRequest): Promise<$_model.ConfirmUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.confirmUploadWithOptions(request, runtime);
  }

  /**
   * Obtains temporary credentials for uploading files directly to OSS.
   * 
   * @remarks
   * Use the temporary credentials provided by this operation to upload a file to OSS, and then call ConfirmUpload to confirm the upload.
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
   * Obtains temporary credentials for uploading files directly to OSS.
   * 
   * @remarks
   * Use the temporary credentials provided by this operation to upload a file to OSS, and then call ConfirmUpload to confirm the upload.
   * 
   * @param request - CreateOssUploadRequest
   * @returns CreateOssUploadResponse
   */
  async createOssUpload(request: $_model.CreateOssUploadRequest): Promise<$_model.CreateOssUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOssUploadWithOptions(request, runtime);
  }

  /**
   * Queries the video generation parameters, super-resolution configurations, task status, and final video by task ID.
   * 
   * @remarks
   * Queries a task submitted by calling SubmitAiGenerationWithSuperResolutionJob.
   * 
   * @param request - GetAiGenerationWithSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiGenerationWithSuperResolutionJobResponse
   */
  async getAiGenerationWithSuperResolutionJobWithOptions(request: $_model.GetAiGenerationWithSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiGenerationWithSuperResolutionJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.teamId)) {
      query["TeamId"] = request.teamId;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiGenerationWithSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiGenerationWithSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.GetAiGenerationWithSuperResolutionJobResponse({}));
  }

  /**
   * Queries the video generation parameters, super-resolution configurations, task status, and final video by task ID.
   * 
   * @remarks
   * Queries a task submitted by calling SubmitAiGenerationWithSuperResolutionJob.
   * 
   * @param request - GetAiGenerationWithSuperResolutionJobRequest
   * @returns GetAiGenerationWithSuperResolutionJobResponse
   */
  async getAiGenerationWithSuperResolutionJob(request: $_model.GetAiGenerationWithSuperResolutionJobRequest): Promise<$_model.GetAiGenerationWithSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAiGenerationWithSuperResolutionJobWithOptions(request, runtime);
  }

  /**
   * Queries the details of a single media asset.
   * 
   * @remarks
   * Queries a specified media asset. Returns `ResourceNotFound` if the media asset does not exist or you do not have permission to access it.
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
   * Queries the details of a single media asset.
   * 
   * @remarks
   * Queries a specified media asset. Returns `ResourceNotFound` if the media asset does not exist or you do not have permission to access it.
   * 
   * @param request - GetMediaInfoRequest
   * @returns GetMediaInfoResponse
   */
  async getMediaInfo(request: $_model.GetMediaInfoRequest): Promise<$_model.GetMediaInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMediaInfoWithOptions(request, runtime);
  }

  /**
   * Queries video orientation conversion tasks.
   * 
   * @remarks
   * Queries the progress and output video of a video orientation conversion task by job ID.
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
   * Queries video orientation conversion tasks.
   * 
   * @remarks
   * Queries the progress and output video of a video orientation conversion task by job ID.
   * 
   * @param request - GetVideoAutoFlipJobRequest
   * @returns GetVideoAutoFlipJobResponse
   */
  async getVideoAutoFlipJob(request: $_model.GetVideoAutoFlipJobRequest): Promise<$_model.GetVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVideoAutoFlipJobWithOptions(request, runtime);
  }

  /**
   * Queries the super-resolution progress, processing parameters, and output video of an existing video by job ID.
   * 
   * @remarks
   * Queries the video super-resolution processing progress and output video by job ID.
   * 
   * @param request - GetVideoSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVideoSuperResolutionJobResponse
   */
  async getVideoSuperResolutionJobWithOptions(request: $_model.GetVideoSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVideoSuperResolutionJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.teamId)) {
      query["TeamId"] = request.teamId;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVideoSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVideoSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.GetVideoSuperResolutionJobResponse({}));
  }

  /**
   * Queries the super-resolution progress, processing parameters, and output video of an existing video by job ID.
   * 
   * @remarks
   * Queries the video super-resolution processing progress and output video by job ID.
   * 
   * @param request - GetVideoSuperResolutionJobRequest
   * @returns GetVideoSuperResolutionJobResponse
   */
  async getVideoSuperResolutionJob(request: $_model.GetVideoSuperResolutionJobRequest): Promise<$_model.GetVideoSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVideoSuperResolutionJobWithOptions(request, runtime);
  }

  /**
   * Queries video generation and super-resolution tasks filtered by status and creation time, and returns the results in descending order of creation time.
   * 
   * @remarks
   * You can filter tasks by multiple statuses simultaneously. To query only completed tasks, set Statuses to ["Finished"].
   * 
   * @param tmpReq - ListAiGenerationWithSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiGenerationWithSuperResolutionJobResponse
   */
  async listAiGenerationWithSuperResolutionJobWithOptions(tmpReq: $_model.ListAiGenerationWithSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiGenerationWithSuperResolutionJobResponse> {
    tmpReq.validate();
    let request = new $_model.ListAiGenerationWithSuperResolutionJobShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.statuses)) {
      request.statusesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.statuses, "Statuses", "json");
    }

    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.statusesShrink)) {
      query["Statuses"] = request.statusesShrink;
    }

    if (!$dara.isNull(request.teamId)) {
      query["TeamId"] = request.teamId;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiGenerationWithSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiGenerationWithSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.ListAiGenerationWithSuperResolutionJobResponse({}));
  }

  /**
   * Queries video generation and super-resolution tasks filtered by status and creation time, and returns the results in descending order of creation time.
   * 
   * @remarks
   * You can filter tasks by multiple statuses simultaneously. To query only completed tasks, set Statuses to ["Finished"].
   * 
   * @param request - ListAiGenerationWithSuperResolutionJobRequest
   * @returns ListAiGenerationWithSuperResolutionJobResponse
   */
  async listAiGenerationWithSuperResolutionJob(request: $_model.ListAiGenerationWithSuperResolutionJobRequest): Promise<$_model.ListAiGenerationWithSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAiGenerationWithSuperResolutionJobWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on video landscape-to-portrait transform nodes and returns the results with paging.
   * 
   * @remarks
   * Filters video landscape-to-portrait conversion tasks by status and returns the results by page.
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
   * Performs a paged query on video landscape-to-portrait transform nodes and returns the results with paging.
   * 
   * @remarks
   * Filters video landscape-to-portrait conversion tasks by status and returns the results by page.
   * 
   * @param request - ListVideoAutoFlipJobRequest
   * @returns ListVideoAutoFlipJobResponse
   */
  async listVideoAutoFlipJob(request: $_model.ListVideoAutoFlipJobRequest): Promise<$_model.ListVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVideoAutoFlipJobWithOptions(request, runtime);
  }

  /**
   * Queries existing super resolution jobs by status with paging and returns them in descending order of creation time.
   * 
   * @remarks
   * Filters video super resolution jobs by status and returns the results by paging.
   * 
   * @param request - ListVideoSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVideoSuperResolutionJobResponse
   */
  async listVideoSuperResolutionJobWithOptions(request: $_model.ListVideoSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVideoSuperResolutionJobResponse> {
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

    if (!$dara.isNull(request.teamId)) {
      query["TeamId"] = request.teamId;
    }

    if (!$dara.isNull(request.yikeLang)) {
      query["YikeLang"] = request.yikeLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVideoSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVideoSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.ListVideoSuperResolutionJobResponse({}));
  }

  /**
   * Queries existing super resolution jobs by status with paging and returns them in descending order of creation time.
   * 
   * @remarks
   * Filters video super resolution jobs by status and returns the results by paging.
   * 
   * @param request - ListVideoSuperResolutionJobRequest
   * @returns ListVideoSuperResolutionJobResponse
   */
  async listVideoSuperResolutionJob(request: $_model.ListVideoSuperResolutionJobRequest): Promise<$_model.ListVideoSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVideoSuperResolutionJobWithOptions(request, runtime);
  }

  /**
   * Generates a video based on a prompt and optional materials, and then applies Video Ultra HD super resolution to the video to a specified short-side resolution.
   * 
   * @remarks
   * Select a HappyWan or Wan 3.0 series model to generate the original video. Use Resolution to specify the resolution of the original video, and use SuperResolution.TargetResolution to specify the number of pixels for the short side of the final video.
   * 
   * @param tmpReq - SubmitAiGenerationWithSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAiGenerationWithSuperResolutionJobResponse
   */
  async submitAiGenerationWithSuperResolutionJobWithOptions(tmpReq: $_model.SubmitAiGenerationWithSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAiGenerationWithSuperResolutionJobResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitAiGenerationWithSuperResolutionJobShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.inputAssets)) {
      request.inputAssetsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.inputAssets, "InputAssets", "json");
    }

    if (!$dara.isNull(tmpReq.jobParams)) {
      request.jobParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.jobParams, "JobParams", "json");
    }

    if (!$dara.isNull(tmpReq.superResolution)) {
      request.superResolutionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.superResolution, "SuperResolution", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aspectRatio)) {
      query["AspectRatio"] = request.aspectRatio;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.duration)) {
      query["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.inputAssetsShrink)) {
      query["InputAssets"] = request.inputAssetsShrink;
    }

    if (!$dara.isNull(request.jobParamsShrink)) {
      query["JobParams"] = request.jobParamsShrink;
    }

    if (!$dara.isNull(request.jobType)) {
      query["JobType"] = request.jobType;
    }

    if (!$dara.isNull(request.model)) {
      query["Model"] = request.model;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.resolution)) {
      query["Resolution"] = request.resolution;
    }

    if (!$dara.isNull(request.superResolutionShrink)) {
      query["SuperResolution"] = request.superResolutionShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAiGenerationWithSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAiGenerationWithSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAiGenerationWithSuperResolutionJobResponse({}));
  }

  /**
   * Generates a video based on a prompt and optional materials, and then applies Video Ultra HD super resolution to the video to a specified short-side resolution.
   * 
   * @remarks
   * Select a HappyWan or Wan 3.0 series model to generate the original video. Use Resolution to specify the resolution of the original video, and use SuperResolution.TargetResolution to specify the number of pixels for the short side of the final video.
   * 
   * @param request - SubmitAiGenerationWithSuperResolutionJobRequest
   * @returns SubmitAiGenerationWithSuperResolutionJobResponse
   */
  async submitAiGenerationWithSuperResolutionJob(request: $_model.SubmitAiGenerationWithSuperResolutionJobRequest): Promise<$_model.SubmitAiGenerationWithSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitAiGenerationWithSuperResolutionJobWithOptions(request, runtime);
  }

  /**
   * Submits an intelligent landscape-to-portrait video conversion job.
   * 
   * @remarks
   * Specifies the source video and output dimensions. After the job is completed, you can use the returned media asset ID to query the video.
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
   * Submits an intelligent landscape-to-portrait video conversion job.
   * 
   * @remarks
   * Specifies the source video and output dimensions. After the job is completed, you can use the returned media asset ID to query the video.
   * 
   * @param request - SubmitVideoAutoFlipJobRequest
   * @returns SubmitVideoAutoFlipJobResponse
   */
  async submitVideoAutoFlipJob(request: $_model.SubmitVideoAutoFlipJobRequest): Promise<$_model.SubmitVideoAutoFlipJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitVideoAutoFlipJobWithOptions(request, runtime);
  }

  /**
   * Submits a super-resolution task for a registered video and returns a task ID for querying the processing progress and the output video.
   * 
   * @remarks
   * By default, the short side of the output video is 1080 pixels and the algorithm is standard. If you select pro, you can specify the enhancement strength, which defaults to mid. If you select standard, omit Strength.
   * 
   * @param request - SubmitVideoSuperResolutionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitVideoSuperResolutionJobResponse
   */
  async submitVideoSuperResolutionJobWithOptions(request: $_model.SubmitVideoSuperResolutionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitVideoSuperResolutionJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algoType)) {
      query["AlgoType"] = request.algoType;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.strength)) {
      query["Strength"] = request.strength;
    }

    if (!$dara.isNull(request.targetResolution)) {
      query["TargetResolution"] = request.targetResolution;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitVideoSuperResolutionJob",
      version: "2026-10-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitVideoSuperResolutionJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitVideoSuperResolutionJobResponse({}));
  }

  /**
   * Submits a super-resolution task for a registered video and returns a task ID for querying the processing progress and the output video.
   * 
   * @remarks
   * By default, the short side of the output video is 1080 pixels and the algorithm is standard. If you select pro, you can specify the enhancement strength, which defaults to mid. If you select standard, omit Strength.
   * 
   * @param request - SubmitVideoSuperResolutionJobRequest
   * @returns SubmitVideoSuperResolutionJobResponse
   */
  async submitVideoSuperResolutionJob(request: $_model.SubmitVideoSuperResolutionJobRequest): Promise<$_model.SubmitVideoSuperResolutionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitVideoSuperResolutionJobWithOptions(request, runtime);
  }

}
