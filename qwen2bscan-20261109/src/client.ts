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
    this._productId = "Qwen2BScan";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("qwen2bscan", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Qwen2BScan 服务开通：按签名主账号免开通实例，返回实例与订单信息，不执行识别
   * 
   * @param request - OpenQwenScanServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenQwenScanServiceResponse
   */
  async openQwenScanServiceWithOptions(request: $_model.OpenQwenScanServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenQwenScanServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenQwenScanService",
      version: "2026-11-09",
      protocol: "HTTPS",
      pathname: `/qwenscan/open`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenQwenScanServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenQwenScanServiceResponse({}));
  }

  /**
   * Qwen2BScan 服务开通：按签名主账号免开通实例，返回实例与订单信息，不执行识别
   * 
   * @param request - OpenQwenScanServiceRequest
   * @returns OpenQwenScanServiceResponse
   */
  async openQwenScanService(request: $_model.OpenQwenScanServiceRequest): Promise<$_model.OpenQwenScanServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openQwenScanServiceWithOptions(request, headers, runtime);
  }

  /**
   * 千问文档大模型
   * 
   * @param request - QwenScanDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QwenScanDocResponse
   */
  async qwenScanDocWithOptions(request: $_model.QwenScanDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QwenScanDocResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataBase64)) {
      body["dataBase64"] = request.dataBase64;
    }

    if (!$dara.isNull(request.dataType)) {
      body["dataType"] = request.dataType;
    }

    if (!$dara.isNull(request.dataUrl)) {
      body["dataUrl"] = request.dataUrl;
    }

    if (!$dara.isNull(request.inputConfigs)) {
      body["inputConfigs"] = request.inputConfigs;
    }

    if (!$dara.isNull(request.serviceOption)) {
      body["serviceOption"] = request.serviceOption;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QwenScanDoc",
      version: "2026-11-09",
      protocol: "HTTPS",
      pathname: `/qwenscan/doc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QwenScanDocResponse>(await this.callApi(params, req, runtime), new $_model.QwenScanDocResponse({}));
  }

  /**
   * 千问文档大模型
   * 
   * @param request - QwenScanDocRequest
   * @returns QwenScanDocResponse
   */
  async qwenScanDoc(request: $_model.QwenScanDocRequest): Promise<$_model.QwenScanDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.qwenScanDocWithOptions(request, headers, runtime);
  }

  /**
   * 千问AI套件智能扫描
   * 
   * @param request - QwenScanOcrRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QwenScanOcrResponse
   */
  async qwenScanOcrWithOptions(request: $_model.QwenScanOcrRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QwenScanOcrResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataBase64)) {
      body["dataBase64"] = request.dataBase64;
    }

    if (!$dara.isNull(request.dataType)) {
      body["dataType"] = request.dataType;
    }

    if (!$dara.isNull(request.dataUrl)) {
      body["dataUrl"] = request.dataUrl;
    }

    if (!$dara.isNull(request.inputConfigs)) {
      body["inputConfigs"] = request.inputConfigs;
    }

    if (!$dara.isNull(request.serviceOption)) {
      body["serviceOption"] = request.serviceOption;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QwenScanOcr",
      version: "2026-11-09",
      protocol: "HTTPS",
      pathname: `/qwenscan/ocr`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QwenScanOcrResponse>(await this.callApi(params, req, runtime), new $_model.QwenScanOcrResponse({}));
  }

  /**
   * 千问AI套件智能扫描
   * 
   * @param request - QwenScanOcrRequest
   * @returns QwenScanOcrResponse
   */
  async qwenScanOcr(request: $_model.QwenScanOcrRequest): Promise<$_model.QwenScanOcrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.qwenScanOcrWithOptions(request, headers, runtime);
  }

}
