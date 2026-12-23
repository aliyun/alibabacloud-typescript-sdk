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
    this._productId = "nis";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-shanghai': "nis.aliyuncs.com",
      'ap-southeast-1': "nis-intl.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("nis", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 将已有数据源关联到指定流量分析器，返回新建映射的 ID、名称和分析器 ID。
   * 
   * @remarks
   * 调用本接口，将已有数据源关联到指定流量分析器。
   * 调用前请确保：
   * - 流量分析器存在、属于当前调用账号，且处于允许添加数据源的状态。
   * - 数据源存在，类型、地域、版本和状态满足接入要求。
   * - 数据源的聚合间隔不大于流量分析器配置中的最小统计间隔。
   * - 数据源尚未建立映射。同一数据源不能重复关联，也不能同时关联到多个流量分析器。
   * 类型相关限制：
   * - `TrFlowlog`：流日志版本需要不低于 3，分析器不能仅配置一元组分析。
   * - `CbwpMetric`：分析器需要包含一元组分析配置。
   * 接口返回成功表示映射已创建，不能据此判断分析结果已产生。请调用 `ListNisTrafficAnalyzerDataMappings` 核对映射。
   * 如需预检查，将 `DryRun` 设置为 `true`。收到 `DryRunOperation` 表示预检查通过，本次未创建映射；实际创建时再提交 `DryRun=false` 的请求。若返回 `DuplicatedParam.DataSourceId`，请先查询已有映射，避免重复添加。
   * 
   * @param request - AddNisTrafficAnalyzerDataMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddNisTrafficAnalyzerDataMappingResponse
   */
  async addNisTrafficAnalyzerDataMappingWithOptions(request: $_model.AddNisTrafficAnalyzerDataMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddNisTrafficAnalyzerDataMappingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataSourceId)) {
      query["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.dataSourceOwnerId)) {
      query["DataSourceOwnerId"] = request.dataSourceOwnerId;
    }

    if (!$dara.isNull(request.dataSourceRegionId)) {
      query["DataSourceRegionId"] = request.dataSourceRegionId;
    }

    if (!$dara.isNull(request.dataSourceType)) {
      query["DataSourceType"] = request.dataSourceType;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.mappingName)) {
      query["MappingName"] = request.mappingName;
    }

    if (!$dara.isNull(request.trafficAnalyzerId)) {
      query["TrafficAnalyzerId"] = request.trafficAnalyzerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddNisTrafficAnalyzerDataMapping",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddNisTrafficAnalyzerDataMappingResponse>(await this.callApi(params, req, runtime), new $_model.AddNisTrafficAnalyzerDataMappingResponse({}));
  }

  /**
   * 将已有数据源关联到指定流量分析器，返回新建映射的 ID、名称和分析器 ID。
   * 
   * @remarks
   * 调用本接口，将已有数据源关联到指定流量分析器。
   * 调用前请确保：
   * - 流量分析器存在、属于当前调用账号，且处于允许添加数据源的状态。
   * - 数据源存在，类型、地域、版本和状态满足接入要求。
   * - 数据源的聚合间隔不大于流量分析器配置中的最小统计间隔。
   * - 数据源尚未建立映射。同一数据源不能重复关联，也不能同时关联到多个流量分析器。
   * 类型相关限制：
   * - `TrFlowlog`：流日志版本需要不低于 3，分析器不能仅配置一元组分析。
   * - `CbwpMetric`：分析器需要包含一元组分析配置。
   * 接口返回成功表示映射已创建，不能据此判断分析结果已产生。请调用 `ListNisTrafficAnalyzerDataMappings` 核对映射。
   * 如需预检查，将 `DryRun` 设置为 `true`。收到 `DryRunOperation` 表示预检查通过，本次未创建映射；实际创建时再提交 `DryRun=false` 的请求。若返回 `DuplicatedParam.DataSourceId`，请先查询已有映射，避免重复添加。
   * 
   * @param request - AddNisTrafficAnalyzerDataMappingRequest
   * @returns AddNisTrafficAnalyzerDataMappingResponse
   */
  async addNisTrafficAnalyzerDataMapping(request: $_model.AddNisTrafficAnalyzerDataMappingRequest): Promise<$_model.AddNisTrafficAnalyzerDataMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addNisTrafficAnalyzerDataMappingWithOptions(request, runtime);
  }

  /**
   * Initiates a network reachability analysis task.
   * 
   * @remarks
   * This operation initiates a reachability analysis task directly based on the specified source and destination information without creating a network analysis path. The analysis results are not recorded in the system. To retain the network path or reachability analysis task results in Network Intelligence Service (NIS), use the **CreateNetworkReachableAnalysis** operation.
   * 
   * @param request - CreateAndAnalyzeNetworkPathRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAndAnalyzeNetworkPathResponse
   */
  async createAndAnalyzeNetworkPathWithOptions(request: $_model.CreateAndAnalyzeNetworkPathRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAndAnalyzeNetworkPathResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAndAnalyzeNetworkPath",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAndAnalyzeNetworkPathResponse>(await this.callApi(params, req, runtime), new $_model.CreateAndAnalyzeNetworkPathResponse({}));
  }

  /**
   * Initiates a network reachability analysis task.
   * 
   * @remarks
   * This operation initiates a reachability analysis task directly based on the specified source and destination information without creating a network analysis path. The analysis results are not recorded in the system. To retain the network path or reachability analysis task results in Network Intelligence Service (NIS), use the **CreateNetworkReachableAnalysis** operation.
   * 
   * @param request - CreateAndAnalyzeNetworkPathRequest
   * @returns CreateAndAnalyzeNetworkPathResponse
   */
  async createAndAnalyzeNetworkPath(request: $_model.CreateAndAnalyzeNetworkPathRequest): Promise<$_model.CreateAndAnalyzeNetworkPathResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAndAnalyzeNetworkPathWithOptions(request, runtime);
  }

  /**
   * Creates a network analysis path for reachability analysis of cloud network paths.
   * 
   * @remarks
   * - The **CreateNetworkPath** operation supports path creation across various networking scenarios and between multiple resources. After a path is created, its parameters are saved for repeated analysis.
   * - A single Alibaba Cloud account supports a maximum of 100 paths.
   * 
   * @param request - CreateNetworkPathRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkPathResponse
   */
  async createNetworkPathWithOptions(request: $_model.CreateNetworkPathRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkPathResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkPathDescription)) {
      query["NetworkPathDescription"] = request.networkPathDescription;
    }

    if (!$dara.isNull(request.networkPathName)) {
      query["NetworkPathName"] = request.networkPathName;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sourceAliUid)) {
      query["SourceAliUid"] = request.sourceAliUid;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.sourceIpAddress)) {
      query["SourceIpAddress"] = request.sourceIpAddress;
    }

    if (!$dara.isNull(request.sourcePort)) {
      query["SourcePort"] = request.sourcePort;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.targetAliUid)) {
      query["TargetAliUid"] = request.targetAliUid;
    }

    if (!$dara.isNull(request.targetId)) {
      query["TargetId"] = request.targetId;
    }

    if (!$dara.isNull(request.targetIpAddress)) {
      query["TargetIpAddress"] = request.targetIpAddress;
    }

    if (!$dara.isNull(request.targetPort)) {
      query["TargetPort"] = request.targetPort;
    }

    if (!$dara.isNull(request.targetType)) {
      query["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.useMultiAccount)) {
      query["UseMultiAccount"] = request.useMultiAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkPath",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkPathResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkPathResponse({}));
  }

  /**
   * Creates a network analysis path for reachability analysis of cloud network paths.
   * 
   * @remarks
   * - The **CreateNetworkPath** operation supports path creation across various networking scenarios and between multiple resources. After a path is created, its parameters are saved for repeated analysis.
   * - A single Alibaba Cloud account supports a maximum of 100 paths.
   * 
   * @param request - CreateNetworkPathRequest
   * @returns CreateNetworkPathResponse
   */
  async createNetworkPath(request: $_model.CreateNetworkPathRequest): Promise<$_model.CreateNetworkPathResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkPathWithOptions(request, runtime);
  }

  /**
   * Creates a network reachability analysis task.
   * 
   * @remarks
   * - The **CreateNetworkReachableAnalysis** operation creates a reachability analysis task for the network path returned by the **CreateNetworkPath** operation and records the analysis results.
   *  - The **CreateNetworkReachableAnalysis** operation supports multiple analyses on the same network path.
   *  - An Alibaba Cloud account can create up to 1,000 reachability analysis records.
   * 
   * @param request - CreateNetworkReachableAnalysisRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkReachableAnalysisResponse
   */
  async createNetworkReachableAnalysisWithOptions(request: $_model.CreateNetworkReachableAnalysisRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkReachableAnalysisResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkPathId)) {
      query["NetworkPathId"] = request.networkPathId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkReachableAnalysis",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkReachableAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkReachableAnalysisResponse({}));
  }

  /**
   * Creates a network reachability analysis task.
   * 
   * @remarks
   * - The **CreateNetworkReachableAnalysis** operation creates a reachability analysis task for the network path returned by the **CreateNetworkPath** operation and records the analysis results.
   *  - The **CreateNetworkReachableAnalysis** operation supports multiple analyses on the same network path.
   *  - An Alibaba Cloud account can create up to 1,000 reachability analysis records.
   * 
   * @param request - CreateNetworkReachableAnalysisRequest
   * @returns CreateNetworkReachableAnalysisResponse
   */
  async createNetworkReachableAnalysis(request: $_model.CreateNetworkReachableAnalysisRequest): Promise<$_model.CreateNetworkReachableAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkReachableAnalysisWithOptions(request, runtime);
  }

  /**
   * Deletes a network analysis path.
   * 
   * @param tmpReq - DeleteNetworkPathRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkPathResponse
   */
  async deleteNetworkPathWithOptions(tmpReq: $_model.DeleteNetworkPathRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkPathResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteNetworkPathShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.networkPathIds)) {
      request.networkPathIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.networkPathIds, "NetworkPathIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.networkPathIdsShrink)) {
      query["NetworkPathIds"] = request.networkPathIdsShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkPath",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkPathResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkPathResponse({}));
  }

  /**
   * Deletes a network analysis path.
   * 
   * @param request - DeleteNetworkPathRequest
   * @returns DeleteNetworkPathResponse
   */
  async deleteNetworkPath(request: $_model.DeleteNetworkPathRequest): Promise<$_model.DeleteNetworkPathResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkPathWithOptions(request, runtime);
  }

  /**
   * Deletes a network reachability analysis task.
   * 
   * @param tmpReq - DeleteNetworkReachableAnalysisRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkReachableAnalysisResponse
   */
  async deleteNetworkReachableAnalysisWithOptions(tmpReq: $_model.DeleteNetworkReachableAnalysisRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkReachableAnalysisResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteNetworkReachableAnalysisShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.networkReachableAnalysisIds)) {
      request.networkReachableAnalysisIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.networkReachableAnalysisIds, "NetworkReachableAnalysisIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.networkReachableAnalysisIdsShrink)) {
      query["NetworkReachableAnalysisIds"] = request.networkReachableAnalysisIdsShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkReachableAnalysis",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkReachableAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkReachableAnalysisResponse({}));
  }

  /**
   * Deletes a network reachability analysis task.
   * 
   * @param request - DeleteNetworkReachableAnalysisRequest
   * @returns DeleteNetworkReachableAnalysisResponse
   */
  async deleteNetworkReachableAnalysis(request: $_model.DeleteNetworkReachableAnalysisRequest): Promise<$_model.DeleteNetworkReachableAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkReachableAnalysisWithOptions(request, runtime);
  }

  /**
   * Deletes an inspection report.
   * 
   * @param request - DeleteNisInspectionReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNisInspectionReportResponse
   */
  async deleteNisInspectionReportWithOptions(request: $_model.DeleteNisInspectionReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNisInspectionReportResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionReportId)) {
      query["InspectionReportId"] = request.inspectionReportId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNisInspectionReport",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNisInspectionReportResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNisInspectionReportResponse({}));
  }

  /**
   * Deletes an inspection report.
   * 
   * @param request - DeleteNisInspectionReportRequest
   * @returns DeleteNisInspectionReportResponse
   */
  async deleteNisInspectionReport(request: $_model.DeleteNisInspectionReportRequest): Promise<$_model.DeleteNisInspectionReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNisInspectionReportWithOptions(request, runtime);
  }

  /**
   * Deletes an inspection task.
   * 
   * @param request - DeleteNisInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNisInspectionTaskResponse
   */
  async deleteNisInspectionTaskWithOptions(request: $_model.DeleteNisInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNisInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNisInspectionTask",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNisInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNisInspectionTaskResponse({}));
  }

  /**
   * Deletes an inspection task.
   * 
   * @param request - DeleteNisInspectionTaskRequest
   * @returns DeleteNisInspectionTaskResponse
   */
  async deleteNisInspectionTask(request: $_model.DeleteNisInspectionTaskRequest): Promise<$_model.DeleteNisInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNisInspectionTaskWithOptions(request, runtime);
  }

  /**
   * Queries the list of instances with exceptions in an inspection report.
   * 
   * @param request - DescribeNisInspectionRecommendationResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisInspectionRecommendationResourcesResponse
   */
  async describeNisInspectionRecommendationResourcesWithOptions(request: $_model.DescribeNisInspectionRecommendationResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisInspectionRecommendationResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionReportId)) {
      query["InspectionReportId"] = request.inspectionReportId;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.recommendationCode)) {
      query["RecommendationCode"] = request.recommendationCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisInspectionRecommendationResources",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisInspectionRecommendationResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisInspectionRecommendationResourcesResponse({}));
  }

  /**
   * Queries the list of instances with exceptions in an inspection report.
   * 
   * @param request - DescribeNisInspectionRecommendationResourcesRequest
   * @returns DescribeNisInspectionRecommendationResourcesResponse
   */
  async describeNisInspectionRecommendationResources(request: $_model.DescribeNisInspectionRecommendationResourcesRequest): Promise<$_model.DescribeNisInspectionRecommendationResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisInspectionRecommendationResourcesWithOptions(request, runtime);
  }

  /**
   * Queries the details of check items in an inspection report.
   * 
   * @param tmpReq - DescribeNisInspectionReportCheckItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisInspectionReportCheckItemsResponse
   */
  async describeNisInspectionReportCheckItemsWithOptions(tmpReq: $_model.DescribeNisInspectionReportCheckItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisInspectionReportCheckItemsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeNisInspectionReportCheckItemsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceType)) {
      request.resourceTypeShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceType, "ResourceType", "json");
    }

    if (!$dara.isNull(tmpReq.riskLevel)) {
      request.riskLevelShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.riskLevel, "RiskLevel", "json");
    }

    let query = { };
    if (!$dara.isNull(request.categoryCode)) {
      query["CategoryCode"] = request.categoryCode;
    }

    if (!$dara.isNull(request.inspectionReportId)) {
      query["InspectionReportId"] = request.inspectionReportId;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceTypeShrink)) {
      query["ResourceType"] = request.resourceTypeShrink;
    }

    if (!$dara.isNull(request.riskLevelShrink)) {
      query["RiskLevel"] = request.riskLevelShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisInspectionReportCheckItems",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisInspectionReportCheckItemsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisInspectionReportCheckItemsResponse({}));
  }

  /**
   * Queries the details of check items in an inspection report.
   * 
   * @param request - DescribeNisInspectionReportCheckItemsRequest
   * @returns DescribeNisInspectionReportCheckItemsResponse
   */
  async describeNisInspectionReportCheckItems(request: $_model.DescribeNisInspectionReportCheckItemsRequest): Promise<$_model.DescribeNisInspectionReportCheckItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisInspectionReportCheckItemsWithOptions(request, runtime);
  }

  /**
   * Queries the status of an inspection report.
   * 
   * @param request - DescribeNisInspectionReportStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisInspectionReportStatusResponse
   */
  async describeNisInspectionReportStatusWithOptions(request: $_model.DescribeNisInspectionReportStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisInspectionReportStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionReportId)) {
      query["InspectionReportId"] = request.inspectionReportId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisInspectionReportStatus",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisInspectionReportStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisInspectionReportStatusResponse({}));
  }

  /**
   * Queries the status of an inspection report.
   * 
   * @param request - DescribeNisInspectionReportStatusRequest
   * @returns DescribeNisInspectionReportStatusResponse
   */
  async describeNisInspectionReportStatus(request: $_model.DescribeNisInspectionReportStatusRequest): Promise<$_model.DescribeNisInspectionReportStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisInspectionReportStatusWithOptions(request, runtime);
  }

  /**
   * Queries the summary of an inspection report.
   * 
   * @param request - DescribeNisInspectionReportSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisInspectionReportSummaryResponse
   */
  async describeNisInspectionReportSummaryWithOptions(request: $_model.DescribeNisInspectionReportSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisInspectionReportSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionReportId)) {
      query["InspectionReportId"] = request.inspectionReportId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisInspectionReportSummary",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisInspectionReportSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisInspectionReportSummaryResponse({}));
  }

  /**
   * Queries the summary of an inspection report.
   * 
   * @param request - DescribeNisInspectionReportSummaryRequest
   * @returns DescribeNisInspectionReportSummaryResponse
   */
  async describeNisInspectionReportSummary(request: $_model.DescribeNisInspectionReportSummaryRequest): Promise<$_model.DescribeNisInspectionReportSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisInspectionReportSummaryWithOptions(request, runtime);
  }

  /**
   * Queries the details of an inspection task.
   * 
   * @param request - DescribeNisInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisInspectionTaskResponse
   */
  async describeNisInspectionTaskWithOptions(request: $_model.DescribeNisInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisInspectionTask",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisInspectionTaskResponse({}));
  }

  /**
   * Queries the details of an inspection task.
   * 
   * @param request - DescribeNisInspectionTaskRequest
   * @returns DescribeNisInspectionTaskResponse
   */
  async describeNisInspectionTask(request: $_model.DescribeNisInspectionTaskRequest): Promise<$_model.DescribeNisInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisInspectionTaskWithOptions(request, runtime);
  }

  /**
   * Queries the NIS traffic ranking analysis results.
   * 
   * @remarks
   * [Make sure that you fully understand the billing methods and pricing of NIS Traffic Analysis before you call this operation.](https://www.alibabacloud.com/help/en/nis/product-overview/billing-method-new-version)
   * Supported analysis scenarios: 
   * - All VPC flow log network traffic analysis
   * - Public network VPC flow log network traffic analysis
   * - All TR flow log network traffic analysis
   * - Internet Shared Bandwidth metric analysis
   * ## VPC flow logs - All VPC flow log query and analysis results
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                       | Example             | Valid values   |
   * |--------------------|--------|--------------------------------------------------------------------------------------------|--------------------|----------|
   * | RegionId           | string | The region where the flow log resides.                                                                           | cn-hangzhou        |          |
   * | VpcId              | string | The virtual private cloud (VPC) ID.                                                                        | vpc-m5ec6i0h5xss*** |         |
   * | VSwitchId          | string | The vSwitch ID.                                                                                | vsw-2zeekevlh****  |          |
   * | NetworkInterfaceId | string | The elastic network interface controller (NIC) ID.                                                                              | eni-8vbf2jxul***   |          |
   * | EcsId              | string | The ID of the management node ECS instance.                                                                     | i-uf6i1zi6yhq7h*** |          |
   * | TrafficPath        | string | The traffic path.                                                                                 | all                |          |
   * | Direction          | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                 | -in / -out |
   * | SourceIp           | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***      |          |
   * | SourcePort         | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432               |          |
   * | DestinationIp      | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0      |          |
   * | DestinationPort    | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                 |          |
   * | Protocol           | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                |          |
   * | Bytes              | number | The bandwidth.                                                                                     | 100                |          |
   * | Packets            | number | The number of packets.                                                                                     | 100                |          |
   * | RoundTripTime      | number | The TCP round-trip time (RTT).                                                                                  | 2                  |          |
   * | BytesRate          | number | The traffic proportion.                                                                                 | 0.2                |          |
   * ---
   * ## VPC flow logs - Public network VPC flow log query and analysis results
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                       | Example                 | Valid values   |
   * |--------------------|--------|--------------------------------------------------------------------------------------------|------------------------|----------|
   * | RegionId           | string | The region where the flow log resides.                                                                           | cn-hangzhou            |          |
   * | VpcId              | string | The virtual private cloud (VPC) ID.                                                                        | vpc-m5ec6i0h5xss***    |          |
   * | VSwitchId          | string | The vSwitch ID.                                                                                | vsw-2zeekevlh****      |          |
   * | NetworkInterfaceId | string | The elastic network interface controller (NIC) ID.                                                                              | eni-8vbf2jxul***       |          |
   * | EcsId              | string | The ID of the management node ECS instance.                                                                     | i-uf6i1zi6yhq7h***     |          |
   * | TrafficPath        | string | The traffic path.                                                                                 | all                    |          |
   * | Direction          | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                     | -in / -out |
   * | SourceIp           | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***          |          |
   * | SourcePort         | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                   |          |
   * | DestinationIp      | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0          |          |
   * | DestinationPort    | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                     |          |
   * | Protocol           | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                    |          |
   * | ClientCountry      | string | The country or region of the client.                                                                     | China                   |          |
   * | ClientProvince     | string | The province of the client.                                                                           | Hong Kong SAR         |          |
   * | ClientCity         | string | The city of the client.                                                                           | Kowloon                   |          |
   * | ClientIsp          | string | The Internet service provider (ISP).                                                                           | Alibaba Cloud                 |          |
   * | ClientAsn          | string | The autonomous system number (ASN).                                                                             | 45102                  |          |
   * | Bytes              | number | The bandwidth.                                                                                     | 100                    |          |
   * | Packets            | number | The number of packets.                                                                                     | 100                    |          |
   * | RoundTripTime      | number | The TCP round-trip time (RTT).                                                                                  | 2                      |          |
   * | BytesRate          | number | The traffic proportion.                                                                                 | 0.2                    |          |
   * ---
   * ## TR flow logs - TR cross-region scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                      | Type   | Description                                                                                       | Example                  | Valid values   |
   * |---------------------------|--------|--------------------------------------------------------------------------------------------|-------------------------|----------|
   * | Direction                 | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                      | -in / -out |
   * | SourceIp                  | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***           |          |
   * | SourcePort                | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                    |          |
   * | DestinationIp             | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0           |          |
   * | DestinationPort           | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                      |          |
   * | Protocol                  | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                     |          |
   * | Dscp                      | string | The differentiated services code point (DSCP).                                                                           | 0                       |          |
   * | DestinationRegionNo       | string | The destination region ID.                                                                            | cn-hangzhou             |          |
   * | SourceRegionNo            | string | The source region ID.                                                                               | cn-hangzhou             |          |
   * | TransitRouterAttachmentId | string | The network instance connection ID.                                                                          | tr-attach-bfde1cd4cj*** |          |
   * | TransitRouterId           | string | The forward router instance ID.                                                                        | tr-2zefvwy2fz3444***    |          |
   * | TransitRouterPairAttachmentId | string | The forward router peer connection instance ID.                                                              | tr-attach-okvj1cd4cjp*** |         |
   * | Bytes                     | number | The bandwidth.                                                                                     | 100                     |          |
   * | Packets                   | number | The number of packets.                                                                                     | 100                     |          |
   * | BytesRate                 | number | The traffic proportion.                                                                                 | 0.2                     |          |
   * | PacketsLostNoRoute        | number | The packet loss due to no routing.                                                                             | 2                       |          |
   * | PacketsLostBlackhole      | number | The packet loss due to blackhole routing.                                                                           | 4                       |          |
   * | PacketsLostTTLExpired     | number | The packet loss due to TTL timeout.                                                                           | 7                       |          |
   * ---
   * ## TR flow logs - VPC connection traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                                   | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |----------------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                              | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                               | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                             | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                          | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                        | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                               | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                                   | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo                    | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                         | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId              | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                        | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId          | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId          | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId           | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterSourceVSwitchId           | string | The ID of the vSwitch to which the source transit router ENI belongs.                                                                 | vsw-ikfdkevlhxpqxuz****         |          |
   * | TransitRouterSourceNetworkInterface    | string | The source transit router ENI.                                                                                 | eni-8vbf2jxulma***              |          |
   * | TransitRouterSourceAvailableZone       | string | The source zone ID.                                                                                  | cn-hangzhou-j                   |          |
   * | TransitRouterDestinationResourceId     | string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId      | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | TransitRouterDestinationVSwitchId      | string | The ID of the vSwitch to which the destination transit router ENI belongs.                                                               | vsw-ikfdkevlhxpqxuz****         |          |
   * | TransitRouterDestinationNetworkInterface | string | The destination transit router ENI.                                                                              | eni-7kcf2jxulma***              |          |
   * | TransitRouterDestinationAvailableZone  | string | The destination zone ID.                                                                                | cn-hangzhou-j                   |          |
   * | Bytes                                  | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                                | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                              | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                     | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole                   | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired                  | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - VBR access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example value                                      | Enum values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - ECR access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example value                                      | Enum values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - VPN access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example                          | Valid values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: Inbound traffic.
   * ● out: Outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point (DSCP).                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The network instance connection ID.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance used for forward routing.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection used for forward routing.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The source network instance ID.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The destination network instance ID.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no route.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## Internet Shared Bandwidth metric analysis (CBWP metric analysis)
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                               | Example                | Valid values                                                                 |
   * |--------------------|--------|----------------------------------------------------------------------------------------------------|-----------------------|------------------------------------------------------------------------|
   * | Direction          | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: Inbound traffic.
   * ● out: Outbound traffic.                     | in                    | -in / -out                                                             |
   * | PublicIpAddress    | string | The public IP address of the attached EIP.                                                                        | 118.31.***.86         |                                                                        |
   * | InstanceId         | string | The EIP ID attached to the Internet Shared Bandwidth.                                                                          | eip-fb6wzjl9hm****    |                                                                        |
   * | BindingResourceType| string | The type of the instance resource attached to the EIP.
   * ● Valid values:
   *   ○ EIP_ECS: ECS instance
   *   ○ EIP_ENI: Server Load Balancer (SLB) instance
   *   ○ EIP_NAT: NAT gateway
   *   ○ EIP_SLB: elastic network interface controller (NIC) instance
   *   ○ HAVIP_ECS: high-availability (active) virtual IP
   *   ○ TARGET_IP: IP address | EIP_NAT               | EIP_ECS / EIP_ENI / EIP_NAT / EIP_SLB / HAVIP_ECS / TARGET_IP         |
   * | BindingResourceId  | string | The instance resource attached to the EIP.                                                                             | ngw-ufwerthgvc*****   |                                                                        |
   * | Bytes              | number | The bandwidth.                                                                                             | 100                   |                                                                        |
   * | Packets            | number | The number of packets.                                                                                             | 100                   |                                                                        |
   * 
   * @param request - DescribeNisTrafficRankingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNisTrafficRankingResponse
   */
  async describeNisTrafficRankingWithOptions(request: $_model.DescribeNisTrafficRankingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNisTrafficRankingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.nisTrafficRankingId)) {
      query["NisTrafficRankingId"] = request.nisTrafficRankingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNisTrafficRanking",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNisTrafficRankingResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNisTrafficRankingResponse({}));
  }

  /**
   * Queries the NIS traffic ranking analysis results.
   * 
   * @remarks
   * [Make sure that you fully understand the billing methods and pricing of NIS Traffic Analysis before you call this operation.](https://www.alibabacloud.com/help/en/nis/product-overview/billing-method-new-version)
   * Supported analysis scenarios: 
   * - All VPC flow log network traffic analysis
   * - Public network VPC flow log network traffic analysis
   * - All TR flow log network traffic analysis
   * - Internet Shared Bandwidth metric analysis
   * ## VPC flow logs - All VPC flow log query and analysis results
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                       | Example             | Valid values   |
   * |--------------------|--------|--------------------------------------------------------------------------------------------|--------------------|----------|
   * | RegionId           | string | The region where the flow log resides.                                                                           | cn-hangzhou        |          |
   * | VpcId              | string | The virtual private cloud (VPC) ID.                                                                        | vpc-m5ec6i0h5xss*** |         |
   * | VSwitchId          | string | The vSwitch ID.                                                                                | vsw-2zeekevlh****  |          |
   * | NetworkInterfaceId | string | The elastic network interface controller (NIC) ID.                                                                              | eni-8vbf2jxul***   |          |
   * | EcsId              | string | The ID of the management node ECS instance.                                                                     | i-uf6i1zi6yhq7h*** |          |
   * | TrafficPath        | string | The traffic path.                                                                                 | all                |          |
   * | Direction          | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                 | -in / -out |
   * | SourceIp           | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***      |          |
   * | SourcePort         | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432               |          |
   * | DestinationIp      | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0      |          |
   * | DestinationPort    | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                 |          |
   * | Protocol           | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                |          |
   * | Bytes              | number | The bandwidth.                                                                                     | 100                |          |
   * | Packets            | number | The number of packets.                                                                                     | 100                |          |
   * | RoundTripTime      | number | The TCP round-trip time (RTT).                                                                                  | 2                  |          |
   * | BytesRate          | number | The traffic proportion.                                                                                 | 0.2                |          |
   * ---
   * ## VPC flow logs - Public network VPC flow log query and analysis results
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                       | Example                 | Valid values   |
   * |--------------------|--------|--------------------------------------------------------------------------------------------|------------------------|----------|
   * | RegionId           | string | The region where the flow log resides.                                                                           | cn-hangzhou            |          |
   * | VpcId              | string | The virtual private cloud (VPC) ID.                                                                        | vpc-m5ec6i0h5xss***    |          |
   * | VSwitchId          | string | The vSwitch ID.                                                                                | vsw-2zeekevlh****      |          |
   * | NetworkInterfaceId | string | The elastic network interface controller (NIC) ID.                                                                              | eni-8vbf2jxul***       |          |
   * | EcsId              | string | The ID of the management node ECS instance.                                                                     | i-uf6i1zi6yhq7h***     |          |
   * | TrafficPath        | string | The traffic path.                                                                                 | all                    |          |
   * | Direction          | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                     | -in / -out |
   * | SourceIp           | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***          |          |
   * | SourcePort         | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                   |          |
   * | DestinationIp      | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0          |          |
   * | DestinationPort    | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                     |          |
   * | Protocol           | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                    |          |
   * | ClientCountry      | string | The country or region of the client.                                                                     | China                   |          |
   * | ClientProvince     | string | The province of the client.                                                                           | Hong Kong SAR         |          |
   * | ClientCity         | string | The city of the client.                                                                           | Kowloon                   |          |
   * | ClientIsp          | string | The Internet service provider (ISP).                                                                           | Alibaba Cloud                 |          |
   * | ClientAsn          | string | The autonomous system number (ASN).                                                                             | 45102                  |          |
   * | Bytes              | number | The bandwidth.                                                                                     | 100                    |          |
   * | Packets            | number | The number of packets.                                                                                     | 100                    |          |
   * | RoundTripTime      | number | The TCP round-trip time (RTT).                                                                                  | 2                      |          |
   * | BytesRate          | number | The traffic proportion.                                                                                 | 0.2                    |          |
   * ---
   * ## TR flow logs - TR cross-region scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                      | Type   | Description                                                                                       | Example                  | Valid values   |
   * |---------------------------|--------|--------------------------------------------------------------------------------------------|-------------------------|----------|
   * | Direction                 | string | The traffic direction based on Alibaba Cloud network resource instances. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                      | -in / -out |
   * | SourceIp                  | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***           |          |
   * | SourcePort                | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                    |          |
   * | DestinationIp             | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0           |          |
   * | DestinationPort           | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                      |          |
   * | Protocol                  | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                     |          |
   * | Dscp                      | string | The differentiated services code point (DSCP).                                                                           | 0                       |          |
   * | DestinationRegionNo       | string | The destination region ID.                                                                            | cn-hangzhou             |          |
   * | SourceRegionNo            | string | The source region ID.                                                                               | cn-hangzhou             |          |
   * | TransitRouterAttachmentId | string | The network instance connection ID.                                                                          | tr-attach-bfde1cd4cj*** |          |
   * | TransitRouterId           | string | The forward router instance ID.                                                                        | tr-2zefvwy2fz3444***    |          |
   * | TransitRouterPairAttachmentId | string | The forward router peer connection instance ID.                                                              | tr-attach-okvj1cd4cjp*** |         |
   * | Bytes                     | number | The bandwidth.                                                                                     | 100                     |          |
   * | Packets                   | number | The number of packets.                                                                                     | 100                     |          |
   * | BytesRate                 | number | The traffic proportion.                                                                                 | 0.2                     |          |
   * | PacketsLostNoRoute        | number | The packet loss due to no routing.                                                                             | 2                       |          |
   * | PacketsLostBlackhole      | number | The packet loss due to blackhole routing.                                                                           | 4                       |          |
   * | PacketsLostTTLExpired     | number | The packet loss due to TTL timeout.                                                                           | 7                       |          |
   * ---
   * ## TR flow logs - VPC connection traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The paging token. Set the value to the NextToken value returned from the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | The RPC response.                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The paging token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                                   | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |----------------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                              | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                               | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                             | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                          | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                        | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                               | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                                   | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo                    | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                         | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId              | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                        | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId          | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId          | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId           | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterSourceVSwitchId           | string | The ID of the vSwitch to which the source transit router ENI belongs.                                                                 | vsw-ikfdkevlhxpqxuz****         |          |
   * | TransitRouterSourceNetworkInterface    | string | The source transit router ENI.                                                                                 | eni-8vbf2jxulma***              |          |
   * | TransitRouterSourceAvailableZone       | string | The source zone ID.                                                                                  | cn-hangzhou-j                   |          |
   * | TransitRouterDestinationResourceId     | string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId      | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | TransitRouterDestinationVSwitchId      | string | The ID of the vSwitch to which the destination transit router ENI belongs.                                                               | vsw-ikfdkevlhxpqxuz****         |          |
   * | TransitRouterDestinationNetworkInterface | string | The destination transit router ENI.                                                                              | eni-7kcf2jxulma***              |          |
   * | TransitRouterDestinationAvailableZone  | string | The destination zone ID.                                                                                | cn-hangzhou-j                   |          |
   * | Bytes                                  | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                                | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                              | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                     | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole                   | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired                  | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - VBR access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example value                                      | Enum values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - ECR access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example value                                      | Enum values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The running status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example value                          | Enum values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: inbound traffic.
   * ● out: outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point.                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The ID of the network instance connection.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The ID of the source network instance.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The ID of the destination network instance.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no routing.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## TR flow log - VPN access traffic scenario analysis results.
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example value                                      | Enum values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter value returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name                              | Type   | Description                                                                                       | Example                          | Valid values   |
   * |-----------------------------------|--------|--------------------------------------------------------------------------------------------|---------------------------------|----------|
   * | Direction                         | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: Inbound traffic.
   * ● out: Outbound traffic.             | in                              | -in / -out |
   * | SourceIp                          | string | The source IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                           | 47.92.245.***                   |          |
   * | SourcePort                        | string | The source port.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | 5432                            |          |
   * | DestinationIp                     | string | The destination IP address.
   * ● This field is returned only when 2-tuple statistics are collected.                                         | 192.168.***.0                   |          |
   * | DestinationPort                   | string | The destination port.
   * ● This field is returned only when 5-tuple statistics are collected.                                        | 23                              |          |
   * | Protocol                          | string | The network protocol.
   * ● This field is returned only when 5-tuple statistics are collected.                                          | TCP                             |          |
   * | Dscp                              | string | The differentiated services code point (DSCP).                                                                           | 0                               |          |
   * | DestinationRegionNo               | string | The destination region ID.                                                                            | cn-hangzhou                     |          |
   * | SourceRegionNo                    | string | The source region ID.                                                                               | cn-hangzhou                     |          |
   * | TransitRouterAttachmentId         | string | The network instance connection ID.                                                                          | tr-attach-bfde1cd4cj***         |          |
   * | TransitRouterId                   | string | The ID of the transit router instance used for forward routing.                                                                        | tr-2zefvwy2fz3444***            |          |
   * | TransitRouterPairAttachmentId     | string | The ID of the transit router peering connection used for forward routing.                                                                | tr-attach-okvj1cd4cjp***        |          |
   * | TransitRouterSourceResourceId     | string | The source network instance ID.                                                                            | tr-attach-hvve1cd4cjpj***       |          |
   * | TransitRouterSourceAccountId      | string | The account ID of the source network instance.                                                                         | 1906814138***                   |          |
   * | TransitRouterDestinationResourceId| string | The destination network instance ID.                                                                          | tr-attach-bfve1cd4cjp****       |          |
   * | TransitRouterDestinationAccountId | string | The account ID of the destination network instance.                                                                       | 1906814138***                   |          |
   * | Bytes                             | number | The bandwidth.                                                                                     | 100                             |          |
   * | Packets                           | number | The number of packets.                                                                                     | 100                             |          |
   * | BytesRate                         | number | The traffic proportion.                                                                                 | 0.2                             |          |
   * | PacketsLostNoRoute                | number | The packet loss count due to no route.                                                                             | 2                               |          |
   * | PacketsLostBlackhole              | number | The packet loss count due to blackhole routing.                                                                           | 4                               |          |
   * | PacketsLostTTLExpired             | number | The packet loss count due to TTL timeout.                                                                           | 7                               |          |
   * ---
   * ## Internet Shared Bandwidth metric analysis (CBWP metric analysis)
   * ### Request parameters
   * | Name                | Type    | Required | Description                                                                 | Example                                      | Valid values |
   * |---------------------|---------|------|----------------------------------------------------------------------|---------------------------------------------|--------|
   * | NisTrafficRankingId | string  | Yes   | The ID of the network traffic analysis result.                                               | task-6462a7b4c4a54b****                     |        |
   * | NextToken           | string  | No   | The query token. The value is the NextToken parameter returned by the previous API call.   | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                             | 20                                          |        |
   * ### Response parameters
   * | Name                | Type    | Description                                           | Example                                      | Valid values |
   * |---------------------|---------|------------------------------------------------|---------------------------------------------|--------|
   * | -                   | object  | RpcResponse                                    |                                             |        |
   * | RequestId           | string  | The request ID.                                       | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941        |        |
   * | NisTrafficRankingId | string  | The ID of the network traffic analysis result.                           | task-7619ecb1db9148bab9f4                   |        |
   * | Status              | string  | The status of the node.                                 | Complete                                    |        |
   * | NextToken           | string  | The token for the next query.                       | LoeJLhK0fsDqYoXkXieZUqB2vWnccJtVnsyKu9KxFFOMQxtV8XckOg5lk7F2bhC+ |        |
   * | MaxResults          | integer | The paging size. Valid values: 1 to 100. Default value: 20.       | 20                                          |        |
   * | TotalCount          | integer | The total number of returned entries.                               | 72                                          |        |
   * | FlowRankingList     | array   | The list of network traffic analysis results.                         |                                             |        |
   * #### FlowRankingList element structure
   * | Name               | Type   | Description                                                                                               | Example                | Valid values                                                                 |
   * |--------------------|--------|----------------------------------------------------------------------------------------------------|-----------------------|------------------------------------------------------------------------|
   * | Direction          | string | The traffic direction based on the Alibaba Cloud network resource instance. Valid values:
   * ● in: Inbound traffic.
   * ● out: Outbound traffic.                     | in                    | -in / -out                                                             |
   * | PublicIpAddress    | string | The public IP address of the attached EIP.                                                                        | 118.31.***.86         |                                                                        |
   * | InstanceId         | string | The EIP ID attached to the Internet Shared Bandwidth.                                                                          | eip-fb6wzjl9hm****    |                                                                        |
   * | BindingResourceType| string | The type of the instance resource attached to the EIP.
   * ● Valid values:
   *   ○ EIP_ECS: ECS instance
   *   ○ EIP_ENI: Server Load Balancer (SLB) instance
   *   ○ EIP_NAT: NAT gateway
   *   ○ EIP_SLB: elastic network interface controller (NIC) instance
   *   ○ HAVIP_ECS: high-availability (active) virtual IP
   *   ○ TARGET_IP: IP address | EIP_NAT               | EIP_ECS / EIP_ENI / EIP_NAT / EIP_SLB / HAVIP_ECS / TARGET_IP         |
   * | BindingResourceId  | string | The instance resource attached to the EIP.                                                                             | ngw-ufwerthgvc*****   |                                                                        |
   * | Bytes              | number | The bandwidth.                                                                                             | 100                   |                                                                        |
   * | Packets            | number | The number of packets.                                                                                             | 100                   |                                                                        |
   * 
   * @param request - DescribeNisTrafficRankingRequest
   * @returns DescribeNisTrafficRankingResponse
   */
  async describeNisTrafficRanking(request: $_model.DescribeNisTrafficRankingRequest): Promise<$_model.DescribeNisTrafficRankingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNisTrafficRankingWithOptions(request, runtime);
  }

  /**
   * Retrieves the ranking of public network traffic details at 1-tuple, 2-tuple, and 5-tuple granularities, and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetInternetTuple is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param tmpReq - GetInternetTupleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInternetTupleResponse
   */
  async getInternetTupleWithOptions(tmpReq: $_model.GetInternetTupleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetInternetTupleResponse> {
    tmpReq.validate();
    let request = new $_model.GetInternetTupleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.cloudIpList)) {
      request.cloudIpListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.cloudIpList, "CloudIpList", "json");
    }

    if (!$dara.isNull(tmpReq.instanceList)) {
      request.instanceListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceList, "InstanceList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.cloudIp)) {
      query["CloudIp"] = request.cloudIp;
    }

    if (!$dara.isNull(request.cloudIpListShrink)) {
      query["CloudIpList"] = request.cloudIpListShrink;
    }

    if (!$dara.isNull(request.cloudIsp)) {
      query["CloudIsp"] = request.cloudIsp;
    }

    if (!$dara.isNull(request.cloudPort)) {
      query["CloudPort"] = request.cloudPort;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceListShrink)) {
      query["InstanceList"] = request.instanceListShrink;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.otherCity)) {
      query["OtherCity"] = request.otherCity;
    }

    if (!$dara.isNull(request.otherCountry)) {
      query["OtherCountry"] = request.otherCountry;
    }

    if (!$dara.isNull(request.otherIp)) {
      query["OtherIp"] = request.otherIp;
    }

    if (!$dara.isNull(request.otherIsp)) {
      query["OtherIsp"] = request.otherIsp;
    }

    if (!$dara.isNull(request.otherPort)) {
      query["OtherPort"] = request.otherPort;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    if (!$dara.isNull(request.tupleType)) {
      query["TupleType"] = request.tupleType;
    }

    if (!$dara.isNull(request.useMultiAccount)) {
      query["UseMultiAccount"] = request.useMultiAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInternetTuple",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInternetTupleResponse>(await this.callApi(params, req, runtime), new $_model.GetInternetTupleResponse({}));
  }

  /**
   * Retrieves the ranking of public network traffic details at 1-tuple, 2-tuple, and 5-tuple granularities, and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetInternetTuple is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param request - GetInternetTupleRequest
   * @returns GetInternetTupleResponse
   */
  // Deprecated
  async getInternetTuple(request: $_model.GetInternetTupleRequest): Promise<$_model.GetInternetTupleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getInternetTupleWithOptions(request, runtime);
  }

  /**
   * Retrieves the real-time SNAT forwarding data rankings for a NAT gateway.
   * 
   * @deprecated OpenAPI GetNatTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param request - GetNatTopNRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNatTopNResponse
   */
  async getNatTopNWithOptions(request: $_model.GetNatTopNRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNatTopNResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.natGatewayId)) {
      query["NatGatewayId"] = request.natGatewayId;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNatTopN",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNatTopNResponse>(await this.callApi(params, req, runtime), new $_model.GetNatTopNResponse({}));
  }

  /**
   * Retrieves the real-time SNAT forwarding data rankings for a NAT gateway.
   * 
   * @deprecated OpenAPI GetNatTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param request - GetNatTopNRequest
   * @returns GetNatTopNResponse
   */
  // Deprecated
  async getNatTopN(request: $_model.GetNatTopNRequest): Promise<$_model.GetNatTopNResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNatTopNWithOptions(request, runtime);
  }

  /**
   * Calls the GetNetworkReachableAnalysis operation to obtain the results of a network reachability analysis task.
   * 
   * @remarks
   * *GetNetworkReachableAnalysis** is an asynchronous operation. The system returns a task ID, but the network reachability analysis result has not been obtained yet because the background task is still in progress. You can query the status of the network reachability analysis task: 
   * - When the network reachability analysis task is in the **init** state, the task is in progress.
   * - When the network reachability analysis task is in the **finish** state, the task is complete and you can obtain the results.
   * 
   * @param request - GetNetworkReachableAnalysisRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNetworkReachableAnalysisResponse
   */
  async getNetworkReachableAnalysisWithOptions(request: $_model.GetNetworkReachableAnalysisRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNetworkReachableAnalysisResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.networkReachableAnalysisId)) {
      query["NetworkReachableAnalysisId"] = request.networkReachableAnalysisId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNetworkReachableAnalysis",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNetworkReachableAnalysisResponse>(await this.callApi(params, req, runtime), new $_model.GetNetworkReachableAnalysisResponse({}));
  }

  /**
   * Calls the GetNetworkReachableAnalysis operation to obtain the results of a network reachability analysis task.
   * 
   * @remarks
   * *GetNetworkReachableAnalysis** is an asynchronous operation. The system returns a task ID, but the network reachability analysis result has not been obtained yet because the background task is still in progress. You can query the status of the network reachability analysis task: 
   * - When the network reachability analysis task is in the **init** state, the task is in progress.
   * - When the network reachability analysis task is in the **finish** state, the task is complete and you can obtain the results.
   * 
   * @param request - GetNetworkReachableAnalysisRequest
   * @returns GetNetworkReachableAnalysisResponse
   */
  async getNetworkReachableAnalysis(request: $_model.GetNetworkReachableAnalysisRequest): Promise<$_model.GetNetworkReachableAnalysisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNetworkReachableAnalysisWithOptions(request, runtime);
  }

  /**
   * Retrieves detailed metric trends for monitoring metrics in specified Network Intelligence Service (NIS) network analysis scenarios, including metric trends for traffic metrics in network traffic analysis scenarios and metric trends for performance metrics in performance observation scenarios.
   * 
   * @remarks
   * Synchronization description for data query results:
   * - API data is synchronized every 6 hours. Current network analysis data can be queried only after 6 hours.
   * Supported analysis scenarios: 
   * - Cross-zone internal network performance observation dashboard scenario
   * - Cross-region internal network performance observation dashboard scenario
   * ## Cross-zone internal network performance observation dashboard scenario
   * **Description**
   * -   If the query time span exceeds 5 days, the query result returns one data point per day.
   *     
   * -   If the query time span exceeds 1 day, the query result returns one data point per hour.
   *     
   * -   If the query time span is less than 1 day, the query result returns one data point every 5 minutes.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which specifies that cross-zone performance monitoring trends are queried. |
   * | MetricName | string | Yes | The metric whose trends you want to query. Set the value to **rtt**, which specifies the round-trip time (RTT) of the probe. |
   * | Dimensions | object[\\] | Yes | The filter conditions. |
   * | \\-Name | string | Yes | The filter condition. Valid values:
   *  - **SourceZone**: the source zone of the probe. This parameter is required.
   *  - **DestinationZone**: the destination zone of the probe. This parameter is required. |
   * | \\-Value | string | Yes | The value of the filter condition. Examples:
   *  - SourceZone: cn-hangzhou-j
   *  - DestinationZone: cn-hangzhou-k |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | object | The cloud network metric trends data object. |
   * | Metrics | array | The metric trends collection. |
   * | \\-TimeStamp | long | The UNIX timestamp in milliseconds. |
   * | \\-Value | double | The metric value corresponding to the **MetricName** request parameter. |
   * | Unit | String | The unit of the **Value** parameter. |
   * ## **Cross-region internal network performance observation dashboard scenario**
   * **Description**
   * -   If the query time span exceeds 5 days, the query result returns one data point per day.
   *     
   * -   If the query time span exceeds 1 day, the query result returns one data point per hour.
   *     
   * -   If the query time span is less than 1 day, the query result returns one data point every 5 minutes.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which specifies that cross-region performance observation rankings are queried. |
   * | Direction | string | Yes | The probe direction. Valid values:
   *  - **in**: probes destined for the region specified by RegionNo.
   *  - **out**: probes originating from the region specified by RegionNo. |
   * | MetricName | string | Yes | The metric whose trends you want to query. Set the value to **rtt**, which specifies the round-trip time (RTT) of the probe. |
   * | Dimensions | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Set the value to **DestinationRegionNo**, which specifies the destination region of the probe. This parameter is required. |
   * | \\-Value | string | No | The ID of the destination region. Example: DestinationRegionNo: cn-shenzhen. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | object | The cloud network metric trends data object. |
   * | Metrics | array | The metric trends collection. |
   * | \\-TimeStamp | long | The UNIX timestamp in milliseconds. |
   * | \\-Value | double | The metric value corresponding to the **MetricName** request parameter. |
   * | Unit | String | The unit of the **Value** parameter. |
   * 
   * @param tmpReq - GetNisNetworkMetricsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNisNetworkMetricsResponse
   */
  async getNisNetworkMetricsWithOptions(tmpReq: $_model.GetNisNetworkMetricsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNisNetworkMetricsResponse> {
    tmpReq.validate();
    let request = new $_model.GetNisNetworkMetricsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dimensions)) {
      request.dimensionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dimensions, "Dimensions", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.dimensionsShrink)) {
      query["Dimensions"] = request.dimensionsShrink;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.scanBy)) {
      query["ScanBy"] = request.scanBy;
    }

    if (!$dara.isNull(request.stepMinutes)) {
      query["StepMinutes"] = request.stepMinutes;
    }

    if (!$dara.isNull(request.useCrossAccount)) {
      query["UseCrossAccount"] = request.useCrossAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNisNetworkMetrics",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNisNetworkMetricsResponse>(await this.callApi(params, req, runtime), new $_model.GetNisNetworkMetricsResponse({}));
  }

  /**
   * Retrieves detailed metric trends for monitoring metrics in specified Network Intelligence Service (NIS) network analysis scenarios, including metric trends for traffic metrics in network traffic analysis scenarios and metric trends for performance metrics in performance observation scenarios.
   * 
   * @remarks
   * Synchronization description for data query results:
   * - API data is synchronized every 6 hours. Current network analysis data can be queried only after 6 hours.
   * Supported analysis scenarios: 
   * - Cross-zone internal network performance observation dashboard scenario
   * - Cross-region internal network performance observation dashboard scenario
   * ## Cross-zone internal network performance observation dashboard scenario
   * **Description**
   * -   If the query time span exceeds 5 days, the query result returns one data point per day.
   *     
   * -   If the query time span exceeds 1 day, the query result returns one data point per hour.
   *     
   * -   If the query time span is less than 1 day, the query result returns one data point every 5 minutes.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which specifies that cross-zone performance monitoring trends are queried. |
   * | MetricName | string | Yes | The metric whose trends you want to query. Set the value to **rtt**, which specifies the round-trip time (RTT) of the probe. |
   * | Dimensions | object[\\] | Yes | The filter conditions. |
   * | \\-Name | string | Yes | The filter condition. Valid values:
   *  - **SourceZone**: the source zone of the probe. This parameter is required.
   *  - **DestinationZone**: the destination zone of the probe. This parameter is required. |
   * | \\-Value | string | Yes | The value of the filter condition. Examples:
   *  - SourceZone: cn-hangzhou-j
   *  - DestinationZone: cn-hangzhou-k |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | object | The cloud network metric trends data object. |
   * | Metrics | array | The metric trends collection. |
   * | \\-TimeStamp | long | The UNIX timestamp in milliseconds. |
   * | \\-Value | double | The metric value corresponding to the **MetricName** request parameter. |
   * | Unit | String | The unit of the **Value** parameter. |
   * ## **Cross-region internal network performance observation dashboard scenario**
   * **Description**
   * -   If the query time span exceeds 5 days, the query result returns one data point per day.
   *     
   * -   If the query time span exceeds 1 day, the query result returns one data point per hour.
   *     
   * -   If the query time span is less than 1 day, the query result returns one data point every 5 minutes.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which specifies that cross-region performance observation rankings are queried. |
   * | Direction | string | Yes | The probe direction. Valid values:
   *  - **in**: probes destined for the region specified by RegionNo.
   *  - **out**: probes originating from the region specified by RegionNo. |
   * | MetricName | string | Yes | The metric whose trends you want to query. Set the value to **rtt**, which specifies the round-trip time (RTT) of the probe. |
   * | Dimensions | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Set the value to **DestinationRegionNo**, which specifies the destination region of the probe. This parameter is required. |
   * | \\-Value | string | No | The ID of the destination region. Example: DestinationRegionNo: cn-shenzhen. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | object | The cloud network metric trends data object. |
   * | Metrics | array | The metric trends collection. |
   * | \\-TimeStamp | long | The UNIX timestamp in milliseconds. |
   * | \\-Value | double | The metric value corresponding to the **MetricName** request parameter. |
   * | Unit | String | The unit of the **Value** parameter. |
   * 
   * @param request - GetNisNetworkMetricsRequest
   * @returns GetNisNetworkMetricsResponse
   */
  async getNisNetworkMetrics(request: $_model.GetNisNetworkMetricsRequest): Promise<$_model.GetNisNetworkMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNisNetworkMetricsWithOptions(request, runtime);
  }

  /**
   * Ranks and analyzes traffic flowing through different cloud network resources and sorts probing metrics for Alibaba Cloud performance observability by using sorting algorithms and data processing capabilities to help you quickly identify network bottlenecks, optimize resource allocation, and improve overall network efficiency.
   * 
   * @remarks
   * Supported analysis scenarios: 
   * - Internet performance observability dashboard scenario
   * - Cross-zone internal network performance observability dashboard scenario
   * - Cross-region internal network performance observability dashboard scenario
   * ## Internet performance observability dashboard scenario
   * **Note**
   * You do not need to specify a time. The latest probing results are queried.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region where the probing source is located. |
   * | ResourceType | string | Yes | Set the value to **InternetProbing**, which indicates querying the Internet performance observability rankings. |
   * | Direction | string | Yes | Set the value to **out**, which indicates that the probing direction is outbound traffic. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Valid values: - **Country**: the probed country. - **CountryIsp**: the probed country and ISP. - **Province**: the probed province. - **ProvinceIsp**: the probed province and ISP. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed round-trip time (RTT). |
   * | Filter | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Valid values:
   *  - **Country**: the probed country.
   *  - **Province**: the probed province. 
   * - **Isp**: the probed ISP. |
   * | \\-Value | string | No | The value of the filter condition. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | Country | string | The probed country. |
   * | Province | string | The probed province. |
   * | Isp | string | The probed ISP. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * ## Cross-zone internal network performance observability dashboard scenario
   * **Note**
   * The maximum query time span is 1 hour.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which indicates querying the cross-zone performance observability rankings. |
   * | Direction | string | Yes | Because the probing source or destination must be specified in the **Filter** parameter, the direction is already determined. Therefore, specifying **in** or **out** has no effect. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Set the value to **ZonePair**, which indicates aggregation and analysis by zone pair. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed RTT. |
   * | Filter | object[\\] | Yes | The filter conditions. |
   * | \\-Name | string | Yes | The filter condition. Valid values:
   *  - **SourceZone**: the source zone for probing.
   *  - **DestinationZone**: the destination zone for probing.
   *  **Note:** You must specify at least one of **SourceZone** and **DestinationZone**. |
   * | \\-Value | string | Yes | The value of the filter condition. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | SourceZone | string | The source zone for probing. |
   * | DestinationZone | string | The destination zone for probing. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * ## **Cross-region internal network performance observability dashboard scenario**
   * **Note**
   * The maximum query time span is 24 hours. If no time span is specified, the data of the last 1 hour is queried by default.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which indicates querying the cross-region performance observability rankings. |
   * | Direction | string | Yes | The probing direction. Valid values: - **in**: probing with RegionNo as the destination. - **out**: probing with RegionNo as the source. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Set the value to **RegionPair**, which indicates aggregation and analysis by region pair. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed RTT. |
   * | Filter | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Set the value to **DestinationRegionNo**. When **Direction** is set to **out**, you can specify this parameter to indicate the destination region for probing. |
   * | \\-Value | string | No | The destination region. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | RegionNo | string | The source region for probing. |
   * | DestinationRegionNo | string | The destination region for probing. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * 
   * @param tmpReq - GetNisNetworkRankingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNisNetworkRankingResponse
   */
  async getNisNetworkRankingWithOptions(tmpReq: $_model.GetNisNetworkRankingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNisNetworkRankingResponse> {
    tmpReq.validate();
    let request = new $_model.GetNisNetworkRankingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "Filter", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filterShrink)) {
      query["Filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    if (!$dara.isNull(request.useCrossAccount)) {
      query["UseCrossAccount"] = request.useCrossAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNisNetworkRanking",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNisNetworkRankingResponse>(await this.callApi(params, req, runtime), new $_model.GetNisNetworkRankingResponse({}));
  }

  /**
   * Ranks and analyzes traffic flowing through different cloud network resources and sorts probing metrics for Alibaba Cloud performance observability by using sorting algorithms and data processing capabilities to help you quickly identify network bottlenecks, optimize resource allocation, and improve overall network efficiency.
   * 
   * @remarks
   * Supported analysis scenarios: 
   * - Internet performance observability dashboard scenario
   * - Cross-zone internal network performance observability dashboard scenario
   * - Cross-region internal network performance observability dashboard scenario
   * ## Internet performance observability dashboard scenario
   * **Note**
   * You do not need to specify a time. The latest probing results are queried.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region where the probing source is located. |
   * | ResourceType | string | Yes | Set the value to **InternetProbing**, which indicates querying the Internet performance observability rankings. |
   * | Direction | string | Yes | Set the value to **out**, which indicates that the probing direction is outbound traffic. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Valid values: - **Country**: the probed country. - **CountryIsp**: the probed country and ISP. - **Province**: the probed province. - **ProvinceIsp**: the probed province and ISP. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed round-trip time (RTT). |
   * | Filter | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Valid values:
   *  - **Country**: the probed country.
   *  - **Province**: the probed province. 
   * - **Isp**: the probed ISP. |
   * | \\-Value | string | No | The value of the filter condition. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | Country | string | The probed country. |
   * | Province | string | The probed province. |
   * | Isp | string | The probed ISP. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * ## Cross-zone internal network performance observability dashboard scenario
   * **Note**
   * The maximum query time span is 1 hour.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which indicates querying the cross-zone performance observability rankings. |
   * | Direction | string | Yes | Because the probing source or destination must be specified in the **Filter** parameter, the direction is already determined. Therefore, specifying **in** or **out** has no effect. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Set the value to **ZonePair**, which indicates aggregation and analysis by zone pair. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed RTT. |
   * | Filter | object[\\] | Yes | The filter conditions. |
   * | \\-Name | string | Yes | The filter condition. Valid values:
   *  - **SourceZone**: the source zone for probing.
   *  - **DestinationZone**: the destination zone for probing.
   *  **Note:** You must specify at least one of **SourceZone** and **DestinationZone**. |
   * | \\-Value | string | Yes | The value of the filter condition. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | SourceZone | string | The source zone for probing. |
   * | DestinationZone | string | The destination zone for probing. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * ## **Cross-region internal network performance observability dashboard scenario**
   * **Note**
   * The maximum query time span is 24 hours. If no time span is specified, the data of the last 1 hour is queried by default.
   * ### **Request parameters**
   * | **Name** | **Type** | **Required** | **Description** |
   * | --- | --- | --- | --- |
   * | RegionNo | string | Yes | The Alibaba Cloud region. |
   * | ResourceType | string | Yes | Set the value to **IntranetProbing**, which indicates querying the cross-region performance observability rankings. |
   * | Direction | string | Yes | The probing direction. Valid values: - **in**: probing with RegionNo as the destination. - **out**: probing with RegionNo as the source. |
   * | GroupBy | string | Yes | The dimension for metric ranking. Set the value to **RegionPair**, which indicates aggregation and analysis by region pair. |
   * | OrderBy | string | Yes | The metric to be ranked. Set the value to **rtt**, which indicates the probed RTT. |
   * | Filter | object[\\] | No | The filter conditions. |
   * | \\-Name | string | No | The filter condition. Set the value to **DestinationRegionNo**. When **Direction** is set to **out**, you can specify this parameter to indicate the destination region for probing. |
   * | \\-Value | string | No | The destination region. |
   * ### **Response parameters**
   * | **Name** | **Type** | **Description** |
   * | --- | --- | --- |
   * | RequestId | string | The request ID. |
   * | Data | array | The collection of cloud network metric ranking data. |
   * | RegionNo | string | The source region for probing. |
   * | DestinationRegionNo | string | The destination region for probing. |
   * | RTT | double | The probed RTT. Unit: ms. |
   * 
   * @param request - GetNisNetworkRankingRequest
   * @returns GetNisNetworkRankingResponse
   */
  async getNisNetworkRanking(request: $_model.GetNisNetworkRankingRequest): Promise<$_model.GetNisNetworkRankingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNisNetworkRankingWithOptions(request, runtime);
  }

  /**
   * Retrieves the metric trends of network traffic analysis.
   * 
   * @param tmpReq - GetNisTrafficMetricsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNisTrafficMetricsResponse
   */
  async getNisTrafficMetricsWithOptions(tmpReq: $_model.GetNisTrafficMetricsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNisTrafficMetricsResponse> {
    tmpReq.validate();
    let request = new $_model.GetNisTrafficMetricsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "Filter", "json");
    }

    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filterShrink)) {
      query["Filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.scanBy)) {
      query["ScanBy"] = request.scanBy;
    }

    if (!$dara.isNull(request.stepMinutes)) {
      query["StepMinutes"] = request.stepMinutes;
    }

    if (!$dara.isNull(request.storageInterval)) {
      query["StorageInterval"] = request.storageInterval;
    }

    if (!$dara.isNull(request.trafficAnalyzerId)) {
      query["TrafficAnalyzerId"] = request.trafficAnalyzerId;
    }

    if (!$dara.isNull(request.trafficScenario)) {
      query["TrafficScenario"] = request.trafficScenario;
    }

    if (!$dara.isNull(request.tupleDimension)) {
      query["TupleDimension"] = request.tupleDimension;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNisTrafficMetrics",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNisTrafficMetricsResponse>(await this.callApi(params, req, runtime), new $_model.GetNisTrafficMetricsResponse({}));
  }

  /**
   * Retrieves the metric trends of network traffic analysis.
   * 
   * @param request - GetNisTrafficMetricsRequest
   * @returns GetNisTrafficMetricsResponse
   */
  async getNisTrafficMetrics(request: $_model.GetNisTrafficMetricsRequest): Promise<$_model.GetNisTrafficMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNisTrafficMetricsWithOptions(request, runtime);
  }

  /**
   * Queries the ranking of cross-region traffic details. The query covers 1-tuple, 2-tuple, and 5-tuple granularities and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetTransitRouterFlowTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param tmpReq - GetTransitRouterFlowTopNRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTransitRouterFlowTopNResponse
   */
  async getTransitRouterFlowTopNWithOptions(tmpReq: $_model.GetTransitRouterFlowTopNRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTransitRouterFlowTopNResponse> {
    tmpReq.validate();
    let request = new $_model.GetTransitRouterFlowTopNShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.accountIds)) {
      request.accountIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.accountIds, "AccountIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountIdsShrink)) {
      query["AccountIds"] = request.accountIdsShrink;
    }

    if (!$dara.isNull(request.bandwithPackageId)) {
      query["BandwithPackageId"] = request.bandwithPackageId;
    }

    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.otherIp)) {
      query["OtherIp"] = request.otherIp;
    }

    if (!$dara.isNull(request.otherPort)) {
      query["OtherPort"] = request.otherPort;
    }

    if (!$dara.isNull(request.otherRegion)) {
      query["OtherRegion"] = request.otherRegion;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.thisIp)) {
      query["ThisIp"] = request.thisIp;
    }

    if (!$dara.isNull(request.thisPort)) {
      query["ThisPort"] = request.thisPort;
    }

    if (!$dara.isNull(request.thisRegion)) {
      query["ThisRegion"] = request.thisRegion;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    if (!$dara.isNull(request.useMultiAccount)) {
      query["UseMultiAccount"] = request.useMultiAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTransitRouterFlowTopN",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTransitRouterFlowTopNResponse>(await this.callApi(params, req, runtime), new $_model.GetTransitRouterFlowTopNResponse({}));
  }

  /**
   * Queries the ranking of cross-region traffic details. The query covers 1-tuple, 2-tuple, and 5-tuple granularities and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetTransitRouterFlowTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param request - GetTransitRouterFlowTopNRequest
   * @returns GetTransitRouterFlowTopNResponse
   */
  // Deprecated
  async getTransitRouterFlowTopN(request: $_model.GetTransitRouterFlowTopNRequest): Promise<$_model.GetTransitRouterFlowTopNResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTransitRouterFlowTopNWithOptions(request, runtime);
  }

  /**
   * Queries the ranking of hybrid cloud traffic details. The ranking covers 1-tuple, 2-tuple, and 5-tuple granularities and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetVbrFlowTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param tmpReq - GetVbrFlowTopNRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVbrFlowTopNResponse
   */
  async getVbrFlowTopNWithOptions(tmpReq: $_model.GetVbrFlowTopNRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVbrFlowTopNResponse> {
    tmpReq.validate();
    let request = new $_model.GetVbrFlowTopNShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.accountIds)) {
      request.accountIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.accountIds, "AccountIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountIdsShrink)) {
      query["AccountIds"] = request.accountIdsShrink;
    }

    if (!$dara.isNull(request.attachmentId)) {
      query["AttachmentId"] = request.attachmentId;
    }

    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.cenId)) {
      query["CenId"] = request.cenId;
    }

    if (!$dara.isNull(request.cloudIp)) {
      query["CloudIp"] = request.cloudIp;
    }

    if (!$dara.isNull(request.cloudPort)) {
      query["CloudPort"] = request.cloudPort;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.otherIp)) {
      query["OtherIp"] = request.otherIp;
    }

    if (!$dara.isNull(request.otherPort)) {
      query["OtherPort"] = request.otherPort;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    if (!$dara.isNull(request.useMultiAccount)) {
      query["UseMultiAccount"] = request.useMultiAccount;
    }

    if (!$dara.isNull(request.virtualBorderRouterId)) {
      query["VirtualBorderRouterId"] = request.virtualBorderRouterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVbrFlowTopN",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVbrFlowTopNResponse>(await this.callApi(params, req, runtime), new $_model.GetVbrFlowTopNResponse({}));
  }

  /**
   * Queries the ranking of hybrid cloud traffic details. The ranking covers 1-tuple, 2-tuple, and 5-tuple granularities and supports sorting by metrics such as traffic volume and packet count.
   * 
   * @deprecated OpenAPI GetVbrFlowTopN is deprecated, please use nis::2021-12-16::GetNisNetworkRanking instead.
   * 
   * @param request - GetVbrFlowTopNRequest
   * @returns GetVbrFlowTopNResponse
   */
  // Deprecated
  async getVbrFlowTopN(request: $_model.GetVbrFlowTopNRequest): Promise<$_model.GetVbrFlowTopNResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVbrFlowTopNWithOptions(request, runtime);
  }

  /**
   * Queries the list of product types for inspection objects.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNisInspectionResourceTypeResponse
   */
  async listNisInspectionResourceTypeWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.ListNisInspectionResourceTypeResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListNisInspectionResourceType",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNisInspectionResourceTypeResponse>(await this.callApi(params, req, runtime), new $_model.ListNisInspectionResourceTypeResponse({}));
  }

  /**
   * Queries the list of product types for inspection objects.
   * @returns ListNisInspectionResourceTypeResponse
   */
  async listNisInspectionResourceType(): Promise<$_model.ListNisInspectionResourceTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNisInspectionResourceTypeWithOptions(runtime);
  }

  /**
   * Queries inspection task reports.
   * 
   * @param request - ListNisInspectionTaskReportsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNisInspectionTaskReportsResponse
   */
  async listNisInspectionTaskReportsWithOptions(request: $_model.ListNisInspectionTaskReportsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNisInspectionTaskReportsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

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
      action: "ListNisInspectionTaskReports",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNisInspectionTaskReportsResponse>(await this.callApi(params, req, runtime), new $_model.ListNisInspectionTaskReportsResponse({}));
  }

  /**
   * Queries inspection task reports.
   * 
   * @param request - ListNisInspectionTaskReportsRequest
   * @returns ListNisInspectionTaskReportsResponse
   */
  async listNisInspectionTaskReports(request: $_model.ListNisInspectionTaskReportsRequest): Promise<$_model.ListNisInspectionTaskReportsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNisInspectionTaskReportsWithOptions(request, runtime);
  }

  /**
   * Lists network inspection tasks.
   * 
   * @param request - ListNisInspectionTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNisInspectionTasksResponse
   */
  async listNisInspectionTasksWithOptions(request: $_model.ListNisInspectionTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNisInspectionTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionName)) {
      query["InspectionName"] = request.inspectionName;
    }

    if (!$dara.isNull(request.inspectionProject)) {
      query["InspectionProject"] = request.inspectionProject;
    }

    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNisInspectionTasks",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNisInspectionTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListNisInspectionTasksResponse({}));
  }

  /**
   * Lists network inspection tasks.
   * 
   * @param request - ListNisInspectionTasksRequest
   * @returns ListNisInspectionTasksResponse
   */
  async listNisInspectionTasks(request: $_model.ListNisInspectionTasksRequest): Promise<$_model.ListNisInspectionTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNisInspectionTasksWithOptions(request, runtime);
  }

  /**
   * 查询数据源信息
   * 
   * @remarks
   * 调用本接口，查询当前账号下指定分析器或数据源的映射信息。
   * `TrafficAnalyzerId` 和 `DataSourceId` 至少填写一个。即使指定了 `MappingId` 或 `MappingName`，也需要满足这一条件。
   * 多个有效筛选条件按“且”的关系组合，ID、地域、类型及映射名称使用完整值匹配。可选筛选条件不使用时请省略，不要传入空字符串。
   * 按数据源 ID 查询时，如果该数据源没有映射，可能返回 `ResourceNotFound.DataSourceId`。查询某个分析器下是否存在映射，建议传入分析器 ID，并使用 `MappingId` 进一步筛选。
   * 首次查询不传 `NextToken`。如响应包含非空令牌，将其原样传入下一次请求并保持查询条件一致，一直查询到不再返回有效令牌。不要仅根据本页记录数量判断是否还有下一页。
   * 
   * @param request - ListNisTrafficAnalyzerDataMappingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNisTrafficAnalyzerDataMappingsResponse
   */
  async listNisTrafficAnalyzerDataMappingsWithOptions(request: $_model.ListNisTrafficAnalyzerDataMappingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNisTrafficAnalyzerDataMappingsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataSourceId)) {
      query["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.dataSourceRegionId)) {
      query["DataSourceRegionId"] = request.dataSourceRegionId;
    }

    if (!$dara.isNull(request.dataSourceType)) {
      query["DataSourceType"] = request.dataSourceType;
    }

    if (!$dara.isNull(request.mappingId)) {
      query["MappingId"] = request.mappingId;
    }

    if (!$dara.isNull(request.mappingName)) {
      query["MappingName"] = request.mappingName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.trafficAnalyzerId)) {
      query["TrafficAnalyzerId"] = request.trafficAnalyzerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNisTrafficAnalyzerDataMappings",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNisTrafficAnalyzerDataMappingsResponse>(await this.callApi(params, req, runtime), new $_model.ListNisTrafficAnalyzerDataMappingsResponse({}));
  }

  /**
   * 查询数据源信息
   * 
   * @remarks
   * 调用本接口，查询当前账号下指定分析器或数据源的映射信息。
   * `TrafficAnalyzerId` 和 `DataSourceId` 至少填写一个。即使指定了 `MappingId` 或 `MappingName`，也需要满足这一条件。
   * 多个有效筛选条件按“且”的关系组合，ID、地域、类型及映射名称使用完整值匹配。可选筛选条件不使用时请省略，不要传入空字符串。
   * 按数据源 ID 查询时，如果该数据源没有映射，可能返回 `ResourceNotFound.DataSourceId`。查询某个分析器下是否存在映射，建议传入分析器 ID，并使用 `MappingId` 进一步筛选。
   * 首次查询不传 `NextToken`。如响应包含非空令牌，将其原样传入下一次请求并保持查询条件一致，一直查询到不再返回有效令牌。不要仅根据本页记录数量判断是否还有下一页。
   * 
   * @param request - ListNisTrafficAnalyzerDataMappingsRequest
   * @returns ListNisTrafficAnalyzerDataMappingsResponse
   */
  async listNisTrafficAnalyzerDataMappings(request: $_model.ListNisTrafficAnalyzerDataMappingsRequest): Promise<$_model.ListNisTrafficAnalyzerDataMappingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNisTrafficAnalyzerDataMappingsWithOptions(request, runtime);
  }

  /**
   * Modifies the name of an existing data source mapping.
   * 
   * @remarks
   * Modifies the name of an existing data source mapping.
   * This operation does not change the analyzer, data source, or region associated with the mapping. If `MappingName` is omitted, is an empty string, or contains only whitespace characters, the original name remains unchanged. You cannot use these values to clear the name.
   * After the modification, you can call `ListNisTrafficAnalyzerDataMappings` and specify the analyzer ID and mapping ID to verify the new name.
   * 
   * @param request - ModifyNisTrafficAnalyzerDataMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNisTrafficAnalyzerDataMappingResponse
   */
  async modifyNisTrafficAnalyzerDataMappingWithOptions(request: $_model.ModifyNisTrafficAnalyzerDataMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNisTrafficAnalyzerDataMappingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mappingId)) {
      query["MappingId"] = request.mappingId;
    }

    if (!$dara.isNull(request.mappingName)) {
      query["MappingName"] = request.mappingName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNisTrafficAnalyzerDataMapping",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNisTrafficAnalyzerDataMappingResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNisTrafficAnalyzerDataMappingResponse({}));
  }

  /**
   * Modifies the name of an existing data source mapping.
   * 
   * @remarks
   * Modifies the name of an existing data source mapping.
   * This operation does not change the analyzer, data source, or region associated with the mapping. If `MappingName` is omitted, is an empty string, or contains only whitespace characters, the original name remains unchanged. You cannot use these values to clear the name.
   * After the modification, you can call `ListNisTrafficAnalyzerDataMappings` and specify the analyzer ID and mapping ID to verify the new name.
   * 
   * @param request - ModifyNisTrafficAnalyzerDataMappingRequest
   * @returns ModifyNisTrafficAnalyzerDataMappingResponse
   */
  async modifyNisTrafficAnalyzerDataMapping(request: $_model.ModifyNisTrafficAnalyzerDataMappingRequest): Promise<$_model.ModifyNisTrafficAnalyzerDataMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNisTrafficAnalyzerDataMappingWithOptions(request, runtime);
  }

  /**
   * 解绑数据源信息
   * 
   * @remarks
   * 调用本接口，移除数据源与流量分析器之间的映射。
   * 本接口操作对象为映射关系，不用于删除流量分析器或原始流日志资源。对于转发路由器流日志，解除关联还涉及数据源侧状态同步，接口成功不代表所有下游同步已即时完成。
   * 映射不存在或已被移除时，再次调用可能返回 `ResourceNotFound.MappingId`。如需确认映射是否已移除，可调用 `ListNisTrafficAnalyzerDataMappings`，传入原分析器 ID 和映射 ID，检查返回列表。
   * 执行前可设置 `DryRun=true` 预检查。收到 `DryRunOperation` 表示预检查通过，本次未移除映射；实际移除时设置 `DryRun=false`。
   * 
   * @param request - RemoveNisTrafficAnalyzerDataMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveNisTrafficAnalyzerDataMappingResponse
   */
  async removeNisTrafficAnalyzerDataMappingWithOptions(request: $_model.RemoveNisTrafficAnalyzerDataMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveNisTrafficAnalyzerDataMappingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.mappingId)) {
      query["MappingId"] = request.mappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveNisTrafficAnalyzerDataMapping",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveNisTrafficAnalyzerDataMappingResponse>(await this.callApi(params, req, runtime), new $_model.RemoveNisTrafficAnalyzerDataMappingResponse({}));
  }

  /**
   * 解绑数据源信息
   * 
   * @remarks
   * 调用本接口，移除数据源与流量分析器之间的映射。
   * 本接口操作对象为映射关系，不用于删除流量分析器或原始流日志资源。对于转发路由器流日志，解除关联还涉及数据源侧状态同步，接口成功不代表所有下游同步已即时完成。
   * 映射不存在或已被移除时，再次调用可能返回 `ResourceNotFound.MappingId`。如需确认映射是否已移除，可调用 `ListNisTrafficAnalyzerDataMappings`，传入原分析器 ID 和映射 ID，检查返回列表。
   * 执行前可设置 `DryRun=true` 预检查。收到 `DryRunOperation` 表示预检查通过，本次未移除映射；实际移除时设置 `DryRun=false`。
   * 
   * @param request - RemoveNisTrafficAnalyzerDataMappingRequest
   * @returns RemoveNisTrafficAnalyzerDataMappingResponse
   */
  async removeNisTrafficAnalyzerDataMapping(request: $_model.RemoveNisTrafficAnalyzerDataMappingRequest): Promise<$_model.RemoveNisTrafficAnalyzerDataMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeNisTrafficAnalyzerDataMappingWithOptions(request, runtime);
  }

  /**
   * Sends an A2A streaming message.
   * 
   * @param tmpReq - SendNapalStreamMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendNapalStreamMessageResponse
   */
  async *sendNapalStreamMessageWithSSE(tmpReq: $_model.SendNapalStreamMessageRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.SendNapalStreamMessageResponse, any, unknown> {
    tmpReq.validate();
    let request = new $_model.SendNapalStreamMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.configuration)) {
      request.configurationShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.configuration, "Configuration", "json");
    }

    if (!$dara.isNull(tmpReq.message)) {
      request.messageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.message, "Message", "json");
    }

    if (!$dara.isNull(tmpReq.metadata)) {
      request.metadataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.metadata, "Metadata", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.configurationShrink)) {
      body["Configuration"] = request.configurationShrink;
    }

    if (!$dara.isNull(request.messageShrink)) {
      body["Message"] = request.messageShrink;
    }

    if (!$dara.isNull(request.metadataShrink)) {
      body["Metadata"] = request.metadataShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendNapalStreamMessage",
      version: "2021-12-16",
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
        yield $dara.cast<$_model.SendNapalStreamMessageResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.SendNapalStreamMessageResponse({}));
      }

    }
  }

  /**
   * Sends an A2A streaming message.
   * 
   * @param tmpReq - SendNapalStreamMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendNapalStreamMessageResponse
   */
  async sendNapalStreamMessageWithOptions(tmpReq: $_model.SendNapalStreamMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendNapalStreamMessageResponse> {
    tmpReq.validate();
    let request = new $_model.SendNapalStreamMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.configuration)) {
      request.configurationShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.configuration, "Configuration", "json");
    }

    if (!$dara.isNull(tmpReq.message)) {
      request.messageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.message, "Message", "json");
    }

    if (!$dara.isNull(tmpReq.metadata)) {
      request.metadataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.metadata, "Metadata", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.configurationShrink)) {
      body["Configuration"] = request.configurationShrink;
    }

    if (!$dara.isNull(request.messageShrink)) {
      body["Message"] = request.messageShrink;
    }

    if (!$dara.isNull(request.metadataShrink)) {
      body["Metadata"] = request.metadataShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendNapalStreamMessage",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendNapalStreamMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendNapalStreamMessageResponse({}));
  }

  /**
   * Sends an A2A streaming message.
   * 
   * @param request - SendNapalStreamMessageRequest
   * @returns SendNapalStreamMessageResponse
   */
  async sendNapalStreamMessage(request: $_model.SendNapalStreamMessageRequest): Promise<$_model.SendNapalStreamMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendNapalStreamMessageWithOptions(request, runtime);
  }

  /**
   * Triggers an inspection task to generate an inspection report.
   * 
   * @param request - StartNisInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartNisInspectionTaskResponse
   */
  async startNisInspectionTaskWithOptions(request: $_model.StartNisInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartNisInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartNisInspectionTask",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartNisInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.StartNisInspectionTaskResponse({}));
  }

  /**
   * Triggers an inspection task to generate an inspection report.
   * 
   * @param request - StartNisInspectionTaskRequest
   * @returns StartNisInspectionTaskResponse
   */
  async startNisInspectionTask(request: $_model.StartNisInspectionTaskRequest): Promise<$_model.StartNisInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startNisInspectionTaskWithOptions(request, runtime);
  }

  /**
   * Triggers Network Intelligence Service (NIS) network traffic analysis to execute a traffic sorting node within a specified scope.
   * 
   * @remarks
   * [Make sure that you fully understand the billing methods and pricing of NIS Traffic Analyzer before you call this operation.](https://www.alibabacloud.com/help/en/nis/product-overview/billing-method-new-version)
   * Before you call this operation, you must create a traffic analyzer and add a data source.
   * [Create a traffic analyzer](https://www.alibabacloud.com/help/en/nis/user-guide/traffic-analyzer-management#39d1693bce6yp)
   * [Add a data source](https://www.alibabacloud.com/help/en/nis/user-guide/data-source-management#73845748bfstv)
   * Supported analysis scenarios: 
   * - All VPC network traffic analysis
   * - Internet VPC network traffic analysis
   * - All transit router network traffic analysis
   * - Internet Shared Bandwidth metric analysis
   * ## All VPC flow log analysis.
   * ### Request parameters
   * | Name              | Type     | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Example                                     | Valid values                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   * |-------------------|----------|------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string   | Yes   | The region where the resource is located.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | cn-shanghai                              | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | TrafficAnalyzerId | string   | Yes   | The network traffic analysis ID.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | nta-262****ca07f                         | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | TrafficScenario   | string   | Yes   | The supported analysis scenario:
   * ● All VPC flow log analysis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Fixed value: VpcFlowLogAll                    | VpcFlowLogAll                                                                                                                                                                                                                                                                                                                                                                                                                                         |
   * | Direction         | string   | Yes   | The network traffic direction based on Alibaba Cloud resources. ● In: inbound traffic to the elastic network interface (ENI).
   * ● Out: outbound traffic from the ENI.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | In                         |  - In 
   * - Out                                                                                                                                                                                                                                                                                                                                                                                                                                            |
   * | TupleDimension    | string   | Yes   | The aggregation dimension for traffic storage.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Tuple1                 | - Tuple1 
   * - Tuple2 
   * - Tuple5                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | GroupBy           | array    | No   | The dimensions for traffic aggregation and sorting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |  | -                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
   * |                   | string   | No   | Specifies the traffic aggregation dimension based on the TupleDimension field. Valid values:
   * When TupleDimension is set to Tuple1, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  CloudIp: the cloud IP address.
   * When TupleDimension is set to Tuple2, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path.
   * When TupleDimension is set to Tuple5, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path.
   *  SourcePort: the source port.
   *  DestinationPort: the destination port.
   *  Protocol: the network protocol. | ["VpcId"]                                | - VpcId
   * - VSwitchId
   * - CloudIp
   * - SourceIp
   * - DestinationIp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - TrafficPath
   * - Country
   * - Province
   * - City
   * - Isp
   * - Asn                                                                                                                                                                                                                                          |
   * | OrderBy           | string   | Yes   | Specifies the metric for sorting traffic based on the TrafficScenario field. Valid values:
   * When TrafficScenario is set to VpcFlowLogAll or VpcFlowLogInternet (VPC flow log scenario):
   * Bytes: the bandwidth.
   * Packets: the number of packets.
   * RoundTripTime: the TCP round-trip time (RTT).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Bytes                                    | - Bytes
   * - Packets
   * - RoundTripTime                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Filter            | array    | No   | Specifies the conditional filters for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * |                   | object   | No   | The key-value-operator object that specifies the conditional filters for traffic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | key               | string   | No   | The conditional label key for filtering. Valid values:
   * When TupleDimension is set to a 1-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  CloudIp: the cloud IP address. (Multiple values are supported.)
   * When TupleDimension is set to a 2-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  SourceIp: the source IP address. (Multiple values are supported.)
   *  DestinationIp: the destination IP address. (Multiple values are supported.)
   *  TrafficPath: the traffic path. (Multiple values are supported.)
   * When TupleDimension is set to a 5-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path. (Multiple values are supported.)
   *  SourcePort: the source port. (Multiple values are supported.)
   *  DestinationPort: the destination port. (Multiple values are supported.)
   *  Protocol: the network protocol. (Multiple values are supported.)
   * In VPC scenarios, you can also filter by traffic metrics:
   *  MinBytes: the minimum traffic volume for sorting, in bytes. (Only one value is supported.)
   *  MaxBytes: the maximum traffic volume for sorting, in bytes. (Only one value is supported.)
   *  MinRoundTripTime: the minimum RTT for sorting, in milliseconds. (Only one value is supported.)
   *  MaxRoundTripTime: the maximum RTT for sorting, in milliseconds. (Only one value is supported.)
   *  MinPackages: the minimum number of packets for sorting. (Only one value is supported.)
   *  MaxPackages: the maximum number of packets for sorting. (Only one value is supported.) | FlowAction                               | - FlowAction
   * - VpcId
   * - VSwitchId
   * - NetworkInterfaceId
   * - CloudIp
   * - DestinationIp
   * - SourceIp
   * - EcsId
   * - TrafficPath
   * - SourcePort
   * - DestinationPort
   * - Protocol
   * - MinBytes
   * - MaxBytes
   * - MinRoundTripTime
   * - MaxRoundTripTime
   * - MinPackages
   * - MaxPackages                                                                                                                |
   * | value             | array    | No   | The values of the conditional filter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * |                   | string   | No   | The conditional filter value corresponding to the key type.
   * When the key is FlowAction, valid values are:
   *  ACCEPT (default value: Accept): the traffic allowed by security groups and network ACLs.
   *  REJECT: traffic that security groups and network ACLs deny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Accept                                   | When the key is FlowAction: ACCEPT or REJECT.                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | Operator          | string   | No   | The operator used for character string matching on the specified value based on the key type. Default value: in. Valid values:
   * in: equal to.
   * not in: not equal to.
   * like: contains.
   * The support for the like operator depends on the TupleDimension and TrafficScenario fields:
   * When TrafficScenario is set to VpcFlowLogAll or VpcFlowLogInternet (VPC flow log scenario):
   * The like operator is supported when the key is set to one of the following fields:
   *  CloudIp
   *  SourceIp
   *  DestinationIp
   * For other fields, only the in and not in operators are supported.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | in                                       | - not in
   * - in
   * - like                                                                                                                                                                                                                                                                                                                                                                                                                                   |
   * | BeginTime         | long     | Yes   | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | EndTime           | long     | Yes   | The millisecond timestamp of the end time of the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Sort              | string   | No   | The sorting method for traffic analysis. Valid values:
   * ● ASC: sorts in ascending order.
   * ● DESC: sorts in descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                                                                                                                                                           |
   * | TopN              | integer  | No   | The number of entries to return for the traffic sorting query.
   * You can specify a custom number. If you do not specify this parameter, all traffic data is sorted and analyzed based on the specified conditions within the performance limits of network traffic analysis data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 10                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Language          | string   | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                                                                                                                                                                        |
   * | NextToken         | string   | No   | The token used to start the next query. Leave this parameter empty for the first query or when no subsequent query is required. For subsequent queries, set this parameter to the NextToken value returned by the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | MaxResults        | integer  | No   | The number of entries per page. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 20                                       |                                                                                                                                                                                                                                                                                                                                                                                                                                         |
   * | StorageInterval   | integer  | No   | The precision of the storage bucket.
   * The storage bucket precision is used to query data for a specified storage aggregation period. It supports high precision (such as 1 minute) or long periods (such as 1 day). The specific precision is determined by network traffic analysis sampling interval for high-precision traffic statistics or long-period traffic statistics when you create or edit a traffic analyzer.
   * - The storage precision supported by the tuples of the traffic analyzer includes:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision can be used for two typical purposes:
   *   - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *   - Long-period traffic statistics: such as 1440-minute (1-day) aggregation.
   * - Specify a value for this parameter in a query to specify the storage aggregation period. Examples:
   *   - Set to `10`: queries short-period data aggregated at a 10-minute granularity.
   *   - Set to `1440`: queries long-period data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                                                                                                                                                                   |
   * ### Response parameters
   * | Parameter           | Type   | Description                                                                                       | Example                    | Valid values |
   * |---------------------|--------|--------------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse <ArrayList>                                                                    |                           | -      |
   * | RequestId           | string | The request ID.                                                                                   | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941 | -      |
   * | NisTrafficRankingId | string | The ID of the result for the current traffic sorting analysis. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result.    | task-6462a7b4c4a54b****   | -      |
   * ## Internet VPC flow log analysis.
   * ### Request parameters
   * | Name | Type | Required | Description | Example | Valid values |
   * |---|---|---|---|---|---|
   * | RegionNo | string | Yes | The region where the resource is located. | cn-shanghai | - |
   * | TrafficAnalyzerId | string | Yes | The network traffic analysis ID. | nta-262****ca07f | - |
   * | TrafficScenario | string | Yes | The supported analysis scenario:
   * ● VPC flow log analysis for the Internet | Fixed value: VpcFlowLogInternet | VpcFlowLogInternet |
   * | Direction | string | Yes | The traffic direction based on Alibaba Cloud resources.
   * ● In: inbound traffic to the ENI.
   * ● Out: outbound traffic from the ENI. | In | - In
   * - Out |
   * | TupleDimension | string | Yes | The aggregation dimension for traffic storage. | Tuple1 | - Tuple1
   * - Tuple2
   * - Tuple5 |
   * | GroupBy | array | No | The traffic dimensions used for aggregation and sorting. | | - |
   * | | string | No | The aggregation dimensions for traffic. The valid values vary based on the TupleDimension parameter:
   * ● If TupleDimension is set to Tuple1, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ CloudIp: the cloud IP address.
   * ● If TupleDimension is set to Tuple2, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ SourceIp: the source IP address.
   *  ■ DestinationIp: the destination IP address.
   *  ■ TrafficPath: the traffic path.
   *  ■ `Country`: the country of the client.
   *  ■ `Province`: the province of the client.
   *  ■ `City`: the city of the client.
   *  ■ `Isp`: the ISP.
   *  ■ `Asn`: the autonomous system number.
   * ● If TupleDimension is set to Tuple5, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ SourceIp: the source IP address.
   *  ■ DestinationIp: the destination IP address.
   *  ■ TrafficPath: the traffic path.
   *  ■ SourcePort: the source port.
   *  ■ DestinationPort: the destination port.
   *  ■ Protocol: the network protocol.
   *  ■ Country: the country of the client.
   *  ■ Province: the province of the client.
   *  ■ City: the city of the client.
   *  ■ Isp: the ISP.
   *  ■ Asn: the autonomous system number. | ["VpcId"] | - VpcId
   * - VSwitchId
   * - CloudIp
   * - SourceIp
   * - DestinationIp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - TrafficPath
   * - Country
   * - Province
   * - City
   * - Isp
   * - Asn |
   * | OrderBy | string | Yes | The metric used to rank traffic. Valid values: Bytes, Packets, and RoundTripTime. | Bytes | - Bytes
   * - Packets
   * - RoundTripTime |
   * | Filter            | array   | No   | The filters for focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |                                          | -                                                                                                                                                                                                                                                                                                                |
   * |                   | object  | No   | The Key-Value-Operator object that specifies the filtering criteria for traffic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |                                          | -                                                                                                                                                                                                                                                                                                                |
   * | key               | string  | No   | The condition label key for filtering. Valid values:
   * - When `TupleDimension` is 1-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `CloudIp`: the cloud IP address. Multiple values are supported.
   * - When `TupleDimension` is 2-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `SourceIp`: the source IP address. Multiple values are supported.
   *  - `DestinationIp`: the destination IP address. Multiple values are supported.
   *  - `TrafficPath`: the traffic path. Multiple values are supported.
   *  - `ClientCountry`: filters network traffic analysis scope by country. Multiple values are supported.
   *  - `ClientCity`: filters network traffic analysis scope by city. Multiple values are supported.
   *  - `ClientAsn`: filters network traffic analysis scope by ASN. Multiple values are supported.
   *  - `ClientIsp`: filters network traffic analysis scope by client ISP. Multiple values are supported.
   * - When `TupleDimension` is 5-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `SourceIp`: the source IP address.
   *  - `DestinationIp`: the destination IP address.
   *  - `TrafficPath`: the traffic path. Multiple values are supported.
   *  - `SourcePort`: the source port. Multiple values are supported.
   *  - `DestinationPort`: the destination port. Multiple values are supported.
   *  - `Protocol`: the network protocol. Multiple values are supported.
   *  - `ClientCountry`: filters network traffic analysis scope by country. Multiple values are supported.
   *  - `ClientCity`: filters network traffic analysis scope by city. Multiple values are supported.
   *  - `ClientAsn`: filters network traffic analysis scope by ASN. Multiple values are supported.
   *  - `ClientIsp`: filters network traffic analysis scope by client ISP. Multiple values are supported.
   * - In VPC scenarios, you can also filter by traffic metrics:
   *  - `MinBytes`: the minimum traffic volume for sorting, in bytes. Does not support multiple values.
   *  - `MaxBytes`: the maximum traffic volume for sorting, in bytes. Does not support multiple values.
   *  - `MinRoundTripTime`: the minimum RTT for sorting, in milliseconds. Does not support multiple values.
   *  - `MaxRoundTripTime`: the maximum RTT for sorting, in milliseconds. Does not support multiple values.
   *  - `MinPackages`: the minimum number of packets for sorting. Does not support multiple values.
   *  - `MaxPackages`: the maximum number of packets for sorting. Does not support multiple values. | FlowAction                               | - FlowAction
   * - VpcId
   * - VSwitchId
   * - NetworkInterfaceId
   * - CloudIp
   * - DestinationIp
   * - SourceIp
   * - EcsId
   * - TrafficPath
   * - ClientCountry
   * - ClientCity
   * - ClientAsn
   * - ClientIsp
   * - SourcePort
   * - DestinationPort
   * - Protocol
   * - MinBytes
   * - MaxBytes
   * - MinRoundTripTime
   * - MaxRoundTripTime
   * - MinPackages
   * - MaxPackages |
   * | value             | array   | No   | The values of the filter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                          | -                                                                                                                                                                                                                                                                                                                |
   * |                   | string  | No   | The filter value corresponding to the filter key type.
   *  - When the key is `FlowAction`, valid values are:
   *  - `ACCEPT` (default value is `Accept`): traffic allowed by security groups and network ACLs.
   *  - `REJECT`: traffic that security groups and network ACLs deny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Accept                                   | -                                                                                                                                                                                                                                                                                                                |
   * | Operator          | string  | No   | The operator used for character string matching on the specified value based on the key type. Valid values (default value: in):
   * ● in: equal to.
   * ● not in: not equal to.
   * ● like: contains.
   * ● The `like` operator is supported only when the key is one of the following fields:
   *  ○ CloudIp
   *  ○ SourceIp
   *  ○ DestinationIp
   * Other fields support only the `in` and `not in` operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | in                                       | -  not in  
   *   - in 
   *  - like                                                                                                                                                                                                                                                                                                     |
   * | BeginTime         | long    | Yes  | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                |
   * | EndTime           | long    | Yes  | The end time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                |
   * | Sort              | string  | No   | The sorting method for network traffic analysis. Valid values:
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                   |
   * | TopN              | integer | No   | The number of entries to return for the traffic sorting query. You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of the network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 10                                       | -                                                                                                                                                                                                                                                                                                                |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                               |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned from the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                |
   * | MaxResults        | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 20                                       | -                                                                                                                                                                                                                                                                                                                |
   * | StorageInterval   | integer | No   | The storage bucket precision property.
   * The storage bucket precision is used to query the specified storage aggregation epoch. It supports high precision (such as 1 minute) or long epochs (such as 1 day). The specific precision is determined by the traffic analysis sampling interval for high-precision traffic statistics or long-epoch traffic statistics when you create or edit a network traffic analysis analyzer.
   * - The storage precisions supported by the tuples of the network traffic analysis analyzer are:
   *  - `1`: 1 minute.
   *  - `10`: 10 minutes.
   *  - `60`: 60 minutes (1 hour).
   *  - `1440`: 1440 minutes (1 day).
   * - The storage bucket precision can be used for two typical purposes:
   *  - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *  - Long-epoch traffic statistics: such as 1440-minute (1-day) aggregation.
   * - You can specify a value for this parameter during a query to specify the storage aggregation epoch to query. Examples:
   *  - Set the value to `10` to query short-epoch data aggregated at a 10-minute granularity.
   *  - Set the value to `1440` to query long-epoch data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                       |
   * ### Response elements
   * | Name                | Type   | Description                                                                                   | Example                    | Enum values |
   * |---------------------|--------|-----------------------------------------------------------------------------------------------|----------------------------|-------------|
   * |                     | object | RpcResponse<ArrayList>                                                                        |                            | -           |
   * | RequestId           | string | The request ID.                                                                               |                            | -           |
   * | NisTrafficRankingId | string | The ID of the result for the current traffic ranking analysis. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -           |
   * ## All TR flow log analysis - cross-region TR.
   * ### Request parameters
   * | Name              | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Example                                     | Enum values                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
   * |-------------------|---------|----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string  | Yes      | The region where the resource resides.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | cn-shanghai                                 | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | TrafficAnalyzerId | string  | Yes      | The ID of the network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | nta-262****ca07f                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | TrafficScenario   | string  | Yes      | The supported analysis scenario:
   * ● All TR flow log analysis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Fixed value: TRFlowLog                      | TRFlowLog                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Direction         | string  | Yes      | The traffic direction based on Alibaba Cloud resources. Valid values:
   * ● In: inbound traffic to the transit router (TR).
   * ● Out: outbound traffic from the TR.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | In                                          | - In 
   * - Out                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   * | TupleDimension    | string  | No       | The aggregation dimension for traffic storage.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Tuple2                                      | - Tuple2 
   * - Tuple5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
   * | GroupBy           | array   | No   | Specifies the traffic dimensions for aggregation and sorting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | string  | No   | (In the forwarding router (TR) flow log scenario with adaptive tuples, `TupleDimension` is not required.) Valid values:
   * - `TransitRouterAttachmentId`: the ID of the network instance connection. This parameter is required.
   *   - `TransitRouterId`: the ID of the forwarding router instance.
   *   - `SourceIp`: the source IP address.
   *   - `DestinationIp`: the destination IP address.
   *   - `Dscp`: the Differentiated Services Code Point (DSCP).
   *   - `Protocol`: the network protocol.
   *   - `SourcePort`: the source port.
   *   - `DestinationPort`: the destination port.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ["TransitRouterAttachmentId"]            |  - TransitRouterAttachmentId
   *   - TransitRouterId
   *   - SourceIp
   *   - DestinationIp
   *   - Dscp
   *   - Protocol
   *   - SourcePort
   *   - DestinationPort                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
   * | OrderBy           | string  | Yes   | Specifies the metric used to rank traffic. Valid values: 
   *  - `Bytes`: bandwidth.
   *   - `Packets`: number of packets.
   *   - `PacketsLostNoRoute`: packet loss due to no route.
   *   - `PacketsLostBlackhole`: packet loss due to blackhole route.
   *   - `PacketsLostTTLExpired`: packet loss due to TTL timeout.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bytes                                    | - Bytes
   * - Packets
   * - PacketsLostNoRoute
   * - PacketsLostBlackhole
   * - PacketsLostTTLExpired                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Filter            | array   | No   | Specifies the filter conditions for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | object  | No   | Specifies the filter conditions for traffic as a Key-Value-Operator object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | key               | string  | No   | The conditional label key used for filtering. Valid values:
   * - When querying 2-tuples or when adaptive tuples resolve to 2-tuples, the following keys are supported:
   *     - `TransitRouterAttachmentId`: the ID of the network instance connection. This parameter is required. Multiple values are not supported.
   *     - `TransitRouterPairAttachmentId`: the ID of the peer forwarding router connection. Multiple values are supported.
   *     - `TransitRouterId`: the ID of the forwarding router instance. Multiple values are supported.
   *     - `SourceIp`: the source IP address. If Operator is set to like, multiple values are not supported. If Operator is not set to like, multiple values are supported.
   *     - `DestinationIp`: the destination IP address. If Operator is set to like, multiple values are not supported. If Operator is not set to like, multiple values are supported.
   *     - `Dscp`: the Differentiated Services Code Point (DSCP). Multiple values are supported.
   *   - When querying 5-tuples or when adaptive tuples resolve to 5-tuples, the following keys are supported in addition to the 2-tuple keys:
   *     - `Protocol`: the network protocol. Multiple values are supported.
   *     - `SourcePort`: the source port. Multiple values are supported.
   *     - `DestinationPort`: the destination port. Multiple values are supported.
   *  - In the forwarding router scenario, you can also filter by traffic metrics:
   *     - `MinBytes`: the minimum traffic volume for sorting, in bytes. Multiple values are not supported.
   *     - `MaxBytes`: the maximum traffic volume for sorting, in bytes. Multiple values are not supported.
   *     - `MinPackages`: the minimum number of packets for sorting. Multiple values are not supported.
   *     - `MaxPackages`: the maximum number of packets for sorting. Multiple values are not supported.
   *     - `MinPacketsLostNoRoute`: minimum packet loss due to no route. Multiple values are not supported.
   *     - `MinPacketsLostBlackhole`: minimum packet loss due to blackhole route. Multiple values are not supported.
   *     - `MinPacketsLostTTLExpired`: minimum packet loss due to TTL timeout. Multiple values are not supported.
   *     - `MaxPacketsLostNoRoute`: maximum packet loss due to no route. Multiple values are not supported.
   *     - `MaxPacketsLostBlackhole`: maximum packet loss due to blackhole route. Multiple values are not supported.
   *     - `MaxPacketsLostTTLExpired`: maximum packet loss due to TTL timeout. Multiple values are not supported. | TransitRouterAttachmentId                | - TransitRouterAttachmentId
   * - TransitRouterPairAttachmentId
   * - TransitRouterId
   * - SourceIp
   * - DestinationIp
   * - Dscp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - MinBytes
   * - MaxBytes
   * - MinPackages
   * - MaxPackages
   * - MinPacketsLostBlackhole
   * - MaxPacketsLostBlackhole
   * - MinPacketsLostNoRoute
   * - MaxPacketsLostNoRoute
   * - MinPacketsLostTTLExpired
   * - MaxPacketsLostTTLExpired |
   * | value             | array   | No   | The conditional value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | string  | No   | The filter value corresponding to the filter key.
   * If the key is set to TransitRouterAttachmentId, this parameter is required, and the corresponding value is also required.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | tr-attach-dsvbe32hr***                   | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Operator          | string  | No   | Specifies the operator used for character string matching on the specified value based on the key type. Some keys support operators. Valid values (default value: in):
   * ● in: equal to
   * ● not in: not equal to
   * ● like: contains
   * ● The like operator is supported only when the key is one of the following fields:
   *   ○ SourceIp
   *   ○ DestinationIp
   * Other fields support only the in and not in operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | in                                       | - not in
   * - in
   * - like                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
   * | BeginTime         | long    | Yes   | The millisecond UNIX timestamp of the start time for the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | EndTime           | long    | Yes   | The millisecond UNIX timestamp of the end time for the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Sort              | string  | No   | Specifies the sorting order for network traffic analysis.
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
   * | TopN              | integer | No   | Specifies the number of entries to return for the traffic sorting query.
   * You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of the network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 10                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned in the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | MaxResults        | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 20                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | StorageInterval   | integer | No   | The storage bucket precision property.
   * The storage bucket precision is used to query data aggregated over a specified storage epoch. Two precision levels are supported: high precision (for example, 1 minute) and long epoch (for example, 1 day). The specific precision is determined by the network traffic analysis sampling interval configured for high-precision or long-epoch traffic statistics when you create or edit a traffic analyzer.
   * - The storage precisions supported by the tuples of a traffic analyzer are:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision is active for two typical purposes:
   *   - High-precision traffic statistics: aggregation over 1 minute, 10 minutes, or 60 minutes.
   *   - Long-epoch traffic statistics: aggregation over 1440 minutes (1 day).
   * - You can specify a value for this parameter in a query to define the storage aggregation epoch. Examples:
   *   - Set the value to `10` to query short-epoch data aggregated at a 10-minute granularity.
   *   - Set the value to `1440` to query long-epoch data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
   * ### Response parameters
   * | Name                | Type   | Description                                                                                   | Example                    | Valid values |
   * |---------------------|--------|----------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse<ArrayList>                                                                |                           | -      |
   * | RequestId           | string | The request ID.                                                                              |                           | -      |
   * | NisTrafficRankingId | string | The ID of the traffic sorting analysis result. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -      |
   * ## Internet Shared Bandwidth metric analysis.
   * ### Request parameters
   * | Name              | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Example                                     | Valid values                                                                                                                                                                  |
   * |-------------------|---------|------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string  | Yes   | The region where the resource is located.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | cn-shanghai                              | -                                                                                                                                                                       |
   * | TrafficAnalyzerId | string  | Yes   | The ID of the traffic analyzer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | nta-262****ca07f                         | -                                                                                                                                                                       |
   * | TrafficScenario   | string  | Yes   | The supported analysis scenarios:
   * ● Shared bandwidth metric analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Fixed value: CbwpMetric                       | CbwpMetric                                                                                                                                                              |
   * | Direction         | string  | Yes   | The traffic direction based on Alibaba Cloud resources.
   * ● In: inbound traffic to the EIP.
   * ● Out: outbound traffic from the EIP.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | In                                       | -In 
   * -Out                                                                                                                                                            |
   * | TupleDimension    | string  | No   | The traffic storage aggregation dimension.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tuple1                                   | -Tuple1                                                                                                                                                                 |
   * | GroupBy           | array   | No   | Supports aggregation and sorting based on multiple specified traffic dimensions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                          | -                                                                                                                                                                       |
   * |                   | string  | No   | In the CBWP metric analysis scenario (where `TupleDimension` is not required), the following dimensions are supported:
   *   - `PublicIpAddress`: the public IP address of the attached EIP.
   *   - `BindingResourceType`: the type of the instance resource attached to the EIP.
   *   - `BindingResourceId`: the ID of the instance resource attached to the EIP.
   *   - `CbwpId`: the ID of the Internet Shared Bandwidth instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ["BindingResourceId"]                    | - BindingResourceId
   * - BindingResourceType
   * - CbwpId
   * - PublicIpAddress                                                                                           |
   * | OrderBy           | string  | Yes   | Supports ranking traffic by the following metrics: 
   *  - `Bytes`: bandwidth
   *   - `Packets`: number of packets                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bytes                                    | - Bytes
   * - Packets                                                                                                                                                    |
   * | Filter            | array   | No   | Specifies further filtering conditions for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |                                          | -                                                                                                                                                                       |
   * |                   | object  | No   | The filtering conditions for traffic, which is a Key-Value-Operator object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                          | -                                                                                                                                                                       |
   * | key               | string  | No   | The supported condition label keys for filtering are as follows:
   *   - Filter by condition. Supported keys:
   *     - `PublicIpAddress`: the public IP address of the attached EIP. If Operator is set to like, you can specify only one value. If Operator is not set to like, you can specify multiple values.
   *     - `BindingResourceType`: the type of the instance resource attached to the EIP. You can specify multiple values.
   *     - `BindingResourceId`: the ID of the instance resource attached to the EIP. You can specify multiple values.
   *     - `CbwpId`: the ID of the Internet Shared Bandwidth instance. This key is required. You can specify only one value.
   *     - `InstanceId`: the ID of the EIP attached to the Internet Shared Bandwidth instance. You can specify multiple values.
   *   - In the CBWP scenario, you can also filter by traffic metrics:
   *     - `MinBytes`: the minimum traffic volume for sorting, in bytes. You can specify only one value.
   *     - `MaxBytes`: the maximum traffic volume for sorting, in bytes. You can specify only one value.
   *     - `MinPackages`: the minimum number of packets for sorting. You can specify only one value.
   *     - `MaxPackages`: the maximum number of packets for sorting. You can specify only one value. | CbwpId                                   | - PublicIpAddress
   * - InstanceId
   * - BindingResourceType
   * - BindingResourceId
   * - CbwpId
   * - MinBytes
   * - MaxBytes
   * - MinPackages
   * - MaxPackages             |
   * | value             | array   | No   | The values of the filter condition.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                          | -                                                                                                                                                                       |
   * |                   | string  | No   | The filter value that corresponds to the filter key.
   *  This parameter is required when the key is `CbwpId`. In this case, the value is also required and specifies the ID of a specific Internet Shared Bandwidth instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | cbwp-advb35j2jn3***                      | -                                                                                                                                                                       |
   * | Operator          | string  | No   | The operator used for string matching on the specified value based on the key type. Some keys support specific operators. Default value: in.
   * ● in: equal to
   * ● not in: not equal to
   * ● like: contains
   * ● The `like` operator is supported only when the key is one of the following fields:
   *     - `PublicIpAddress`
   * Other fields support only the `in` and `not in` operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | in                                       | - not in
   * - in
   * - like                                                                                                                                              |
   * | BeginTime         | long    | Yes  | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 1638239092000                            | -                                                                                                                                                                       |
   * | EndTime           | long    | Yes  | The end time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 1684373700099                            | -                                                                                                                                                                       |
   * | Sort              | string  | No   | The sorting order for traffic analysis.
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Desc                                     | - Desc
   * - Asc                                                                                                                                                         |
   * | TopN              | integer | No   | The number of entries to return for the traffic sorting query.
   * You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 10                                       | -                                                                                                                                                                       |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                      |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned by the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                       |
   * | MaxResults        | integer | No   | The number of entries per page. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 20                                       | -                                                                                                                                                                       |
   * | StorageInterval   | integer | No   | The storage bucket precision.
   * The storage bucket precision is used to query data within a specified storage aggregation period. Two precision levels are supported: high precision (for example, 1 minute) and long period (for example, 1 day). The specific precision is determined by network traffic analysis sampling interval configured for high-precision or long-period traffic statistics when you create or modify a traffic analyzer.
   * - The supported storage precisions for the tuples of a traffic analyzer are:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision is typically used in the following two scenarios:
   *   - High-precision traffic statistics: aggregation by 1 minute, 10 minutes, or 60 minutes.
   *   - Long-period traffic statistics: aggregation by 1440 minutes (1 day).
   * - You can specify a value for this parameter in a query to define the storage aggregation period. Examples:
   *   - Set the value to `10` to query short-period data aggregated by 10 minutes.
   *   - Set the value to `1440` to query long-period data aggregated by 1 day. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                        |
   * ### Response parameters
   * | Name                | Type   | Description                                                                            | Example                   | Valid values |
   * |---------------------|--------|----------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse<ArrayList>                                                                |                           | -      |
   * | RequestId           | string | The request ID.                                                                       |                           | -      |
   * | NisTrafficRankingId | string | The ID of the traffic ranking analysis result. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -      |
   * 
   * @param tmpReq - StartNisTrafficRankingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartNisTrafficRankingResponse
   */
  async startNisTrafficRankingWithOptions(tmpReq: $_model.StartNisTrafficRankingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartNisTrafficRankingResponse> {
    tmpReq.validate();
    let request = new $_model.StartNisTrafficRankingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "Filter", "json");
    }

    if (!$dara.isNull(tmpReq.groupBy)) {
      request.groupByShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.groupBy, "GroupBy", "json");
    }

    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filterShrink)) {
      query["Filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.groupByShrink)) {
      query["GroupBy"] = request.groupByShrink;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.regionNo)) {
      query["RegionNo"] = request.regionNo;
    }

    if (!$dara.isNull(request.sort)) {
      query["Sort"] = request.sort;
    }

    if (!$dara.isNull(request.storageInterval)) {
      query["StorageInterval"] = request.storageInterval;
    }

    if (!$dara.isNull(request.topN)) {
      query["TopN"] = request.topN;
    }

    if (!$dara.isNull(request.trafficAnalyzerId)) {
      query["TrafficAnalyzerId"] = request.trafficAnalyzerId;
    }

    if (!$dara.isNull(request.trafficScenario)) {
      query["TrafficScenario"] = request.trafficScenario;
    }

    if (!$dara.isNull(request.tupleDimension)) {
      query["TupleDimension"] = request.tupleDimension;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartNisTrafficRanking",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartNisTrafficRankingResponse>(await this.callApi(params, req, runtime), new $_model.StartNisTrafficRankingResponse({}));
  }

  /**
   * Triggers Network Intelligence Service (NIS) network traffic analysis to execute a traffic sorting node within a specified scope.
   * 
   * @remarks
   * [Make sure that you fully understand the billing methods and pricing of NIS Traffic Analyzer before you call this operation.](https://www.alibabacloud.com/help/en/nis/product-overview/billing-method-new-version)
   * Before you call this operation, you must create a traffic analyzer and add a data source.
   * [Create a traffic analyzer](https://www.alibabacloud.com/help/en/nis/user-guide/traffic-analyzer-management#39d1693bce6yp)
   * [Add a data source](https://www.alibabacloud.com/help/en/nis/user-guide/data-source-management#73845748bfstv)
   * Supported analysis scenarios: 
   * - All VPC network traffic analysis
   * - Internet VPC network traffic analysis
   * - All transit router network traffic analysis
   * - Internet Shared Bandwidth metric analysis
   * ## All VPC flow log analysis.
   * ### Request parameters
   * | Name              | Type     | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Example                                     | Valid values                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   * |-------------------|----------|------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string   | Yes   | The region where the resource is located.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | cn-shanghai                              | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | TrafficAnalyzerId | string   | Yes   | The network traffic analysis ID.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | nta-262****ca07f                         | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | TrafficScenario   | string   | Yes   | The supported analysis scenario:
   * ● All VPC flow log analysis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Fixed value: VpcFlowLogAll                    | VpcFlowLogAll                                                                                                                                                                                                                                                                                                                                                                                                                                         |
   * | Direction         | string   | Yes   | The network traffic direction based on Alibaba Cloud resources. ● In: inbound traffic to the elastic network interface (ENI).
   * ● Out: outbound traffic from the ENI.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | In                         |  - In 
   * - Out                                                                                                                                                                                                                                                                                                                                                                                                                                            |
   * | TupleDimension    | string   | Yes   | The aggregation dimension for traffic storage.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Tuple1                 | - Tuple1 
   * - Tuple2 
   * - Tuple5                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | GroupBy           | array    | No   | The dimensions for traffic aggregation and sorting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |  | -                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
   * |                   | string   | No   | Specifies the traffic aggregation dimension based on the TupleDimension field. Valid values:
   * When TupleDimension is set to Tuple1, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  CloudIp: the cloud IP address.
   * When TupleDimension is set to Tuple2, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path.
   * When TupleDimension is set to Tuple5, the following values are supported:
   *  VpcId: the VPC ID.
   *  VSwitchId: the vSwitch (branch) ID.
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID.
   *  EcsId: the cloud server ECS ID.
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path.
   *  SourcePort: the source port.
   *  DestinationPort: the destination port.
   *  Protocol: the network protocol. | ["VpcId"]                                | - VpcId
   * - VSwitchId
   * - CloudIp
   * - SourceIp
   * - DestinationIp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - TrafficPath
   * - Country
   * - Province
   * - City
   * - Isp
   * - Asn                                                                                                                                                                                                                                          |
   * | OrderBy           | string   | Yes   | Specifies the metric for sorting traffic based on the TrafficScenario field. Valid values:
   * When TrafficScenario is set to VpcFlowLogAll or VpcFlowLogInternet (VPC flow log scenario):
   * Bytes: the bandwidth.
   * Packets: the number of packets.
   * RoundTripTime: the TCP round-trip time (RTT).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Bytes                                    | - Bytes
   * - Packets
   * - RoundTripTime                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Filter            | array    | No   | Specifies the conditional filters for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * |                   | object   | No   | The key-value-operator object that specifies the conditional filters for traffic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | key               | string   | No   | The conditional label key for filtering. Valid values:
   * When TupleDimension is set to a 1-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  CloudIp: the cloud IP address. (Multiple values are supported.)
   * When TupleDimension is set to a 2-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  SourceIp: the source IP address. (Multiple values are supported.)
   *  DestinationIp: the destination IP address. (Multiple values are supported.)
   *  TrafficPath: the traffic path. (Multiple values are supported.)
   * When TupleDimension is set to a 5-tuple:
   *  FlowAction: the action type to execute on the traffic after it matches a rule or policy. (**Required**. Only one value is supported.)
   *  VpcId: the VPC ID. (Multiple values are supported.)
   *  VSwitchId: the vSwitch (branch) ID. (Multiple values are supported.)
   *  NetworkInterfaceId: the elastic network interface controller (NIC) ID. (Multiple values are supported.)
   *  EcsId: the cloud server ECS ID. (Multiple values are supported.)
   *  SourceIp: the source IP address.
   *  DestinationIp: the destination IP address.
   *  TrafficPath: the traffic path. (Multiple values are supported.)
   *  SourcePort: the source port. (Multiple values are supported.)
   *  DestinationPort: the destination port. (Multiple values are supported.)
   *  Protocol: the network protocol. (Multiple values are supported.)
   * In VPC scenarios, you can also filter by traffic metrics:
   *  MinBytes: the minimum traffic volume for sorting, in bytes. (Only one value is supported.)
   *  MaxBytes: the maximum traffic volume for sorting, in bytes. (Only one value is supported.)
   *  MinRoundTripTime: the minimum RTT for sorting, in milliseconds. (Only one value is supported.)
   *  MaxRoundTripTime: the maximum RTT for sorting, in milliseconds. (Only one value is supported.)
   *  MinPackages: the minimum number of packets for sorting. (Only one value is supported.)
   *  MaxPackages: the maximum number of packets for sorting. (Only one value is supported.) | FlowAction                               | - FlowAction
   * - VpcId
   * - VSwitchId
   * - NetworkInterfaceId
   * - CloudIp
   * - DestinationIp
   * - SourceIp
   * - EcsId
   * - TrafficPath
   * - SourcePort
   * - DestinationPort
   * - Protocol
   * - MinBytes
   * - MaxBytes
   * - MinRoundTripTime
   * - MaxRoundTripTime
   * - MinPackages
   * - MaxPackages                                                                                                                |
   * | value             | array    | No   | The values of the conditional filter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * |                   | string   | No   | The conditional filter value corresponding to the key type.
   * When the key is FlowAction, valid values are:
   *  ACCEPT (default value: Accept): the traffic allowed by security groups and network ACLs.
   *  REJECT: traffic that security groups and network ACLs deny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Accept                                   | When the key is FlowAction: ACCEPT or REJECT.                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | Operator          | string   | No   | The operator used for character string matching on the specified value based on the key type. Default value: in. Valid values:
   * in: equal to.
   * not in: not equal to.
   * like: contains.
   * The support for the like operator depends on the TupleDimension and TrafficScenario fields:
   * When TrafficScenario is set to VpcFlowLogAll or VpcFlowLogInternet (VPC flow log scenario):
   * The like operator is supported when the key is set to one of the following fields:
   *  CloudIp
   *  SourceIp
   *  DestinationIp
   * For other fields, only the in and not in operators are supported.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | in                                       | - not in
   * - in
   * - like                                                                                                                                                                                                                                                                                                                                                                                                                                   |
   * | BeginTime         | long     | Yes   | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | EndTime           | long     | Yes   | The millisecond timestamp of the end time of the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Sort              | string   | No   | The sorting method for traffic analysis. Valid values:
   * ● ASC: sorts in ascending order.
   * ● DESC: sorts in descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                                                                                                                                                           |
   * | TopN              | integer  | No   | The number of entries to return for the traffic sorting query.
   * You can specify a custom number. If you do not specify this parameter, all traffic data is sorted and analyzed based on the specified conditions within the performance limits of network traffic analysis data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 10                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Language          | string   | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                                                                                                                                                                        |
   * | NextToken         | string   | No   | The token used to start the next query. Leave this parameter empty for the first query or when no subsequent query is required. For subsequent queries, set this parameter to the NextToken value returned by the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | MaxResults        | integer  | No   | The number of entries per page. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 20                                       |                                                                                                                                                                                                                                                                                                                                                                                                                                         |
   * | StorageInterval   | integer  | No   | The precision of the storage bucket.
   * The storage bucket precision is used to query data for a specified storage aggregation period. It supports high precision (such as 1 minute) or long periods (such as 1 day). The specific precision is determined by network traffic analysis sampling interval for high-precision traffic statistics or long-period traffic statistics when you create or edit a traffic analyzer.
   * - The storage precision supported by the tuples of the traffic analyzer includes:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision can be used for two typical purposes:
   *   - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *   - Long-period traffic statistics: such as 1440-minute (1-day) aggregation.
   * - Specify a value for this parameter in a query to specify the storage aggregation period. Examples:
   *   - Set to `10`: queries short-period data aggregated at a 10-minute granularity.
   *   - Set to `1440`: queries long-period data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                                                                                                                                                                   |
   * ### Response parameters
   * | Parameter           | Type   | Description                                                                                       | Example                    | Valid values |
   * |---------------------|--------|--------------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse <ArrayList>                                                                    |                           | -      |
   * | RequestId           | string | The request ID.                                                                                   | 4DAC4BE1-BEEA-5D84-BE06-E1B796F3B941 | -      |
   * | NisTrafficRankingId | string | The ID of the result for the current traffic sorting analysis. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result.    | task-6462a7b4c4a54b****   | -      |
   * ## Internet VPC flow log analysis.
   * ### Request parameters
   * | Name | Type | Required | Description | Example | Valid values |
   * |---|---|---|---|---|---|
   * | RegionNo | string | Yes | The region where the resource is located. | cn-shanghai | - |
   * | TrafficAnalyzerId | string | Yes | The network traffic analysis ID. | nta-262****ca07f | - |
   * | TrafficScenario | string | Yes | The supported analysis scenario:
   * ● VPC flow log analysis for the Internet | Fixed value: VpcFlowLogInternet | VpcFlowLogInternet |
   * | Direction | string | Yes | The traffic direction based on Alibaba Cloud resources.
   * ● In: inbound traffic to the ENI.
   * ● Out: outbound traffic from the ENI. | In | - In
   * - Out |
   * | TupleDimension | string | Yes | The aggregation dimension for traffic storage. | Tuple1 | - Tuple1
   * - Tuple2
   * - Tuple5 |
   * | GroupBy | array | No | The traffic dimensions used for aggregation and sorting. | | - |
   * | | string | No | The aggregation dimensions for traffic. The valid values vary based on the TupleDimension parameter:
   * ● If TupleDimension is set to Tuple1, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ CloudIp: the cloud IP address.
   * ● If TupleDimension is set to Tuple2, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ SourceIp: the source IP address.
   *  ■ DestinationIp: the destination IP address.
   *  ■ TrafficPath: the traffic path.
   *  ■ `Country`: the country of the client.
   *  ■ `Province`: the province of the client.
   *  ■ `City`: the city of the client.
   *  ■ `Isp`: the ISP.
   *  ■ `Asn`: the autonomous system number.
   * ● If TupleDimension is set to Tuple5, valid values are:
   *  ■ VpcId: the VPC ID.
   *  ■ VSwitchId: the vSwitch ID.
   *  ■ NetworkInterfaceId: the ID of the elastic network interface controller (NIC).
   *  ■ EcsId: the ECS server ID.
   *  ■ SourceIp: the source IP address.
   *  ■ DestinationIp: the destination IP address.
   *  ■ TrafficPath: the traffic path.
   *  ■ SourcePort: the source port.
   *  ■ DestinationPort: the destination port.
   *  ■ Protocol: the network protocol.
   *  ■ Country: the country of the client.
   *  ■ Province: the province of the client.
   *  ■ City: the city of the client.
   *  ■ Isp: the ISP.
   *  ■ Asn: the autonomous system number. | ["VpcId"] | - VpcId
   * - VSwitchId
   * - CloudIp
   * - SourceIp
   * - DestinationIp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - TrafficPath
   * - Country
   * - Province
   * - City
   * - Isp
   * - Asn |
   * | OrderBy | string | Yes | The metric used to rank traffic. Valid values: Bytes, Packets, and RoundTripTime. | Bytes | - Bytes
   * - Packets
   * - RoundTripTime |
   * | Filter            | array   | No   | The filters for focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |                                          | -                                                                                                                                                                                                                                                                                                                |
   * |                   | object  | No   | The Key-Value-Operator object that specifies the filtering criteria for traffic.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |                                          | -                                                                                                                                                                                                                                                                                                                |
   * | key               | string  | No   | The condition label key for filtering. Valid values:
   * - When `TupleDimension` is 1-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `CloudIp`: the cloud IP address. Multiple values are supported.
   * - When `TupleDimension` is 2-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `SourceIp`: the source IP address. Multiple values are supported.
   *  - `DestinationIp`: the destination IP address. Multiple values are supported.
   *  - `TrafficPath`: the traffic path. Multiple values are supported.
   *  - `ClientCountry`: filters network traffic analysis scope by country. Multiple values are supported.
   *  - `ClientCity`: filters network traffic analysis scope by city. Multiple values are supported.
   *  - `ClientAsn`: filters network traffic analysis scope by ASN. Multiple values are supported.
   *  - `ClientIsp`: filters network traffic analysis scope by client ISP. Multiple values are supported.
   * - When `TupleDimension` is 5-tuple:
   *  - `FlowAction`: the action type to execute on the traffic after it matches the corresponding rule or policy. This parameter is required and does not support multiple values.
   *  - `VpcId`: the VPC ID. Multiple values are supported.
   *  - `VSwitchId`: the vSwitch ID. Multiple values are supported.
   *  - `NetworkInterfaceId`: the ID of the ENI. Multiple values are supported.
   *  - `EcsId`: the cloud server ECS ID. Multiple values are supported.
   *  - `SourceIp`: the source IP address.
   *  - `DestinationIp`: the destination IP address.
   *  - `TrafficPath`: the traffic path. Multiple values are supported.
   *  - `SourcePort`: the source port. Multiple values are supported.
   *  - `DestinationPort`: the destination port. Multiple values are supported.
   *  - `Protocol`: the network protocol. Multiple values are supported.
   *  - `ClientCountry`: filters network traffic analysis scope by country. Multiple values are supported.
   *  - `ClientCity`: filters network traffic analysis scope by city. Multiple values are supported.
   *  - `ClientAsn`: filters network traffic analysis scope by ASN. Multiple values are supported.
   *  - `ClientIsp`: filters network traffic analysis scope by client ISP. Multiple values are supported.
   * - In VPC scenarios, you can also filter by traffic metrics:
   *  - `MinBytes`: the minimum traffic volume for sorting, in bytes. Does not support multiple values.
   *  - `MaxBytes`: the maximum traffic volume for sorting, in bytes. Does not support multiple values.
   *  - `MinRoundTripTime`: the minimum RTT for sorting, in milliseconds. Does not support multiple values.
   *  - `MaxRoundTripTime`: the maximum RTT for sorting, in milliseconds. Does not support multiple values.
   *  - `MinPackages`: the minimum number of packets for sorting. Does not support multiple values.
   *  - `MaxPackages`: the maximum number of packets for sorting. Does not support multiple values. | FlowAction                               | - FlowAction
   * - VpcId
   * - VSwitchId
   * - NetworkInterfaceId
   * - CloudIp
   * - DestinationIp
   * - SourceIp
   * - EcsId
   * - TrafficPath
   * - ClientCountry
   * - ClientCity
   * - ClientAsn
   * - ClientIsp
   * - SourcePort
   * - DestinationPort
   * - Protocol
   * - MinBytes
   * - MaxBytes
   * - MinRoundTripTime
   * - MaxRoundTripTime
   * - MinPackages
   * - MaxPackages |
   * | value             | array   | No   | The values of the filter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                          | -                                                                                                                                                                                                                                                                                                                |
   * |                   | string  | No   | The filter value corresponding to the filter key type.
   *  - When the key is `FlowAction`, valid values are:
   *  - `ACCEPT` (default value is `Accept`): traffic allowed by security groups and network ACLs.
   *  - `REJECT`: traffic that security groups and network ACLs deny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Accept                                   | -                                                                                                                                                                                                                                                                                                                |
   * | Operator          | string  | No   | The operator used for character string matching on the specified value based on the key type. Valid values (default value: in):
   * ● in: equal to.
   * ● not in: not equal to.
   * ● like: contains.
   * ● The `like` operator is supported only when the key is one of the following fields:
   *  ○ CloudIp
   *  ○ SourceIp
   *  ○ DestinationIp
   * Other fields support only the `in` and `not in` operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | in                                       | -  not in  
   *   - in 
   *  - like                                                                                                                                                                                                                                                                                                     |
   * | BeginTime         | long    | Yes  | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                |
   * | EndTime           | long    | Yes  | The end time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                |
   * | Sort              | string  | No   | The sorting method for network traffic analysis. Valid values:
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                   |
   * | TopN              | integer | No   | The number of entries to return for the traffic sorting query. You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of the network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 10                                       | -                                                                                                                                                                                                                                                                                                                |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                               |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned from the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                |
   * | MaxResults        | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 20                                       | -                                                                                                                                                                                                                                                                                                                |
   * | StorageInterval   | integer | No   | The storage bucket precision property.
   * The storage bucket precision is used to query the specified storage aggregation epoch. It supports high precision (such as 1 minute) or long epochs (such as 1 day). The specific precision is determined by the traffic analysis sampling interval for high-precision traffic statistics or long-epoch traffic statistics when you create or edit a network traffic analysis analyzer.
   * - The storage precisions supported by the tuples of the network traffic analysis analyzer are:
   *  - `1`: 1 minute.
   *  - `10`: 10 minutes.
   *  - `60`: 60 minutes (1 hour).
   *  - `1440`: 1440 minutes (1 day).
   * - The storage bucket precision can be used for two typical purposes:
   *  - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *  - Long-epoch traffic statistics: such as 1440-minute (1-day) aggregation.
   * - You can specify a value for this parameter during a query to specify the storage aggregation epoch to query. Examples:
   *  - Set the value to `10` to query short-epoch data aggregated at a 10-minute granularity.
   *  - Set the value to `1440` to query long-epoch data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                       |
   * ### Response elements
   * | Name                | Type   | Description                                                                                   | Example                    | Enum values |
   * |---------------------|--------|-----------------------------------------------------------------------------------------------|----------------------------|-------------|
   * |                     | object | RpcResponse<ArrayList>                                                                        |                            | -           |
   * | RequestId           | string | The request ID.                                                                               |                            | -           |
   * | NisTrafficRankingId | string | The ID of the result for the current traffic ranking analysis. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -           |
   * ## All TR flow log analysis - cross-region TR.
   * ### Request parameters
   * | Name              | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Example                                     | Enum values                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
   * |-------------------|---------|----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string  | Yes      | The region where the resource resides.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | cn-shanghai                                 | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | TrafficAnalyzerId | string  | Yes      | The ID of the network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | nta-262****ca07f                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
   * | TrafficScenario   | string  | Yes      | The supported analysis scenario:
   * ● All TR flow log analysis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Fixed value: TRFlowLog                      | TRFlowLog                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Direction         | string  | Yes      | The traffic direction based on Alibaba Cloud resources. Valid values:
   * ● In: inbound traffic to the transit router (TR).
   * ● Out: outbound traffic from the TR.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | In                                          | - In 
   * - Out                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   * | TupleDimension    | string  | No       | The aggregation dimension for traffic storage.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Tuple2                                      | - Tuple2 
   * - Tuple5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
   * | GroupBy           | array   | No   | Specifies the traffic dimensions for aggregation and sorting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | string  | No   | (In the forwarding router (TR) flow log scenario with adaptive tuples, `TupleDimension` is not required.) Valid values:
   * - `TransitRouterAttachmentId`: the ID of the network instance connection. This parameter is required.
   *   - `TransitRouterId`: the ID of the forwarding router instance.
   *   - `SourceIp`: the source IP address.
   *   - `DestinationIp`: the destination IP address.
   *   - `Dscp`: the Differentiated Services Code Point (DSCP).
   *   - `Protocol`: the network protocol.
   *   - `SourcePort`: the source port.
   *   - `DestinationPort`: the destination port.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ["TransitRouterAttachmentId"]            |  - TransitRouterAttachmentId
   *   - TransitRouterId
   *   - SourceIp
   *   - DestinationIp
   *   - Dscp
   *   - Protocol
   *   - SourcePort
   *   - DestinationPort                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
   * | OrderBy           | string  | Yes   | Specifies the metric used to rank traffic. Valid values: 
   *  - `Bytes`: bandwidth.
   *   - `Packets`: number of packets.
   *   - `PacketsLostNoRoute`: packet loss due to no route.
   *   - `PacketsLostBlackhole`: packet loss due to blackhole route.
   *   - `PacketsLostTTLExpired`: packet loss due to TTL timeout.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bytes                                    | - Bytes
   * - Packets
   * - PacketsLostNoRoute
   * - PacketsLostBlackhole
   * - PacketsLostTTLExpired                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | Filter            | array   | No   | Specifies the filter conditions for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | object  | No   | Specifies the filter conditions for traffic as a Key-Value-Operator object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | key               | string  | No   | The conditional label key used for filtering. Valid values:
   * - When querying 2-tuples or when adaptive tuples resolve to 2-tuples, the following keys are supported:
   *     - `TransitRouterAttachmentId`: the ID of the network instance connection. This parameter is required. Multiple values are not supported.
   *     - `TransitRouterPairAttachmentId`: the ID of the peer forwarding router connection. Multiple values are supported.
   *     - `TransitRouterId`: the ID of the forwarding router instance. Multiple values are supported.
   *     - `SourceIp`: the source IP address. If Operator is set to like, multiple values are not supported. If Operator is not set to like, multiple values are supported.
   *     - `DestinationIp`: the destination IP address. If Operator is set to like, multiple values are not supported. If Operator is not set to like, multiple values are supported.
   *     - `Dscp`: the Differentiated Services Code Point (DSCP). Multiple values are supported.
   *   - When querying 5-tuples or when adaptive tuples resolve to 5-tuples, the following keys are supported in addition to the 2-tuple keys:
   *     - `Protocol`: the network protocol. Multiple values are supported.
   *     - `SourcePort`: the source port. Multiple values are supported.
   *     - `DestinationPort`: the destination port. Multiple values are supported.
   *  - In the forwarding router scenario, you can also filter by traffic metrics:
   *     - `MinBytes`: the minimum traffic volume for sorting, in bytes. Multiple values are not supported.
   *     - `MaxBytes`: the maximum traffic volume for sorting, in bytes. Multiple values are not supported.
   *     - `MinPackages`: the minimum number of packets for sorting. Multiple values are not supported.
   *     - `MaxPackages`: the maximum number of packets for sorting. Multiple values are not supported.
   *     - `MinPacketsLostNoRoute`: minimum packet loss due to no route. Multiple values are not supported.
   *     - `MinPacketsLostBlackhole`: minimum packet loss due to blackhole route. Multiple values are not supported.
   *     - `MinPacketsLostTTLExpired`: minimum packet loss due to TTL timeout. Multiple values are not supported.
   *     - `MaxPacketsLostNoRoute`: maximum packet loss due to no route. Multiple values are not supported.
   *     - `MaxPacketsLostBlackhole`: maximum packet loss due to blackhole route. Multiple values are not supported.
   *     - `MaxPacketsLostTTLExpired`: maximum packet loss due to TTL timeout. Multiple values are not supported. | TransitRouterAttachmentId                | - TransitRouterAttachmentId
   * - TransitRouterPairAttachmentId
   * - TransitRouterId
   * - SourceIp
   * - DestinationIp
   * - Dscp
   * - Protocol
   * - SourcePort
   * - DestinationPort
   * - MinBytes
   * - MaxBytes
   * - MinPackages
   * - MaxPackages
   * - MinPacketsLostBlackhole
   * - MaxPacketsLostBlackhole
   * - MinPacketsLostNoRoute
   * - MaxPacketsLostNoRoute
   * - MinPacketsLostTTLExpired
   * - MaxPacketsLostTTLExpired |
   * | value             | array   | No   | The conditional value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |                                          | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * |                   | string  | No   | The filter value corresponding to the filter key.
   * If the key is set to TransitRouterAttachmentId, this parameter is required, and the corresponding value is also required.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | tr-attach-dsvbe32hr***                   | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Operator          | string  | No   | Specifies the operator used for character string matching on the specified value based on the key type. Some keys support operators. Valid values (default value: in):
   * ● in: equal to
   * ● not in: not equal to
   * ● like: contains
   * ● The like operator is supported only when the key is one of the following fields:
   *   ○ SourceIp
   *   ○ DestinationIp
   * Other fields support only the in and not in operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | in                                       | - not in
   * - in
   * - like                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
   * | BeginTime         | long    | Yes   | The millisecond UNIX timestamp of the start time for the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1638239092000                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | EndTime           | long    | Yes   | The millisecond UNIX timestamp of the end time for the query.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1684373700099                            | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Sort              | string  | No   | Specifies the sorting order for network traffic analysis.
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Desc                                     | - Desc
   * - Asc                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
   * | TopN              | integer | No   | Specifies the number of entries to return for the traffic sorting query.
   * You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of the network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 10                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned in the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | MaxResults        | integer | No   | The paging size. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 20                                       | -                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   * | StorageInterval   | integer | No   | The storage bucket precision property.
   * The storage bucket precision is used to query data aggregated over a specified storage epoch. Two precision levels are supported: high precision (for example, 1 minute) and long epoch (for example, 1 day). The specific precision is determined by the network traffic analysis sampling interval configured for high-precision or long-epoch traffic statistics when you create or edit a traffic analyzer.
   * - The storage precisions supported by the tuples of a traffic analyzer are:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision is active for two typical purposes:
   *   - High-precision traffic statistics: aggregation over 1 minute, 10 minutes, or 60 minutes.
   *   - Long-epoch traffic statistics: aggregation over 1440 minutes (1 day).
   * - You can specify a value for this parameter in a query to define the storage aggregation epoch. Examples:
   *   - Set the value to `10` to query short-epoch data aggregated at a 10-minute granularity.
   *   - Set the value to `1440` to query long-epoch data aggregated at a 1-day granularity. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
   * ### Response parameters
   * | Name                | Type   | Description                                                                                   | Example                    | Valid values |
   * |---------------------|--------|----------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse<ArrayList>                                                                |                           | -      |
   * | RequestId           | string | The request ID.                                                                              |                           | -      |
   * | NisTrafficRankingId | string | The ID of the traffic sorting analysis result. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -      |
   * ## Internet Shared Bandwidth metric analysis.
   * ### Request parameters
   * | Name              | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Example                                     | Valid values                                                                                                                                                                  |
   * |-------------------|---------|------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   * | RegionNo          | string  | Yes   | The region where the resource is located.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | cn-shanghai                              | -                                                                                                                                                                       |
   * | TrafficAnalyzerId | string  | Yes   | The ID of the traffic analyzer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | nta-262****ca07f                         | -                                                                                                                                                                       |
   * | TrafficScenario   | string  | Yes   | The supported analysis scenarios:
   * ● Shared bandwidth metric analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Fixed value: CbwpMetric                       | CbwpMetric                                                                                                                                                              |
   * | Direction         | string  | Yes   | The traffic direction based on Alibaba Cloud resources.
   * ● In: inbound traffic to the EIP.
   * ● Out: outbound traffic from the EIP.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | In                                       | -In 
   * -Out                                                                                                                                                            |
   * | TupleDimension    | string  | No   | The traffic storage aggregation dimension.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tuple1                                   | -Tuple1                                                                                                                                                                 |
   * | GroupBy           | array   | No   | Supports aggregation and sorting based on multiple specified traffic dimensions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |                                          | -                                                                                                                                                                       |
   * |                   | string  | No   | In the CBWP metric analysis scenario (where `TupleDimension` is not required), the following dimensions are supported:
   *   - `PublicIpAddress`: the public IP address of the attached EIP.
   *   - `BindingResourceType`: the type of the instance resource attached to the EIP.
   *   - `BindingResourceId`: the ID of the instance resource attached to the EIP.
   *   - `CbwpId`: the ID of the Internet Shared Bandwidth instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ["BindingResourceId"]                    | - BindingResourceId
   * - BindingResourceType
   * - CbwpId
   * - PublicIpAddress                                                                                           |
   * | OrderBy           | string  | Yes   | Supports ranking traffic by the following metrics: 
   *  - `Bytes`: bandwidth
   *   - `Packets`: number of packets                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bytes                                    | - Bytes
   * - Packets                                                                                                                                                    |
   * | Filter            | array   | No   | Specifies further filtering conditions for traffic to perform focused network traffic analysis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |                                          | -                                                                                                                                                                       |
   * |                   | object  | No   | The filtering conditions for traffic, which is a Key-Value-Operator object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                          | -                                                                                                                                                                       |
   * | key               | string  | No   | The supported condition label keys for filtering are as follows:
   *   - Filter by condition. Supported keys:
   *     - `PublicIpAddress`: the public IP address of the attached EIP. If Operator is set to like, you can specify only one value. If Operator is not set to like, you can specify multiple values.
   *     - `BindingResourceType`: the type of the instance resource attached to the EIP. You can specify multiple values.
   *     - `BindingResourceId`: the ID of the instance resource attached to the EIP. You can specify multiple values.
   *     - `CbwpId`: the ID of the Internet Shared Bandwidth instance. This key is required. You can specify only one value.
   *     - `InstanceId`: the ID of the EIP attached to the Internet Shared Bandwidth instance. You can specify multiple values.
   *   - In the CBWP scenario, you can also filter by traffic metrics:
   *     - `MinBytes`: the minimum traffic volume for sorting, in bytes. You can specify only one value.
   *     - `MaxBytes`: the maximum traffic volume for sorting, in bytes. You can specify only one value.
   *     - `MinPackages`: the minimum number of packets for sorting. You can specify only one value.
   *     - `MaxPackages`: the maximum number of packets for sorting. You can specify only one value. | CbwpId                                   | - PublicIpAddress
   * - InstanceId
   * - BindingResourceType
   * - BindingResourceId
   * - CbwpId
   * - MinBytes
   * - MaxBytes
   * - MinPackages
   * - MaxPackages             |
   * | value             | array   | No   | The values of the filter condition.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                          | -                                                                                                                                                                       |
   * |                   | string  | No   | The filter value that corresponds to the filter key.
   *  This parameter is required when the key is `CbwpId`. In this case, the value is also required and specifies the ID of a specific Internet Shared Bandwidth instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | cbwp-advb35j2jn3***                      | -                                                                                                                                                                       |
   * | Operator          | string  | No   | The operator used for string matching on the specified value based on the key type. Some keys support specific operators. Default value: in.
   * ● in: equal to
   * ● not in: not equal to
   * ● like: contains
   * ● The `like` operator is supported only when the key is one of the following fields:
   *     - `PublicIpAddress`
   * Other fields support only the `in` and `not in` operators.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | in                                       | - not in
   * - in
   * - like                                                                                                                                              |
   * | BeginTime         | long    | Yes  | The start time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 1638239092000                            | -                                                                                                                                                                       |
   * | EndTime           | long    | Yes  | The end time of the query. The value is a UNIX timestamp in milliseconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 1684373700099                            | -                                                                                                                                                                       |
   * | Sort              | string  | No   | The sorting order for traffic analysis.
   * ● ASC: ascending order.
   * ● DESC: descending order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Desc                                     | - Desc
   * - Asc                                                                                                                                                         |
   * | TopN              | integer | No   | The number of entries to return for the traffic sorting query.
   * You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance limits of network traffic analysis feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 10                                       | -                                                                                                                                                                       |
   * | Language          | string  | No   | The language. Valid values: zh-CN and en-US.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | zh-CN                                    | - zh-CN
   * - en-US                                                                                                                                                      |
   * | NextToken         | string  | No   | The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned by the previous API call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+ | -                                                                                                                                                                       |
   * | MaxResults        | integer | No   | The number of entries per page. Valid values: 1 to 100. Default value: 20.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 20                                       | -                                                                                                                                                                       |
   * | StorageInterval   | integer | No   | The storage bucket precision.
   * The storage bucket precision is used to query data within a specified storage aggregation period. Two precision levels are supported: high precision (for example, 1 minute) and long period (for example, 1 day). The specific precision is determined by network traffic analysis sampling interval configured for high-precision or long-period traffic statistics when you create or modify a traffic analyzer.
   * - The supported storage precisions for the tuples of a traffic analyzer are:
   *   - `1`: 1 minute
   *   - `10`: 10 minutes
   *   - `60`: 60 minutes (1 hour)
   *   - `1440`: 1440 minutes (1 day)
   * - The storage bucket precision is typically used in the following two scenarios:
   *   - High-precision traffic statistics: aggregation by 1 minute, 10 minutes, or 60 minutes.
   *   - Long-period traffic statistics: aggregation by 1440 minutes (1 day).
   * - You can specify a value for this parameter in a query to define the storage aggregation period. Examples:
   *   - Set the value to `10` to query short-period data aggregated by 10 minutes.
   *   - Set the value to `1440` to query long-period data aggregated by 1 day. | 10                                       | - 1
   * - 10
   * - 60
   * - 1440                                                                                                                                        |
   * ### Response parameters
   * | Name                | Type   | Description                                                                            | Example                   | Valid values |
   * |---------------------|--------|----------------------------------------------------------------------------------------|---------------------------|--------|
   * |       | object | RpcResponse<ArrayList>                                                                |                           | -      |
   * | RequestId           | string | The request ID.                                                                       |                           | -      |
   * | NisTrafficRankingId | string | The ID of the traffic ranking analysis result. You must call the DescribeNisTrafficRanking operation to obtain the final analysis result. | task-6462a7b4c4a54b****   | -      |
   * 
   * @param request - StartNisTrafficRankingRequest
   * @returns StartNisTrafficRankingResponse
   */
  async startNisTrafficRanking(request: $_model.StartNisTrafficRankingRequest): Promise<$_model.StartNisTrafficRankingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startNisTrafficRankingWithOptions(request, runtime);
  }

  /**
   * Updates an inspection task.
   * 
   * @param request - UpdateNisInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNisInspectionTaskResponse
   */
  async updateNisInspectionTaskWithOptions(request: $_model.UpdateNisInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNisInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inspectionTaskId)) {
      query["InspectionTaskId"] = request.inspectionTaskId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNisInspectionTask",
      version: "2021-12-16",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNisInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNisInspectionTaskResponse({}));
  }

  /**
   * Updates an inspection task.
   * 
   * @param request - UpdateNisInspectionTaskRequest
   * @returns UpdateNisInspectionTaskResponse
   */
  async updateNisInspectionTask(request: $_model.UpdateNisInspectionTaskRequest): Promise<$_model.UpdateNisInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNisInspectionTaskWithOptions(request, runtime);
  }

}
