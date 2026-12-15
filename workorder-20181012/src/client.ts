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
    this._productId = "Workorder";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'ap-northeast-1': "workorder.ap-northeast-1.aliyuncs.com",
      'ap-southeast-1': "workorder.ap-southeast-1.aliyuncs.com",
      'ap-northeast-2': "pai-dlc.ap-northeast-2.aliyuncs.com",
      'ap-southeast-6': "r-kvstore.ap-southeast-6.aliyuncs.com",
      'ap-southeast-7': "clickhouse.aliyuncs.com",
      'ap-southeast-8': "mongodb.ap-southeast-8.aliyuncs.com",
      'cn-fuzhou': "cs.cn-fuzhou.aliyuncs.com",
      'cn-guangzhou': "imm.cn-guangzhou.aliyuncs.com",
      'cn-heyuan': "vpc.cn-heyuan.aliyuncs.com",
      'cn-nanjing': "nlb.cn-nanjing.aliyuncs.com",
      'cn-wuhan-lr': "dts.cn-wuhan-lr.aliyuncs.com",
      'cn-wulanchabu': "paillmtrace.cn-wulanchabu.aliyuncs.com",
      'cn-zhengzhou-jva': "mse.cn-zhengzhou-jva.aliyuncs.com",
      'cn-zhongwei': "eflo-controller.cn-zhongwei.aliyuncs.com",
      'mq-internet-access': "ons-share.aliyuncs.com",
      'us-southeast-1': "oos.us-southeast-1.aliyuncs.com",
      'sa-east-1': "acc.sa-east-1.aliyuncs.com",
      'na-south-1': "mongodb.na-south-1.aliyuncs.com",
      'eu-west-3': "kms.eu-west-3.aliyuncs.com",
      'eu-west-2': "nas.eu-west-2.aliyuncs.com",
      public: "acm.public.aliyuncs.com",
      'me-central-1': "mse.me-central-1.aliyuncs.com",
      'cn-wulanchabu-gic-1': "cs.cn-wulanchabu-gic-1.aliyuncs.com",
      'cn-heyuan-acdr-1': "ros.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("workorder", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * @param request - GetAttachTempURLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAttachTempURLResponse
   */
  async getAttachTempURLWithOptions(request: $_model.GetAttachTempURLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAttachTempURLResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attachId)) {
      query["AttachId"] = request.attachId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAttachTempURL",
      version: "2018-10-12",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAttachTempURLResponse>(await this.callApi(params, req, runtime), new $_model.GetAttachTempURLResponse({}));
  }

  /**
   * @param request - GetAttachTempURLRequest
   * @returns GetAttachTempURLResponse
   */
  async getAttachTempURL(request: $_model.GetAttachTempURLRequest): Promise<$_model.GetAttachTempURLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAttachTempURLWithOptions(request, runtime);
  }

}
