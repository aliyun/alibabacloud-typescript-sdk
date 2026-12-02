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
    this._productId = "dataphin-public";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dataphin-public", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 获取项目详情。
   * 
   * @param request - TestFirstAPIRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TestFirstAPIResponse
   */
  async testFirstAPIWithOptions(request: $_model.TestFirstAPIRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TestFirstAPIResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TestFirstAPI",
      version: "2026-11-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TestFirstAPIResponse>(await this.callApi(params, req, runtime), new $_model.TestFirstAPIResponse({}));
  }

  /**
   * 获取项目详情。
   * 
   * @param request - TestFirstAPIRequest
   * @returns TestFirstAPIResponse
   */
  async testFirstAPI(request: $_model.TestFirstAPIRequest): Promise<$_model.TestFirstAPIResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.testFirstAPIWithOptions(request, runtime);
  }

}
