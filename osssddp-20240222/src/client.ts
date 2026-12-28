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
    this._productId = "OssSddp";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("osssddp", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Queries the version information of Sensitive Data Discovery and Protection (SDDP).
   * 
   * @param request - GetSddpVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSddpVersionResponse
   */
  async getSddpVersionWithOptions(request: $_model.GetSddpVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSddpVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSddpVersion",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSddpVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetSddpVersionResponse({}));
  }

  /**
   * Queries the version information of Sensitive Data Discovery and Protection (SDDP).
   * 
   * @param request - GetSddpVersionRequest
   * @returns GetSddpVersionResponse
   */
  async getSddpVersion(request: $_model.GetSddpVersionRequest): Promise<$_model.GetSddpVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSddpVersionWithOptions(request, runtime);
  }

  /**
   * Creates multiple OSS console recognition tasks.
   * 
   * @param request - SddpBatchCreateTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpBatchCreateTasksResponse
   */
  async sddpBatchCreateTasksWithOptions(request: $_model.SddpBatchCreateTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpBatchCreateTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketList)) {
      query["BucketList"] = request.bucketList;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.concurrency)) {
      query["Concurrency"] = request.concurrency;
    }

    if (!$dara.isNull(request.incrementScan)) {
      query["IncrementScan"] = request.incrementScan;
    }

    if (!$dara.isNull(request.instantlyScan)) {
      query["InstantlyScan"] = request.instantlyScan;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.scanPeriodConfig)) {
      query["ScanPeriodConfig"] = request.scanPeriodConfig;
    }

    if (!$dara.isNull(request.unStructIdentifyRange)) {
      query["UnStructIdentifyRange"] = request.unStructIdentifyRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpBatchCreateTasks",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpBatchCreateTasksResponse>(await this.callApi(params, req, runtime), new $_model.SddpBatchCreateTasksResponse({}));
  }

  /**
   * Creates multiple OSS console recognition tasks.
   * 
   * @param request - SddpBatchCreateTasksRequest
   * @returns SddpBatchCreateTasksResponse
   */
  async sddpBatchCreateTasks(request: $_model.SddpBatchCreateTasksRequest): Promise<$_model.SddpBatchCreateTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpBatchCreateTasksWithOptions(request, runtime);
  }

  /**
   * Checks whether a service-linked role for Sensitive Data Discovery and Protection has been created for the current account.
   * 
   * @remarks
   * If the role does not exist, Exists returns false. Call SddpCreateServiceLinkedRole to create the role.
   * 
   * @param request - SddpCheckServiceLinkedRoleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpCheckServiceLinkedRoleResponse
   */
  async sddpCheckServiceLinkedRoleWithOptions(request: $_model.SddpCheckServiceLinkedRoleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpCheckServiceLinkedRoleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpCheckServiceLinkedRole",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpCheckServiceLinkedRoleResponse>(await this.callApi(params, req, runtime), new $_model.SddpCheckServiceLinkedRoleResponse({}));
  }

  /**
   * Checks whether a service-linked role for Sensitive Data Discovery and Protection has been created for the current account.
   * 
   * @remarks
   * If the role does not exist, Exists returns false. Call SddpCreateServiceLinkedRole to create the role.
   * 
   * @param request - SddpCheckServiceLinkedRoleRequest
   * @returns SddpCheckServiceLinkedRoleResponse
   */
  async sddpCheckServiceLinkedRole(request: $_model.SddpCheckServiceLinkedRoleRequest): Promise<$_model.SddpCheckServiceLinkedRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpCheckServiceLinkedRoleWithOptions(request, runtime);
  }

  /**
   * Creates a service-linked role for Sensitive Data Discovery and Protection for the current account to allow the service to access authorized OSS resources.
   * 
   * @remarks
   * The caller must have the permissions to create the service-linked role. You can call SddpCheckServiceLinkedRole to check whether the role already exists.
   * 
   * @param request - SddpCreateServiceLinkedRoleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpCreateServiceLinkedRoleResponse
   */
  async sddpCreateServiceLinkedRoleWithOptions(request: $_model.SddpCreateServiceLinkedRoleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpCreateServiceLinkedRoleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpCreateServiceLinkedRole",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpCreateServiceLinkedRoleResponse>(await this.callApi(params, req, runtime), new $_model.SddpCreateServiceLinkedRoleResponse({}));
  }

  /**
   * Creates a service-linked role for Sensitive Data Discovery and Protection for the current account to allow the service to access authorized OSS resources.
   * 
   * @remarks
   * The caller must have the permissions to create the service-linked role. You can call SddpCheckServiceLinkedRole to check whether the role already exists.
   * 
   * @param request - SddpCreateServiceLinkedRoleRequest
   * @returns SddpCreateServiceLinkedRoleResponse
   */
  async sddpCreateServiceLinkedRole(request: $_model.SddpCreateServiceLinkedRoleRequest): Promise<$_model.SddpCreateServiceLinkedRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpCreateServiceLinkedRoleWithOptions(request, runtime);
  }

  /**
   * Creates a periodic sensitive data detection task for a specified OSS bucket and returns the task ID.
   * 
   * @remarks
   * The scan configuration applies to the bucket specified in the request. If the bucket already has a task of this type, the operation returns the existing task ID. You can call SddpGetTask to query the task or call SddpModifyTask to modify the scan scope and scheduling configuration.
   * 
   * @param request - SddpCreateTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpCreateTaskResponse
   */
  async sddpCreateTaskWithOptions(request: $_model.SddpCreateTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpCreateTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.concurrency)) {
      query["Concurrency"] = request.concurrency;
    }

    if (!$dara.isNull(request.incrementScan)) {
      query["IncrementScan"] = request.incrementScan;
    }

    if (!$dara.isNull(request.instantlyScan)) {
      query["InstantlyScan"] = request.instantlyScan;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.scanPeriodConfig)) {
      query["ScanPeriodConfig"] = request.scanPeriodConfig;
    }

    if (!$dara.isNull(request.unStructIdentifyRange)) {
      query["UnStructIdentifyRange"] = request.unStructIdentifyRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpCreateTask",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpCreateTaskResponse>(await this.callApi(params, req, runtime), new $_model.SddpCreateTaskResponse({}));
  }

  /**
   * Creates a periodic sensitive data detection task for a specified OSS bucket and returns the task ID.
   * 
   * @remarks
   * The scan configuration applies to the bucket specified in the request. If the bucket already has a task of this type, the operation returns the existing task ID. You can call SddpGetTask to query the task or call SddpModifyTask to modify the scan scope and scheduling configuration.
   * 
   * @param request - SddpCreateTaskRequest
   * @returns SddpCreateTaskResponse
   */
  async sddpCreateTask(request: $_model.SddpCreateTaskRequest): Promise<$_model.SddpCreateTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpCreateTaskWithOptions(request, runtime);
  }

  /**
   * Deletes the periodic recognition task for a specified OSS bucket and revokes the data security authorization for the bucket.
   * 
   * @remarks
   * Deleting a task also clears associated subtasks and execution records. If the bucket does not have a corresponding task, the API operation still returns a success response. To temporarily suspend scheduling, use SddpUpdateTaskStatus.
   * 
   * @param request - SddpDeleteTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpDeleteTaskResponse
   */
  async sddpDeleteTaskWithOptions(request: $_model.SddpDeleteTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpDeleteTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpDeleteTask",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpDeleteTaskResponse>(await this.callApi(params, req, runtime), new $_model.SddpDeleteTaskResponse({}));
  }

  /**
   * Deletes the periodic recognition task for a specified OSS bucket and revokes the data security authorization for the bucket.
   * 
   * @remarks
   * Deleting a task also clears associated subtasks and execution records. If the bucket does not have a corresponding task, the API operation still returns a success response. To temporarily suspend scheduling, use SddpUpdateTaskStatus.
   * 
   * @param request - SddpDeleteTaskRequest
   * @returns SddpDeleteTaskResponse
   */
  async sddpDeleteTask(request: $_model.SddpDeleteTaskRequest): Promise<$_model.SddpDeleteTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpDeleteTaskWithOptions(request, runtime);
  }

  /**
   * Initiates an asynchronous commit for sensitive data recognition on a specified OSS object, or queries the recognition results of a previous commit by result ID.
   * 
   * @remarks
   * When submitting a task, specify BucketRegionId, BucketName, and ObjectKey, and omit ResultId. Save the returned ResultId and call this operation to query the results by using the same account, region, bucket, and object name. You can continue to query the results when State is PROCESSING, read Result when State is SUCCESS, and read ErrorMessage when State is FAILED. Result status records are retained for 24 hours.
   * 
   * @param request - SddpDetectOssObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpDetectOssObjectResponse
   */
  async sddpDetectOssObjectWithOptions(request: $_model.SddpDetectOssObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpDetectOssObjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.objectKey)) {
      query["ObjectKey"] = request.objectKey;
    }

    if (!$dara.isNull(request.resultId)) {
      query["ResultId"] = request.resultId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpDetectOssObject",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpDetectOssObjectResponse>(await this.callApi(params, req, runtime), new $_model.SddpDetectOssObjectResponse({}));
  }

  /**
   * Initiates an asynchronous commit for sensitive data recognition on a specified OSS object, or queries the recognition results of a previous commit by result ID.
   * 
   * @remarks
   * When submitting a task, specify BucketRegionId, BucketName, and ObjectKey, and omit ResultId. Save the returned ResultId and call this operation to query the results by using the same account, region, bucket, and object name. You can continue to query the results when State is PROCESSING, read Result when State is SUCCESS, and read ErrorMessage when State is FAILED. Result status records are retained for 24 hours.
   * 
   * @param request - SddpDetectOssObjectRequest
   * @returns SddpDetectOssObjectResponse
   */
  async sddpDetectOssObject(request: $_model.SddpDetectOssObjectRequest): Promise<$_model.SddpDetectOssObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpDetectOssObjectWithOptions(request, runtime);
  }

  /**
   * Queries the name and actual region of a specified OSS bucket in the current account.
   * 
   * @remarks
   * This operation queries bucket metadata from OSS by using a service-linked role. Use the returned RegionId to call subsequent recognition tasks or dashboard operations.
   * 
   * @param request - SddpGetBucketInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetBucketInfoResponse
   */
  async sddpGetBucketInfoWithOptions(request: $_model.SddpGetBucketInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetBucketInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetBucketInfo",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetBucketInfoResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetBucketInfoResponse({}));
  }

  /**
   * Queries the name and actual region of a specified OSS bucket in the current account.
   * 
   * @remarks
   * This operation queries bucket metadata from OSS by using a service-linked role. Use the returned RegionId to call subsequent recognition tasks or dashboard operations.
   * 
   * @param request - SddpGetBucketInfoRequest
   * @returns SddpGetBucketInfoResponse
   */
  async sddpGetBucketInfo(request: $_model.SddpGetBucketInfoRequest): Promise<$_model.SddpGetBucketInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetBucketInfoWithOptions(request, runtime);
  }

  /**
   * Queries the recognition summary of a specified OSS bucket, including the number of objects, sensitive data, rule hits, model tags, and scan usage.
   * 
   * @remarks
   * Calculated based on the OSS recognition results in the specified region, where each object is subject to its latest recognition result. Usage is calculated in UTC+8, comparing the cumulative usage of the current month with that of the previous full calendar month. The unit of textDetectSize is bytes, and the units of aiTextUsed and aiImageUsed are the number of calls. If available is false, the usage data is temporarily unavailable.
   * 
   * @param request - SddpGetBucketStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetBucketStatisticsResponse
   */
  async sddpGetBucketStatisticsWithOptions(request: $_model.SddpGetBucketStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetBucketStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.asyncQuery)) {
      query["AsyncQuery"] = request.asyncQuery;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetBucketStatistics",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetBucketStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetBucketStatisticsResponse({}));
  }

  /**
   * Queries the recognition summary of a specified OSS bucket, including the number of objects, sensitive data, rule hits, model tags, and scan usage.
   * 
   * @remarks
   * Calculated based on the OSS recognition results in the specified region, where each object is subject to its latest recognition result. Usage is calculated in UTC+8, comparing the cumulative usage of the current month with that of the previous full calendar month. The unit of textDetectSize is bytes, and the units of aiTextUsed and aiImageUsed are the number of calls. If available is false, the usage data is temporarily unavailable.
   * 
   * @param request - SddpGetBucketStatisticsRequest
   * @returns SddpGetBucketStatisticsResponse
   */
  async sddpGetBucketStatistics(request: $_model.SddpGetBucketStatisticsRequest): Promise<$_model.SddpGetBucketStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetBucketStatisticsWithOptions(request, runtime);
  }

  /**
   * Queries the OSS recognition overview for a specified region of the current account, including asset counts, rule hits, file categorization, trends, and recognition usage.
   * 
   * @remarks
   * Calculates data based on OSS recognition results in the specified region. Each object is evaluated based on its latest recognition result. The aggregation scope is the specified region. Usage is calculated in UTC+8, comparing the cumulative usage of the current month with that of the previous full calendar month. The unit of textDetectSize is bytes. The units of aiTextUsed and aiImageUsed are API calls. If available is false, usage data is temporarily unavailable.
   * 
   * @param request - SddpGetDataDashboardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetDataDashboardResponse
   */
  async sddpGetDataDashboardWithOptions(request: $_model.SddpGetDataDashboardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetDataDashboardResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.asyncQuery)) {
      query["AsyncQuery"] = request.asyncQuery;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetDataDashboard",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetDataDashboardResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetDataDashboardResponse({}));
  }

  /**
   * Queries the OSS recognition overview for a specified region of the current account, including asset counts, rule hits, file categorization, trends, and recognition usage.
   * 
   * @remarks
   * Calculates data based on OSS recognition results in the specified region. Each object is evaluated based on its latest recognition result. The aggregation scope is the specified region. Usage is calculated in UTC+8, comparing the cumulative usage of the current month with that of the previous full calendar month. The unit of textDetectSize is bytes. The units of aiTextUsed and aiImageUsed are API calls. If available is false, usage data is temporarily unavailable.
   * 
   * @param request - SddpGetDataDashboardRequest
   * @returns SddpGetDataDashboardResponse
   */
  async sddpGetDataDashboard(request: $_model.SddpGetDataDashboardRequest): Promise<$_model.SddpGetDataDashboardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetDataDashboardWithOptions(request, runtime);
  }

  /**
   * Queries the details of rule hits in the latest recognition result of a specified OSS object.
   * 
   * @remarks
   * You can obtain the object name by calling SddpListObjects. This operation reads existing results. To submit a new single-file recognition task, call SddpDetectOssObject.
   * 
   * @param request - SddpGetObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetObjectResponse
   */
  async sddpGetObjectWithOptions(request: $_model.SddpGetObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetObjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.objectName)) {
      query["ObjectName"] = request.objectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetObject",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetObjectResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetObjectResponse({}));
  }

  /**
   * Queries the details of rule hits in the latest recognition result of a specified OSS object.
   * 
   * @remarks
   * You can obtain the object name by calling SddpListObjects. This operation reads existing results. To submit a new single-file recognition task, call SddpDetectOssObject.
   * 
   * @param request - SddpGetObjectRequest
   * @returns SddpGetObjectResponse
   */
  async sddpGetObject(request: $_model.SddpGetObjectRequest): Promise<$_model.SddpGetObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetObjectWithOptions(request, runtime);
  }

  /**
   * Queries the configuration and last run time of a recognition task for a specified OSS bucket.
   * 
   * @remarks
   * Locates a recognition task by region and bucket. If no corresponding task is created, the task details are empty. If an ID is provided, it must match the task of the specified bucket.
   * 
   * @param request - SddpGetTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetTaskResponse
   */
  async sddpGetTaskWithOptions(request: $_model.SddpGetTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetTask",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetTaskResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetTaskResponse({}));
  }

  /**
   * Queries the configuration and last run time of a recognition task for a specified OSS bucket.
   * 
   * @remarks
   * Locates a recognition task by region and bucket. If no corresponding task is created, the task details are empty. If an ID is provided, it must match the task of the specified bucket.
   * 
   * @param request - SddpGetTaskRequest
   * @returns SddpGetTaskResponse
   */
  async sddpGetTask(request: $_model.SddpGetTaskRequest): Promise<$_model.SddpGetTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetTaskWithOptions(request, runtime);
  }

  /**
   * Queries the categories, recognition models, and model switches of the built-in new national standard recognition template for OSS for the current account.
   * 
   * @remarks
   * Returns the categories and recognition models in the fixed OSS template. You can call SddpUpdateTemplateRuleStatus by using a model ID to modify the model switch or the AI recognition switch.
   * 
   * @param request - SddpGetTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpGetTemplateResponse
   */
  async sddpGetTemplateWithOptions(request: $_model.SddpGetTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpGetTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpGetTemplate",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpGetTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SddpGetTemplateResponse({}));
  }

  /**
   * Queries the categories, recognition models, and model switches of the built-in new national standard recognition template for OSS for the current account.
   * 
   * @remarks
   * Returns the categories and recognition models in the fixed OSS template. You can call SddpUpdateTemplateRuleStatus by using a model ID to modify the model switch or the AI recognition switch.
   * 
   * @param request - SddpGetTemplateRequest
   * @returns SddpGetTemplateResponse
   */
  async sddpGetTemplate(request: $_model.SddpGetTemplateRequest): Promise<$_model.SddpGetTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpGetTemplateWithOptions(request, runtime);
  }

  /**
   * Performs a paging query of OSS buckets that have been synchronized in a specified region and filters the results by name and Data Security Center authorization status.
   * 
   * @remarks
   * The authorization status is based on whether an OSS identification task exists for the bucket. Paused tasks still retain authorization. For newly created buckets, you can call SddpSyncAssets to trigger asset synchronization and then query the synchronized records.
   * 
   * @param request - SddpListBucketStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListBucketStatusResponse
   */
  async sddpListBucketStatusWithOptions(request: $_model.SddpListBucketStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListBucketStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authStatus)) {
      query["AuthStatus"] = request.authStatus;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListBucketStatus",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListBucketStatusResponse>(await this.callApi(params, req, runtime), new $_model.SddpListBucketStatusResponse({}));
  }

  /**
   * Performs a paging query of OSS buckets that have been synchronized in a specified region and filters the results by name and Data Security Center authorization status.
   * 
   * @remarks
   * The authorization status is based on whether an OSS identification task exists for the bucket. Paused tasks still retain authorization. For newly created buckets, you can call SddpSyncAssets to trigger asset synchronization and then query the synchronized records.
   * 
   * @param request - SddpListBucketStatusRequest
   * @returns SddpListBucketStatusResponse
   */
  async sddpListBucketStatus(request: $_model.SddpListBucketStatusRequest): Promise<$_model.SddpListBucketStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListBucketStatusWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve OSS buckets that have recognition results in a specified region, including the number of objects, the highest risk level, and the latest scan time.
   * 
   * @remarks
   * Calculates based on the OSS recognition results in the specified region. Each object is subject to its latest recognition result. Filters are applied after aggregation by bucket. The pagination offset, which is calculated by subtracting 1 from CurrentPage and then multiplying by PageSize, must not exceed 1,000,000.
   * 
   * @param request - SddpListDashboardBucketsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListDashboardBucketsResponse
   */
  async sddpListDashboardBucketsWithOptions(request: $_model.SddpListDashboardBucketsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListDashboardBucketsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.asyncQuery)) {
      query["AsyncQuery"] = request.asyncQuery;
    }

    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.riskLevels)) {
      query["RiskLevels"] = request.riskLevels;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListDashboardBuckets",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListDashboardBucketsResponse>(await this.callApi(params, req, runtime), new $_model.SddpListDashboardBucketsResponse({}));
  }

  /**
   * Performs a paging query to retrieve OSS buckets that have recognition results in a specified region, including the number of objects, the highest risk level, and the latest scan time.
   * 
   * @remarks
   * Calculates based on the OSS recognition results in the specified region. Each object is subject to its latest recognition result. Filters are applied after aggregation by bucket. The pagination offset, which is calculated by subtracting 1 from CurrentPage and then multiplying by PageSize, must not exceed 1,000,000.
   * 
   * @param request - SddpListDashboardBucketsRequest
   * @returns SddpListDashboardBucketsResponse
   */
  async sddpListDashboardBuckets(request: $_model.SddpListDashboardBucketsRequest): Promise<$_model.SddpListDashboardBucketsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListDashboardBucketsWithOptions(request, runtime);
  }

  /**
   * Queries the file category codes and names that can be used to filter OSS object recognition results.
   * 
   * @remarks
   * Use the returned Code as the FileCategoryCode for SddpListObjects to filter objects by file category.
   * 
   * @param request - SddpListFileCategoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListFileCategoriesResponse
   */
  async sddpListFileCategoriesWithOptions(request: $_model.SddpListFileCategoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListFileCategoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListFileCategories",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListFileCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.SddpListFileCategoriesResponse({}));
  }

  /**
   * Queries the file category codes and names that can be used to filter OSS object recognition results.
   * 
   * @remarks
   * Use the returned Code as the FileCategoryCode for SddpListObjects to filter objects by file category.
   * 
   * @param request - SddpListFileCategoriesRequest
   * @returns SddpListFileCategoriesResponse
   */
  async sddpListFileCategories(request: $_model.SddpListFileCategoriesRequest): Promise<$_model.SddpListFileCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListFileCategoriesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the object recognition results of a specified Object Storage Service (OSS) bucket. Supports paging. You can filter the results by object name, risk level, rule, or file categorization.
   * 
   * @remarks
   * The results are calculated based on the OSS recognition results in the specified region. For each object, the latest recognition result prevails. If no sort field is specified, the results are sorted in descending order by scan time. Objects with the same scan time are sorted in ascending order by object name. If Truncated is true, you can add 1 to CurrentPage to query the next page. The pagination offset, which is calculated by subtracting 1 from CurrentPage and then multiplying the result by PageSize, must not exceed 1,000,000.
   * 
   * @param request - SddpListObjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListObjectsResponse
   */
  async sddpListObjectsWithOptions(request: $_model.SddpListObjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListObjectsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.fileCategoryCode)) {
      query["FileCategoryCode"] = request.fileCategoryCode;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.riskLevels)) {
      query["RiskLevels"] = request.riskLevels;
    }

    if (!$dara.isNull(request.ruleIds)) {
      query["RuleIds"] = request.ruleIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListObjects",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListObjectsResponse>(await this.callApi(params, req, runtime), new $_model.SddpListObjectsResponse({}));
  }

  /**
   * Performs a paged query on the object recognition results of a specified Object Storage Service (OSS) bucket. Supports paging. You can filter the results by object name, risk level, rule, or file categorization.
   * 
   * @remarks
   * The results are calculated based on the OSS recognition results in the specified region. For each object, the latest recognition result prevails. If no sort field is specified, the results are sorted in descending order by scan time. Objects with the same scan time are sorted in ascending order by object name. If Truncated is true, you can add 1 to CurrentPage to query the next page. The pagination offset, which is calculated by subtracting 1 from CurrentPage and then multiplying the result by PageSize, must not exceed 1,000,000.
   * 
   * @param request - SddpListObjectsRequest
   * @returns SddpListObjectsResponse
   */
  async sddpListObjects(request: $_model.SddpListObjectsRequest): Promise<$_model.SddpListObjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListObjectsWithOptions(request, runtime);
  }

  /**
   * Queries the regions where OSS assets of the current account are synchronized, and the number of buckets in each region.
   * 
   * @remarks
   * Results are sorted in descending order by bucket count. If the bucket count is the same, results are sorted in ascending order by region ID. Regions without synchronized asset records are not included in the results.
   * 
   * @param request - SddpListRegionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListRegionResponse
   */
  async sddpListRegionWithOptions(request: $_model.SddpListRegionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListRegionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListRegion",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListRegionResponse>(await this.callApi(params, req, runtime), new $_model.SddpListRegionResponse({}));
  }

  /**
   * Queries the regions where OSS assets of the current account are synchronized, and the number of buckets in each region.
   * 
   * @remarks
   * Results are sorted in descending order by bucket count. If the bucket count is the same, results are sorted in ascending order by region ID. Regions without synchronized asset records are not included in the results.
   * 
   * @param request - SddpListRegionRequest
   * @returns SddpListRegionResponse
   */
  async sddpListRegion(request: $_model.SddpListRegionRequest): Promise<$_model.SddpListRegionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListRegionWithOptions(request, runtime);
  }

  /**
   * Queries OSS epoch identification nodes in a specified region by paging. You can filter the results by node name.
   * 
   * @param request - SddpListTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpListTasksResponse
   */
  async sddpListTasksWithOptions(request: $_model.SddpListTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpListTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpListTasks",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpListTasksResponse>(await this.callApi(params, req, runtime), new $_model.SddpListTasksResponse({}));
  }

  /**
   * Queries OSS epoch identification nodes in a specified region by paging. You can filter the results by node name.
   * 
   * @param request - SddpListTasksRequest
   * @returns SddpListTasksResponse
   */
  async sddpListTasks(request: $_model.SddpListTasksRequest): Promise<$_model.SddpListTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpListTasksWithOptions(request, runtime);
  }

  /**
   * Modifies the periodic identification task for a specified OSS bucket, including the scheduling cycle, scan scope, and scan concurrency.
   * 
   * @remarks
   * The bucket must have an existing identification task. The request must include the complete periodic configuration and scan scope. To pause or resume the task, call SddpUpdateTaskStatus.
   * 
   * @param request - SddpModifyTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpModifyTaskResponse
   */
  async sddpModifyTaskWithOptions(request: $_model.SddpModifyTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpModifyTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.concurrency)) {
      query["Concurrency"] = request.concurrency;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.incrementScan)) {
      query["IncrementScan"] = request.incrementScan;
    }

    if (!$dara.isNull(request.instantlyScan)) {
      query["InstantlyScan"] = request.instantlyScan;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.scanPeriodConfig)) {
      query["ScanPeriodConfig"] = request.scanPeriodConfig;
    }

    if (!$dara.isNull(request.unStructIdentifyRange)) {
      query["UnStructIdentifyRange"] = request.unStructIdentifyRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpModifyTask",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpModifyTaskResponse>(await this.callApi(params, req, runtime), new $_model.SddpModifyTaskResponse({}));
  }

  /**
   * Modifies the periodic identification task for a specified OSS bucket, including the scheduling cycle, scan scope, and scan concurrency.
   * 
   * @remarks
   * The bucket must have an existing identification task. The request must include the complete periodic configuration and scan scope. To pause or resume the task, call SddpUpdateTaskStatus.
   * 
   * @param request - SddpModifyTaskRequest
   * @returns SddpModifyTaskResponse
   */
  async sddpModifyTask(request: $_model.SddpModifyTaskRequest): Promise<$_model.SddpModifyTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpModifyTaskWithOptions(request, runtime);
  }

  /**
   * Triggers asynchronous OSS bucket asset synchronization for the current account. You can query the synchronized asset records after the request is accepted.
   * 
   * @remarks
   * Accepted indicates that the synchronization request is accepted. You can call SddpListRegion to view the regions of existing assets, and then call SddpListBucketStatus to query the buckets in each region.
   * 
   * @param request - SddpSyncAssetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpSyncAssetsResponse
   */
  async sddpSyncAssetsWithOptions(request: $_model.SddpSyncAssetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpSyncAssetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpSyncAssets",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpSyncAssetsResponse>(await this.callApi(params, req, runtime), new $_model.SddpSyncAssetsResponse({}));
  }

  /**
   * Triggers asynchronous OSS bucket asset synchronization for the current account. You can query the synchronized asset records after the request is accepted.
   * 
   * @remarks
   * Accepted indicates that the synchronization request is accepted. You can call SddpListRegion to view the regions of existing assets, and then call SddpListBucketStatus to query the buckets in each region.
   * 
   * @param request - SddpSyncAssetsRequest
   * @returns SddpSyncAssetsResponse
   */
  async sddpSyncAssets(request: $_model.SddpSyncAssetsRequest): Promise<$_model.SddpSyncAssetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpSyncAssetsWithOptions(request, runtime);
  }

  /**
   * Pauses or resumes the periodic recognition task for a specified OSS bucket.
   * 
   * @remarks
   * Pausing prevents subsequent periodic runs and stops subtasks that are still being created or running. After resumption, subsequent tasks continue to be scheduled based on the original cycle.
   * 
   * @param request - SddpUpdateTaskStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpUpdateTaskStatusResponse
   */
  async sddpUpdateTaskStatusWithOptions(request: $_model.SddpUpdateTaskStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpUpdateTaskStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketRegionId)) {
      query["BucketRegionId"] = request.bucketRegionId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpUpdateTaskStatus",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpUpdateTaskStatusResponse>(await this.callApi(params, req, runtime), new $_model.SddpUpdateTaskStatusResponse({}));
  }

  /**
   * Pauses or resumes the periodic recognition task for a specified OSS bucket.
   * 
   * @remarks
   * Pausing prevents subsequent periodic runs and stops subtasks that are still being created or running. After resumption, subsequent tasks continue to be scheduled based on the original cycle.
   * 
   * @param request - SddpUpdateTaskStatusRequest
   * @returns SddpUpdateTaskStatusResponse
   */
  async sddpUpdateTaskStatus(request: $_model.SddpUpdateTaskStatusRequest): Promise<$_model.SddpUpdateTaskStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpUpdateTaskStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the model switch or AI recognition switch for a specified recognition model in the built-in new national standard template for OSS for the current account.
   * 
   * @remarks
   * Call SddpGetTemplate to obtain the model ID whose CategoryType is 1. You must specify at least one of Status and LlmStatus. If you specify only one of them, the other switch retains its existing setting.
   * 
   * @param request - SddpUpdateTemplateRuleStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SddpUpdateTemplateRuleStatusResponse
   */
  async sddpUpdateTemplateRuleStatusWithOptions(request: $_model.SddpUpdateTemplateRuleStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SddpUpdateTemplateRuleStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.llmStatus)) {
      query["LlmStatus"] = request.llmStatus;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SddpUpdateTemplateRuleStatus",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SddpUpdateTemplateRuleStatusResponse>(await this.callApi(params, req, runtime), new $_model.SddpUpdateTemplateRuleStatusResponse({}));
  }

  /**
   * Modifies the model switch or AI recognition switch for a specified recognition model in the built-in new national standard template for OSS for the current account.
   * 
   * @remarks
   * Call SddpGetTemplate to obtain the model ID whose CategoryType is 1. You must specify at least one of Status and LlmStatus. If you specify only one of them, the other switch retains its existing setting.
   * 
   * @param request - SddpUpdateTemplateRuleStatusRequest
   * @returns SddpUpdateTemplateRuleStatusResponse
   */
  async sddpUpdateTemplateRuleStatus(request: $_model.SddpUpdateTemplateRuleStatusRequest): Promise<$_model.SddpUpdateTemplateRuleStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sddpUpdateTemplateRuleStatusWithOptions(request, runtime);
  }

  /**
   * Upgrades the Sensitive Data Protection version.
   * 
   * @param request - UpgradeSddpVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeSddpVersionResponse
   */
  async upgradeSddpVersionWithOptions(request: $_model.UpgradeSddpVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeSddpVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.ossVersion)) {
      query["OssVersion"] = request.ossVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeSddpVersion",
      version: "2024-02-22",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeSddpVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeSddpVersionResponse({}));
  }

  /**
   * Upgrades the Sensitive Data Protection version.
   * 
   * @param request - UpgradeSddpVersionRequest
   * @returns UpgradeSddpVersionResponse
   */
  async upgradeSddpVersion(request: $_model.UpgradeSddpVersionRequest): Promise<$_model.UpgradeSddpVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeSddpVersionWithOptions(request, runtime);
  }

}
