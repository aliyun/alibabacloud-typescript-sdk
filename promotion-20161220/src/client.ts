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
    this._productId = "Promotion";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("promotion", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * @param request - CheckCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckCodeResponse
   */
  async checkCodeWithOptions(request: $_model.CheckCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliuid)) {
      query["aliuid"] = request.aliuid;
    }

    if (!$dara.isNull(request.code)) {
      query["code"] = request.code;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckCode",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckCodeResponse>(await this.callApi(params, req, runtime), new $_model.CheckCodeResponse({}));
  }

  /**
   * @param request - CheckCodeRequest
   * @returns CheckCodeResponse
   */
  async checkCode(request: $_model.CheckCodeRequest): Promise<$_model.CheckCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkCodeWithOptions(request, runtime);
  }

  /**
   * @param request - ClaimCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ClaimCodeResponse
   */
  async claimCodeWithOptions(request: $_model.ClaimCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ClaimCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliuid)) {
      query["aliuid"] = request.aliuid;
    }

    if (!$dara.isNull(request.definitionCode)) {
      query["definitionCode"] = request.definitionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ClaimCode",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ClaimCodeResponse>(await this.callApi(params, req, runtime), new $_model.ClaimCodeResponse({}));
  }

  /**
   * @param request - ClaimCodeRequest
   * @returns ClaimCodeResponse
   */
  async claimCode(request: $_model.ClaimCodeRequest): Promise<$_model.ClaimCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.claimCodeWithOptions(request, runtime);
  }

  /**
   * @param request - FindCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FindCodeResponse
   */
  async findCodeWithOptions(request: $_model.FindCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FindCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.code)) {
      query["code"] = request.code;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FindCode",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FindCodeResponse>(await this.callApi(params, req, runtime), new $_model.FindCodeResponse({}));
  }

  /**
   * @param request - FindCodeRequest
   * @returns FindCodeResponse
   */
  async findCode(request: $_model.FindCodeRequest): Promise<$_model.FindCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.findCodeWithOptions(request, runtime);
  }

  /**
   * @param request - FindLatestUserCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FindLatestUserCodeResponse
   */
  async findLatestUserCodeWithOptions(request: $_model.FindLatestUserCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FindLatestUserCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliuid)) {
      query["aliuid"] = request.aliuid;
    }

    if (!$dara.isNull(request.definitionCode)) {
      query["definitionCode"] = request.definitionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FindLatestUserCode",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FindLatestUserCodeResponse>(await this.callApi(params, req, runtime), new $_model.FindLatestUserCodeResponse({}));
  }

  /**
   * @param request - FindLatestUserCodeRequest
   * @returns FindLatestUserCodeResponse
   */
  async findLatestUserCode(request: $_model.FindLatestUserCodeRequest): Promise<$_model.FindLatestUserCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.findLatestUserCodeWithOptions(request, runtime);
  }

  /**
   * @param request - GetClickDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetClickDetailResponse
   */
  async getClickDetailWithOptions(request: $_model.GetClickDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetClickDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.needToDecrypt)) {
      query["needToDecrypt"] = request.needToDecrypt;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetClickDetail",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetClickDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetClickDetailResponse({}));
  }

  /**
   * @param request - GetClickDetailRequest
   * @returns GetClickDetailResponse
   */
  async getClickDetail(request: $_model.GetClickDetailRequest): Promise<$_model.GetClickDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getClickDetailWithOptions(request, runtime);
  }

  /**
   * @param request - GetPromotionClickDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPromotionClickDetailResponse
   */
  async getPromotionClickDetailWithOptions(request: $_model.GetPromotionClickDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPromotionClickDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.needToDecrypt)) {
      query["needToDecrypt"] = request.needToDecrypt;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPromotionClickDetail",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPromotionClickDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetPromotionClickDetailResponse({}));
  }

  /**
   * @param request - GetPromotionClickDetailRequest
   * @returns GetPromotionClickDetailResponse
   */
  async getPromotionClickDetail(request: $_model.GetPromotionClickDetailRequest): Promise<$_model.GetPromotionClickDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPromotionClickDetailWithOptions(request, runtime);
  }

  /**
   * @param request - SaveCodeCommonUseLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveCodeCommonUseLogResponse
   */
  async saveCodeCommonUseLogWithOptions(request: $_model.SaveCodeCommonUseLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SaveCodeCommonUseLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.codeId)) {
      query["codeId"] = request.codeId;
    }

    if (!$dara.isNull(request.memo)) {
      query["memo"] = request.memo;
    }

    if (!$dara.isNull(request.usedAliyunId)) {
      query["usedAliyunId"] = request.usedAliyunId;
    }

    if (!$dara.isNull(request.usedScene)) {
      query["usedScene"] = request.usedScene;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["usedTime"] = request.usedTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveCodeCommonUseLog",
      version: "2016-12-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveCodeCommonUseLogResponse>(await this.callApi(params, req, runtime), new $_model.SaveCodeCommonUseLogResponse({}));
  }

  /**
   * @param request - SaveCodeCommonUseLogRequest
   * @returns SaveCodeCommonUseLogResponse
   */
  async saveCodeCommonUseLog(request: $_model.SaveCodeCommonUseLogRequest): Promise<$_model.SaveCodeCommonUseLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.saveCodeCommonUseLogWithOptions(request, runtime);
  }

}
