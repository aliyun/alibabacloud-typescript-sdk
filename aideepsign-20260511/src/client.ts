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
    this._productId = "AIDeepSign";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("aideepsign", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Stops the batch C2PA trusted signing task for a specified OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation stops the batch trusted signing task for a bucket owned by the current authenticated account. TaskId is the parent bucket task ID returned by CreateC2paBucketSignTask.
   * - If the returned Status is CANCELING, the task is being canceled. Repeated requests may return the completed CANCELED status.
   * - You can call GetC2paSignResult to query the task status and final result.
   * 
   * @param request - CancelC2paBucketSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelC2paBucketSignTaskResponse
   */
  async cancelC2paBucketSignTaskWithOptions(request: $_model.CancelC2paBucketSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelC2paBucketSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelC2paBucketSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelC2paBucketSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.CancelC2paBucketSignTaskResponse({}));
  }

  /**
   * Stops the batch C2PA trusted signing task for a specified OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation stops the batch trusted signing task for a bucket owned by the current authenticated account. TaskId is the parent bucket task ID returned by CreateC2paBucketSignTask.
   * - If the returned Status is CANCELING, the task is being canceled. Repeated requests may return the completed CANCELED status.
   * - You can call GetC2paSignResult to query the task status and final result.
   * 
   * @param request - CancelC2paBucketSignTaskRequest
   * @returns CancelC2paBucketSignTaskResponse
   */
  async cancelC2paBucketSignTask(request: $_model.CancelC2paBucketSignTaskRequest): Promise<$_model.CancelC2paBucketSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelC2paBucketSignTaskWithOptions(request, runtime);
  }

  /**
   * Creates a batch C2PA content credential signing task for files in a specified OSS bucket.
   * 
   * @remarks
   * Creates a batch standard C2PA content credential signing task for an OSS bucket. The service recursively scans non-directory objects under SourcePrefix and supports JPEG/JPG, PNG, MP4, as well as FLAC, M4A, MP3, and WAV audio formats. A single task includes up to 20,000 non-directory objects by default, and the size of a single file cannot exceed 800 MiB.
   * Before you call this operation, make sure that AliyunServiceRoleForAIDeepSign has been granted the OSS List and Get permissions on the source prefix, and the Get and Put permissions on the output prefix. SourceType, SoftwareAgent, and CustomAssertions are optional parameters. The values specified during creation are applied to each file in the batch.
   * A successful creation only indicates that the task has been accepted. Save the returned TaskId to query the status and statistics by using GetC2paSignResult. You can use PauseC2paBucketSignTask, ResumeC2paBucketSignTask, and CancelC2paBucketSignTask to control the task.
   * The signature files are written to ai-deepsign-signed/<TaskId>/<folder of the object relative to SourcePrefix>/<original file name>_signed.<extension> in the same bucket, preserving the relative subdirectory and source file extensions. The final JSON report is saved as ai-deepsign-signed/<TaskId>/c2pa_report.json.
   * This operation is metered based on the number of successfully signed files. The same account can create multiple tasks for the same bucket and prefix, and each task uses an independent output directory. Duplicate creations may result in duplicate signing and metering.
   * 
   * @param request - CreateC2paBucketSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateC2paBucketSignTaskResponse
   */
  async createC2paBucketSignTaskWithOptions(request: $_model.CreateC2paBucketSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateC2paBucketSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.customAssertions)) {
      query["CustomAssertions"] = request.customAssertions;
    }

    if (!$dara.isNull(request.softwareAgent)) {
      query["SoftwareAgent"] = request.softwareAgent;
    }

    if (!$dara.isNull(request.sourcePrefix)) {
      query["SourcePrefix"] = request.sourcePrefix;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateC2paBucketSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateC2paBucketSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateC2paBucketSignTaskResponse({}));
  }

  /**
   * Creates a batch C2PA content credential signing task for files in a specified OSS bucket.
   * 
   * @remarks
   * Creates a batch standard C2PA content credential signing task for an OSS bucket. The service recursively scans non-directory objects under SourcePrefix and supports JPEG/JPG, PNG, MP4, as well as FLAC, M4A, MP3, and WAV audio formats. A single task includes up to 20,000 non-directory objects by default, and the size of a single file cannot exceed 800 MiB.
   * Before you call this operation, make sure that AliyunServiceRoleForAIDeepSign has been granted the OSS List and Get permissions on the source prefix, and the Get and Put permissions on the output prefix. SourceType, SoftwareAgent, and CustomAssertions are optional parameters. The values specified during creation are applied to each file in the batch.
   * A successful creation only indicates that the task has been accepted. Save the returned TaskId to query the status and statistics by using GetC2paSignResult. You can use PauseC2paBucketSignTask, ResumeC2paBucketSignTask, and CancelC2paBucketSignTask to control the task.
   * The signature files are written to ai-deepsign-signed/<TaskId>/<folder of the object relative to SourcePrefix>/<original file name>_signed.<extension> in the same bucket, preserving the relative subdirectory and source file extensions. The final JSON report is saved as ai-deepsign-signed/<TaskId>/c2pa_report.json.
   * This operation is metered based on the number of successfully signed files. The same account can create multiple tasks for the same bucket and prefix, and each task uses an independent output directory. Duplicate creations may result in duplicate signing and metering.
   * 
   * @param request - CreateC2paBucketSignTaskRequest
   * @returns CreateC2paBucketSignTaskResponse
   */
  async createC2paBucketSignTask(request: $_model.CreateC2paBucketSignTaskRequest): Promise<$_model.CreateC2paBucketSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createC2paBucketSignTaskWithOptions(request, runtime);
  }

  /**
   * Creates a C2PA content credential signing task for a specified file and returns the task ID.
   * 
   * @remarks
   * Adds standard C2PA content credentials to a single JPEG/JPG, PNG, MP4, FLAC, M4A, MP3, or WAV file. The operation receives an accessible absolute HTTP or HTTPS file URL, asynchronously retrieves and signs the file, and returns a TaskId for querying the result. The size of a single file cannot exceed 800 MiB.
   * Supports declaring the content source, software name, and custom business data through the optional SourceType, SoftwareAgent, and CustomAssertions parameters. This information is written into the content credentials of the signature file.
   * A successful creation only indicates that the request has been accepted. Save the returned TaskId and call GetC2paSignResult to query the final status and signing result.
   * This operation is independent of the synchronous SignUserImage operation. It only supports creating tasks through file URLs and does not accept file content, buckets, object keys, caller-specified TaskIds, or idempotency keys. This operation is metered based on the number of successfully signed files. Repeated calls create different tasks. Do not create tasks repeatedly before confirming the task result to avoid duplicate signing and metering.
   * 
   * @param request - CreateC2paSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateC2paSignTaskResponse
   */
  async createC2paSignTaskWithOptions(request: $_model.CreateC2paSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateC2paSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allowOverwrite)) {
      query["AllowOverwrite"] = request.allowOverwrite;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.cawgCredentialId)) {
      query["CawgCredentialId"] = request.cawgCredentialId;
    }

    if (!$dara.isNull(request.customAssertions)) {
      query["CustomAssertions"] = request.customAssertions;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.ingredientFileUrl)) {
      query["IngredientFileUrl"] = request.ingredientFileUrl;
    }

    if (!$dara.isNull(request.objectKey)) {
      query["ObjectKey"] = request.objectKey;
    }

    if (!$dara.isNull(request.softwareAgent)) {
      query["SoftwareAgent"] = request.softwareAgent;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.targetBucketName)) {
      query["TargetBucketName"] = request.targetBucketName;
    }

    if (!$dara.isNull(request.targetBucketRegion)) {
      query["TargetBucketRegion"] = request.targetBucketRegion;
    }

    if (!$dara.isNull(request.targetObjectKey)) {
      query["TargetObjectKey"] = request.targetObjectKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateC2paSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateC2paSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateC2paSignTaskResponse({}));
  }

  /**
   * Creates a C2PA content credential signing task for a specified file and returns the task ID.
   * 
   * @remarks
   * Adds standard C2PA content credentials to a single JPEG/JPG, PNG, MP4, FLAC, M4A, MP3, or WAV file. The operation receives an accessible absolute HTTP or HTTPS file URL, asynchronously retrieves and signs the file, and returns a TaskId for querying the result. The size of a single file cannot exceed 800 MiB.
   * Supports declaring the content source, software name, and custom business data through the optional SourceType, SoftwareAgent, and CustomAssertions parameters. This information is written into the content credentials of the signature file.
   * A successful creation only indicates that the request has been accepted. Save the returned TaskId and call GetC2paSignResult to query the final status and signing result.
   * This operation is independent of the synchronous SignUserImage operation. It only supports creating tasks through file URLs and does not accept file content, buckets, object keys, caller-specified TaskIds, or idempotency keys. This operation is metered based on the number of successfully signed files. Repeated calls create different tasks. Do not create tasks repeatedly before confirming the task result to avoid duplicate signing and metering.
   * 
   * @param request - CreateC2paSignTaskRequest
   * @returns CreateC2paSignTaskResponse
   */
  async createC2paSignTask(request: $_model.CreateC2paSignTaskRequest): Promise<$_model.CreateC2paSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createC2paSignTaskWithOptions(request, runtime);
  }

  /**
   * Submits an image for defect detection and returns a task ID for querying the result.
   * 
   * @remarks
   * ## Request description
   * - This operation submits an image to the server for defect detection, including but not limited to abnormal issues such as a blurred main subject, distortion, and reflection.
   * - **ImageUrl is required** and must be a publicly accessible HTTP or HTTPS URL. Currently, images from outside the Chinese mainland are not supported. Only image URLs accessible over the public network in the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region in the Chinese mainland, and then use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - A task ID is returned immediately after a successful submission. Regardless of whether the task is completed instantly or is still being processed, you must call the GetImageDefectDetectionTaskResult operation to poll for the final detection result.
   * - If a parameter error or other issue occurs during the submission process, the corresponding error message is returned directly without creating a task record.
   * - The image size cannot exceed 10 MB. Detection fails for images that exceed this limit.
   * 
   * @param request - CreateImageDefectDetectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageDefectDetectionTaskResponse
   */
  async createImageDefectDetectionTaskWithOptions(request: $_model.CreateImageDefectDetectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageDefectDetectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageDefectDetectionTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageDefectDetectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageDefectDetectionTaskResponse({}));
  }

  /**
   * Submits an image for defect detection and returns a task ID for querying the result.
   * 
   * @remarks
   * ## Request description
   * - This operation submits an image to the server for defect detection, including but not limited to abnormal issues such as a blurred main subject, distortion, and reflection.
   * - **ImageUrl is required** and must be a publicly accessible HTTP or HTTPS URL. Currently, images from outside the Chinese mainland are not supported. Only image URLs accessible over the public network in the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region in the Chinese mainland, and then use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - A task ID is returned immediately after a successful submission. Regardless of whether the task is completed instantly or is still being processed, you must call the GetImageDefectDetectionTaskResult operation to poll for the final detection result.
   * - If a parameter error or other issue occurs during the submission process, the corresponding error message is returned directly without creating a task record.
   * - The image size cannot exceed 10 MB. Detection fails for images that exceed this limit.
   * 
   * @param request - CreateImageDefectDetectionTaskRequest
   * @returns CreateImageDefectDetectionTaskResponse
   */
  async createImageDefectDetectionTask(request: $_model.CreateImageDefectDetectionTaskRequest): Promise<$_model.CreateImageDefectDetectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageDefectDetectionTaskWithOptions(request, runtime);
  }

  /**
   * Creates an asynchronous image tampering detection task and returns the task ID.
   * 
   * @remarks
   * ## Request description
   * - **ImageUrl** is required and must be a publicly accessible HTTP or HTTPS URL.
   * - Images from outside the Chinese mainland are not supported. Only image URLs accessible over the public network in the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region in the Chinese mainland and use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - The **DetectType** parameter is deprecated. This parameter is still accepted (`tamper` or `aigc`) but does not affect the actual detection pattern. Tampering detection is executed regardless of the value, and `DetectMode=tamper` is returned. New invokers should not pass this parameter.
   * - The **UseTamperSmallModel** parameter specifies whether to use a small model. If Settings is `true`, the small model is used and no large model report is generated. If Settings is `false` or left empty, the large model is used by default, and a comprehensive analysis report from the large model is returned.
   * 
   * @param request - CreateImageDetectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageDetectionTaskResponse
   */
  async createImageDetectionTaskWithOptions(request: $_model.CreateImageDetectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageDetectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.detectType)) {
      query["DetectType"] = request.detectType;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    if (!$dara.isNull(request.useTamperSmallModel)) {
      query["UseTamperSmallModel"] = request.useTamperSmallModel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageDetectionTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageDetectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageDetectionTaskResponse({}));
  }

  /**
   * Creates an asynchronous image tampering detection task and returns the task ID.
   * 
   * @remarks
   * ## Request description
   * - **ImageUrl** is required and must be a publicly accessible HTTP or HTTPS URL.
   * - Images from outside the Chinese mainland are not supported. Only image URLs accessible over the public network in the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region in the Chinese mainland and use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - The **DetectType** parameter is deprecated. This parameter is still accepted (`tamper` or `aigc`) but does not affect the actual detection pattern. Tampering detection is executed regardless of the value, and `DetectMode=tamper` is returned. New invokers should not pass this parameter.
   * - The **UseTamperSmallModel** parameter specifies whether to use a small model. If Settings is `true`, the small model is used and no large model report is generated. If Settings is `false` or left empty, the large model is used by default, and a comprehensive analysis report from the large model is returned.
   * 
   * @param request - CreateImageDetectionTaskRequest
   * @returns CreateImageDetectionTaskResponse
   */
  async createImageDetectionTask(request: $_model.CreateImageDetectionTaskRequest): Promise<$_model.CreateImageDetectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageDetectionTaskWithOptions(request, runtime);
  }

  /**
   * Submits a screenshot of an individual income tax record for forgery detection and returns a task ID.
   * 
   * @remarks
   * ## Request instructions
   * - **ImageUrl** is required and must be a publicly accessible HTTP or HTTPS URL. The server must be able to download the image from this URL.
   * - Currently, images from outside the Chinese mainland are not supported. Only images accessible from the public network within the Chinese mainland are supported. We recommend that you first upload the image to an Alibaba Cloud OSS bucket in a region within the Chinese mainland, and then use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - The image size cannot exceed 10 MB. Detection will be failed for images that exceed this limit.
   * 
   * @param request - CreateImageIncomeTaxDetectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageIncomeTaxDetectionTaskResponse
   */
  async createImageIncomeTaxDetectionTaskWithOptions(request: $_model.CreateImageIncomeTaxDetectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageIncomeTaxDetectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageIncomeTaxDetectionTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageIncomeTaxDetectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageIncomeTaxDetectionTaskResponse({}));
  }

  /**
   * Submits a screenshot of an individual income tax record for forgery detection and returns a task ID.
   * 
   * @remarks
   * ## Request instructions
   * - **ImageUrl** is required and must be a publicly accessible HTTP or HTTPS URL. The server must be able to download the image from this URL.
   * - Currently, images from outside the Chinese mainland are not supported. Only images accessible from the public network within the Chinese mainland are supported. We recommend that you first upload the image to an Alibaba Cloud OSS bucket in a region within the Chinese mainland, and then use the pre-signed URL of the image as the input parameter for this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - The image size cannot exceed 10 MB. Detection will be failed for images that exceed this limit.
   * 
   * @param request - CreateImageIncomeTaxDetectionTaskRequest
   * @returns CreateImageIncomeTaxDetectionTaskResponse
   */
  async createImageIncomeTaxDetectionTask(request: $_model.CreateImageIncomeTaxDetectionTaskRequest): Promise<$_model.CreateImageIncomeTaxDetectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageIncomeTaxDetectionTaskWithOptions(request, runtime);
  }

  /**
   * Generates an image based on the provided text description and returns the task ID.
   * 
   * @remarks
   * ## Request description
   * - This operation creates an AI image generation task. The system generates the corresponding image based on the positive prompt provided by the user.
   * - You can configure parameters such as the negative prompt, model, and image size to optimize the generation results.
   * - By default, the generated image is automatically embedded with a C2PA digital signature. You can choose whether to add a watermark in the lower-right corner.
   * - You can set the `ClientToken` parameter to ensure the idempotence of the request and guarantee uniqueness across different requests.
   * - After the task is created, use the `TaskId` to call the `GetImageTaskResult` operation to query the generation result.
   * 
   * @param request - CreateImageTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageTaskResponse
   */
  async createImageTaskWithOptions(request: $_model.CreateImageTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.model)) {
      query["Model"] = request.model;
    }

    if (!$dara.isNull(request.n)) {
      query["N"] = request.n;
    }

    if (!$dara.isNull(request.negativePrompt)) {
      query["NegativePrompt"] = request.negativePrompt;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.promptExtend)) {
      query["PromptExtend"] = request.promptExtend;
    }

    if (!$dara.isNull(request.seed)) {
      query["Seed"] = request.seed;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageTaskResponse({}));
  }

  /**
   * Generates an image based on the provided text description and returns the task ID.
   * 
   * @remarks
   * ## Request description
   * - This operation creates an AI image generation task. The system generates the corresponding image based on the positive prompt provided by the user.
   * - You can configure parameters such as the negative prompt, model, and image size to optimize the generation results.
   * - By default, the generated image is automatically embedded with a C2PA digital signature. You can choose whether to add a watermark in the lower-right corner.
   * - You can set the `ClientToken` parameter to ensure the idempotence of the request and guarantee uniqueness across different requests.
   * - After the task is created, use the `TaskId` to call the `GetImageTaskResult` operation to query the generation result.
   * 
   * @param request - CreateImageTaskRequest
   * @returns CreateImageTaskResponse
   */
  async createImageTask(request: $_model.CreateImageTaskRequest): Promise<$_model.CreateImageTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageTaskWithOptions(request, runtime);
  }

  /**
   * Creates an image sensitive information scan task and returns the task ID.
   * 
   * @remarks
   * ## Operation description
   * - **ImageUrl** is required and must be a publicly accessible HTTP/HTTPS URL.
   * - External images are not supported. Only image URLs accessible from the Chinese mainland public network are supported. Upload images to an Alibaba Cloud OSS bucket in a Chinese mainland region first, and then use the pre-signed URL of the image as the input parameter of this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects).
   * - The size of the image uploaded by using ImageUrl cannot exceed 10 MB.
   * - The optional parameter **ClientToken** ensures the idempotence of the request. The client generates this parameter value, which must be unique across different requests. ClientToken supports only ASCII characters and cannot exceed 64 characters.
   * 
   * @param request - CreateSensitiveScanTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSensitiveScanTaskResponse
   */
  async createSensitiveScanTaskWithOptions(request: $_model.CreateSensitiveScanTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSensitiveScanTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSensitiveScanTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSensitiveScanTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateSensitiveScanTaskResponse({}));
  }

  /**
   * Creates an image sensitive information scan task and returns the task ID.
   * 
   * @remarks
   * ## Operation description
   * - **ImageUrl** is required and must be a publicly accessible HTTP/HTTPS URL.
   * - External images are not supported. Only image URLs accessible from the Chinese mainland public network are supported. Upload images to an Alibaba Cloud OSS bucket in a Chinese mainland region first, and then use the pre-signed URL of the image as the input parameter of this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects).
   * - The size of the image uploaded by using ImageUrl cannot exceed 10 MB.
   * - The optional parameter **ClientToken** ensures the idempotence of the request. The client generates this parameter value, which must be unique across different requests. ClientToken supports only ASCII characters and cannot exceed 64 characters.
   * 
   * @param request - CreateSensitiveScanTaskRequest
   * @returns CreateSensitiveScanTaskResponse
   */
  async createSensitiveScanTask(request: $_model.CreateSensitiveScanTaskRequest): Promise<$_model.CreateSensitiveScanTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSensitiveScanTaskWithOptions(request, runtime);
  }

  /**
   * Creates a video generation task.
   * 
   * @remarks
   * ## Request description
   * - This operation creates an AI video generation task. The system generates a video based on the positive prompt provided by the user.
   * - By default, the generated video is automatically embedded with a C2PA digital signature.
   * - After the task is created, call the `GetVideoTaskResult` operation with the `TaskId` to query the generation result.
   * 
   * @param request - CreateVideoTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVideoTaskResponse
   */
  async createVideoTaskWithOptions(request: $_model.CreateVideoTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVideoTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.audio)) {
      query["Audio"] = request.audio;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.duration)) {
      query["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.model)) {
      query["Model"] = request.model;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.promptExtend)) {
      query["PromptExtend"] = request.promptExtend;
    }

    if (!$dara.isNull(request.ratio)) {
      query["Ratio"] = request.ratio;
    }

    if (!$dara.isNull(request.resolution)) {
      query["Resolution"] = request.resolution;
    }

    if (!$dara.isNull(request.seed)) {
      query["Seed"] = request.seed;
    }

    if (!$dara.isNull(request.watermark)) {
      query["Watermark"] = request.watermark;
    }

    if (!$dara.isNull(request.media)) {
      query["Media"] = request.media;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVideoTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVideoTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVideoTaskResponse({}));
  }

  /**
   * Creates a video generation task.
   * 
   * @remarks
   * ## Request description
   * - This operation creates an AI video generation task. The system generates a video based on the positive prompt provided by the user.
   * - By default, the generated video is automatically embedded with a C2PA digital signature.
   * - After the task is created, call the `GetVideoTaskResult` operation with the `TaskId` to query the generation result.
   * 
   * @param request - CreateVideoTaskRequest
   * @returns CreateVideoTaskResponse
   */
  async createVideoTask(request: $_model.CreateVideoTaskRequest): Promise<$_model.CreateVideoTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVideoTaskWithOptions(request, runtime);
  }

  /**
   * Submits an invisible watermark embedding task to embed specified watermark content into an image, video, or audio file, and returns a task ID for asynchronous querying of the embedded output.
   * 
   * @remarks
   * ## Request description
   * - **Site and file accessibility**: This service has two sites: Hangzhou and Singapore (ap-southeast-1). Files are downloaded by the node of the site that receives the request. Both sites can access public URLs (including cross-border retrieval of files from the other site\\"s region). However, cross-border link latency and source bucket ACLs are not guaranteed by this service. **Upload files to an Alibaba Cloud OSS bucket in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1) and then use the presigned URL of the file as the input parameter for this operation.** References: [How to obtain the URL of a single object or the URLs of multiple objects](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - **FileType** must match the actual file type, and the file type specified for extraction must match the one specified for embedding.
   * - The maximum supported file size is **150 MB**.
   * - Image resolution limits: the short side must be ≥ 128 px and the long side must be ≤ 10,000 px.
   * - Video duration limit: ≤ 600 seconds.
   * - The task completion time is approximately equal to the file duration. For example, embedding a 10-second video takes about 10 seconds.
   * - If the submission fails, no task record is created, and a synchronous error is returned directly.
   * Supported file formats (input/output)
   * | Category | Input | Output |
   * | --- | --- | --- |
   * | image | JPEG/JPG, PNG, BMP, WEBP | Retains the original input format |
   * | video | MP4, MOV, MKV, AVI, TS | Unified MP4 container (H.264, yuv420p) with the same resolution and frame rate as the input |
   * | audio | WAV, MP3, M4A, AAC, FLAC, OGG, WMA, OPUS, AMR | Always WAV (PCM 16-bit) with the same sample rate and number of channels as the input |
   * 
   * @param request - CreateWatermarkEmbedTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWatermarkEmbedTaskResponse
   */
  async createWatermarkEmbedTaskWithOptions(request: $_model.CreateWatermarkEmbedTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWatermarkEmbedTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.reserved)) {
      query["Reserved"] = request.reserved;
    }

    if (!$dara.isNull(request.watermarkContent)) {
      query["WatermarkContent"] = request.watermarkContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWatermarkEmbedTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWatermarkEmbedTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateWatermarkEmbedTaskResponse({}));
  }

  /**
   * Submits an invisible watermark embedding task to embed specified watermark content into an image, video, or audio file, and returns a task ID for asynchronous querying of the embedded output.
   * 
   * @remarks
   * ## Request description
   * - **Site and file accessibility**: This service has two sites: Hangzhou and Singapore (ap-southeast-1). Files are downloaded by the node of the site that receives the request. Both sites can access public URLs (including cross-border retrieval of files from the other site\\"s region). However, cross-border link latency and source bucket ACLs are not guaranteed by this service. **Upload files to an Alibaba Cloud OSS bucket in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1) and then use the presigned URL of the file as the input parameter for this operation.** References: [How to obtain the URL of a single object or the URLs of multiple objects](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - **FileType** must match the actual file type, and the file type specified for extraction must match the one specified for embedding.
   * - The maximum supported file size is **150 MB**.
   * - Image resolution limits: the short side must be ≥ 128 px and the long side must be ≤ 10,000 px.
   * - Video duration limit: ≤ 600 seconds.
   * - The task completion time is approximately equal to the file duration. For example, embedding a 10-second video takes about 10 seconds.
   * - If the submission fails, no task record is created, and a synchronous error is returned directly.
   * Supported file formats (input/output)
   * | Category | Input | Output |
   * | --- | --- | --- |
   * | image | JPEG/JPG, PNG, BMP, WEBP | Retains the original input format |
   * | video | MP4, MOV, MKV, AVI, TS | Unified MP4 container (H.264, yuv420p) with the same resolution and frame rate as the input |
   * | audio | WAV, MP3, M4A, AAC, FLAC, OGG, WMA, OPUS, AMR | Always WAV (PCM 16-bit) with the same sample rate and number of channels as the input |
   * 
   * @param request - CreateWatermarkEmbedTaskRequest
   * @returns CreateWatermarkEmbedTaskResponse
   */
  async createWatermarkEmbedTask(request: $_model.CreateWatermarkEmbedTaskRequest): Promise<$_model.CreateWatermarkEmbedTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWatermarkEmbedTaskWithOptions(request, runtime);
  }

  /**
   * Submits an invisible watermark extraction task to extract invisible watermarks from image, video, or audio files, and returns a task ID for asynchronous query of the extraction results.
   * 
   * @remarks
   * ## Request description
   * - **Site and file accessibility**: This service has two sites: Hangzhou and Singapore (ap-southeast-1). Files are downloaded by the node of the site that receives the request. Both sites can access public URLs (including cross-border retrieval of files from the other site\\"s region), but cross-border link latency and source bucket ACLs are not guaranteed by this service. **First upload the file to an Alibaba Cloud OSS bucket in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1), and then use the presigned URL of the file as the input parameter for this operation.** References: [How to obtain the URL of a single object or the URLs of multiple objects](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - **FileType must be consistent with the embedding time**: Ensure that the file type (image, video, or audio) for extraction is the same as the file type used when the watermark was embedded.
   * - **Region isolation**: Artifacts embedded in a specific region can only be extracted in the same region. Cross-region extraction results in GetWatermarkExtractTaskResult returning `Detected=false` (with a prompt in `Message`), and no irrelevant content from the local region is returned.
   * - **File size limit**: The maximum file size is **150 MB**.
   * - **Processing time**: Approximately equal to the actual playback time of the file. For example, a 10-second video is expected to take about 10 seconds to complete the watermark extraction process.
   * Supported file formats (input)
   * | Tier | Input | Output |
   * | --- | --- | --- |
   * | image | JPEG/JPG, PNG, BMP, WEBP (same tier as the embedding side) | No media artifacts. Returns Detected and the watermark content. |
   * | video | FFmpeg-decodable containers such as MP4, MOV, MKV, AVI, and TS | Same as above |
   * | audio | wav, mp3, m4a, aac, flac, ogg, wma, opus, and amr, identified by content | Same as above |
   * 
   * @param request - CreateWatermarkExtractTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWatermarkExtractTaskResponse
   */
  async createWatermarkExtractTaskWithOptions(request: $_model.CreateWatermarkExtractTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWatermarkExtractTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.reserved)) {
      query["Reserved"] = request.reserved;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWatermarkExtractTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWatermarkExtractTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateWatermarkExtractTaskResponse({}));
  }

  /**
   * Submits an invisible watermark extraction task to extract invisible watermarks from image, video, or audio files, and returns a task ID for asynchronous query of the extraction results.
   * 
   * @remarks
   * ## Request description
   * - **Site and file accessibility**: This service has two sites: Hangzhou and Singapore (ap-southeast-1). Files are downloaded by the node of the site that receives the request. Both sites can access public URLs (including cross-border retrieval of files from the other site\\"s region), but cross-border link latency and source bucket ACLs are not guaranteed by this service. **First upload the file to an Alibaba Cloud OSS bucket in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1), and then use the presigned URL of the file as the input parameter for this operation.** References: [How to obtain the URL of a single object or the URLs of multiple objects](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * - **FileType must be consistent with the embedding time**: Ensure that the file type (image, video, or audio) for extraction is the same as the file type used when the watermark was embedded.
   * - **Region isolation**: Artifacts embedded in a specific region can only be extracted in the same region. Cross-region extraction results in GetWatermarkExtractTaskResult returning `Detected=false` (with a prompt in `Message`), and no irrelevant content from the local region is returned.
   * - **File size limit**: The maximum file size is **150 MB**.
   * - **Processing time**: Approximately equal to the actual playback time of the file. For example, a 10-second video is expected to take about 10 seconds to complete the watermark extraction process.
   * Supported file formats (input)
   * | Tier | Input | Output |
   * | --- | --- | --- |
   * | image | JPEG/JPG, PNG, BMP, WEBP (same tier as the embedding side) | No media artifacts. Returns Detected and the watermark content. |
   * | video | FFmpeg-decodable containers such as MP4, MOV, MKV, AVI, and TS | Same as above |
   * | audio | wav, mp3, m4a, aac, flac, ogg, wma, opus, and amr, identified by content | Same as above |
   * 
   * @param request - CreateWatermarkExtractTaskRequest
   * @returns CreateWatermarkExtractTaskResponse
   */
  async createWatermarkExtractTask(request: $_model.CreateWatermarkExtractTaskRequest): Promise<$_model.CreateWatermarkExtractTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWatermarkExtractTaskWithOptions(request, runtime);
  }

  /**
   * Submits a combined task for invisible watermark embedding and C2PA signing.
   * 
   * @remarks
   * Completes invisible watermark embedding and official C2PA signing in a single call. The service first embeds an invisible watermark into an image, video, or audio file, and then applies a DigiCert official C2PA signature to the result. You only need to upload and download the file once.
   * 
   * @param request - CreateWatermarkSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWatermarkSignTaskResponse
   */
  async createWatermarkSignTaskWithOptions(request: $_model.CreateWatermarkSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWatermarkSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.allowOverwrite)) {
      query["AllowOverwrite"] = request.allowOverwrite;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.customAssertions)) {
      query["CustomAssertions"] = request.customAssertions;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.ingredientFileUrl)) {
      query["IngredientFileUrl"] = request.ingredientFileUrl;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.reserved)) {
      query["Reserved"] = request.reserved;
    }

    if (!$dara.isNull(request.softwareAgent)) {
      query["SoftwareAgent"] = request.softwareAgent;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.targetBucketName)) {
      query["TargetBucketName"] = request.targetBucketName;
    }

    if (!$dara.isNull(request.targetBucketRegion)) {
      query["TargetBucketRegion"] = request.targetBucketRegion;
    }

    if (!$dara.isNull(request.targetObjectKey)) {
      query["TargetObjectKey"] = request.targetObjectKey;
    }

    if (!$dara.isNull(request.watermarkContent)) {
      query["WatermarkContent"] = request.watermarkContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWatermarkSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWatermarkSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateWatermarkSignTaskResponse({}));
  }

  /**
   * Submits a combined task for invisible watermark embedding and C2PA signing.
   * 
   * @remarks
   * Completes invisible watermark embedding and official C2PA signing in a single call. The service first embeds an invisible watermark into an image, video, or audio file, and then applies a DigiCert official C2PA signature to the result. You only need to upload and download the file once.
   * 
   * @param request - CreateWatermarkSignTaskRequest
   * @returns CreateWatermarkSignTaskResponse
   */
  async createWatermarkSignTask(request: $_model.CreateWatermarkSignTaskRequest): Promise<$_model.CreateWatermarkSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWatermarkSignTaskWithOptions(request, runtime);
  }

  /**
   * Determines whether an image is AI-generated and returns the detection label and confidence score.
   * 
   * @remarks
   * ## Request description
   * - This operation detects whether a specified image is AI-generated content (AIGC). You can specify the image to be detected by using an image URL or an OSS ObjectKey.
   * - You must specify at least one of ImageUrl and ObjectKey. If both are specified, ObjectKey takes precedence.
   * - When ObjectKey is used, the system verifies whether the ObjectKey belongs to the current caller. Cross-tenant access is not allowed.
   * - This operation is synchronous and suitable for real-time detection of a single image. If you need asynchronous detection or simultaneous credential detection, use the CreateImageDetectionTask operation.
   * 
   * @deprecated OpenAPI DetectAigcImage is deprecated, please use AIDeepSign::2026-05-11::CreateImageDetectionTask instead.
   * 
   * @param request - DetectAigcImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetectAigcImageResponse
   */
  async detectAigcImageWithOptions(request: $_model.DetectAigcImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetectAigcImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetectAigcImage",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetectAigcImageResponse>(await this.callApi(params, req, runtime), new $_model.DetectAigcImageResponse({}));
  }

  /**
   * Determines whether an image is AI-generated and returns the detection label and confidence score.
   * 
   * @remarks
   * ## Request description
   * - This operation detects whether a specified image is AI-generated content (AIGC). You can specify the image to be detected by using an image URL or an OSS ObjectKey.
   * - You must specify at least one of ImageUrl and ObjectKey. If both are specified, ObjectKey takes precedence.
   * - When ObjectKey is used, the system verifies whether the ObjectKey belongs to the current caller. Cross-tenant access is not allowed.
   * - This operation is synchronous and suitable for real-time detection of a single image. If you need asynchronous detection or simultaneous credential detection, use the CreateImageDetectionTask operation.
   * 
   * @deprecated OpenAPI DetectAigcImage is deprecated, please use AIDeepSign::2026-05-11::CreateImageDetectionTask instead.
   * 
   * @param request - DetectAigcImageRequest
   * @returns DetectAigcImageResponse
   */
  // Deprecated
  async detectAigcImage(request: $_model.DetectAigcImageRequest): Promise<$_model.DetectAigcImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detectAigcImageWithOptions(request, runtime);
  }

  /**
   * Retrieves basic information about a specified image, such as the file name, format, size, and resolution.
   * 
   * @remarks
   * ## Description
   * - This operation detects and returns basic information about an image, including but not limited to the file name, image format (such as JPEG/PNG), file size, and resolution.
   * - `ImageUrl` is required and must be a publicly accessible HTTP/HTTPS URL. Currently, only image URLs accessible from the Chinese mainland public network are supported. Upload the image to an Alibaba Cloud OSS bucket in a Chinese mainland region first, and then use the presigned URL of the image as the input parameter for this operation. References: [How do I obtain the URL of one or more objects?](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * 
   * @param request - DetectImageBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetectImageBasicInfoResponse
   */
  async detectImageBasicInfoWithOptions(request: $_model.DetectImageBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetectImageBasicInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetectImageBasicInfo",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetectImageBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.DetectImageBasicInfoResponse({}));
  }

  /**
   * Retrieves basic information about a specified image, such as the file name, format, size, and resolution.
   * 
   * @remarks
   * ## Description
   * - This operation detects and returns basic information about an image, including but not limited to the file name, image format (such as JPEG/PNG), file size, and resolution.
   * - `ImageUrl` is required and must be a publicly accessible HTTP/HTTPS URL. Currently, only image URLs accessible from the Chinese mainland public network are supported. Upload the image to an Alibaba Cloud OSS bucket in a Chinese mainland region first, and then use the presigned URL of the image as the input parameter for this operation. References: [How do I obtain the URL of one or more objects?](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * 
   * @param request - DetectImageBasicInfoRequest
   * @returns DetectImageBasicInfoResponse
   */
  async detectImageBasicInfo(request: $_model.DetectImageBasicInfoRequest): Promise<$_model.DetectImageBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detectImageBasicInfoWithOptions(request, runtime);
  }

  /**
   * Embeds invisible watermarks into the Content and ReasoningContent channels synchronously in a single call. The Prompt channel is not a watermark embedding target and serves only as auxiliary context for embedding.
   * 
   * @remarks
   * ## Request description
   * - This operation supports submitting three different channels (content, prompt, and reasoning) at once, and embeds invisible watermarks into the content and reasoning channels. **The prompt channel is not processed and serves only as auxiliary context.** Each channel must be Base64-encoded UTF-8 text.
   * - At least one non-empty text channel must be provided, and the total decoded bytes across all channels must not exceed 64 KiB.
   * - If the decoded length of a single channel is less than 256 bytes, it may be returned as-is due to insufficient embedding positions, and marked with `Watermarked=false`. This does not indicate a request failure.
   * - Supported languages are Chinese and English. Other languages will result in a `TextWatermarkUnsupportedLanguage` error.
   * - The Prompt channel only participates in the embedding process and is not echoed in the response.
   * This API belongs to the same algorithm family as the `EmbedStreamingTextWatermark` and `EmbedTextWatermark` operations. Watermark products from all three can be uniformly extracted by ExtractTextWatermark. The only difference lies in the submission format:
   * | Scenario | Operation | Key features |
   * | --- | --- | --- |
   * | Text is fully generated, single content channel | EmbedTextWatermark | Returns the full watermarked text in a single request. Decoded size ≤ 64 KiB. |
   * | Text is fully generated, content and reasoning need separate embedding, prompt serves as auxiliary context | EmbedMultiChannelTextWatermark | Embeds only the content and reasoning channels. The prompt channel is not embedded and has no output parameter. The total decoded size of the three channels ≤ 64 KiB. |
   * | Text is being generated in a streaming manner, requiring watermark embedding during generation | EmbedStreamingTextWatermark | Submits cumulative original text frame by frame. The server is stateless. History and cursors are managed by the caller. Cumulative decoded size ≤ 256 KiB. |
   * Selection guidelines:
   * 1. If you can wait for the full text to be generated before publishing, prioritize the synchronous operations (the first two) for the shortest call chain.
   * 2. The streaming operation is suitable for scenarios sensitive to per-frame latency where text must be published as it is generated. The trade-off is that the caller must manage inter-frame history and cursors.
   * 3. The embedding result for the same content is consistent across the single-channel and multi-channel operations. The choice depends solely on whether per-channel outputs are required.
   * - For longer texts (≤ 256 KiB), use the `EmbedStreamingTextWatermark` operation.
   * - The watermark content is fixed and generated by the server. Users cannot customize it.
   * - All inputs and outputs must be passed in Base64 encoding, and the server validates the UTF-8 validity after decoding.
   * 
   * @param request - EmbedMultiChannelTextWatermarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EmbedMultiChannelTextWatermarkResponse
   */
  async embedMultiChannelTextWatermarkWithOptions(request: $_model.EmbedMultiChannelTextWatermarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EmbedMultiChannelTextWatermarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.reasoningContent)) {
      query["ReasoningContent"] = request.reasoningContent;
    }

    if (!$dara.isNull(request.subkey)) {
      query["Subkey"] = request.subkey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EmbedMultiChannelTextWatermark",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EmbedMultiChannelTextWatermarkResponse>(await this.callApi(params, req, runtime), new $_model.EmbedMultiChannelTextWatermarkResponse({}));
  }

  /**
   * Embeds invisible watermarks into the Content and ReasoningContent channels synchronously in a single call. The Prompt channel is not a watermark embedding target and serves only as auxiliary context for embedding.
   * 
   * @remarks
   * ## Request description
   * - This operation supports submitting three different channels (content, prompt, and reasoning) at once, and embeds invisible watermarks into the content and reasoning channels. **The prompt channel is not processed and serves only as auxiliary context.** Each channel must be Base64-encoded UTF-8 text.
   * - At least one non-empty text channel must be provided, and the total decoded bytes across all channels must not exceed 64 KiB.
   * - If the decoded length of a single channel is less than 256 bytes, it may be returned as-is due to insufficient embedding positions, and marked with `Watermarked=false`. This does not indicate a request failure.
   * - Supported languages are Chinese and English. Other languages will result in a `TextWatermarkUnsupportedLanguage` error.
   * - The Prompt channel only participates in the embedding process and is not echoed in the response.
   * This API belongs to the same algorithm family as the `EmbedStreamingTextWatermark` and `EmbedTextWatermark` operations. Watermark products from all three can be uniformly extracted by ExtractTextWatermark. The only difference lies in the submission format:
   * | Scenario | Operation | Key features |
   * | --- | --- | --- |
   * | Text is fully generated, single content channel | EmbedTextWatermark | Returns the full watermarked text in a single request. Decoded size ≤ 64 KiB. |
   * | Text is fully generated, content and reasoning need separate embedding, prompt serves as auxiliary context | EmbedMultiChannelTextWatermark | Embeds only the content and reasoning channels. The prompt channel is not embedded and has no output parameter. The total decoded size of the three channels ≤ 64 KiB. |
   * | Text is being generated in a streaming manner, requiring watermark embedding during generation | EmbedStreamingTextWatermark | Submits cumulative original text frame by frame. The server is stateless. History and cursors are managed by the caller. Cumulative decoded size ≤ 256 KiB. |
   * Selection guidelines:
   * 1. If you can wait for the full text to be generated before publishing, prioritize the synchronous operations (the first two) for the shortest call chain.
   * 2. The streaming operation is suitable for scenarios sensitive to per-frame latency where text must be published as it is generated. The trade-off is that the caller must manage inter-frame history and cursors.
   * 3. The embedding result for the same content is consistent across the single-channel and multi-channel operations. The choice depends solely on whether per-channel outputs are required.
   * - For longer texts (≤ 256 KiB), use the `EmbedStreamingTextWatermark` operation.
   * - The watermark content is fixed and generated by the server. Users cannot customize it.
   * - All inputs and outputs must be passed in Base64 encoding, and the server validates the UTF-8 validity after decoding.
   * 
   * @param request - EmbedMultiChannelTextWatermarkRequest
   * @returns EmbedMultiChannelTextWatermarkResponse
   */
  async embedMultiChannelTextWatermark(request: $_model.EmbedMultiChannelTextWatermarkRequest): Promise<$_model.EmbedMultiChannelTextWatermarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.embedMultiChannelTextWatermarkWithOptions(request, runtime);
  }

  /**
   * Embeds invisible watermarks frame by frame into the text of streaming output.
   * 
   * @remarks
   * ## Request description
   * - This operation embeds invisible watermarks frame by frame into the text of streaming output, ensuring that the reading experience and semantics remain unchanged.
   * - The server is stateless: there is no task_id. The client that invokes the operation must store and pass back the historical output and cursors required for frame connection in each frame. Any request can be routed to any instance.
   * - Each frame returns the cumulative watermarked full text up to the current point via synchronization.
   * - Supported languages are Chinese and English. Other languages are not currently supported.
   * - All text input parameters must be UTF-8 text with Base64 encoding. The server explicitly validates UTF-8 validity after decoding.
   * - Output parameters are text with Base64 encoding and must be decoded before publishing.
   * - The Content field in the response is the cumulative watermarked full text. Replace the published text entirely with this value. Do not append it, because appending causes exponential expansion.
   * - The watermark payload is a fixed tracing identity on the server. Custom watermark content is not accepted.
   * - Fetch: After streaming output ends, pass the final cumulative watermarked output entirely to ExtractTextWatermark (up to 260 KiB, linked to the streaming output limit). Streaming fetch is not required.
   * 
   * @param request - EmbedStreamingTextWatermarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EmbedStreamingTextWatermarkResponse
   */
  async embedStreamingTextWatermarkWithOptions(request: $_model.EmbedStreamingTextWatermarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EmbedStreamingTextWatermarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.contentCommittedBytes)) {
      query["ContentCommittedBytes"] = request.contentCommittedBytes;
    }

    if (!$dara.isNull(request.isFinal)) {
      query["IsFinal"] = request.isFinal;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.reasoningClosed)) {
      query["ReasoningClosed"] = request.reasoningClosed;
    }

    if (!$dara.isNull(request.reasoningCommittedBytes)) {
      query["ReasoningCommittedBytes"] = request.reasoningCommittedBytes;
    }

    if (!$dara.isNull(request.reasoningContent)) {
      query["ReasoningContent"] = request.reasoningContent;
    }

    if (!$dara.isNull(request.subkey)) {
      query["Subkey"] = request.subkey;
    }

    if (!$dara.isNull(request.watermarkedContent)) {
      query["WatermarkedContent"] = request.watermarkedContent;
    }

    if (!$dara.isNull(request.watermarkedReasoningContent)) {
      query["WatermarkedReasoningContent"] = request.watermarkedReasoningContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EmbedStreamingTextWatermark",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EmbedStreamingTextWatermarkResponse>(await this.callApi(params, req, runtime), new $_model.EmbedStreamingTextWatermarkResponse({}));
  }

  /**
   * Embeds invisible watermarks frame by frame into the text of streaming output.
   * 
   * @remarks
   * ## Request description
   * - This operation embeds invisible watermarks frame by frame into the text of streaming output, ensuring that the reading experience and semantics remain unchanged.
   * - The server is stateless: there is no task_id. The client that invokes the operation must store and pass back the historical output and cursors required for frame connection in each frame. Any request can be routed to any instance.
   * - Each frame returns the cumulative watermarked full text up to the current point via synchronization.
   * - Supported languages are Chinese and English. Other languages are not currently supported.
   * - All text input parameters must be UTF-8 text with Base64 encoding. The server explicitly validates UTF-8 validity after decoding.
   * - Output parameters are text with Base64 encoding and must be decoded before publishing.
   * - The Content field in the response is the cumulative watermarked full text. Replace the published text entirely with this value. Do not append it, because appending causes exponential expansion.
   * - The watermark payload is a fixed tracing identity on the server. Custom watermark content is not accepted.
   * - Fetch: After streaming output ends, pass the final cumulative watermarked output entirely to ExtractTextWatermark (up to 260 KiB, linked to the streaming output limit). Streaming fetch is not required.
   * 
   * @param request - EmbedStreamingTextWatermarkRequest
   * @returns EmbedStreamingTextWatermarkResponse
   */
  async embedStreamingTextWatermark(request: $_model.EmbedStreamingTextWatermarkRequest): Promise<$_model.EmbedStreamingTextWatermarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.embedStreamingTextWatermarkWithOptions(request, runtime);
  }

  /**
   * Synchronously embeds an invisible watermark into Chinese or English text while preserving semantics and readability.
   * 
   * @remarks
   * ## Request description
   * - This operation synchronously embeds an invisible watermark into a piece of Chinese or English text, ensuring that the reading experience and the semantics of the original content remain unchanged.
   * - The text must be passed in Base64 encoding. The maximum size of the decoded UTF-8 bytes is 64 KiB.
   * - If the text length is less than 256 bytes, it may be returned as-is due to insufficient embedding positions. In this case, Watermarked is set to false.
   * - Custom watermark content is not accepted. The watermark payload is a fixed tracing identifier on the server side.
   * - Only Chinese and English are supported. Other languages will result in a TextWatermarkUnsupportedLanguage error.
   * - All inputs and outputs are Base64-encoded UTF-8 text, and the server validates the UTF-8 validity.
   * The EmbedTextWatermark, EmbedMultiChannelTextWatermark, and EmbedStreamingTextWatermark operations belong to the same algorithm family. Watermarked outputs from all three can be uniformly extracted by using ExtractTextWatermark. The only difference lies in the submission format:
   * | Scenario | Operation | Key features |
   * | --- | --- | --- |
   * | The text is fully generated with a single content channel. | EmbedTextWatermark | Returns the full watermarked text in a single request. The decoded size is up to 64 KiB. |
   * | The text is fully generated. The content and reasoning need to be embedded separately, and the prompt serves as auxiliary context. | EmbedMultiChannelTextWatermark | Embeds only the content and reasoning channels. The prompt is not embedded and has no output parameters. The total decoded size of the three channels is up to 64 KiB. |
   * | The text is generated in a streaming manner and needs to be published with watermarks as it is generated. | EmbedStreamingTextWatermark | Submits the accumulated original text frame by frame. The server is stateless. The caller manages the history and cursor. The total decoded size is up to 256 KiB. |
   * Selection guidelines:
   * 1. If you can wait until the full text is generated before publishing, prioritize the synchronous operations (the first two) for the shortest call chain.
   * 2. The streaming operation is suitable for scenarios that are sensitive to frame-by-frame latency and require publishing while generating. The trade-off is that the caller must manage the inter-frame history and cursor.
   * 3. The embedding result for the same content is identical across the single-channel and multi-channel operations. The choice depends only on whether channel-specific outputs are required.
   * 
   * @param request - EmbedTextWatermarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EmbedTextWatermarkResponse
   */
  async embedTextWatermarkWithOptions(request: $_model.EmbedTextWatermarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EmbedTextWatermarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.subkey)) {
      query["Subkey"] = request.subkey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EmbedTextWatermark",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EmbedTextWatermarkResponse>(await this.callApi(params, req, runtime), new $_model.EmbedTextWatermarkResponse({}));
  }

  /**
   * Synchronously embeds an invisible watermark into Chinese or English text while preserving semantics and readability.
   * 
   * @remarks
   * ## Request description
   * - This operation synchronously embeds an invisible watermark into a piece of Chinese or English text, ensuring that the reading experience and the semantics of the original content remain unchanged.
   * - The text must be passed in Base64 encoding. The maximum size of the decoded UTF-8 bytes is 64 KiB.
   * - If the text length is less than 256 bytes, it may be returned as-is due to insufficient embedding positions. In this case, Watermarked is set to false.
   * - Custom watermark content is not accepted. The watermark payload is a fixed tracing identifier on the server side.
   * - Only Chinese and English are supported. Other languages will result in a TextWatermarkUnsupportedLanguage error.
   * - All inputs and outputs are Base64-encoded UTF-8 text, and the server validates the UTF-8 validity.
   * The EmbedTextWatermark, EmbedMultiChannelTextWatermark, and EmbedStreamingTextWatermark operations belong to the same algorithm family. Watermarked outputs from all three can be uniformly extracted by using ExtractTextWatermark. The only difference lies in the submission format:
   * | Scenario | Operation | Key features |
   * | --- | --- | --- |
   * | The text is fully generated with a single content channel. | EmbedTextWatermark | Returns the full watermarked text in a single request. The decoded size is up to 64 KiB. |
   * | The text is fully generated. The content and reasoning need to be embedded separately, and the prompt serves as auxiliary context. | EmbedMultiChannelTextWatermark | Embeds only the content and reasoning channels. The prompt is not embedded and has no output parameters. The total decoded size of the three channels is up to 64 KiB. |
   * | The text is generated in a streaming manner and needs to be published with watermarks as it is generated. | EmbedStreamingTextWatermark | Submits the accumulated original text frame by frame. The server is stateless. The caller manages the history and cursor. The total decoded size is up to 256 KiB. |
   * Selection guidelines:
   * 1. If you can wait until the full text is generated before publishing, prioritize the synchronous operations (the first two) for the shortest call chain.
   * 2. The streaming operation is suitable for scenarios that are sensitive to frame-by-frame latency and require publishing while generating. The trade-off is that the caller must manage the inter-frame history and cursor.
   * 3. The embedding result for the same content is identical across the single-channel and multi-channel operations. The choice depends only on whether channel-specific outputs are required.
   * 
   * @param request - EmbedTextWatermarkRequest
   * @returns EmbedTextWatermarkResponse
   */
  async embedTextWatermark(request: $_model.EmbedTextWatermarkRequest): Promise<$_model.EmbedTextWatermarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.embedTextWatermarkWithOptions(request, runtime);
  }

  /**
   * Synchronously detects whether text contains a blind text watermark for a specified account and provides detailed hit information.
   * 
   * @remarks
   * ## Request description
   * - This operation synchronously detects whether a piece of text contains a blind text watermark embedded by this service and provides detailed hierarchical hit information.
   * - Supported languages are Chinese and English. Other languages return a `TextWatermarkUnsupportedLanguage` error.
   * - All text input parameters must be submitted in Base64-encoded UTF-8 format. The decoded raw byte size must not exceed 260 KiB.
   * - Watermark content is generated by the server and cannot be customized.
   * - The extraction process may take a long time, especially for large text close to the size limit. Set a reasonable timeout on the client.
   * - When `Detected=false` and the request succeeds, it indicates that no watermark was detected. This is different from a failure caused by a service exception.
   * - The optional `FromStart` parameter specifies whether to start scanning from the beginning of the text. Default value: `false`.
   * 
   * @param request - ExtractTextWatermarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExtractTextWatermarkResponse
   */
  async extractTextWatermarkWithOptions(request: $_model.ExtractTextWatermarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExtractTextWatermarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromStart)) {
      query["FromStart"] = request.fromStart;
    }

    if (!$dara.isNull(request.subkey)) {
      query["Subkey"] = request.subkey;
    }

    if (!$dara.isNull(request.text)) {
      query["Text"] = request.text;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExtractTextWatermark",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExtractTextWatermarkResponse>(await this.callApi(params, req, runtime), new $_model.ExtractTextWatermarkResponse({}));
  }

  /**
   * Synchronously detects whether text contains a blind text watermark for a specified account and provides detailed hit information.
   * 
   * @remarks
   * ## Request description
   * - This operation synchronously detects whether a piece of text contains a blind text watermark embedded by this service and provides detailed hierarchical hit information.
   * - Supported languages are Chinese and English. Other languages return a `TextWatermarkUnsupportedLanguage` error.
   * - All text input parameters must be submitted in Base64-encoded UTF-8 format. The decoded raw byte size must not exceed 260 KiB.
   * - Watermark content is generated by the server and cannot be customized.
   * - The extraction process may take a long time, especially for large text close to the size limit. Set a reasonable timeout on the client.
   * - When `Detected=false` and the request succeeds, it indicates that no watermark was detected. This is different from a failure caused by a service exception.
   * - The optional `FromStart` parameter specifies whether to start scanning from the beginning of the text. Default value: `false`.
   * 
   * @param request - ExtractTextWatermarkRequest
   * @returns ExtractTextWatermarkResponse
   */
  async extractTextWatermark(request: $_model.ExtractTextWatermarkRequest): Promise<$_model.ExtractTextWatermarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.extractTextWatermarkWithOptions(request, runtime);
  }

  /**
   * Queries the status and results of a single-file or OSS bucket batch C2PA signing task.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the status and final results of a node created by calling `CreateC2paSignTask` or `CreateC2paBucketSignTask`.
   * - It supports querying signing nodes for images, videos, and multiple audio formats such as FLAC, M4A, MP3, and WAV.
   * - For `BUCKET` nodes, intermediate statistics information is not provided when the node is in the `PROCESSING`, `PAUSING`, `PAUSED`, or `CANCELING` state. Complete statistics information and the report location are returned only after the node enters the `SUCCEEDED` or `CANCELED` state.
   * - A valid `TaskId` must be provided for the query. This ID must be the value returned when the node was created. Standard UUID formats and node IDs compatible with legacy decimal formats are supported.
   * 
   * @param request - GetC2paSignResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetC2paSignResultResponse
   */
  async getC2paSignResultWithOptions(request: $_model.GetC2paSignResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetC2paSignResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetC2paSignResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetC2paSignResultResponse>(await this.callApi(params, req, runtime), new $_model.GetC2paSignResultResponse({}));
  }

  /**
   * Queries the status and results of a single-file or OSS bucket batch C2PA signing task.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the status and final results of a node created by calling `CreateC2paSignTask` or `CreateC2paBucketSignTask`.
   * - It supports querying signing nodes for images, videos, and multiple audio formats such as FLAC, M4A, MP3, and WAV.
   * - For `BUCKET` nodes, intermediate statistics information is not provided when the node is in the `PROCESSING`, `PAUSING`, `PAUSED`, or `CANCELING` state. Complete statistics information and the report location are returned only after the node enters the `SUCCEEDED` or `CANCELED` state.
   * - A valid `TaskId` must be provided for the query. This ID must be the value returned when the node was created. Standard UUID formats and node IDs compatible with legacy decimal formats are supported.
   * 
   * @param request - GetC2paSignResultRequest
   * @returns GetC2paSignResultResponse
   */
  async getC2paSignResult(request: $_model.GetC2paSignResultRequest): Promise<$_model.GetC2paSignResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getC2paSignResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and results of an image defect detection task, including the abnormality score and reason.
   * 
   * @remarks
   * ## Request description
   * This operation queries the execution status and results of an image defect detection task created by calling CreateImageDefectDetectionTask. Follow these polling conventions:
   * * **Set the polling interval to at least 5 seconds**: When the task is in the running state, each call to this operation triggers an actual downstream query. Polling too frequently only increases the system load and does not speed up the result delivery.
   * * **Set the total timeout to 30 minutes**: If no result is received within 30 minutes after the task is created, the server marks the task as failed and attaches the message poll timeout: no result within 30m0s. After that, the task no longer initiates new query requests to the downstream service.
   * * After the task reaches the succeeded or failed desired state, subsequent calls to this operation directly return the stored results without triggering additional downstream processing.
   * Note that the content in the Result field may be HTML-escaped JSON data. Unescape the data before parsing.
   * 
   * @param request - GetImageDefectDetectionTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageDefectDetectionTaskResultResponse
   */
  async getImageDefectDetectionTaskResultWithOptions(request: $_model.GetImageDefectDetectionTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageDefectDetectionTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageDefectDetectionTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageDefectDetectionTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetImageDefectDetectionTaskResultResponse({}));
  }

  /**
   * Queries the status and results of an image defect detection task, including the abnormality score and reason.
   * 
   * @remarks
   * ## Request description
   * This operation queries the execution status and results of an image defect detection task created by calling CreateImageDefectDetectionTask. Follow these polling conventions:
   * * **Set the polling interval to at least 5 seconds**: When the task is in the running state, each call to this operation triggers an actual downstream query. Polling too frequently only increases the system load and does not speed up the result delivery.
   * * **Set the total timeout to 30 minutes**: If no result is received within 30 minutes after the task is created, the server marks the task as failed and attaches the message poll timeout: no result within 30m0s. After that, the task no longer initiates new query requests to the downstream service.
   * * After the task reaches the succeeded or failed desired state, subsequent calls to this operation directly return the stored results without triggering additional downstream processing.
   * Note that the content in the Result field may be HTML-escaped JSON data. Unescape the data before parsing.
   * 
   * @param request - GetImageDefectDetectionTaskResultRequest
   * @returns GetImageDefectDetectionTaskResultResponse
   */
  async getImageDefectDetectionTaskResult(request: $_model.GetImageDefectDetectionTaskResultRequest): Promise<$_model.GetImageDefectDetectionTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageDefectDetectionTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and results of an image detection task created by calling CreateImageDetectionTask.
   * 
   * @remarks
   * ## Request description
   * Call this operation to query the execution status and results of a specified image detection task, including AIGC detection labels and tampering detection results. Poll the task at an interval of 2 to 5 seconds until the task status changes to succeeded or failed.
   * ## Precautions
   * * Make sure to use a valid TaskId for the query.
   * * If the task is not completed, increase the polling interval to avoid frequent requests that cause resource waste.
   * 
   * @param request - GetImageDetectionTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageDetectionTaskResultResponse
   */
  async getImageDetectionTaskResultWithOptions(request: $_model.GetImageDetectionTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageDetectionTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageDetectionTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageDetectionTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetImageDetectionTaskResultResponse({}));
  }

  /**
   * Queries the status and results of an image detection task created by calling CreateImageDetectionTask.
   * 
   * @remarks
   * ## Request description
   * Call this operation to query the execution status and results of a specified image detection task, including AIGC detection labels and tampering detection results. Poll the task at an interval of 2 to 5 seconds until the task status changes to succeeded or failed.
   * ## Precautions
   * * Make sure to use a valid TaskId for the query.
   * * If the task is not completed, increase the polling interval to avoid frequent requests that cause resource waste.
   * 
   * @param request - GetImageDetectionTaskResultRequest
   * @returns GetImageDetectionTaskResultResponse
   */
  async getImageDetectionTaskResult(request: $_model.GetImageDetectionTaskResultRequest): Promise<$_model.GetImageDetectionTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageDetectionTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and list of abnormal items for an individual income tax screenshot detection task.
   * 
   * @remarks
   * ## Operation description
   * - **Polling recommendation**: Set the polling interval to at least 5 seconds. Polling more frequently while the task is in `running` status does not return results faster.
   * - **Total timeout**: If no result is obtained within 30 minutes after the task is created, the task is marked as `failed` with the Message `poll timeout: no result within 30m0s`.
   * - **Desired state handling**: `succeeded` and `failed` are the final states of the task. The result does not change after the task reaches either state.
   * - **Items is an empty array**: This indicates that no abnormal items are detected. It is not an error.
   * - **Coordinates may be an empty array**: Some abnormalities are image-wide in nature (for example, quality issues affecting the entire image) and cannot be located within a specific bounding box. In this case, `Coordinates` is an empty array, but the abnormal item itself is still valid and should still be presented to the user.
   * - **Stage is an open value set**: Future versions may introduce new `Stage` values. Display unknown values as-is. Do not perform whitelist validation on `Stage` or filter abnormal items based on it.
   * - **quality stage**: A `Stage` value of `quality` indicates that the image quality is too low and the detection result has low confidence. Prompt the user to resubmit a clear original screenshot and run the detection again.
   * 
   * @param request - GetImageIncomeTaxDetectionTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageIncomeTaxDetectionTaskResultResponse
   */
  async getImageIncomeTaxDetectionTaskResultWithOptions(request: $_model.GetImageIncomeTaxDetectionTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageIncomeTaxDetectionTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageIncomeTaxDetectionTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageIncomeTaxDetectionTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetImageIncomeTaxDetectionTaskResultResponse({}));
  }

  /**
   * Queries the status and list of abnormal items for an individual income tax screenshot detection task.
   * 
   * @remarks
   * ## Operation description
   * - **Polling recommendation**: Set the polling interval to at least 5 seconds. Polling more frequently while the task is in `running` status does not return results faster.
   * - **Total timeout**: If no result is obtained within 30 minutes after the task is created, the task is marked as `failed` with the Message `poll timeout: no result within 30m0s`.
   * - **Desired state handling**: `succeeded` and `failed` are the final states of the task. The result does not change after the task reaches either state.
   * - **Items is an empty array**: This indicates that no abnormal items are detected. It is not an error.
   * - **Coordinates may be an empty array**: Some abnormalities are image-wide in nature (for example, quality issues affecting the entire image) and cannot be located within a specific bounding box. In this case, `Coordinates` is an empty array, but the abnormal item itself is still valid and should still be presented to the user.
   * - **Stage is an open value set**: Future versions may introduce new `Stage` values. Display unknown values as-is. Do not perform whitelist validation on `Stage` or filter abnormal items based on it.
   * - **quality stage**: A `Stage` value of `quality` indicates that the image quality is too low and the detection result has low confidence. Prompt the user to resubmit a clear original screenshot and run the detection again.
   * 
   * @param request - GetImageIncomeTaxDetectionTaskResultRequest
   * @returns GetImageIncomeTaxDetectionTaskResultResponse
   */
  async getImageIncomeTaxDetectionTaskResult(request: $_model.GetImageIncomeTaxDetectionTaskResultRequest): Promise<$_model.GetImageIncomeTaxDetectionTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageIncomeTaxDetectionTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and result of an asynchronous image generation task and retrieves the image download URL.
   * 
   * @remarks
   * ## Operation description
   * - Call this operation to query the execution status and result of an asynchronous image generation task created by `CreateImageTask`.
   * - Poll at intervals of 2 to 5 seconds until the task status changes to `succeeded` or `failed`.
   * - The image download URL (Url) returned after the task succeeds is a pre-signed URL that is valid for 1 hour.
   * - To ensure idempotence of the request, set the `ClientToken` parameter.
   * 
   * @param request - GetImageTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageTaskResultResponse
   */
  async getImageTaskResultWithOptions(request: $_model.GetImageTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetImageTaskResultResponse({}));
  }

  /**
   * Queries the status and result of an asynchronous image generation task and retrieves the image download URL.
   * 
   * @remarks
   * ## Operation description
   * - Call this operation to query the execution status and result of an asynchronous image generation task created by `CreateImageTask`.
   * - Poll at intervals of 2 to 5 seconds until the task status changes to `succeeded` or `failed`.
   * - The image download URL (Url) returned after the task succeeds is a pre-signed URL that is valid for 1 hour.
   * - To ensure idempotence of the request, set the `ClientToken` parameter.
   * 
   * @param request - GetImageTaskResultRequest
   * @returns GetImageTaskResultResponse
   */
  async getImageTaskResult(request: $_model.GetImageTaskResultRequest): Promise<$_model.GetImageTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and results of a sensitive information scan task, and returns the details of the sensitive data discovered by the scan.
   * 
   * @remarks
   * ## Request description
   * - Call this operation to query the execution status and results of a sensitive information scan task created by calling `CreateSensitiveScanTask`.
   * - Poll the task at an interval of 3 to 5 seconds until the task status changes to `completed` or `terminated`.
   * - The `ClientToken` parameter is used to ensure the idempotence of the request. It is generated by the client and must be unique across different requests. It supports ASCII characters and can be up to 64 characters in length.
   * 
   * @param request - GetSensitiveScanResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSensitiveScanResultResponse
   */
  async getSensitiveScanResultWithOptions(request: $_model.GetSensitiveScanResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSensitiveScanResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSensitiveScanResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSensitiveScanResultResponse>(await this.callApi(params, req, runtime), new $_model.GetSensitiveScanResultResponse({}));
  }

  /**
   * Queries the status and results of a sensitive information scan task, and returns the details of the sensitive data discovered by the scan.
   * 
   * @remarks
   * ## Request description
   * - Call this operation to query the execution status and results of a sensitive information scan task created by calling `CreateSensitiveScanTask`.
   * - Poll the task at an interval of 3 to 5 seconds until the task status changes to `completed` or `terminated`.
   * - The `ClientToken` parameter is used to ensure the idempotence of the request. It is generated by the client and must be unique across different requests. It supports ASCII characters and can be up to 64 characters in length.
   * 
   * @param request - GetSensitiveScanResultRequest
   * @returns GetSensitiveScanResultResponse
   */
  async getSensitiveScanResult(request: $_model.GetSensitiveScanResultRequest): Promise<$_model.GetSensitiveScanResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSensitiveScanResultWithOptions(request, runtime);
  }

  /**
   * Queries the task result of a video generation node.
   * 
   * @remarks
   * ## Request description
   * - You can call this operation to query the execution status and result of an asynchronous video generation task created by calling `CreateVideoTask`.
   * - Poll the task status at an interval of 2 to 5 seconds until the task status changes to `succeeded` or `failed`.
   * 
   * @param request - GetVideoTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVideoTaskResultResponse
   */
  async getVideoTaskResultWithOptions(request: $_model.GetVideoTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVideoTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVideoTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVideoTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetVideoTaskResultResponse({}));
  }

  /**
   * Queries the task result of a video generation node.
   * 
   * @remarks
   * ## Request description
   * - You can call this operation to query the execution status and result of an asynchronous video generation task created by calling `CreateVideoTask`.
   * - Poll the task status at an interval of 2 to 5 seconds until the task status changes to `succeeded` or `failed`.
   * 
   * @param request - GetVideoTaskResultRequest
   * @returns GetVideoTaskResultResponse
   */
  async getVideoTaskResult(request: $_model.GetVideoTaskResultRequest): Promise<$_model.GetVideoTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVideoTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and the download URL of the watermarked file for an invisible watermark embedding task.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the execution status and results of an invisible watermark embedding task created by calling CreateWatermarkEmbedTask.
   * - Tasks are processed asynchronously by the server. You can call this operation to obtain the latest status in real time.
   * - **Polling recommendation**: Make sure that the polling interval is not less than 5 seconds. For video tasks, the expected completion time is approximately the duration of the video (about 1x speed). For image tasks, the expected completion time is within 5 minutes.
   * - **Timeout mechanism**: The total timeout window is 10 minutes for video tasks and 5 minutes for image tasks. Tasks that are not completed within the timeout window are marked as failed, and corresponding error messages are returned.
   * - When the task status is succeeded or failed, the task reaches the desired state, and the result does not change afterwards.
   * 
   * @param request - GetWatermarkEmbedTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWatermarkEmbedTaskResultResponse
   */
  async getWatermarkEmbedTaskResultWithOptions(request: $_model.GetWatermarkEmbedTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWatermarkEmbedTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWatermarkEmbedTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWatermarkEmbedTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetWatermarkEmbedTaskResultResponse({}));
  }

  /**
   * Queries the status and the download URL of the watermarked file for an invisible watermark embedding task.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the execution status and results of an invisible watermark embedding task created by calling CreateWatermarkEmbedTask.
   * - Tasks are processed asynchronously by the server. You can call this operation to obtain the latest status in real time.
   * - **Polling recommendation**: Make sure that the polling interval is not less than 5 seconds. For video tasks, the expected completion time is approximately the duration of the video (about 1x speed). For image tasks, the expected completion time is within 5 minutes.
   * - **Timeout mechanism**: The total timeout window is 10 minutes for video tasks and 5 minutes for image tasks. Tasks that are not completed within the timeout window are marked as failed, and corresponding error messages are returned.
   * - When the task status is succeeded or failed, the task reaches the desired state, and the result does not change afterwards.
   * 
   * @param request - GetWatermarkEmbedTaskResultRequest
   * @returns GetWatermarkEmbedTaskResultResponse
   */
  async getWatermarkEmbedTaskResult(request: $_model.GetWatermarkEmbedTaskResultRequest): Promise<$_model.GetWatermarkEmbedTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWatermarkEmbedTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the status and extraction results of an invisible watermark extraction task.
   * 
   * @remarks
   * ## Request description
   * - **Polling recommendation**: Set the polling interval to no less than 5 seconds. The task completion time is approximately equal to the duration of the media file (about 1x speed).
   * - **Timeout handling**: The total timeout window is 10 minutes for video tasks and 5 minutes for image tasks. If a task is not completed within this period, the task status changes to failed.
   * - **Final state confirmation**: succeeded and failed are final states. The result does not change after a task reaches a final state.
   * 
   * @param request - GetWatermarkExtractTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWatermarkExtractTaskResultResponse
   */
  async getWatermarkExtractTaskResultWithOptions(request: $_model.GetWatermarkExtractTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWatermarkExtractTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWatermarkExtractTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWatermarkExtractTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetWatermarkExtractTaskResultResponse({}));
  }

  /**
   * Queries the status and extraction results of an invisible watermark extraction task.
   * 
   * @remarks
   * ## Request description
   * - **Polling recommendation**: Set the polling interval to no less than 5 seconds. The task completion time is approximately equal to the duration of the media file (about 1x speed).
   * - **Timeout handling**: The total timeout window is 10 minutes for video tasks and 5 minutes for image tasks. If a task is not completed within this period, the task status changes to failed.
   * - **Final state confirmation**: succeeded and failed are final states. The result does not change after a task reaches a final state.
   * 
   * @param request - GetWatermarkExtractTaskResultRequest
   * @returns GetWatermarkExtractTaskResultResponse
   */
  async getWatermarkExtractTaskResult(request: $_model.GetWatermarkExtractTaskResultRequest): Promise<$_model.GetWatermarkExtractTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWatermarkExtractTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the task result of the combined node for invisible watermark embedding and C2PA signing.
   * 
   * @remarks
   * Queries the status and results of the combined task submitted by calling the CreateWatermarkSignTask operation, and returns the current processing stage (invisible watermark embedding or C2PA signing) and the URL of the final artifact.
   * 
   * @param request - GetWatermarkSignTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWatermarkSignTaskResultResponse
   */
  async getWatermarkSignTaskResultWithOptions(request: $_model.GetWatermarkSignTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWatermarkSignTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWatermarkSignTaskResult",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWatermarkSignTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetWatermarkSignTaskResultResponse({}));
  }

  /**
   * Queries the task result of the combined node for invisible watermark embedding and C2PA signing.
   * 
   * @remarks
   * Queries the status and results of the combined task submitted by calling the CreateWatermarkSignTask operation, and returns the current processing stage (invisible watermark embedding or C2PA signing) and the URL of the final artifact.
   * 
   * @param request - GetWatermarkSignTaskResultRequest
   * @returns GetWatermarkSignTaskResultResponse
   */
  async getWatermarkSignTaskResult(request: $_model.GetWatermarkSignTaskResultRequest): Promise<$_model.GetWatermarkSignTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWatermarkSignTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the number of files in an OSS directory before C2PA batch signing.
   * 
   * @remarks
   * Recursively counts the files in the caller\\"s OSS input directory, using the same quantity limit as C2PA batch signing tasks. Every regular file is counted, including zero-byte files and files with unsupported extensions for signing, excluding directory placeholder objects.
   * 
   * @param request - ListOssObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOssObjectResponse
   */
  async listOssObjectWithOptions(request: $_model.ListOssObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOssObjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.sourcePrefix)) {
      query["SourcePrefix"] = request.sourcePrefix;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOssObject",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOssObjectResponse>(await this.callApi(params, req, runtime), new $_model.ListOssObjectResponse({}));
  }

  /**
   * Queries the number of files in an OSS directory before C2PA batch signing.
   * 
   * @remarks
   * Recursively counts the files in the caller\\"s OSS input directory, using the same quantity limit as C2PA batch signing tasks. Every regular file is counted, including zero-byte files and files with unsupported extensions for signing, excluding directory placeholder objects.
   * 
   * @param request - ListOssObjectRequest
   * @returns ListOssObjectResponse
   */
  async listOssObject(request: $_model.ListOssObjectRequest): Promise<$_model.ListOssObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOssObjectWithOptions(request, runtime);
  }

  /**
   * Pauses the batch C2PA trusted signing task for a specified OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation pauses the parent batch trusted signing task for a bucket that is owned and controlled by the current authenticated account.
   * - The paused state is persisted to the database and remains valid after a service restart.
   * - If no files have been submitted to the trusted signing service, the task directly enters the `PAUSED` state. If files have been submitted, the task first enters the `PAUSING` state, stops scanning and submitting new files, and continues to query the actual results of these files. After all queries converge, the task enters the `PAUSED` state.
   * - Pausing the task does not interrupt ongoing individual OSS or trusted signing service invocations, nor does it revoke completed signatures or metering.
   * - If you invoke this operation repeatedly for a task that is already in the `PAUSING` or `PAUSED` state, the operation is idempotent and succeeds.
   * - Tasks in the `SUCCEEDED`, `FAILED`, `CANCELING`, or `CANCELED` state cannot be paused.
   * 
   * @param request - PauseC2paBucketSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PauseC2paBucketSignTaskResponse
   */
  async pauseC2paBucketSignTaskWithOptions(request: $_model.PauseC2paBucketSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PauseC2paBucketSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PauseC2paBucketSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PauseC2paBucketSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.PauseC2paBucketSignTaskResponse({}));
  }

  /**
   * Pauses the batch C2PA trusted signing task for a specified OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation pauses the parent batch trusted signing task for a bucket that is owned and controlled by the current authenticated account.
   * - The paused state is persisted to the database and remains valid after a service restart.
   * - If no files have been submitted to the trusted signing service, the task directly enters the `PAUSED` state. If files have been submitted, the task first enters the `PAUSING` state, stops scanning and submitting new files, and continues to query the actual results of these files. After all queries converge, the task enters the `PAUSED` state.
   * - Pausing the task does not interrupt ongoing individual OSS or trusted signing service invocations, nor does it revoke completed signatures or metering.
   * - If you invoke this operation repeatedly for a task that is already in the `PAUSING` or `PAUSED` state, the operation is idempotent and succeeds.
   * - Tasks in the `SUCCEEDED`, `FAILED`, `CANCELING`, or `CANCELED` state cannot be paused.
   * 
   * @param request - PauseC2paBucketSignTaskRequest
   * @returns PauseC2paBucketSignTaskResponse
   */
  async pauseC2paBucketSignTask(request: $_model.PauseC2paBucketSignTaskRequest): Promise<$_model.PauseC2paBucketSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.pauseC2paBucketSignTaskWithOptions(request, runtime);
  }

  /**
   * Resumes a paused or pausing batch C2PA trusted signing task for an OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation resumes a batch trusted signing parent task for a bucket owned by the current authenticated account.
   * - After resumption, the task continues from the saved scan cursor and file-by-file stage. It does not rebuild the object inventory or resubmit persisted trusted signing service tasks.
   * - This operation supports resumption from the `PAUSED` or `PAUSING` state. Repeated calls for tasks already in the `PROCESSING` state are idempotent and succeed.
   * - If the task was previously auto-paused due to shared dependency failures such as user OSS, internal OSS, or the trusted signing service, the pause errors recorded on the parent task are cleared upon resumption. If the dependencies remain unresolved, the task may re-enter the `PAUSING` or `PAUSED` state and record a new cause.
   * - Before resuming a task paused due to permission issues, restore the OSS permissions of `AliyunServiceRoleForAIDeepSign` for the source and output prefixes. Otherwise, the task will be auto-paused again.
   * - Tasks in the `SUCCEEDED`, `FAILED`, `CANCELING`, or `CANCELED` state cannot be resumed.
   * 
   * @param request - ResumeC2paBucketSignTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumeC2paBucketSignTaskResponse
   */
  async resumeC2paBucketSignTaskWithOptions(request: $_model.ResumeC2paBucketSignTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResumeC2paBucketSignTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumeC2paBucketSignTask",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResumeC2paBucketSignTaskResponse>(await this.callApi(params, req, runtime), new $_model.ResumeC2paBucketSignTaskResponse({}));
  }

  /**
   * Resumes a paused or pausing batch C2PA trusted signing task for an OSS bucket.
   * 
   * @remarks
   * ## Request description
   * - This operation resumes a batch trusted signing parent task for a bucket owned by the current authenticated account.
   * - After resumption, the task continues from the saved scan cursor and file-by-file stage. It does not rebuild the object inventory or resubmit persisted trusted signing service tasks.
   * - This operation supports resumption from the `PAUSED` or `PAUSING` state. Repeated calls for tasks already in the `PROCESSING` state are idempotent and succeed.
   * - If the task was previously auto-paused due to shared dependency failures such as user OSS, internal OSS, or the trusted signing service, the pause errors recorded on the parent task are cleared upon resumption. If the dependencies remain unresolved, the task may re-enter the `PAUSING` or `PAUSED` state and record a new cause.
   * - Before resuming a task paused due to permission issues, restore the OSS permissions of `AliyunServiceRoleForAIDeepSign` for the source and output prefixes. Otherwise, the task will be auto-paused again.
   * - Tasks in the `SUCCEEDED`, `FAILED`, `CANCELING`, or `CANCELED` state cannot be resumed.
   * 
   * @param request - ResumeC2paBucketSignTaskRequest
   * @returns ResumeC2paBucketSignTaskResponse
   */
  async resumeC2paBucketSignTask(request: $_model.ResumeC2paBucketSignTaskRequest): Promise<$_model.ResumeC2paBucketSignTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resumeC2paBucketSignTaskWithOptions(request, runtime);
  }

  /**
   * Signs an image with a basic C2PA signature by using a platform-owned certificate, supports content integrity verification, and returns the download URL of the signed image.
   * 
   * @remarks
   * ## Signature types
   * - **Basic signature**: Signs with a platform-owned certificate and supports content integrity verification.
   * - **Trusted signature**: In addition to integrity verification, the signing certificate chain can be verified through the C2PA official trust list.
   * This operation provides basic signing. For trusted signing, call `CreateC2paSignTask` to create a task and call `GetC2paSignResult` to query the result.
   * ## Request description
   * - `ImageUrl` is required and must be a publicly accessible HTTP/HTTPS URL.
   * - External image URLs are not currently supported. Only image URLs that are publicly accessible within the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region within the Chinese mainland first, and then use the pre-signed URL of the image as the input parameter of this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects).
   * - Supported image formats: JPEG and PNG. Unsupported formats return the C2PA_FORMAT_UNSUPPORTED fault.
   * 
   * @param request - SignUserImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SignUserImageResponse
   */
  async signUserImageWithOptions(request: $_model.SignUserImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SignUserImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SignUserImage",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SignUserImageResponse>(await this.callApi(params, req, runtime), new $_model.SignUserImageResponse({}));
  }

  /**
   * Signs an image with a basic C2PA signature by using a platform-owned certificate, supports content integrity verification, and returns the download URL of the signed image.
   * 
   * @remarks
   * ## Signature types
   * - **Basic signature**: Signs with a platform-owned certificate and supports content integrity verification.
   * - **Trusted signature**: In addition to integrity verification, the signing certificate chain can be verified through the C2PA official trust list.
   * This operation provides basic signing. For trusted signing, call `CreateC2paSignTask` to create a task and call `GetC2paSignResult` to query the result.
   * ## Request description
   * - `ImageUrl` is required and must be a publicly accessible HTTP/HTTPS URL.
   * - External image URLs are not currently supported. Only image URLs that are publicly accessible within the Chinese mainland are supported. Upload the image to an Alibaba Cloud OSS bucket in a region within the Chinese mainland first, and then use the pre-signed URL of the image as the input parameter of this operation. References: [How to obtain the URL of a single file or the URLs of multiple files](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects).
   * - Supported image formats: JPEG and PNG. Unsupported formats return the C2PA_FORMAT_UNSUPPORTED fault.
   * 
   * @param request - SignUserImageRequest
   * @returns SignUserImageResponse
   */
  async signUserImage(request: $_model.SignUserImageRequest): Promise<$_model.SignUserImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.signUserImageWithOptions(request, runtime);
  }

  /**
   * Verifies the C2PA signature in an image and returns the content integrity verification status and issuer certificate trust information.
   * 
   * @remarks
   * ## Signature types
   * - **Basic signature**: Uses the platform\\"s own certificate for signing. Supports content integrity verification.
   * - **Trusted signature**: In addition to integrity verification, the signing certificate chain can be verified through the C2PA official trust list.
   * ## Verification result description
   * - Content integrity verification checks whether the image and its signature-protected provenance information remain consistent with the state at the time of signing. It does not indicate that the visual content itself is authentic.
   * - `VerificationState=Valid` indicates that the signature and data hash are valid and content integrity verification has passed. This alone cannot be used to determine that the signature is a trusted signature.
   * - `VerificationState=Trusted` and `IssuerTrusted` present the certificate trust verification results. Whether a signature qualifies as a trusted signature as defined in this topic depends on whether the signing certificate chain can be verified through the C2PA official trust list, not solely on the certificate issuer name.
   * ## Request description
   * - This operation verifies the C2PA (Coalition for Content Provenance and Authenticity) digital signature embedded in a specified image.
   * - `ImageUrl` **does not currently support images from external networks. Only image URLs accessible over the China public network are supported. Upload the image to an Alibaba Cloud OSS bucket in a China region first, and then use the presigned URL of the image as the input parameter for this operation.** References: [How do I obtain the URL of one or more objects?](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * 
   * @param request - VerifyImageSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyImageSignatureResponse
   */
  async verifyImageSignatureWithOptions(request: $_model.VerifyImageSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyImageSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyImageSignature",
      version: "2026-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyImageSignatureResponse>(await this.callApi(params, req, runtime), new $_model.VerifyImageSignatureResponse({}));
  }

  /**
   * Verifies the C2PA signature in an image and returns the content integrity verification status and issuer certificate trust information.
   * 
   * @remarks
   * ## Signature types
   * - **Basic signature**: Uses the platform\\"s own certificate for signing. Supports content integrity verification.
   * - **Trusted signature**: In addition to integrity verification, the signing certificate chain can be verified through the C2PA official trust list.
   * ## Verification result description
   * - Content integrity verification checks whether the image and its signature-protected provenance information remain consistent with the state at the time of signing. It does not indicate that the visual content itself is authentic.
   * - `VerificationState=Valid` indicates that the signature and data hash are valid and content integrity verification has passed. This alone cannot be used to determine that the signature is a trusted signature.
   * - `VerificationState=Trusted` and `IssuerTrusted` present the certificate trust verification results. Whether a signature qualifies as a trusted signature as defined in this topic depends on whether the signing certificate chain can be verified through the C2PA official trust list, not solely on the certificate issuer name.
   * ## Request description
   * - This operation verifies the C2PA (Coalition for Content Provenance and Authenticity) digital signature embedded in a specified image.
   * - `ImageUrl` **does not currently support images from external networks. Only image URLs accessible over the China public network are supported. Upload the image to an Alibaba Cloud OSS bucket in a China region first, and then use the presigned URL of the image as the input parameter for this operation.** References: [How do I obtain the URL of one or more objects?](https://www.alibabacloud.com/help/en/oss/user-guide/how-to-obtain-the-url-of-a-single-object-or-the-urls-of-multiple-objects)
   * 
   * @param request - VerifyImageSignatureRequest
   * @returns VerifyImageSignatureResponse
   */
  async verifyImageSignature(request: $_model.VerifyImageSignatureRequest): Promise<$_model.VerifyImageSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.verifyImageSignatureWithOptions(request, runtime);
  }

}
