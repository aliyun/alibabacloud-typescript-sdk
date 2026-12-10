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
    this._productId = "ADBAI";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("adbai", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates a metric analysis platform.
   * 
   * @param tmpReq - CreateAgentPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentPlatformResponse
   */
  async createAgentPlatformWithOptions(tmpReq: $_model.CreateAgentPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentPlatformResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAgentPlatformShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aiPlatformConfig)) {
      request.aiPlatformConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aiPlatformConfig, "AiPlatformConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aiPlatformConfigShrink)) {
      query["AiPlatformConfig"] = request.aiPlatformConfigShrink;
    }

    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentPlatformResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentPlatformResponse({}));
  }

  /**
   * Creates a metric analysis platform.
   * 
   * @param request - CreateAgentPlatformRequest
   * @returns CreateAgentPlatformResponse
   */
  async createAgentPlatform(request: $_model.CreateAgentPlatformRequest): Promise<$_model.CreateAgentPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAgentPlatformWithOptions(request, runtime);
  }

  /**
   * Creates an embodied intelligence multimodal data platform.
   * 
   * @remarks
   * Used to view the actual resource volume corresponding to the backend of the instance device count.
   * 
   * @param tmpReq - CreateEmbodiedAIPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEmbodiedAIPlatformResponse
   */
  async createEmbodiedAIPlatformWithOptions(tmpReq: $_model.CreateEmbodiedAIPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEmbodiedAIPlatformResponse> {
    tmpReq.validate();
    let request = new $_model.CreateEmbodiedAIPlatformShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rayConfig)) {
      request.rayConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rayConfig, "RayConfig", "json");
    }

    if (!$dara.isNull(tmpReq.rayTrainConfig)) {
      request.rayTrainConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rayTrainConfig, "RayTrainConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.deviceCount)) {
      query["DeviceCount"] = request.deviceCount;
    }

    if (!$dara.isNull(request.enableLakeCache)) {
      query["EnableLakeCache"] = request.enableLakeCache;
    }

    if (!$dara.isNull(request.lakeCacheCapacityTB)) {
      query["LakeCacheCapacityTB"] = request.lakeCacheCapacityTB;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.rayConfigShrink)) {
      query["RayConfig"] = request.rayConfigShrink;
    }

    if (!$dara.isNull(request.rayTrainConfigShrink)) {
      query["RayTrainConfig"] = request.rayTrainConfigShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.webserverSpecName)) {
      query["WebserverSpecName"] = request.webserverSpecName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEmbodiedAIPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEmbodiedAIPlatformResponse>(await this.callApi(params, req, runtime), new $_model.CreateEmbodiedAIPlatformResponse({}));
  }

  /**
   * Creates an embodied intelligence multimodal data platform.
   * 
   * @remarks
   * Used to view the actual resource volume corresponding to the backend of the instance device count.
   * 
   * @param request - CreateEmbodiedAIPlatformRequest
   * @returns CreateEmbodiedAIPlatformResponse
   */
  async createEmbodiedAIPlatform(request: $_model.CreateEmbodiedAIPlatformRequest): Promise<$_model.CreateEmbodiedAIPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEmbodiedAIPlatformWithOptions(request, runtime);
  }

  /**
   * Creates an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @remarks
   * Creates an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @param request - CreateMultiModelKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMultiModelKnowledgeBaseResponse
   */
  async createMultiModelKnowledgeBaseWithOptions(request: $_model.CreateMultiModelKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMultiModelKnowledgeBaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adbInstanceName)) {
      query["AdbInstanceName"] = request.adbInstanceName;
    }

    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.dbClusterAcu)) {
      query["DbClusterAcu"] = request.dbClusterAcu;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.lakeStorageBucketName)) {
      query["LakeStorageBucketName"] = request.lakeStorageBucketName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceAcuMax)) {
      query["ResourceAcuMax"] = request.resourceAcuMax;
    }

    if (!$dara.isNull(request.resourceAcuMin)) {
      query["ResourceAcuMin"] = request.resourceAcuMin;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMultiModelKnowledgeBase",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMultiModelKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.CreateMultiModelKnowledgeBaseResponse({}));
  }

  /**
   * Creates an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @remarks
   * Creates an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @param request - CreateMultiModelKnowledgeBaseRequest
   * @returns CreateMultiModelKnowledgeBaseResponse
   */
  async createMultiModelKnowledgeBase(request: $_model.CreateMultiModelKnowledgeBaseRequest): Promise<$_model.CreateMultiModelKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMultiModelKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Deletes a metrics platform.
   * 
   * @param request - DeleteAgentPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentPlatformResponse
   */
  async deleteAgentPlatformWithOptions(request: $_model.DeleteAgentPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentPlatformResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentPlatformResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentPlatformResponse({}));
  }

  /**
   * Deletes a metrics platform.
   * 
   * @param request - DeleteAgentPlatformRequest
   * @returns DeleteAgentPlatformResponse
   */
  async deleteAgentPlatform(request: $_model.DeleteAgentPlatformRequest): Promise<$_model.DeleteAgentPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAgentPlatformWithOptions(request, runtime);
  }

  /**
   * Deletes an embodied intelligence platform.
   * 
   * @param request - DeleteEmbodiedAIPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEmbodiedAIPlatformResponse
   */
  async deleteEmbodiedAIPlatformWithOptions(request: $_model.DeleteEmbodiedAIPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEmbodiedAIPlatformResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEmbodiedAIPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEmbodiedAIPlatformResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEmbodiedAIPlatformResponse({}));
  }

  /**
   * Deletes an embodied intelligence platform.
   * 
   * @param request - DeleteEmbodiedAIPlatformRequest
   * @returns DeleteEmbodiedAIPlatformResponse
   */
  async deleteEmbodiedAIPlatform(request: $_model.DeleteEmbodiedAIPlatformRequest): Promise<$_model.DeleteEmbodiedAIPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEmbodiedAIPlatformWithOptions(request, runtime);
  }

  /**
   * Deletes an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @remarks
   * Deletes an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @param request - DeleteMultiModalKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMultiModalKnowledgeBaseResponse
   */
  async deleteMultiModalKnowledgeBaseWithOptions(request: $_model.DeleteMultiModalKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMultiModalKnowledgeBaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.mmkbName)) {
      query["MmkbName"] = request.mmkbName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMultiModalKnowledgeBase",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMultiModalKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMultiModalKnowledgeBaseResponse({}));
  }

  /**
   * Deletes an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @remarks
   * Deletes an AnalyticDB for MySQL multimodal knowledge base.
   * 
   * @param request - DeleteMultiModalKnowledgeBaseRequest
   * @returns DeleteMultiModalKnowledgeBaseResponse
   */
  async deleteMultiModalKnowledgeBase(request: $_model.DeleteMultiModalKnowledgeBaseRequest): Promise<$_model.DeleteMultiModalKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMultiModalKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @remarks
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @param request - DescribeChatMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeChatMessageResponse
   */
  async *describeChatMessageWithSSE(request: $_model.DescribeChatMessageRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.DescribeChatMessageResponse, any, unknown> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.skill)) {
      query["Skill"] = request.skill;
    }

    if (!$dara.isNull(request.timezone)) {
      query["Timezone"] = request.timezone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeChatMessage",
      version: "2025-08-12",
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
        yield $dara.cast<$_model.DescribeChatMessageResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.DescribeChatMessageResponse({}));
      }

    }
  }

  /**
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @remarks
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @param request - DescribeChatMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeChatMessageResponse
   */
  async describeChatMessageWithOptions(request: $_model.DescribeChatMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeChatMessageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.skill)) {
      query["Skill"] = request.skill;
    }

    if (!$dara.isNull(request.timezone)) {
      query["Timezone"] = request.timezone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeChatMessage",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.DescribeChatMessageResponse({}));
  }

  /**
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @remarks
   * Retrieves multi-turn conversations for instance kernel diagnostics.
   * 
   * @param request - DescribeChatMessageRequest
   * @returns DescribeChatMessageResponse
   */
  async describeChatMessage(request: $_model.DescribeChatMessageRequest): Promise<$_model.DescribeChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeChatMessageWithOptions(request, runtime);
  }

  /**
   * Queries the resource allocation plan for devices on the embodied intelligence platform.
   * 
   * @remarks
   * Queries the actual resource capacity corresponding to the backend of the instance device count.
   * 
   * @param request - DescribeEapDeviceResourceAllocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEapDeviceResourceAllocationResponse
   */
  async describeEapDeviceResourceAllocationWithOptions(request: $_model.DescribeEapDeviceResourceAllocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEapDeviceResourceAllocationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.deviceCount)) {
      query["DeviceCount"] = request.deviceCount;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEapDeviceResourceAllocation",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEapDeviceResourceAllocationResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEapDeviceResourceAllocationResponse({}));
  }

  /**
   * Queries the resource allocation plan for devices on the embodied intelligence platform.
   * 
   * @remarks
   * Queries the actual resource capacity corresponding to the backend of the instance device count.
   * 
   * @param request - DescribeEapDeviceResourceAllocationRequest
   * @returns DescribeEapDeviceResourceAllocationResponse
   */
  async describeEapDeviceResourceAllocation(request: $_model.DescribeEapDeviceResourceAllocationRequest): Promise<$_model.DescribeEapDeviceResourceAllocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEapDeviceResourceAllocationWithOptions(request, runtime);
  }

  /**
   * Queries the embodied AI multimodal data platform.
   * 
   * @param request - DescribeEmbodiedAIPlatformsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEmbodiedAIPlatformsResponse
   */
  async describeEmbodiedAIPlatformsWithOptions(request: $_model.DescribeEmbodiedAIPlatformsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEmbodiedAIPlatformsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEmbodiedAIPlatforms",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEmbodiedAIPlatformsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEmbodiedAIPlatformsResponse({}));
  }

  /**
   * Queries the embodied AI multimodal data platform.
   * 
   * @param request - DescribeEmbodiedAIPlatformsRequest
   * @returns DescribeEmbodiedAIPlatformsResponse
   */
  async describeEmbodiedAIPlatforms(request: $_model.DescribeEmbodiedAIPlatformsRequest): Promise<$_model.DescribeEmbodiedAIPlatformsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEmbodiedAIPlatformsWithOptions(request, runtime);
  }

  /**
   * Queries the resource usage information of the Embodied platform.
   * 
   * @param request - GetEmbodiedAIPlatformResourceUsageInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEmbodiedAIPlatformResourceUsageInfoResponse
   */
  async getEmbodiedAIPlatformResourceUsageInfoWithOptions(request: $_model.GetEmbodiedAIPlatformResourceUsageInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEmbodiedAIPlatformResourceUsageInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEmbodiedAIPlatformResourceUsageInfo",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEmbodiedAIPlatformResourceUsageInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetEmbodiedAIPlatformResourceUsageInfoResponse({}));
  }

  /**
   * Queries the resource usage information of the Embodied platform.
   * 
   * @param request - GetEmbodiedAIPlatformResourceUsageInfoRequest
   * @returns GetEmbodiedAIPlatformResourceUsageInfoResponse
   */
  async getEmbodiedAIPlatformResourceUsageInfo(request: $_model.GetEmbodiedAIPlatformResourceUsageInfoRequest): Promise<$_model.GetEmbodiedAIPlatformResourceUsageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEmbodiedAIPlatformResourceUsageInfoWithOptions(request, runtime);
  }

  /**
   * Locks an embodied intelligence platform.
   * 
   * @param request - LockEmbodiedAIPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LockEmbodiedAIPlatformResponse
   */
  async lockEmbodiedAIPlatformWithOptions(request: $_model.LockEmbodiedAIPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LockEmbodiedAIPlatformResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "LockEmbodiedAIPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LockEmbodiedAIPlatformResponse>(await this.callApi(params, req, runtime), new $_model.LockEmbodiedAIPlatformResponse({}));
  }

  /**
   * Locks an embodied intelligence platform.
   * 
   * @param request - LockEmbodiedAIPlatformRequest
   * @returns LockEmbodiedAIPlatformResponse
   */
  async lockEmbodiedAIPlatform(request: $_model.LockEmbodiedAIPlatformRequest): Promise<$_model.LockEmbodiedAIPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.lockEmbodiedAIPlatformWithOptions(request, runtime);
  }

  /**
   * Upgrades or downgrades the specifications of a metric platform.
   * 
   * @param tmpReq - ModifyAgentPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAgentPlatformResponse
   */
  async modifyAgentPlatformWithOptions(tmpReq: $_model.ModifyAgentPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAgentPlatformResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyAgentPlatformShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.aiPlatformConfig)) {
      request.aiPlatformConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.aiPlatformConfig, "AiPlatformConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.aiPlatformConfigShrink)) {
      query["AiPlatformConfig"] = request.aiPlatformConfigShrink;
    }

    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAgentPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAgentPlatformResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAgentPlatformResponse({}));
  }

  /**
   * Upgrades or downgrades the specifications of a metric platform.
   * 
   * @param request - ModifyAgentPlatformRequest
   * @returns ModifyAgentPlatformResponse
   */
  async modifyAgentPlatform(request: $_model.ModifyAgentPlatformRequest): Promise<$_model.ModifyAgentPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAgentPlatformWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of the embodied AI platform.
   * 
   * @param tmpReq - ModifyEmbodiedAIPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEmbodiedAIPlatformResponse
   */
  async modifyEmbodiedAIPlatformWithOptions(tmpReq: $_model.ModifyEmbodiedAIPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEmbodiedAIPlatformResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyEmbodiedAIPlatformShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rayConfig)) {
      request.rayConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rayConfig, "RayConfig", "json");
    }

    if (!$dara.isNull(tmpReq.rayTrainConfig)) {
      request.rayTrainConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rayTrainConfig, "RayTrainConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.deviceCount)) {
      query["DeviceCount"] = request.deviceCount;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.rayConfigShrink)) {
      query["RayConfig"] = request.rayConfigShrink;
    }

    if (!$dara.isNull(request.rayTrainConfigShrink)) {
      query["RayTrainConfig"] = request.rayTrainConfigShrink;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.webserverSpecName)) {
      query["WebserverSpecName"] = request.webserverSpecName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEmbodiedAIPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEmbodiedAIPlatformResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEmbodiedAIPlatformResponse({}));
  }

  /**
   * Modifies the specifications of the embodied AI platform.
   * 
   * @param request - ModifyEmbodiedAIPlatformRequest
   * @returns ModifyEmbodiedAIPlatformResponse
   */
  async modifyEmbodiedAIPlatform(request: $_model.ModifyEmbodiedAIPlatformRequest): Promise<$_model.ModifyEmbodiedAIPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEmbodiedAIPlatformWithOptions(request, runtime);
  }

  /**
   * Resets the admin password for the embodied intelligence platform.
   * 
   * @param request - ResetEmbodiedAIPlatformPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetEmbodiedAIPlatformPasswordResponse
   */
  async resetEmbodiedAIPlatformPasswordWithOptions(request: $_model.ResetEmbodiedAIPlatformPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetEmbodiedAIPlatformPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetEmbodiedAIPlatformPassword",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetEmbodiedAIPlatformPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetEmbodiedAIPlatformPasswordResponse({}));
  }

  /**
   * Resets the admin password for the embodied intelligence platform.
   * 
   * @param request - ResetEmbodiedAIPlatformPasswordRequest
   * @returns ResetEmbodiedAIPlatformPasswordResponse
   */
  async resetEmbodiedAIPlatformPassword(request: $_model.ResetEmbodiedAIPlatformPasswordRequest): Promise<$_model.ResetEmbodiedAIPlatformPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetEmbodiedAIPlatformPasswordWithOptions(request, runtime);
  }

  /**
   * Unlocks an embodied intelligence platform.
   * 
   * @param request - UnlockEmbodiedAIPlatformRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnlockEmbodiedAIPlatformResponse
   */
  async unlockEmbodiedAIPlatformWithOptions(request: $_model.UnlockEmbodiedAIPlatformRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnlockEmbodiedAIPlatformResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBClusterId)) {
      query["DBClusterId"] = request.DBClusterId;
    }

    if (!$dara.isNull(request.platformName)) {
      query["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnlockEmbodiedAIPlatform",
      version: "2025-08-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnlockEmbodiedAIPlatformResponse>(await this.callApi(params, req, runtime), new $_model.UnlockEmbodiedAIPlatformResponse({}));
  }

  /**
   * Unlocks an embodied intelligence platform.
   * 
   * @param request - UnlockEmbodiedAIPlatformRequest
   * @returns UnlockEmbodiedAIPlatformResponse
   */
  async unlockEmbodiedAIPlatform(request: $_model.UnlockEmbodiedAIPlatformRequest): Promise<$_model.UnlockEmbodiedAIPlatformResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unlockEmbodiedAIPlatformWithOptions(request, runtime);
  }

}
