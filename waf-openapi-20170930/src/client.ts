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
    this._productId = "waf-openapi";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-qingdao': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-beijing': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-chengdu': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-zhangjiakou': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-huhehaote': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-hangzhou': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-shanghai': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-shenzhen': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-heyuan': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-wulanchabu': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-hongkong': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'ap-southeast-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'ap-southeast-2': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'ap-southeast-3': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'ap-southeast-5': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'eu-west-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'us-west-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'us-east-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'eu-central-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'me-east-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'ap-south-1': "wafopenapi.ap-southeast-1.aliyuncs.com",
      'cn-shanghai-finance-1': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-shenzhen-finance-1': "wafopenapi.cn-hangzhou.aliyuncs.com",
      'cn-north-2-gov-1': "wafopenapi.cn-hangzhou.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("waf-openapi", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 测试
   * 
   * @param request - AppOpenAckRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AppOpenAckResponse
   */
  async appOpenAckWithOptions(request: $_model.AppOpenAckRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AppOpenAckResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ack)) {
      query["Ack"] = request.ack;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.asyncMethod)) {
      query["AsyncMethod"] = request.asyncMethod;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.serviceId)) {
      query["ServiceId"] = request.serviceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AppOpenAck",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AppOpenAckResponse>(await this.callApi(params, req, runtime), new $_model.AppOpenAckResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - AppOpenAckRequest
   * @returns AppOpenAckResponse
   */
  async appOpenAck(request: $_model.AppOpenAckRequest): Promise<$_model.AppOpenAckResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.appOpenAckWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - CreateDomainConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDomainConfigResponse
   */
  async createDomainConfigWithOptions(request: $_model.CreateDomainConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDomainConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caller)) {
      query["Caller"] = request.caller;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.httpPort)) {
      query["HttpPort"] = request.httpPort;
    }

    if (!$dara.isNull(request.httpToUserIp)) {
      query["HttpToUserIp"] = request.httpToUserIp;
    }

    if (!$dara.isNull(request.httpsPort)) {
      query["HttpsPort"] = request.httpsPort;
    }

    if (!$dara.isNull(request.httpsRedirect)) {
      query["HttpsRedirect"] = request.httpsRedirect;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isAccessProduct)) {
      query["IsAccessProduct"] = request.isAccessProduct;
    }

    if (!$dara.isNull(request.isNonStandardPort)) {
      query["IsNonStandardPort"] = request.isNonStandardPort;
    }

    if (!$dara.isNull(request.loadBalancing)) {
      query["LoadBalancing"] = request.loadBalancing;
    }

    if (!$dara.isNull(request.protocols)) {
      query["Protocols"] = request.protocols;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.rsType)) {
      query["RsType"] = request.rsType;
    }

    if (!$dara.isNull(request.sourceIps)) {
      query["SourceIps"] = request.sourceIps;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDomainConfig",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDomainConfigResponse>(await this.callApi(params, req, runtime), new $_model.CreateDomainConfigResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - CreateDomainConfigRequest
   * @returns CreateDomainConfigResponse
   */
  async createDomainConfig(request: $_model.CreateDomainConfigRequest): Promise<$_model.CreateDomainConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDomainConfigWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeDomainNamesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainNamesResponse
   */
  async describeDomainNamesWithOptions(request: $_model.DescribeDomainNamesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainNamesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainNames",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainNamesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainNamesResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeDomainNamesRequest
   * @returns DescribeDomainNamesResponse
   */
  async describeDomainNames(request: $_model.DescribeDomainNamesRequest): Promise<$_model.DescribeDomainNamesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainNamesWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeDomainsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainsResponse
   */
  async describeDomainsWithOptions(request: $_model.DescribeDomainsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomains",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainsResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeDomainsRequest
   * @returns DescribeDomainsResponse
   */
  async describeDomains(request: $_model.DescribeDomainsRequest): Promise<$_model.DescribeDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainsWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeHttpsCertInUseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHttpsCertInUseResponse
   */
  async describeHttpsCertInUseWithOptions(request: $_model.DescribeHttpsCertInUseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHttpsCertInUseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHttpsCertInUse",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHttpsCertInUseResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHttpsCertInUseResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeHttpsCertInUseRequest
   * @returns DescribeHttpsCertInUseResponse
   */
  async describeHttpsCertInUse(request: $_model.DescribeHttpsCertInUseRequest): Promise<$_model.DescribeHttpsCertInUseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHttpsCertInUseWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeNeedUpgradeDomainLimitRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNeedUpgradeDomainLimitResponse
   */
  async describeNeedUpgradeDomainLimitWithOptions(request: $_model.DescribeNeedUpgradeDomainLimitRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNeedUpgradeDomainLimitResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNeedUpgradeDomainLimit",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNeedUpgradeDomainLimitResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNeedUpgradeDomainLimitResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeNeedUpgradeDomainLimitRequest
   * @returns DescribeNeedUpgradeDomainLimitResponse
   */
  async describeNeedUpgradeDomainLimit(request: $_model.DescribeNeedUpgradeDomainLimitRequest): Promise<$_model.DescribeNeedUpgradeDomainLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNeedUpgradeDomainLimitWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribePackageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePackageResponse
   */
  async describePackageWithOptions(request: $_model.DescribePackageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePackageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePackage",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePackageResponse>(await this.callApi(params, req, runtime), new $_model.DescribePackageResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribePackageRequest
   * @returns DescribePackageResponse
   */
  async describePackage(request: $_model.DescribePackageRequest): Promise<$_model.DescribePackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePackageWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeQpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeQpsResponse
   */
  async describeQpsWithOptions(request: $_model.DescribeQpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeQpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endMillisecond)) {
      query["EndMillisecond"] = request.endMillisecond;
    }

    if (!$dara.isNull(request.field)) {
      query["Field"] = request.field;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startMillisecond)) {
      query["StartMillisecond"] = request.startMillisecond;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeQps",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeQpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeQpsResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeQpsRequest
   * @returns DescribeQpsResponse
   */
  async describeQps(request: $_model.DescribeQpsRequest): Promise<$_model.DescribeQpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeQpsWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeRegionStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionStatusResponse
   */
  async describeRegionStatusWithOptions(request: $_model.DescribeRegionStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceSource)) {
      query["InstanceSource"] = request.instanceSource;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegionStatus",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionStatusResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeRegionStatusRequest
   * @returns DescribeRegionStatusResponse
   */
  async describeRegionStatus(request: $_model.DescribeRegionStatusRequest): Promise<$_model.DescribeRegionStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionStatusWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - ModifyDomainConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDomainConfigResponse
   */
  async modifyDomainConfigWithOptions(request: $_model.ModifyDomainConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDomainConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caller)) {
      query["Caller"] = request.caller;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.httpPort)) {
      query["HttpPort"] = request.httpPort;
    }

    if (!$dara.isNull(request.httpToUserIp)) {
      query["HttpToUserIp"] = request.httpToUserIp;
    }

    if (!$dara.isNull(request.httpsPort)) {
      query["HttpsPort"] = request.httpsPort;
    }

    if (!$dara.isNull(request.httpsRedirect)) {
      query["HttpsRedirect"] = request.httpsRedirect;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isAccessProduct)) {
      query["IsAccessProduct"] = request.isAccessProduct;
    }

    if (!$dara.isNull(request.isNonStandardPort)) {
      query["IsNonStandardPort"] = request.isNonStandardPort;
    }

    if (!$dara.isNull(request.loadBalancing)) {
      query["LoadBalancing"] = request.loadBalancing;
    }

    if (!$dara.isNull(request.protocols)) {
      query["Protocols"] = request.protocols;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.rsType)) {
      query["RsType"] = request.rsType;
    }

    if (!$dara.isNull(request.sourceIps)) {
      query["SourceIps"] = request.sourceIps;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDomainConfig",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDomainConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDomainConfigResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - ModifyDomainConfigRequest
   * @returns ModifyDomainConfigResponse
   */
  async modifyDomainConfig(request: $_model.ModifyDomainConfigRequest): Promise<$_model.ModifyDomainConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDomainConfigWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - ModifyDomainPackageCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDomainPackageCountResponse
   */
  async modifyDomainPackageCountWithOptions(request: $_model.ModifyDomainPackageCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDomainPackageCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainPackageCount)) {
      query["DomainPackageCount"] = request.domainPackageCount;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDomainPackageCount",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDomainPackageCountResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDomainPackageCountResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - ModifyDomainPackageCountRequest
   * @returns ModifyDomainPackageCountResponse
   */
  async modifyDomainPackageCount(request: $_model.ModifyDomainPackageCountRequest): Promise<$_model.ModifyDomainPackageCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDomainPackageCountWithOptions(request, runtime);
  }

  /**
   * 测试
   * 
   * @param request - ModifyWafSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyWafSwitchResponse
   */
  async modifyWafSwitchWithOptions(request: $_model.ModifyWafSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyWafSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caller)) {
      query["Caller"] = request.caller;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.serviceOn)) {
      query["ServiceOn"] = request.serviceOn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyWafSwitch",
      version: "2017-09-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyWafSwitchResponse>(await this.callApi(params, req, runtime), new $_model.ModifyWafSwitchResponse({}));
  }

  /**
   * 测试
   * 
   * @param request - ModifyWafSwitchRequest
   * @returns ModifyWafSwitchResponse
   */
  async modifyWafSwitch(request: $_model.ModifyWafSwitchRequest): Promise<$_model.ModifyWafSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyWafSwitchWithOptions(request, runtime);
  }

}
