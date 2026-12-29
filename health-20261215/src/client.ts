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
    this._productId = "Health";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'cn-hangzhou': "health-vpc.cn-hangzhou.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("health", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 查询服务事件基础信息
   * 
   * @param request - GetIncidentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIncidentResponse
   */
  async getIncidentWithOptions(request: $_model.GetIncidentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIncidentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.incidentId)) {
      query["IncidentId"] = request.incidentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIncident",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIncidentResponse>(await this.callApi(params, req, runtime), new $_model.GetIncidentResponse({}));
  }

  /**
   * 查询服务事件基础信息
   * 
   * @param request - GetIncidentRequest
   * @returns GetIncidentResponse
   */
  async getIncident(request: $_model.GetIncidentRequest): Promise<$_model.GetIncidentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIncidentWithOptions(request, runtime);
  }

  /**
   * 查询当前用户的服务事件OpenAPI灰度状态
   * 
   * @param request - GetIncidentApiGrayStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIncidentApiGrayStatusResponse
   */
  async getIncidentApiGrayStatusWithOptions(request: $_model.GetIncidentApiGrayStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIncidentApiGrayStatusResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetIncidentApiGrayStatus",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIncidentApiGrayStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetIncidentApiGrayStatusResponse({}));
  }

  /**
   * 查询当前用户的服务事件OpenAPI灰度状态
   * 
   * @param request - GetIncidentApiGrayStatusRequest
   * @returns GetIncidentApiGrayStatusResponse
   */
  async getIncidentApiGrayStatus(request: $_model.GetIncidentApiGrayStatusRequest): Promise<$_model.GetIncidentApiGrayStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIncidentApiGrayStatusWithOptions(request, runtime);
  }

  /**
   * 查询服务事件影响产品
   * 
   * @param request - ListIncidentImpactProductsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentImpactProductsResponse
   */
  async listIncidentImpactProductsWithOptions(request: $_model.ListIncidentImpactProductsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentImpactProductsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.incidentId)) {
      query["IncidentId"] = request.incidentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentImpactProducts",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentImpactProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentImpactProductsResponse({}));
  }

  /**
   * 查询服务事件影响产品
   * 
   * @param request - ListIncidentImpactProductsRequest
   * @returns ListIncidentImpactProductsResponse
   */
  async listIncidentImpactProducts(request: $_model.ListIncidentImpactProductsRequest): Promise<$_model.ListIncidentImpactProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentImpactProductsWithOptions(request, runtime);
  }

  /**
   * 查询服务事件影响地域
   * 
   * @param request - ListIncidentImpactRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentImpactRegionsResponse
   */
  async listIncidentImpactRegionsWithOptions(request: $_model.ListIncidentImpactRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentImpactRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.incidentId)) {
      query["IncidentId"] = request.incidentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentImpactRegions",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentImpactRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentImpactRegionsResponse({}));
  }

  /**
   * 查询服务事件影响地域
   * 
   * @param request - ListIncidentImpactRegionsRequest
   * @returns ListIncidentImpactRegionsResponse
   */
  async listIncidentImpactRegions(request: $_model.ListIncidentImpactRegionsRequest): Promise<$_model.ListIncidentImpactRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentImpactRegionsWithOptions(request, runtime);
  }

  /**
   * 分页查询服务事件影响资源
   * 
   * @param request - ListIncidentImpactResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentImpactResourcesResponse
   */
  async listIncidentImpactResourcesWithOptions(request: $_model.ListIncidentImpactResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentImpactResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.incidentId)) {
      query["IncidentId"] = request.incidentId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentImpactResources",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentImpactResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentImpactResourcesResponse({}));
  }

  /**
   * 分页查询服务事件影响资源
   * 
   * @param request - ListIncidentImpactResourcesRequest
   * @returns ListIncidentImpactResourcesResponse
   */
  async listIncidentImpactResources(request: $_model.ListIncidentImpactResourcesRequest): Promise<$_model.ListIncidentImpactResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentImpactResourcesWithOptions(request, runtime);
  }

  /**
   * 查询服务事件处理进展
   * 
   * @param request - ListIncidentProgressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentProgressResponse
   */
  async listIncidentProgressWithOptions(request: $_model.ListIncidentProgressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentProgressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.incidentId)) {
      query["IncidentId"] = request.incidentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentProgress",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentProgressResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentProgressResponse({}));
  }

  /**
   * 查询服务事件处理进展
   * 
   * @param request - ListIncidentProgressRequest
   * @returns ListIncidentProgressResponse
   */
  async listIncidentProgress(request: $_model.ListIncidentProgressRequest): Promise<$_model.ListIncidentProgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentProgressWithOptions(request, runtime);
  }

  /**
   * 分页查询服务事件列表（含已完成）
   * 
   * @param request - ListIncidentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentsResponse
   */
  async listIncidentsWithOptions(request: $_model.ListIncidentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productCode)) {
      query["ProductCode"] = request.productCode;
    }

    if (!$dara.isNull(request.regionCode)) {
      query["RegionCode"] = request.regionCode;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidents",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentsResponse({}));
  }

  /**
   * 分页查询服务事件列表（含已完成）
   * 
   * @param request - ListIncidentsRequest
   * @returns ListIncidentsResponse
   */
  async listIncidents(request: $_model.ListIncidentsRequest): Promise<$_model.ListIncidentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIncidentsWithOptions(request, runtime);
  }

  /**
   * 查询进行中的服务异常事件列表
   * 
   * @param request - ListServiceIncidentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceIncidentsResponse
   */
  async listServiceIncidentsWithOptions(request: $_model.ListServiceIncidentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceIncidentsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productCode)) {
      query["ProductCode"] = request.productCode;
    }

    if (!$dara.isNull(request.regionCode)) {
      query["RegionCode"] = request.regionCode;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceIncidents",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceIncidentsResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceIncidentsResponse({}));
  }

  /**
   * 查询进行中的服务异常事件列表
   * 
   * @param request - ListServiceIncidentsRequest
   * @returns ListServiceIncidentsResponse
   */
  async listServiceIncidents(request: $_model.ListServiceIncidentsRequest): Promise<$_model.ListServiceIncidentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listServiceIncidentsWithOptions(request, runtime);
  }

  /**
   * 查询服务事件支持的产品数据集
   * 
   * @param request - ListSupportedProductsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSupportedProductsResponse
   */
  async listSupportedProductsWithOptions(request: $_model.ListSupportedProductsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSupportedProductsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListSupportedProducts",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSupportedProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListSupportedProductsResponse({}));
  }

  /**
   * 查询服务事件支持的产品数据集
   * 
   * @param request - ListSupportedProductsRequest
   * @returns ListSupportedProductsResponse
   */
  async listSupportedProducts(request: $_model.ListSupportedProductsRequest): Promise<$_model.ListSupportedProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSupportedProductsWithOptions(request, runtime);
  }

  /**
   * 查询服务事件支持的地域数据集
   * 
   * @param request - ListSupportedRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSupportedRegionsResponse
   */
  async listSupportedRegionsWithOptions(request: $_model.ListSupportedRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSupportedRegionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListSupportedRegions",
      version: "2026-12-15",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSupportedRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSupportedRegionsResponse({}));
  }

  /**
   * 查询服务事件支持的地域数据集
   * 
   * @param request - ListSupportedRegionsRequest
   * @returns ListSupportedRegionsResponse
   */
  async listSupportedRegions(request: $_model.ListSupportedRegionsRequest): Promise<$_model.ListSupportedRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSupportedRegionsWithOptions(request, runtime);
  }

}
