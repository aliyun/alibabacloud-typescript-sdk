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
   * Uploads the certificate and private key for an added domain name.
   * 
   * @remarks
   * Updates the uploaded certificate and private key for a specified domain name.
   * 
   * @param request - CreateCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCertificateResponse
   */
  async createCertificateWithOptions(request: $_model.CreateCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.certificate)) {
      query["Certificate"] = request.certificate;
    }

    if (!$dara.isNull(request.certificateName)) {
      query["CertificateName"] = request.certificateName;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.privateKey)) {
      query["PrivateKey"] = request.privateKey;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCertificate",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateCertificateResponse({}));
  }

  /**
   * Uploads the certificate and private key for an added domain name.
   * 
   * @remarks
   * Updates the uploaded certificate and private key for a specified domain name.
   * 
   * @param request - CreateCertificateRequest
   * @returns CreateCertificateResponse
   */
  async createCertificate(request: $_model.CreateCertificateRequest): Promise<$_model.CreateCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCertificateWithOptions(request, runtime);
  }

  /**
   * Creates a certificate for a specified domain name based on the certificate ID.
   * 
   * @remarks
   * This operation adds an SSL certificate to a specified domain name by using the certificate ID. Before you call this operation, you can call [DescribeCertificates](https://help.aliyun.com/document_detail/160783.html) to query the IDs of all SSL certificates associated with the domain name. To ensure system stability, the queries per second (QPS) limit per user is 10. If this limit is exceeded, API calls are throttled, which may affect your services. Plan your API calls accordingly.
   * 
   * @param request - CreateCertificateByCertificateIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCertificateByCertificateIdResponse
   */
  async createCertificateByCertificateIdWithOptions(request: $_model.CreateCertificateByCertificateIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCertificateByCertificateIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.certificateId)) {
      query["CertificateId"] = request.certificateId;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCertificateByCertificateId",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCertificateByCertificateIdResponse>(await this.callApi(params, req, runtime), new $_model.CreateCertificateByCertificateIdResponse({}));
  }

  /**
   * Creates a certificate for a specified domain name based on the certificate ID.
   * 
   * @remarks
   * This operation adds an SSL certificate to a specified domain name by using the certificate ID. Before you call this operation, you can call [DescribeCertificates](https://help.aliyun.com/document_detail/160783.html) to query the IDs of all SSL certificates associated with the domain name. To ensure system stability, the queries per second (QPS) limit per user is 10. If this limit is exceeded, API calls are throttled, which may affect your services. Plan your API calls accordingly.
   * 
   * @param request - CreateCertificateByCertificateIdRequest
   * @returns CreateCertificateByCertificateIdResponse
   */
  async createCertificateByCertificateId(request: $_model.CreateCertificateByCertificateIdRequest): Promise<$_model.CreateCertificateByCertificateIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCertificateByCertificateIdWithOptions(request, runtime);
  }

  /**
   * Adds a domain name to a WAF instance for protection.
   * 
   * @param request - CreateDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDomainResponse
   */
  async createDomainWithOptions(request: $_model.CreateDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessHeaderMode)) {
      query["AccessHeaderMode"] = request.accessHeaderMode;
    }

    if (!$dara.isNull(request.accessHeaders)) {
      query["AccessHeaders"] = request.accessHeaders;
    }

    if (!$dara.isNull(request.accessType)) {
      query["AccessType"] = request.accessType;
    }

    if (!$dara.isNull(request.cloudNativeInstances)) {
      query["CloudNativeInstances"] = request.cloudNativeInstances;
    }

    if (!$dara.isNull(request.clusterType)) {
      query["ClusterType"] = request.clusterType;
    }

    if (!$dara.isNull(request.connectionTime)) {
      query["ConnectionTime"] = request.connectionTime;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.http2Port)) {
      query["Http2Port"] = request.http2Port;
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

    if (!$dara.isNull(request.ipFollowStatus)) {
      query["IpFollowStatus"] = request.ipFollowStatus;
    }

    if (!$dara.isNull(request.isAccessProduct)) {
      query["IsAccessProduct"] = request.isAccessProduct;
    }

    if (!$dara.isNull(request.keepalive)) {
      query["Keepalive"] = request.keepalive;
    }

    if (!$dara.isNull(request.keepaliveRequests)) {
      query["KeepaliveRequests"] = request.keepaliveRequests;
    }

    if (!$dara.isNull(request.keepaliveTimeout)) {
      query["KeepaliveTimeout"] = request.keepaliveTimeout;
    }

    if (!$dara.isNull(request.loadBalancing)) {
      query["LoadBalancing"] = request.loadBalancing;
    }

    if (!$dara.isNull(request.logHeaders)) {
      query["LogHeaders"] = request.logHeaders;
    }

    if (!$dara.isNull(request.readTime)) {
      query["ReadTime"] = request.readTime;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.retry)) {
      query["Retry"] = request.retry;
    }

    if (!$dara.isNull(request.sniHost)) {
      query["SniHost"] = request.sniHost;
    }

    if (!$dara.isNull(request.sniStatus)) {
      query["SniStatus"] = request.sniStatus;
    }

    if (!$dara.isNull(request.sourceIps)) {
      query["SourceIps"] = request.sourceIps;
    }

    if (!$dara.isNull(request.writeTime)) {
      query["WriteTime"] = request.writeTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDomain",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDomainResponse>(await this.callApi(params, req, runtime), new $_model.CreateDomainResponse({}));
  }

  /**
   * Adds a domain name to a WAF instance for protection.
   * 
   * @param request - CreateDomainRequest
   * @returns CreateDomainResponse
   */
  async createDomain(request: $_model.CreateDomainRequest): Promise<$_model.CreateDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDomainWithOptions(request, runtime);
  }

  /**
   * Creates a configuration rule in a specified Web Application Firewall (WAF) protection module, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting.
   * 
   * @remarks
   * This operation creates a rule configuration in a specified WAF protection module, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting. You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * Note: To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - CreateProtectionModuleRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProtectionModuleRuleResponse
   */
  async createProtectionModuleRuleWithOptions(request: $_model.CreateProtectionModuleRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProtectionModuleRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.rule)) {
      query["Rule"] = request.rule;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProtectionModuleRule",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProtectionModuleRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateProtectionModuleRuleResponse({}));
  }

  /**
   * Creates a configuration rule in a specified Web Application Firewall (WAF) protection module, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting.
   * 
   * @remarks
   * This operation creates a rule configuration in a specified WAF protection module, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting. You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * Note: To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - CreateProtectionModuleRuleRequest
   * @returns CreateProtectionModuleRuleResponse
   */
  async createProtectionModuleRule(request: $_model.CreateProtectionModuleRuleRequest): Promise<$_model.CreateProtectionModuleRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProtectionModuleRuleWithOptions(request, runtime);
  }

  /**
   * Deletes the configuration of a specified domain name.
   * 
   * @param request - DeleteDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDomainResponse
   */
  async deleteDomainWithOptions(request: $_model.DeleteDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDomain",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDomainResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDomainResponse({}));
  }

  /**
   * Deletes the configuration of a specified domain name.
   * 
   * @param request - DeleteDomainRequest
   * @returns DeleteDomainResponse
   */
  async deleteDomain(request: $_model.DeleteDomainRequest): Promise<$_model.DeleteDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDomainWithOptions(request, runtime);
  }

  /**
   * Releases a pay-as-you-go Web Application Firewall (WAF) instance or an expired subscription instance.
   * 
   * @remarks
   * After an instance is released, all data related to the instance is permanently lost and unrecoverable. Proceed with caution.
   * 
   * @param request - DeleteInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceResponse
   */
  async deleteInstanceWithOptions(request: $_model.DeleteInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstance",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceResponse({}));
  }

  /**
   * Releases a pay-as-you-go Web Application Firewall (WAF) instance or an expired subscription instance.
   * 
   * @remarks
   * After an instance is released, all data related to the instance is permanently lost and unrecoverable. Proceed with caution.
   * 
   * @param request - DeleteInstanceRequest
   * @returns DeleteInstanceResponse
   */
  async deleteInstance(request: $_model.DeleteInstanceRequest): Promise<$_model.DeleteInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes a rule configured in a specified protection module.
   * 
   * @remarks
   * This operation deletes a rule configured in a specified protection module. To ensure system stability, the queries per second (QPS) limit per user is 10. If you exceed this limit, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - DeleteProtectionModuleRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProtectionModuleRuleResponse
   */
  async deleteProtectionModuleRuleWithOptions(request: $_model.DeleteProtectionModuleRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProtectionModuleRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProtectionModuleRule",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProtectionModuleRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProtectionModuleRuleResponse({}));
  }

  /**
   * Deletes a rule configured in a specified protection module.
   * 
   * @remarks
   * This operation deletes a rule configured in a specified protection module. To ensure system stability, the queries per second (QPS) limit per user is 10. If you exceed this limit, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - DeleteProtectionModuleRuleRequest
   * @returns DeleteProtectionModuleRuleResponse
   */
  async deleteProtectionModuleRule(request: $_model.DeleteProtectionModuleRuleRequest): Promise<$_model.DeleteProtectionModuleRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProtectionModuleRuleWithOptions(request, runtime);
  }

  /**
   * Checks whether the uploaded certificate and private key match for the configuration of a specified domain name.
   * 
   * @param request - DescribeCertMatchStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCertMatchStatusResponse
   */
  async describeCertMatchStatusWithOptions(request: $_model.DescribeCertMatchStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCertMatchStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.certificate)) {
      query["Certificate"] = request.certificate;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.privateKey)) {
      query["PrivateKey"] = request.privateKey;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCertMatchStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCertMatchStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCertMatchStatusResponse({}));
  }

  /**
   * Checks whether the uploaded certificate and private key match for the configuration of a specified domain name.
   * 
   * @param request - DescribeCertMatchStatusRequest
   * @returns DescribeCertMatchStatusResponse
   */
  async describeCertMatchStatus(request: $_model.DescribeCertMatchStatusRequest): Promise<$_model.DescribeCertMatchStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCertMatchStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the available existing certificates for a specified domain name, which are certificates already managed in SSL Certificates Service.
   * 
   * @remarks
   * This operation queries the SSL certificates associated with a domain name. These certificates are purchased through Alibaba Cloud SSL Certificates Service or uploaded to the service for hosting. The query returns information such as the certificate ID, name, associated domain names, and Subject Alternative Name (SAN) extension attributes. To ensure system stability, the queries per second (QPS) limit per user is 10. If this limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeCertificatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCertificatesResponse
   */
  async describeCertificatesWithOptions(request: $_model.DescribeCertificatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCertificatesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCertificates",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCertificatesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCertificatesResponse({}));
  }

  /**
   * Retrieves the available existing certificates for a specified domain name, which are certificates already managed in SSL Certificates Service.
   * 
   * @remarks
   * This operation queries the SSL certificates associated with a domain name. These certificates are purchased through Alibaba Cloud SSL Certificates Service or uploaded to the service for hosting. The query returns information such as the certificate ID, name, associated domain names, and Subject Alternative Name (SAN) extension attributes. To ensure system stability, the queries per second (QPS) limit per user is 10. If this limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeCertificatesRequest
   * @returns DescribeCertificatesResponse
   */
  async describeCertificates(request: $_model.DescribeCertificatesRequest): Promise<$_model.DescribeCertificatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCertificatesWithOptions(request, runtime);
  }

  /**
   * Queries the configuration information of a domain name added to WAF.
   * 
   * @param request - DescribeDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainResponse
   */
  async describeDomainWithOptions(request: $_model.DescribeDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomain",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainResponse({}));
  }

  /**
   * Queries the configuration information of a domain name added to WAF.
   * 
   * @param request - DescribeDomainRequest
   * @returns DescribeDomainResponse
   */
  async describeDomain(request: $_model.DescribeDomainRequest): Promise<$_model.DescribeDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainWithOptions(request, runtime);
  }

  /**
   * Queries the detailed configurations of domain names added to WAF for protection.
   * 
   * @remarks
   * This operation queries the detailed configurations of domain names added to WAF for protection, such as the CNAME address, origin server addresses, and HTTP and HTTPS port lists. To ensure system stability, the queries per second (QPS) limit per user is 50. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeDomainAdvanceConfigsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainAdvanceConfigsResponse
   */
  async describeDomainAdvanceConfigsWithOptions(request: $_model.DescribeDomainAdvanceConfigsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainAdvanceConfigsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainList)) {
      query["DomainList"] = request.domainList;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainAdvanceConfigs",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainAdvanceConfigsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainAdvanceConfigsResponse({}));
  }

  /**
   * Queries the detailed configurations of domain names added to WAF for protection.
   * 
   * @remarks
   * This operation queries the detailed configurations of domain names added to WAF for protection, such as the CNAME address, origin server addresses, and HTTP and HTTPS port lists. To ensure system stability, the queries per second (QPS) limit per user is 50. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeDomainAdvanceConfigsRequest
   * @returns DescribeDomainAdvanceConfigsResponse
   */
  async describeDomainAdvanceConfigs(request: $_model.DescribeDomainAdvanceConfigsRequest): Promise<$_model.DescribeDomainAdvanceConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainAdvanceConfigsWithOptions(request, runtime);
  }

  /**
   * Queries the basic configurations of website domains that are added to WAF for protection.
   * 
   * @remarks
   * This operation performs a paging query on the basic configurations (hereinafter referred to as domain configurations) of website domains that are added to WAF for protection. The configurations include the status of domain configurations and the status and mode of default protection modules, such as the rule protection engine, HTTP flood protection, and custom mitigation policy. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If you call the API beyond the limit, the requests will be throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeDomainBasicConfigsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainBasicConfigsResponse
   */
  async describeDomainBasicConfigsWithOptions(request: $_model.DescribeDomainBasicConfigsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainBasicConfigsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessType)) {
      query["AccessType"] = request.accessType;
    }

    if (!$dara.isNull(request.cloudNativeProductId)) {
      query["CloudNativeProductId"] = request.cloudNativeProductId;
    }

    if (!$dara.isNull(request.domainKey)) {
      query["DomainKey"] = request.domainKey;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainBasicConfigs",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainBasicConfigsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainBasicConfigsResponse({}));
  }

  /**
   * Queries the basic configurations of website domains that are added to WAF for protection.
   * 
   * @remarks
   * This operation performs a paging query on the basic configurations (hereinafter referred to as domain configurations) of website domains that are added to WAF for protection. The configurations include the status of domain configurations and the status and mode of default protection modules, such as the rule protection engine, HTTP flood protection, and custom mitigation policy. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If you call the API beyond the limit, the requests will be throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeDomainBasicConfigsRequest
   * @returns DescribeDomainBasicConfigsResponse
   */
  async describeDomainBasicConfigs(request: $_model.DescribeDomainBasicConfigsRequest): Promise<$_model.DescribeDomainBasicConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainBasicConfigsWithOptions(request, runtime);
  }

  /**
   * Invokes DescribeDomainList to perform a paged query for the list of domain names added to WAF protection with paging support.
   * 
   * @remarks
   * This operation can also be used to query all domain names added to WAF protection, but it does not support paged query (that is, it can only return all domain names at once without paging). For scenarios with a large number of domain names, invoke this operation to perform a paged query (which displays results by paging and supports conditional query).
   * 
   * @param request - DescribeDomainListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainListResponse
   */
  async describeDomainListWithOptions(request: $_model.DescribeDomainListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.domainNames)) {
      query["DomainNames"] = request.domainNames;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isSub)) {
      query["IsSub"] = request.isSub;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainList",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainListResponse({}));
  }

  /**
   * Invokes DescribeDomainList to perform a paged query for the list of domain names added to WAF protection with paging support.
   * 
   * @remarks
   * This operation can also be used to query all domain names added to WAF protection, but it does not support paged query (that is, it can only return all domain names at once without paging). For scenarios with a large number of domain names, invoke this operation to perform a paged query (which displays results by paging and supports conditional query).
   * 
   * @param request - DescribeDomainListRequest
   * @returns DescribeDomainListResponse
   */
  async describeDomainList(request: $_model.DescribeDomainListRequest): Promise<$_model.DescribeDomainListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainListWithOptions(request, runtime);
  }

  /**
   * Queries the list of domain names added to a specified WAF instance.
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

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainNames",
      version: "2019-09-10",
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
   * Queries the list of domain names added to a specified WAF instance.
   * 
   * @param request - DescribeDomainNamesRequest
   * @returns DescribeDomainNamesResponse
   */
  async describeDomainNames(request: $_model.DescribeDomainNamesRequest): Promise<$_model.DescribeDomainNamesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainNamesWithOptions(request, runtime);
  }

  /**
   * Queries the ID of the protection rule group bound to a domain name and the status of the intelligent rule hosting feature.
   * 
   * @remarks
   * Queries the ID of the protection rule group bound to a specified domain name and the status of the intelligent rule hosting feature in the rule protection engine.
   * Note that to ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - DescribeDomainRuleGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDomainRuleGroupResponse
   */
  async describeDomainRuleGroupWithOptions(request: $_model.DescribeDomainRuleGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDomainRuleGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDomainRuleGroup",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDomainRuleGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDomainRuleGroupResponse({}));
  }

  /**
   * Queries the ID of the protection rule group bound to a domain name and the status of the intelligent rule hosting feature.
   * 
   * @remarks
   * Queries the ID of the protection rule group bound to a specified domain name and the status of the intelligent rule hosting feature in the rule protection engine.
   * Note that to ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - DescribeDomainRuleGroupRequest
   * @returns DescribeDomainRuleGroupResponse
   */
  async describeDomainRuleGroup(request: $_model.DescribeDomainRuleGroupRequest): Promise<$_model.DescribeDomainRuleGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDomainRuleGroupWithOptions(request, runtime);
  }

  /**
   * Queries the details of the WAF instance within the current Alibaba Cloud account.
   * 
   * @remarks
   * This operation queries the details of the WAF instance within the current Alibaba Cloud account, such as the instance ID, edition, status, and expiration time. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeInstanceInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceInfoResponse
   */
  async describeInstanceInfoWithOptions(request: $_model.DescribeInstanceInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceInfo",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceInfoResponse({}));
  }

  /**
   * Queries the details of the WAF instance within the current Alibaba Cloud account.
   * 
   * @remarks
   * This operation queries the details of the WAF instance within the current Alibaba Cloud account, such as the instance ID, edition, status, and expiration time. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeInstanceInfoRequest
   * @returns DescribeInstanceInfoResponse
   */
  async describeInstanceInfo(request: $_model.DescribeInstanceInfoRequest): Promise<$_model.DescribeInstanceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceInfoWithOptions(request, runtime);
  }

  /**
   * Queries the specification information of a WAF instance.
   * 
   * @param request - DescribeInstanceSpecInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceSpecInfoResponse
   */
  async describeInstanceSpecInfoWithOptions(request: $_model.DescribeInstanceSpecInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceSpecInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceSpecInfo",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceSpecInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceSpecInfoResponse({}));
  }

  /**
   * Queries the specification information of a WAF instance.
   * 
   * @param request - DescribeInstanceSpecInfoRequest
   * @returns DescribeInstanceSpecInfoResponse
   */
  async describeInstanceSpecInfo(request: $_model.DescribeInstanceSpecInfoRequest): Promise<$_model.DescribeInstanceSpecInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceSpecInfoWithOptions(request, runtime);
  }

  /**
   * Queries the log collection status of domain names that are added to WAF for protection.
   * 
   * @param request - DescribeLogServiceStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLogServiceStatusResponse
   */
  async describeLogServiceStatusWithOptions(request: $_model.DescribeLogServiceStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLogServiceStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainNames)) {
      query["DomainNames"] = request.domainNames;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLogServiceStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLogServiceStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLogServiceStatusResponse({}));
  }

  /**
   * Queries the log collection status of domain names that are added to WAF for protection.
   * 
   * @param request - DescribeLogServiceStatusRequest
   * @returns DescribeLogServiceStatusResponse
   */
  async describeLogServiceStatus(request: $_model.DescribeLogServiceStatusRequest): Promise<$_model.DescribeLogServiceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLogServiceStatusWithOptions(request, runtime);
  }

  /**
   * Queries the region codes supported by the region-level IP blacklist of WAF.
   * 
   * @remarks
   * Queries the region codes supported by the region-level IP blacklist of Web Application Firewall (WAF). To ensure system stability, the queries per second (QPS) limit per user is 100. If this limit is exceeded, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleCodeConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionModuleCodeConfigResponse
   */
  async describeProtectionModuleCodeConfigWithOptions(request: $_model.DescribeProtectionModuleCodeConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionModuleCodeConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.codeType)) {
      query["CodeType"] = request.codeType;
    }

    if (!$dara.isNull(request.codeValue)) {
      query["CodeValue"] = request.codeValue;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionModuleCodeConfig",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionModuleCodeConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionModuleCodeConfigResponse({}));
  }

  /**
   * Queries the region codes supported by the region-level IP blacklist of WAF.
   * 
   * @remarks
   * Queries the region codes supported by the region-level IP blacklist of Web Application Firewall (WAF). To ensure system stability, the queries per second (QPS) limit per user is 100. If this limit is exceeded, API calls are throttled, which may affect your services. Call this API at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleCodeConfigRequest
   * @returns DescribeProtectionModuleCodeConfigResponse
   */
  async describeProtectionModuleCodeConfig(request: $_model.DescribeProtectionModuleCodeConfigRequest): Promise<$_model.DescribeProtectionModuleCodeConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionModuleCodeConfigWithOptions(request, runtime);
  }

  /**
   * Queries the current protection pattern configured for a specified domain name, such as the regular expression protection engine, big data deep learning engine, HTTP flood protection, data risk control, and proactive defense.
   * 
   * @remarks
   * This operation queries the current protection pattern used by a specified protection module in the website protection settings. Protection modules include the rule protection engine, deep learning engine, HTTP flood protection, data risk control, and proactive defense.
   * You can set the **DefenseType** parameter to specify the protection module to query. For more information about the valid values of this parameter, see the description of the **DefenseType** request parameter.
   * Before you call this operation, you must call the [CreateDomain](https://help.aliyun.com/document_detail/160780.html) operation to create a website configuration and add the domain name of your website to WAF for protection.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, the system throttles your requests, which may affect your business. Call the API at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionModuleModeResponse
   */
  async describeProtectionModuleModeWithOptions(request: $_model.DescribeProtectionModuleModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionModuleModeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionModuleMode",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionModuleModeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionModuleModeResponse({}));
  }

  /**
   * Queries the current protection pattern configured for a specified domain name, such as the regular expression protection engine, big data deep learning engine, HTTP flood protection, data risk control, and proactive defense.
   * 
   * @remarks
   * This operation queries the current protection pattern used by a specified protection module in the website protection settings. Protection modules include the rule protection engine, deep learning engine, HTTP flood protection, data risk control, and proactive defense.
   * You can set the **DefenseType** parameter to specify the protection module to query. For more information about the valid values of this parameter, see the description of the **DefenseType** request parameter.
   * Before you call this operation, you must call the [CreateDomain](https://help.aliyun.com/document_detail/160780.html) operation to create a website configuration and add the domain name of your website to WAF for protection.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded, the system throttles your requests, which may affect your business. Call the API at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleModeRequest
   * @returns DescribeProtectionModuleModeResponse
   */
  async describeProtectionModuleMode(request: $_model.DescribeProtectionModuleModeRequest): Promise<$_model.DescribeProtectionModuleModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionModuleModeWithOptions(request, runtime);
  }

  /**
   * Queries the configuration records of WAF protection features, such as web intrusion prevention, data security, bot management, access control or throttling, and website whitelists.
   * 
   * @remarks
   * Queries the configuration records of rules for a specified WAF protection feature module through a paged query. The modules include web intrusion prevention, data security, bot management, access control or throttling, and website whitelists.
   * You can specify the protection feature module settings by using the **DefenseType** parameter. For more information about the valid values of this parameter, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke this operation properly.
   * 
   * @param request - DescribeProtectionModuleRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionModuleRulesResponse
   */
  async describeProtectionModuleRulesWithOptions(request: $_model.DescribeProtectionModuleRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionModuleRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionModuleRules",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionModuleRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionModuleRulesResponse({}));
  }

  /**
   * Queries the configuration records of WAF protection features, such as web intrusion prevention, data security, bot management, access control or throttling, and website whitelists.
   * 
   * @remarks
   * Queries the configuration records of rules for a specified WAF protection feature module through a paged query. The modules include web intrusion prevention, data security, bot management, access control or throttling, and website whitelists.
   * You can specify the protection feature module settings by using the **DefenseType** parameter. For more information about the valid values of this parameter, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke this operation properly.
   * 
   * @param request - DescribeProtectionModuleRulesRequest
   * @returns DescribeProtectionModuleRulesResponse
   */
  async describeProtectionModuleRules(request: $_model.DescribeProtectionModuleRulesRequest): Promise<$_model.DescribeProtectionModuleRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionModuleRulesWithOptions(request, runtime);
  }

  /**
   * Queries the status of WAF protection features, including web intrusion prevention, data security, advanced protection, bot management, and access control or throttling modules.
   * 
   * @remarks
   * Queries the enabling status of a specified WAF protection feature module. You can set the **DefenseType** parameter to specify the protection feature module to query. For the meaning of specific parameter values, refer to the description of the **DefenseType** request parameter. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionModuleStatusResponse
   */
  async describeProtectionModuleStatusWithOptions(request: $_model.DescribeProtectionModuleStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionModuleStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionModuleStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionModuleStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionModuleStatusResponse({}));
  }

  /**
   * Queries the status of WAF protection features, including web intrusion prevention, data security, advanced protection, bot management, and access control or throttling modules.
   * 
   * @remarks
   * Queries the enabling status of a specified WAF protection feature module. You can set the **DefenseType** parameter to specify the protection feature module to query. For the meaning of specific parameter values, refer to the description of the **DefenseType** request parameter. To ensure system stability, the queries per second (QPS) limit for a single user is 50. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - DescribeProtectionModuleStatusRequest
   * @returns DescribeProtectionModuleStatusResponse
   */
  async describeProtectionModuleStatus(request: $_model.DescribeProtectionModuleStatusRequest): Promise<$_model.DescribeProtectionModuleStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionModuleStatusWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on regular expression rule groups.
   * 
   * @param request - DescribeRuleGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRuleGroupsResponse
   */
  async describeRuleGroupsWithOptions(request: $_model.DescribeRuleGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRuleGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.wafLang)) {
      query["WafLang"] = request.wafLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRuleGroups",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRuleGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRuleGroupsResponse({}));
  }

  /**
   * Performs a paging query on regular expression rule groups.
   * 
   * @param request - DescribeRuleGroupsRequest
   * @returns DescribeRuleGroupsResponse
   */
  async describeRuleGroups(request: $_model.DescribeRuleGroupsRequest): Promise<$_model.DescribeRuleGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRuleGroupsWithOptions(request, runtime);
  }

  /**
   * Performs paging for a paged query of rules in a regular expression rule group.
   * 
   * @param request - DescribeRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRulesResponse
   */
  async describeRulesWithOptions(request: $_model.DescribeRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationType)) {
      query["ApplicationType"] = request.applicationType;
    }

    if (!$dara.isNull(request.cveIdKey)) {
      query["CveIdKey"] = request.cveIdKey;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.protectionType)) {
      query["ProtectionType"] = request.protectionType;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.ruleGroupId)) {
      query["RuleGroupId"] = request.ruleGroupId;
    }

    if (!$dara.isNull(request.ruleIdKey)) {
      query["RuleIdKey"] = request.ruleIdKey;
    }

    if (!$dara.isNull(request.sourceIp)) {
      query["SourceIp"] = request.sourceIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRules",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRulesResponse({}));
  }

  /**
   * Performs paging for a paged query of rules in a regular expression rule group.
   * 
   * @param request - DescribeRulesRequest
   * @returns DescribeRulesResponse
   */
  async describeRules(request: $_model.DescribeRulesRequest): Promise<$_model.DescribeRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRulesWithOptions(request, runtime);
  }

  /**
   * Queries the CIDR blocks of back-to-origin IP addresses used by WAF protection clusters.
   * 
   * @param request - DescribeWafSourceIpSegmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeWafSourceIpSegmentResponse
   */
  async describeWafSourceIpSegmentWithOptions(request: $_model.DescribeWafSourceIpSegmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeWafSourceIpSegmentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeWafSourceIpSegment",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeWafSourceIpSegmentResponse>(await this.callApi(params, req, runtime), new $_model.DescribeWafSourceIpSegmentResponse({}));
  }

  /**
   * Queries the CIDR blocks of back-to-origin IP addresses used by WAF protection clusters.
   * 
   * @param request - DescribeWafSourceIpSegmentRequest
   * @returns DescribeWafSourceIpSegmentResponse
   */
  async describeWafSourceIpSegment(request: $_model.DescribeWafSourceIpSegmentRequest): Promise<$_model.DescribeWafSourceIpSegmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeWafSourceIpSegmentWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an existing domain name.
   * 
   * @param request - ModifyDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDomainResponse
   */
  async modifyDomainWithOptions(request: $_model.ModifyDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessHeaderMode)) {
      query["AccessHeaderMode"] = request.accessHeaderMode;
    }

    if (!$dara.isNull(request.accessHeaders)) {
      query["AccessHeaders"] = request.accessHeaders;
    }

    if (!$dara.isNull(request.accessType)) {
      query["AccessType"] = request.accessType;
    }

    if (!$dara.isNull(request.cloudNativeInstances)) {
      query["CloudNativeInstances"] = request.cloudNativeInstances;
    }

    if (!$dara.isNull(request.clusterType)) {
      query["ClusterType"] = request.clusterType;
    }

    if (!$dara.isNull(request.connectionTime)) {
      query["ConnectionTime"] = request.connectionTime;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.http2Port)) {
      query["Http2Port"] = request.http2Port;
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

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ipFollowStatus)) {
      query["IpFollowStatus"] = request.ipFollowStatus;
    }

    if (!$dara.isNull(request.isAccessProduct)) {
      query["IsAccessProduct"] = request.isAccessProduct;
    }

    if (!$dara.isNull(request.keepalive)) {
      query["Keepalive"] = request.keepalive;
    }

    if (!$dara.isNull(request.keepaliveRequests)) {
      query["KeepaliveRequests"] = request.keepaliveRequests;
    }

    if (!$dara.isNull(request.keepaliveTimeout)) {
      query["KeepaliveTimeout"] = request.keepaliveTimeout;
    }

    if (!$dara.isNull(request.loadBalancing)) {
      query["LoadBalancing"] = request.loadBalancing;
    }

    if (!$dara.isNull(request.logHeaders)) {
      query["LogHeaders"] = request.logHeaders;
    }

    if (!$dara.isNull(request.readTime)) {
      query["ReadTime"] = request.readTime;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.retry)) {
      query["Retry"] = request.retry;
    }

    if (!$dara.isNull(request.sniHost)) {
      query["SniHost"] = request.sniHost;
    }

    if (!$dara.isNull(request.sniStatus)) {
      query["SniStatus"] = request.sniStatus;
    }

    if (!$dara.isNull(request.sourceIps)) {
      query["SourceIps"] = request.sourceIps;
    }

    if (!$dara.isNull(request.writeTime)) {
      query["WriteTime"] = request.writeTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDomain",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDomainResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDomainResponse({}));
  }

  /**
   * Modifies the configuration of an existing domain name.
   * 
   * @param request - ModifyDomainRequest
   * @returns ModifyDomainResponse
   */
  async modifyDomain(request: $_model.ModifyDomainRequest): Promise<$_model.ModifyDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDomainWithOptions(request, runtime);
  }

  /**
   * Enables or disables the IPv6 security protection feature for a specified domain name.
   * 
   * @param request - ModifyDomainIpv6StatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDomainIpv6StatusResponse
   */
  async modifyDomainIpv6StatusWithOptions(request: $_model.ModifyDomainIpv6StatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDomainIpv6StatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.enabled)) {
      query["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDomainIpv6Status",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDomainIpv6StatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDomainIpv6StatusResponse({}));
  }

  /**
   * Enables or disables the IPv6 security protection feature for a specified domain name.
   * 
   * @param request - ModifyDomainIpv6StatusRequest
   * @returns ModifyDomainIpv6StatusResponse
   */
  async modifyDomainIpv6Status(request: $_model.ModifyDomainIpv6StatusRequest): Promise<$_model.ModifyDomainIpv6StatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDomainIpv6StatusWithOptions(request, runtime);
  }

  /**
   * Enables or disables the log search feature for a specified domain name.
   * 
   * @remarks
   * The log search feature has been upgraded to the Simple Log Service for WAF feature. For more information, see [Simple Log Service for WAF](https://help.aliyun.com/document_detail/100503.html). This operation is applicable only to existing users who have the log search feature. To enable or disable Simple Log Service for WAF for a domain name, call the [ModifyLogServiceStatus](https://help.aliyun.com/document_detail/162742.html) operation.
   * 
   * @param request - ModifyLogRetrievalStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyLogRetrievalStatusResponse
   */
  async modifyLogRetrievalStatusWithOptions(request: $_model.ModifyLogRetrievalStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyLogRetrievalStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.enabled)) {
      query["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyLogRetrievalStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyLogRetrievalStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyLogRetrievalStatusResponse({}));
  }

  /**
   * Enables or disables the log search feature for a specified domain name.
   * 
   * @remarks
   * The log search feature has been upgraded to the Simple Log Service for WAF feature. For more information, see [Simple Log Service for WAF](https://help.aliyun.com/document_detail/100503.html). This operation is applicable only to existing users who have the log search feature. To enable or disable Simple Log Service for WAF for a domain name, call the [ModifyLogServiceStatus](https://help.aliyun.com/document_detail/162742.html) operation.
   * 
   * @param request - ModifyLogRetrievalStatusRequest
   * @returns ModifyLogRetrievalStatusResponse
   */
  async modifyLogRetrievalStatus(request: $_model.ModifyLogRetrievalStatusRequest): Promise<$_model.ModifyLogRetrievalStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyLogRetrievalStatusWithOptions(request, runtime);
  }

  /**
   * Enables or disables the log collection feature for a specified domain name.
   * 
   * @remarks
   * Before you enable the log collection feature for a domain name, make sure that the real-time log query and analysis feature is enabled for the WAF instance and that WAF is authorized to deliver recorded logs to your dedicated Logstore in Simple Log Service.
   * For more information, see [Real-time log query and analysis](https://help.aliyun.com/document_detail/100503.html).
   * 
   * @param request - ModifyLogServiceStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyLogServiceStatusResponse
   */
  async modifyLogServiceStatusWithOptions(request: $_model.ModifyLogServiceStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyLogServiceStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.enabled)) {
      query["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyLogServiceStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyLogServiceStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyLogServiceStatusResponse({}));
  }

  /**
   * Enables or disables the log collection feature for a specified domain name.
   * 
   * @remarks
   * Before you enable the log collection feature for a domain name, make sure that the real-time log query and analysis feature is enabled for the WAF instance and that WAF is authorized to deliver recorded logs to your dedicated Logstore in Simple Log Service.
   * For more information, see [Real-time log query and analysis](https://help.aliyun.com/document_detail/100503.html).
   * 
   * @param request - ModifyLogServiceStatusRequest
   * @returns ModifyLogServiceStatusResponse
   */
  async modifyLogServiceStatus(request: $_model.ModifyLogServiceStatusRequest): Promise<$_model.ModifyLogServiceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyLogServiceStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the WAF protection mode for modules such as the RegEx protection engine, big data deep learning engine, CC attack protection, data risk control, and proactive defense.
   * 
   * @remarks
   * You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * 
   * @param request - ModifyProtectionModuleModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyProtectionModuleModeResponse
   */
  async modifyProtectionModuleModeWithOptions(request: $_model.ModifyProtectionModuleModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyProtectionModuleModeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.mode)) {
      query["Mode"] = request.mode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyProtectionModuleMode",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyProtectionModuleModeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyProtectionModuleModeResponse({}));
  }

  /**
   * Modifies the WAF protection mode for modules such as the RegEx protection engine, big data deep learning engine, CC attack protection, data risk control, and proactive defense.
   * 
   * @remarks
   * You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * 
   * @param request - ModifyProtectionModuleModeRequest
   * @returns ModifyProtectionModuleModeResponse
   */
  async modifyProtectionModuleMode(request: $_model.ModifyProtectionModuleModeRequest): Promise<$_model.ModifyProtectionModuleModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyProtectionModuleModeWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration rules of WAF protection features, such as web intrusion prevention, data security, advanced protection, bot management, access control, throttling, and whitelists.
   * 
   * @remarks
   * This operation modifies the rule configurations of a specified WAF protection module, including web intrusion prevention, data security, advanced protection, bot management, access control or throttling, and whitelist modules. You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) is limited to 10 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - ModifyProtectionModuleRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyProtectionModuleRuleResponse
   */
  async modifyProtectionModuleRuleWithOptions(request: $_model.ModifyProtectionModuleRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyProtectionModuleRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lockVersion)) {
      query["LockVersion"] = request.lockVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.rule)) {
      query["Rule"] = request.rule;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyProtectionModuleRule",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyProtectionModuleRuleResponse>(await this.callApi(params, req, runtime), new $_model.ModifyProtectionModuleRuleResponse({}));
  }

  /**
   * Modifies the configuration rules of WAF protection features, such as web intrusion prevention, data security, advanced protection, bot management, access control, throttling, and whitelists.
   * 
   * @remarks
   * This operation modifies the rule configurations of a specified WAF protection module, including web intrusion prevention, data security, advanced protection, bot management, access control or throttling, and whitelist modules. You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) is limited to 10 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - ModifyProtectionModuleRuleRequest
   * @returns ModifyProtectionModuleRuleResponse
   */
  async modifyProtectionModuleRule(request: $_model.ModifyProtectionModuleRuleRequest): Promise<$_model.ModifyProtectionModuleRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyProtectionModuleRuleWithOptions(request, runtime);
  }

  /**
   * Enables or disables specified WAF protection features, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting.
   * 
   * @remarks
   * This operation enables or disables a specified WAF protection feature module.
   * You can specify the protection feature module to configure by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 20. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - ModifyProtectionModuleStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyProtectionModuleStatusResponse
   */
  async modifyProtectionModuleStatusWithOptions(request: $_model.ModifyProtectionModuleStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyProtectionModuleStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.moduleStatus)) {
      query["ModuleStatus"] = request.moduleStatus;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyProtectionModuleStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyProtectionModuleStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyProtectionModuleStatusResponse({}));
  }

  /**
   * Enables or disables specified WAF protection features, such as web intrusion prevention, data security, advanced protection, bot management, access control, or rate limiting.
   * 
   * @remarks
   * This operation enables or disables a specified WAF protection feature module.
   * You can specify the protection feature module to configure by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * To ensure system stability, the queries per second (QPS) limit for a single user is 20. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - ModifyProtectionModuleStatusRequest
   * @returns ModifyProtectionModuleStatusResponse
   */
  async modifyProtectionModuleStatus(request: $_model.ModifyProtectionModuleStatusRequest): Promise<$_model.ModifyProtectionModuleStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyProtectionModuleStatusWithOptions(request, runtime);
  }

  /**
   * Updates the cache of a page protected by a specified web tamper-proofing rule.
   * 
   * @param request - ModifyProtectionRuleCacheStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyProtectionRuleCacheStatusResponse
   */
  async modifyProtectionRuleCacheStatusWithOptions(request: $_model.ModifyProtectionRuleCacheStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyProtectionRuleCacheStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyProtectionRuleCacheStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyProtectionRuleCacheStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyProtectionRuleCacheStatusResponse({}));
  }

  /**
   * Updates the cache of a page protected by a specified web tamper-proofing rule.
   * 
   * @param request - ModifyProtectionRuleCacheStatusRequest
   * @returns ModifyProtectionRuleCacheStatusResponse
   */
  async modifyProtectionRuleCacheStatus(request: $_model.ModifyProtectionRuleCacheStatusRequest): Promise<$_model.ModifyProtectionRuleCacheStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyProtectionRuleCacheStatusWithOptions(request, runtime);
  }

  /**
   * Enables or disables WAF protection feature modules for a domain name, such as web tamper-proofing, legitimate crawlers, crawler threat intelligence, custom protection policies, and website whitelists.
   * 
   * @remarks
   * You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * 
   * @param request - ModifyProtectionRuleStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyProtectionRuleStatusResponse
   */
  async modifyProtectionRuleStatusWithOptions(request: $_model.ModifyProtectionRuleStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyProtectionRuleStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.defenseType)) {
      query["DefenseType"] = request.defenseType;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.lockVersion)) {
      query["LockVersion"] = request.lockVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleStatus)) {
      query["RuleStatus"] = request.ruleStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyProtectionRuleStatus",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyProtectionRuleStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyProtectionRuleStatusResponse({}));
  }

  /**
   * Enables or disables WAF protection feature modules for a domain name, such as web tamper-proofing, legitimate crawlers, crawler threat intelligence, custom protection policies, and website whitelists.
   * 
   * @remarks
   * You can specify the protection module by setting the **DefenseType** parameter. For more information about the valid values, see the description of the **DefenseType** request parameter.
   * 
   * @param request - ModifyProtectionRuleStatusRequest
   * @returns ModifyProtectionRuleStatusResponse
   */
  async modifyProtectionRuleStatus(request: $_model.ModifyProtectionRuleStatusRequest): Promise<$_model.ModifyProtectionRuleStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyProtectionRuleStatusWithOptions(request, runtime);
  }

  /**
   * Moves a WAF resource to a different resource group.
   * 
   * @remarks
   * A WAF resource represents a domain name that is added to WAF for protection. A resource group is a mechanism for organizing and managing resources within an Alibaba Cloud account. Resource groups help you manage resources across multiple projects or applications and simplify user authorization management within a single account. Domain name resources added to WAF belong to the default resource group by default. You can move WAF domain name resources to a custom resource group for grouped resource management.
   * You can create a resource group in the Alibaba Cloud Management Console. For related operations, see [Create a resource group](https://www.alibabacloud.com/help/en/resource-management/user-guide/create-a-resource-group). You can also create a resource group by invoking the Resource Management API. For more information, see [CreateResourceGroup](https://www.alibabacloud.com/help/en/resource-management/api-createresourcegroup).
   * For more information about resource groups, see [What is Resource Management?](https://www.alibabacloud.com/help/en/resource-management/product-overview/what-is-resource-management).
   * 
   * @param request - MoveResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroupWithOptions(request: $_model.MoveResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveResourceGroup",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.MoveResourceGroupResponse({}));
  }

  /**
   * Moves a WAF resource to a different resource group.
   * 
   * @remarks
   * A WAF resource represents a domain name that is added to WAF for protection. A resource group is a mechanism for organizing and managing resources within an Alibaba Cloud account. Resource groups help you manage resources across multiple projects or applications and simplify user authorization management within a single account. Domain name resources added to WAF belong to the default resource group by default. You can move WAF domain name resources to a custom resource group for grouped resource management.
   * You can create a resource group in the Alibaba Cloud Management Console. For related operations, see [Create a resource group](https://www.alibabacloud.com/help/en/resource-management/user-guide/create-a-resource-group). You can also create a resource group by invoking the Resource Management API. For more information, see [CreateResourceGroup](https://www.alibabacloud.com/help/en/resource-management/api-createresourcegroup).
   * For more information about resource groups, see [What is Resource Management?](https://www.alibabacloud.com/help/en/resource-management/product-overview/what-is-resource-management).
   * 
   * @param request - MoveResourceGroupRequest
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroup(request: $_model.MoveResourceGroupRequest): Promise<$_model.MoveResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveResourceGroupWithOptions(request, runtime);
  }

  /**
   * Configures the protection rule group used by the regular expression protection engine for specified domain names. In addition to the three default system protection rule groups, you can also select a custom rule group.
   * 
   * @remarks
   * This operation configures the protection rule group Settings of the rule protection DPI engine and the enablement status of the intelligent rule hosting feature for specified domain names.
   * When configuring the Settings for the protection rule group, you can use the built-in Normal, Strict, and Loose protection rule groups of WAF, or select a custom rule group. To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded when you invoke the API, throttling is triggered, which may affect your services. Invoke this operation properly.
   * >Notice:  You cannot create custom rule groups by invoking API operations. You must first create a rule group and obtain the corresponding rule group ID on the **Protection Rule Group** page under **system administration** in the [Web Application Firewall console](https://yundun.console.aliyun.com/?p=wafnext). Then, you can invoke this operation to apply the custom rule group to the domain name.
   * 
   * @param request - SetDomainRuleGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetDomainRuleGroupResponse
   */
  async setDomainRuleGroupWithOptions(request: $_model.SetDomainRuleGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetDomainRuleGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domains)) {
      query["Domains"] = request.domains;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.ruleGroupId)) {
      query["RuleGroupId"] = request.ruleGroupId;
    }

    if (!$dara.isNull(request.wafAiStatus)) {
      query["WafAiStatus"] = request.wafAiStatus;
    }

    if (!$dara.isNull(request.wafVersion)) {
      query["WafVersion"] = request.wafVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetDomainRuleGroup",
      version: "2019-09-10",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetDomainRuleGroupResponse>(await this.callApi(params, req, runtime), new $_model.SetDomainRuleGroupResponse({}));
  }

  /**
   * Configures the protection rule group used by the regular expression protection engine for specified domain names. In addition to the three default system protection rule groups, you can also select a custom rule group.
   * 
   * @remarks
   * This operation configures the protection rule group Settings of the rule protection DPI engine and the enablement status of the intelligent rule hosting feature for specified domain names.
   * When configuring the Settings for the protection rule group, you can use the built-in Normal, Strict, and Loose protection rule groups of WAF, or select a custom rule group. To ensure system stability, the queries per second (QPS) limit for a single user is 10. If the limit is exceeded when you invoke the API, throttling is triggered, which may affect your services. Invoke this operation properly.
   * >Notice:  You cannot create custom rule groups by invoking API operations. You must first create a rule group and obtain the corresponding rule group ID on the **Protection Rule Group** page under **system administration** in the [Web Application Firewall console](https://yundun.console.aliyun.com/?p=wafnext). Then, you can invoke this operation to apply the custom rule group to the domain name.
   * 
   * @param request - SetDomainRuleGroupRequest
   * @returns SetDomainRuleGroupResponse
   */
  async setDomainRuleGroup(request: $_model.SetDomainRuleGroupRequest): Promise<$_model.SetDomainRuleGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setDomainRuleGroupWithOptions(request, runtime);
  }

}
