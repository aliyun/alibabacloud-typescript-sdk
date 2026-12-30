// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

function _readPackageVersion() {
  return require('../package.json').version;
}

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    const _endpointSource = this._endpoint;
    this._productId = "cas";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-hangzhou': "cas.aliyuncs.com",
      'ap-northeast-2-pop': "cas.aliyuncs.com",
      'ap-southeast-3': "cas.aliyuncs.com",
      'ap-southeast-5': "cas.aliyuncs.com",
      'cn-beijing': "cas.aliyuncs.com",
      'cn-beijing-finance-1': "cas.aliyuncs.com",
      'cn-beijing-finance-pop': "cas.aliyuncs.com",
      'cn-beijing-gov-1': "cas.aliyuncs.com",
      'cn-beijing-nu16-b01': "cas.aliyuncs.com",
      'cn-chengdu': "cas.aliyuncs.com",
      'cn-edge-1': "cas.aliyuncs.com",
      'cn-fujian': "cas.aliyuncs.com",
      'cn-haidian-cm12-c01': "cas.aliyuncs.com",
      'cn-hangzhou-bj-b01': "cas.aliyuncs.com",
      'cn-hangzhou-finance': "cas.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "cas.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "cas.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "cas.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "cas.aliyuncs.com",
      'cn-hangzhou-test-306': "cas.aliyuncs.com",
      'cn-hongkong': "cas.aliyuncs.com",
      'cn-hongkong-finance-pop': "cas.aliyuncs.com",
      'cn-huhehaote': "cas.aliyuncs.com",
      'cn-huhehaote-nebula-1': "cas.aliyuncs.com",
      'cn-north-2-gov-1': "cas.aliyuncs.com",
      'cn-qingdao': "cas.aliyuncs.com",
      'cn-qingdao-nebula': "cas.aliyuncs.com",
      'cn-shanghai': "cas.aliyuncs.com",
      'cn-shanghai-et15-b01': "cas.aliyuncs.com",
      'cn-shanghai-et2-b01': "cas.aliyuncs.com",
      'cn-shanghai-finance-1': "cas.aliyuncs.com",
      'cn-shanghai-inner': "cas.aliyuncs.com",
      'cn-shanghai-internal-test-1': "cas.aliyuncs.com",
      'cn-shenzhen': "cas.aliyuncs.com",
      'cn-shenzhen-finance-1': "cas.aliyuncs.com",
      'cn-shenzhen-inner': "cas.aliyuncs.com",
      'cn-shenzhen-st4-d01': "cas.aliyuncs.com",
      'cn-shenzhen-su18-b01': "cas.aliyuncs.com",
      'cn-wuhan': "cas.aliyuncs.com",
      'cn-wulanchabu': "cas.aliyuncs.com",
      'cn-yushanfang': "cas.aliyuncs.com",
      'cn-zhangbei': "cas.aliyuncs.com",
      'cn-zhangbei-na61-b01': "cas.aliyuncs.com",
      'cn-zhangjiakou': "cas.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "cas.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "cas.aliyuncs.com",
      'eu-west-1': "cas.aliyuncs.com",
      'eu-west-1-oxs': "cas.aliyuncs.com",
      'rus-west-1-pop': "cas.aliyuncs.com",
      'us-east-1': "cas.aliyuncs.com",
      'us-west-1': "cas.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("cas", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
    if (!(this as any)._attributeMap) {
      (this as any)._attributeMap = {};
    }
    if (!(this as any)._attributeMap.key) {
      (this as any)._attributeMap.key = {};
    }
    {
      let productVersion = 'u';
      try {
        const installedVersion = _readPackageVersion();
        const versionMatch = new RegExp("^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*)?(?:\\+[0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*)?$").exec(installedVersion);
        if (versionMatch && versionMatch.slice(1, 4).every(part => Number.isSafeInteger(Number(part)))) {
          productVersion = versionMatch[0].replace(/^v/, '');
        }
      } catch (_) {
      }
      (this as any)._attributeMap.key["productVersion"] = productVersion;
    }
    if (!this._endpoint) {
      (this as any)._attributeMap.key["endpointSource"] = "u";
    } else if (this._endpoint !== _endpointSource) {
      (this as any)._attributeMap.key["endpointSource"] = "l";
    } else {
      (this as any)._attributeMap.key["endpointSource"] = "p";
    }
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
   * Allocates the number of certificates to use.
   * 
   * @remarks
   * This operation queries the number of CA certificates (including root CA certificates and subordinate CA certificates) that you have created.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - AssignCertificateCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssignCertificateCountResponse
   */
  async assignCertificateCountWithOptions(request: $_model.AssignCertificateCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssignCertificateCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caIdentifier)) {
      query["CaIdentifier"] = request.caIdentifier;
    }

    if (!$dara.isNull(request.certTotalCount)) {
      query["CertTotalCount"] = request.certTotalCount;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssignCertificateCount",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssignCertificateCountResponse>(await this.callApi(params, req, runtime), new $_model.AssignCertificateCountResponse({}));
  }

  /**
   * Allocates the number of certificates to use.
   * 
   * @remarks
   * This operation queries the number of CA certificates (including root CA certificates and subordinate CA certificates) that you have created.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - AssignCertificateCountRequest
   * @returns AssignCertificateCountResponse
   */
  async assignCertificateCount(request: $_model.AssignCertificateCountRequest): Promise<$_model.AssignCertificateCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.assignCertificateCountWithOptions(request, runtime);
  }

  /**
   * Issues a single client certificate based on a system-generated certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate. Only subordinate CA certificates can issue client certificates.
   * ## QPS limits
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - CreateClientCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClientCertificateResponse
   */
  async createClientCertificateWithOptions(request: $_model.CreateClientCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClientCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterTime)) {
      query["AfterTime"] = request.afterTime;
    }

    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.aliasName)) {
      query["AliasName"] = request.aliasName;
    }

    if (!$dara.isNull(request.asynchronousFlag)) {
      query["AsynchronousFlag"] = request.asynchronousFlag;
    }

    if (!$dara.isNull(request.beforeTime)) {
      query["BeforeTime"] = request.beforeTime;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.country)) {
      query["Country"] = request.country;
    }

    if (!$dara.isNull(request.customIdentifier)) {
      query["CustomIdentifier"] = request.customIdentifier;
    }

    if (!$dara.isNull(request.days)) {
      query["Days"] = request.days;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.immediately)) {
      query["Immediately"] = request.immediately;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.months)) {
      query["Months"] = request.months;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sanType)) {
      query["SanType"] = request.sanType;
    }

    if (!$dara.isNull(request.sanValue)) {
      query["SanValue"] = request.sanValue;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClientCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClientCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateClientCertificateResponse({}));
  }

  /**
   * Issues a single client certificate based on a system-generated certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate. Only subordinate CA certificates can issue client certificates.
   * ## QPS limits
   * The QPS limit for a single user is 10 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - CreateClientCertificateRequest
   * @returns CreateClientCertificateResponse
   */
  async createClientCertificate(request: $_model.CreateClientCertificateRequest): Promise<$_model.CreateClientCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClientCertificateWithOptions(request, runtime);
  }

  /**
   * Issues a single client certificate based on a custom certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a sub-CA certificate. Only sub-CA certificates can issue client certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Call this operation as appropriate.
   * 
   * @param request - CreateClientCertificateWithCsrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClientCertificateWithCsrResponse
   */
  async createClientCertificateWithCsrWithOptions(request: $_model.CreateClientCertificateWithCsrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClientCertificateWithCsrResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterTime)) {
      query["AfterTime"] = request.afterTime;
    }

    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.asynchronousFlag)) {
      query["AsynchronousFlag"] = request.asynchronousFlag;
    }

    if (!$dara.isNull(request.beforeTime)) {
      query["BeforeTime"] = request.beforeTime;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.country)) {
      query["Country"] = request.country;
    }

    if (!$dara.isNull(request.csr)) {
      query["Csr"] = request.csr;
    }

    if (!$dara.isNull(request.customIdentifier)) {
      query["CustomIdentifier"] = request.customIdentifier;
    }

    if (!$dara.isNull(request.days)) {
      query["Days"] = request.days;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.immediately)) {
      query["Immediately"] = request.immediately;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.months)) {
      query["Months"] = request.months;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sanType)) {
      query["SanType"] = request.sanType;
    }

    if (!$dara.isNull(request.sanValue)) {
      query["SanValue"] = request.sanValue;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClientCertificateWithCsr",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClientCertificateWithCsrResponse>(await this.callApi(params, req, runtime), new $_model.CreateClientCertificateWithCsrResponse({}));
  }

  /**
   * Issues a single client certificate based on a custom certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a sub-CA certificate. Only sub-CA certificates can issue client certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Call this operation as appropriate.
   * 
   * @param request - CreateClientCertificateWithCsrRequest
   * @returns CreateClientCertificateWithCsrResponse
   */
  async createClientCertificateWithCsr(request: $_model.CreateClientCertificateWithCsrRequest): Promise<$_model.CreateClientCertificateWithCsrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClientCertificateWithCsrWithOptions(request, runtime);
  }

  /**
   * Issues a digital certificate with the specified subject name, subject alternative names, key usages, and extended key usages.
   * Before you call this API operation, if the SUB_ROOT CA specified by ParentIdentifier is newly created, you must first call AssignCertificateCount (set the CaIdentifier parameter to the value of ParentIdentifier) to allocate a certificate quota (CertTotalCount) for the CA. Otherwise, the QuotaExceeded error is returned.
   * 
   * @remarks
   * Before you call this API operation, if the SUB_ROOT CA specified by ParentIdentifier is newly created, you must first call AssignCertificateCount (set the CaIdentifier parameter to the value of ParentIdentifier) to allocate a certificate quota (CertTotalCount) for the CA. Otherwise, the QuotaExceeded error is returned.
   * By default, the certificate subject name is obtained from the CSR to issue the certificate. If a certificate subject name is specified, the certificate subject name in the CSR becomes invalid, and the specified certificate subject name is used to issue the certificate.
   * You must specify key usages or extension key usages based on common scenarios. The following examples show common scenarios:
   * - Server authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usage: serverAuth.
   * - Client authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usage: clientAuth.
   * - mTLS mutual authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usages: serverAuth and clientAuth.
   * - Email signing certificate.
   * Key usages: digitalSignature and contentCommitment.
   * Extended key usage: emailProtection.
   * Note: Compliance CAs are managed by third-party authorities and do not support this API operation.
   * 
   * @param request - CreateCustomCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomCertificateResponse
   */
  async createCustomCertificateWithOptions(request: $_model.CreateCustomCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.apiPassthrough)) {
      query["ApiPassthrough"] = request.apiPassthrough;
    }

    if (!$dara.isNull(request.csr)) {
      query["Csr"] = request.csr;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.immediately)) {
      query["Immediately"] = request.immediately;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.validity)) {
      query["Validity"] = request.validity;
    }

    if (!$dara.isNull(request.customIdentifier)) {
      query["customIdentifier"] = request.customIdentifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomCertificateResponse({}));
  }

  /**
   * Issues a digital certificate with the specified subject name, subject alternative names, key usages, and extended key usages.
   * Before you call this API operation, if the SUB_ROOT CA specified by ParentIdentifier is newly created, you must first call AssignCertificateCount (set the CaIdentifier parameter to the value of ParentIdentifier) to allocate a certificate quota (CertTotalCount) for the CA. Otherwise, the QuotaExceeded error is returned.
   * 
   * @remarks
   * Before you call this API operation, if the SUB_ROOT CA specified by ParentIdentifier is newly created, you must first call AssignCertificateCount (set the CaIdentifier parameter to the value of ParentIdentifier) to allocate a certificate quota (CertTotalCount) for the CA. Otherwise, the QuotaExceeded error is returned.
   * By default, the certificate subject name is obtained from the CSR to issue the certificate. If a certificate subject name is specified, the certificate subject name in the CSR becomes invalid, and the specified certificate subject name is used to issue the certificate.
   * You must specify key usages or extension key usages based on common scenarios. The following examples show common scenarios:
   * - Server authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usage: serverAuth.
   * - Client authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usage: clientAuth.
   * - mTLS mutual authentication certificate.
   * Key usages: digitalSignature and keyEncipherment.
   * Extended key usages: serverAuth and clientAuth.
   * - Email signing certificate.
   * Key usages: digitalSignature and contentCommitment.
   * Extended key usage: emailProtection.
   * Note: Compliance CAs are managed by third-party authorities and do not support this API operation.
   * 
   * @param request - CreateCustomCertificateRequest
   * @returns CreateCustomCertificateResponse
   */
  async createCustomCertificate(request: $_model.CreateCustomCertificateRequest): Promise<$_model.CreateCustomCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCustomCertificateWithOptions(request, runtime);
  }

  /**
   * Creates and issues an external subordinate CA certificate based on a CSR and API parameters.
   * 
   * @remarks
   * ## Operation description
   * - This operation creates an external subordinate CA certificate based on the provided certificate signing request (CSR) and optional API pass-through parameters.
   * - `InstanceId` is required and specifies the instance ID of the external subordinate CA to be enabled.
   * - The `Csr` field must contain valid certificate signing request content.
   * - The `Validity` parameter defines the certificate validity period and supports both relative time and absolute time formats.
   * - You can use `ApiPassthrough` to overwrite specific information in the CSR or add additional certificate extensions, such as the subject and extensions.
   * - Note: For EndEntity CA certificates, the pathLenConstraint must be set to 0.
   * 
   * @param tmpReq - CreateExternalCACertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExternalCACertificateResponse
   */
  async createExternalCACertificateWithOptions(tmpReq: $_model.CreateExternalCACertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExternalCACertificateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateExternalCACertificateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.apiPassthrough)) {
      request.apiPassthroughShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.apiPassthrough, "ApiPassthrough", "json");
    }

    let query = { };
    if (!$dara.isNull(request.apiPassthroughShrink)) {
      query["ApiPassthrough"] = request.apiPassthroughShrink;
    }

    if (!$dara.isNull(request.certMaxTime)) {
      query["CertMaxTime"] = request.certMaxTime;
    }

    if (!$dara.isNull(request.csr)) {
      query["Csr"] = request.csr;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.validity)) {
      query["Validity"] = request.validity;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExternalCACertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExternalCACertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateExternalCACertificateResponse({}));
  }

  /**
   * Creates and issues an external subordinate CA certificate based on a CSR and API parameters.
   * 
   * @remarks
   * ## Operation description
   * - This operation creates an external subordinate CA certificate based on the provided certificate signing request (CSR) and optional API pass-through parameters.
   * - `InstanceId` is required and specifies the instance ID of the external subordinate CA to be enabled.
   * - The `Csr` field must contain valid certificate signing request content.
   * - The `Validity` parameter defines the certificate validity period and supports both relative time and absolute time formats.
   * - You can use `ApiPassthrough` to overwrite specific information in the CSR or add additional certificate extensions, such as the subject and extensions.
   * - Note: For EndEntity CA certificates, the pathLenConstraint must be set to 0.
   * 
   * @param request - CreateExternalCACertificateRequest
   * @returns CreateExternalCACertificateResponse
   */
  async createExternalCACertificate(request: $_model.CreateExternalCACertificateRequest): Promise<$_model.CreateExternalCACertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createExternalCACertificateWithOptions(request, runtime);
  }

  /**
   * Revokes a client certificate or a server certificate.
   * 
   * @remarks
   * After a client certificate or a server certificate is revoked, the client or server on which the certificate is installed cannot establish HTTPS connections with other devices.
   * After you revoke a client certificate or a server certificate, you can call the [DeleteClientCertificate](https://help.aliyun.com/document_detail/465981.html) operation to permanently delete the certificate.
   * ## QPS limit
   * The QPS limit on this operation is 10 queries per second per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - CreateRevokeClientCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRevokeClientCertificateResponse
   */
  async createRevokeClientCertificateWithOptions(request: $_model.CreateRevokeClientCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRevokeClientCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRevokeClientCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRevokeClientCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateRevokeClientCertificateResponse({}));
  }

  /**
   * Revokes a client certificate or a server certificate.
   * 
   * @remarks
   * After a client certificate or a server certificate is revoked, the client or server on which the certificate is installed cannot establish HTTPS connections with other devices.
   * After you revoke a client certificate or a server certificate, you can call the [DeleteClientCertificate](https://help.aliyun.com/document_detail/465981.html) operation to permanently delete the certificate.
   * ## QPS limit
   * The QPS limit on this operation is 10 queries per second per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - CreateRevokeClientCertificateRequest
   * @returns CreateRevokeClientCertificateResponse
   */
  async createRevokeClientCertificate(request: $_model.CreateRevokeClientCertificateRequest): Promise<$_model.CreateRevokeClientCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRevokeClientCertificateWithOptions(request, runtime);
  }

  /**
   * Creates a root CA certificate.
   * 
   * @remarks
   * This operation creates a self-signed root CA certificate. A root CA certificate is the starting point of the trust chain for private certificates within an enterprise. You can use the root CA certificate to issue subordinate CA certificates only after you create the root CA certificate, and then use the subordinate CA certificates to issue client and server certificates.
   * Before you call this operation, you must purchase a private root CA in the [Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). Otherwise, the call fails. For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable rate.
   * 
   * @param request - CreateRootCACertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRootCACertificateResponse
   */
  async createRootCACertificateWithOptions(request: $_model.CreateRootCACertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRootCACertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.countryCode)) {
      query["CountryCode"] = request.countryCode;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRootCACertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRootCACertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateRootCACertificateResponse({}));
  }

  /**
   * Creates a root CA certificate.
   * 
   * @remarks
   * This operation creates a self-signed root CA certificate. A root CA certificate is the starting point of the trust chain for private certificates within an enterprise. You can use the root CA certificate to issue subordinate CA certificates only after you create the root CA certificate, and then use the subordinate CA certificates to issue client and server certificates.
   * Before you call this operation, you must purchase a private root CA in the [Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). Otherwise, the call fails. For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable rate.
   * 
   * @param request - CreateRootCACertificateRequest
   * @returns CreateRootCACertificateResponse
   */
  async createRootCACertificate(request: $_model.CreateRootCACertificateRequest): Promise<$_model.CreateRootCACertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRootCACertificateWithOptions(request, runtime);
  }

  /**
   * Issues a single server certificate based on a system-generated certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465975.html) to create a subordinate CA certificate. Only subordinate CA certificates can issue server certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - CreateServerCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServerCertificateResponse
   */
  async createServerCertificateWithOptions(request: $_model.CreateServerCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServerCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterTime)) {
      query["AfterTime"] = request.afterTime;
    }

    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.asynchronousFlag)) {
      query["AsynchronousFlag"] = request.asynchronousFlag;
    }

    if (!$dara.isNull(request.beforeTime)) {
      query["BeforeTime"] = request.beforeTime;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.country)) {
      query["Country"] = request.country;
    }

    if (!$dara.isNull(request.customIdentifier)) {
      query["CustomIdentifier"] = request.customIdentifier;
    }

    if (!$dara.isNull(request.days)) {
      query["Days"] = request.days;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.immediately)) {
      query["Immediately"] = request.immediately;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.months)) {
      query["Months"] = request.months;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServerCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServerCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateServerCertificateResponse({}));
  }

  /**
   * Issues a single server certificate based on a system-generated certificate signing request (CSR).
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465975.html) to create a subordinate CA certificate. Only subordinate CA certificates can issue server certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - CreateServerCertificateRequest
   * @returns CreateServerCertificateResponse
   */
  async createServerCertificate(request: $_model.CreateServerCertificateRequest): Promise<$_model.CreateServerCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createServerCertificateWithOptions(request, runtime);
  }

  /**
   * Issues a single server certificate based on a custom CSR.
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a sub-CA certificate. Only sub-CA certificates can issue server certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - CreateServerCertificateWithCsrRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServerCertificateWithCsrResponse
   */
  async createServerCertificateWithCsrWithOptions(request: $_model.CreateServerCertificateWithCsrRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServerCertificateWithCsrResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterTime)) {
      query["AfterTime"] = request.afterTime;
    }

    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.asynchronousFlag)) {
      query["AsynchronousFlag"] = request.asynchronousFlag;
    }

    if (!$dara.isNull(request.beforeTime)) {
      query["BeforeTime"] = request.beforeTime;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.country)) {
      query["Country"] = request.country;
    }

    if (!$dara.isNull(request.csr)) {
      query["Csr"] = request.csr;
    }

    if (!$dara.isNull(request.customIdentifier)) {
      query["CustomIdentifier"] = request.customIdentifier;
    }

    if (!$dara.isNull(request.days)) {
      query["Days"] = request.days;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.immediately)) {
      query["Immediately"] = request.immediately;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.months)) {
      query["Months"] = request.months;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServerCertificateWithCsr",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServerCertificateWithCsrResponse>(await this.callApi(params, req, runtime), new $_model.CreateServerCertificateWithCsrResponse({}));
  }

  /**
   * Issues a single server certificate based on a custom CSR.
   * 
   * @remarks
   * Before you call this operation, you must have called [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and called [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a sub-CA certificate. Only sub-CA certificates can issue server certificates.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - CreateServerCertificateWithCsrRequest
   * @returns CreateServerCertificateWithCsrResponse
   */
  async createServerCertificateWithCsr(request: $_model.CreateServerCertificateWithCsrRequest): Promise<$_model.CreateServerCertificateWithCsrResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createServerCertificateWithCsrWithOptions(request, runtime);
  }

  /**
   * Creates a subordinate CA certificate.
   * 
   * @remarks
   * This operation issues a subordinate CA certificate by using an existing root CA certificate. Subordinate CA certificates can be used to issue client and server certificates.
   * Before calling this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate.
   * ## QPS limits
   * The rate limit for a single user is 10 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - CreateSubCACertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSubCACertificateResponse
   */
  async createSubCACertificateWithOptions(request: $_model.CreateSubCACertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSubCACertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.certMaxTime)) {
      query["CertMaxTime"] = request.certMaxTime;
    }

    if (!$dara.isNull(request.commonName)) {
      query["CommonName"] = request.commonName;
    }

    if (!$dara.isNull(request.countryCode)) {
      query["CountryCode"] = request.countryCode;
    }

    if (!$dara.isNull(request.crlDay)) {
      query["CrlDay"] = request.crlDay;
    }

    if (!$dara.isNull(request.enableCrl)) {
      query["EnableCrl"] = request.enableCrl;
    }

    if (!$dara.isNull(request.extendedKeyUsages)) {
      query["ExtendedKeyUsages"] = request.extendedKeyUsages;
    }

    if (!$dara.isNull(request.locality)) {
      query["Locality"] = request.locality;
    }

    if (!$dara.isNull(request.organization)) {
      query["Organization"] = request.organization;
    }

    if (!$dara.isNull(request.organizationUnit)) {
      query["OrganizationUnit"] = request.organizationUnit;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.pathLenConstraint)) {
      query["PathLenConstraint"] = request.pathLenConstraint;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.years)) {
      query["Years"] = request.years;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSubCACertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSubCACertificateResponse>(await this.callApi(params, req, runtime), new $_model.CreateSubCACertificateResponse({}));
  }

  /**
   * Creates a subordinate CA certificate.
   * 
   * @remarks
   * This operation issues a subordinate CA certificate by using an existing root CA certificate. Subordinate CA certificates can be used to issue client and server certificates.
   * Before calling this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate.
   * ## QPS limits
   * The rate limit for a single user is 10 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - CreateSubCACertificateRequest
   * @returns CreateSubCACertificateResponse
   */
  async createSubCACertificate(request: $_model.CreateSubCACertificateRequest): Promise<$_model.CreateSubCACertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSubCACertificateWithOptions(request, runtime);
  }

  /**
   * Deletes a revoked client certificate or server certificate.
   * 
   * @remarks
   * Before calling this operation, you must call [CreateRevokeClientCertificate](https://help.aliyun.com/document_detail/465972.html) to revoke a client certificate or server certificate.
   * ## Rate limit
   * The rate limit for this operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DeleteClientCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClientCertificateResponse
   */
  async deleteClientCertificateWithOptions(request: $_model.DeleteClientCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClientCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteClientCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClientCertificateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClientCertificateResponse({}));
  }

  /**
   * Deletes a revoked client certificate or server certificate.
   * 
   * @remarks
   * Before calling this operation, you must call [CreateRevokeClientCertificate](https://help.aliyun.com/document_detail/465972.html) to revoke a client certificate or server certificate.
   * ## Rate limit
   * The rate limit for this operation is 10 calls per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DeleteClientCertificateRequest
   * @returns DeleteClientCertificateResponse
   */
  async deleteClientCertificate(request: $_model.DeleteClientCertificateRequest): Promise<$_model.DeleteClientCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClientCertificateWithOptions(request, runtime);
  }

  /**
   * Queries the details of a certificate authority (CA).
   * 
   * @remarks
   * Queries the details of a single root CA certificate or subordinate CA certificate by using the unique identifier of the certificate. The details include the serial number, subject information, and certificate content of the CA certificate.
   * Before you call this operation, you must call the [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) operation to create a root CA certificate and call the [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) operation to create a subordinate CA certificate.
   * ## QPS limits
   * The queries per second (QPS) limit on this operation is 10 requests per second per user. If the number of requests per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeCACertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCACertificateResponse
   */
  async describeCACertificateWithOptions(request: $_model.DescribeCACertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCACertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCACertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCACertificateResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCACertificateResponse({}));
  }

  /**
   * Queries the details of a certificate authority (CA).
   * 
   * @remarks
   * Queries the details of a single root CA certificate or subordinate CA certificate by using the unique identifier of the certificate. The details include the serial number, subject information, and certificate content of the CA certificate.
   * Before you call this operation, you must call the [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) operation to create a root CA certificate and call the [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) operation to create a subordinate CA certificate.
   * ## QPS limits
   * The queries per second (QPS) limit on this operation is 10 requests per second per user. If the number of requests per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - DescribeCACertificateRequest
   * @returns DescribeCACertificateResponse
   */
  async describeCACertificate(request: $_model.DescribeCACertificateRequest): Promise<$_model.DescribeCACertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCACertificateWithOptions(request, runtime);
  }

  /**
   * Queries the number of created CA certificates.
   * 
   * @remarks
   * This operation queries the number of CA certificates that you have created, including root CA certificates and subordinate CA certificates.
   * ## QPS limits
   * The QPS limit per user for this API is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCACertificateCountResponse
   */
  async describeCACertificateCountWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCACertificateCountResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCACertificateCount",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCACertificateCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCACertificateCountResponse({}));
  }

  /**
   * Queries the number of created CA certificates.
   * 
   * @remarks
   * This operation queries the number of CA certificates that you have created, including root CA certificates and subordinate CA certificates.
   * ## QPS limits
   * The QPS limit per user for this API is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * @returns DescribeCACertificateCountResponse
   */
  async describeCACertificateCount(): Promise<$_model.DescribeCACertificateCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCACertificateCountWithOptions(runtime);
  }

  /**
   * Queries the details of all root and subordinate CA certificates.
   * 
   * @remarks
   * This operation supports paging and paged query to retrieve the details of all CA certificates (including root and subordinate CA certificates) that you have created. The details include the unique identifier, serial number, subject information, and certificate content of the CA certificates.
   * ## QPS limits
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DescribeCACertificateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCACertificateListResponse
   */
  async describeCACertificateListWithOptions(request: $_model.DescribeCACertificateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCACertificateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caStatus)) {
      query["CaStatus"] = request.caStatus;
    }

    if (!$dara.isNull(request.certType)) {
      query["CertType"] = request.certType;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.issuerType)) {
      query["IssuerType"] = request.issuerType;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    if (!$dara.isNull(request.validStatus)) {
      query["ValidStatus"] = request.validStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCACertificateList",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCACertificateListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCACertificateListResponse({}));
  }

  /**
   * Queries the details of all root and subordinate CA certificates.
   * 
   * @remarks
   * This operation supports paging and paged query to retrieve the details of all CA certificates (including root and subordinate CA certificates) that you have created. The details include the unique identifier, serial number, subject information, and certificate content of the CA certificates.
   * ## QPS limits
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable frequency.
   * 
   * @param request - DescribeCACertificateListRequest
   * @returns DescribeCACertificateListResponse
   */
  async describeCACertificateList(request: $_model.DescribeCACertificateListRequest): Promise<$_model.DescribeCACertificateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCACertificateListWithOptions(request, runtime);
  }

  /**
   * Retrieves the private key (in encrypted format) of a single client certificate or server certificate.
   * 
   * @remarks
   * This operation applies only to certificates issued based on a system-generated certificate signing request (CSR). It is used to retrieve the private key (in encrypted format) of a client certificate or server certificate. Before you call this operation, you must call one of the following operations to issue a client certificate or server certificate:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/465967.html)
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/465975.html)
   * To ensure the security of the private key during transmission, this operation encrypts the private key by using a private key password (an encryption string) that you specify, and returns the encrypted private key. After you obtain the private key in encrypted format, you can decrypt the private key by using one of the following methods:
   * - If the encryption algorithm of the certificate is RSA, run the `openssl rsa -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [OpenSSL](https://www.openssl.org/source/) or [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * - If the encryption algorithm of the certificate is ECC, run the `openssl ec -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [OpenSSL](https://www.openssl.org/source/) or [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * - If the encryption algorithm of the certificate is SM2, run the `openssl ec -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * > You can call the [DescribeClientCertificate](https://help.aliyun.com/document_detail/465985.html) operation to query the encryption algorithm type of the client certificate or server certificate.
   * ## QPS limit
   * The queries per second (QPS) limit on this operation is 10 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - DescribeCertificatePrivateKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCertificatePrivateKeyResponse
   */
  async describeCertificatePrivateKeyWithOptions(request: $_model.DescribeCertificatePrivateKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCertificatePrivateKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.encryptedCode)) {
      query["EncryptedCode"] = request.encryptedCode;
    }

    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCertificatePrivateKey",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCertificatePrivateKeyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCertificatePrivateKeyResponse({}));
  }

  /**
   * Retrieves the private key (in encrypted format) of a single client certificate or server certificate.
   * 
   * @remarks
   * This operation applies only to certificates issued based on a system-generated certificate signing request (CSR). It is used to retrieve the private key (in encrypted format) of a client certificate or server certificate. Before you call this operation, you must call one of the following operations to issue a client certificate or server certificate:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/465967.html)
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/465975.html)
   * To ensure the security of the private key during transmission, this operation encrypts the private key by using a private key password (an encryption string) that you specify, and returns the encrypted private key. After you obtain the private key in encrypted format, you can decrypt the private key by using one of the following methods:
   * - If the encryption algorithm of the certificate is RSA, run the `openssl rsa -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [OpenSSL](https://www.openssl.org/source/) or [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * - If the encryption algorithm of the certificate is ECC, run the `openssl ec -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [OpenSSL](https://www.openssl.org/source/) or [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * - If the encryption algorithm of the certificate is SM2, run the `openssl ec -in <Encrypted private key file> -passin pass:<Private key password> -out <Decrypted private key file>` command on a computer where [BabaSSL](https://github.com/BabaSSL/BabaSSL) is installed to decrypt the private key.
   * > You can call the [DescribeClientCertificate](https://help.aliyun.com/document_detail/465985.html) operation to query the encryption algorithm type of the client certificate or server certificate.
   * ## QPS limit
   * The queries per second (QPS) limit on this operation is 10 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - DescribeCertificatePrivateKeyRequest
   * @returns DescribeCertificatePrivateKeyResponse
   */
  async describeCertificatePrivateKey(request: $_model.DescribeCertificatePrivateKeyRequest): Promise<$_model.DescribeCertificatePrivateKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCertificatePrivateKeyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a single client certificate or server certificate by using the unique identifier of the certificate.
   * 
   * @remarks
   * Queries the details of a single client certificate or server certificate by using the unique identifier of the certificate. The details include the serial number, subject information, content, and status of the certificate.
   * Before you call this operation, you must create a client certificate or a server certificate.
   * For more information about how to call an API operation to create a client certificate, see:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/465967.html)
   * - [CreateClientCertificateWithCsr](https://help.aliyun.com/document_detail/465970.html)
   * For more information about how to call an API operation to create a server certificate, see:
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/465975.html)
   * - [CreateServerCertificateWithCsr](https://help.aliyun.com/document_detail/465979.html)
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeClientCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClientCertificateResponse
   */
  async describeClientCertificateWithOptions(request: $_model.DescribeClientCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClientCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClientCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClientCertificateResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClientCertificateResponse({}));
  }

  /**
   * Queries the details of a single client certificate or server certificate by using the unique identifier of the certificate.
   * 
   * @remarks
   * Queries the details of a single client certificate or server certificate by using the unique identifier of the certificate. The details include the serial number, subject information, content, and status of the certificate.
   * Before you call this operation, you must create a client certificate or a server certificate.
   * For more information about how to call an API operation to create a client certificate, see:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/465967.html)
   * - [CreateClientCertificateWithCsr](https://help.aliyun.com/document_detail/465970.html)
   * For more information about how to call an API operation to create a server certificate, see:
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/465975.html)
   * - [CreateServerCertificateWithCsr](https://help.aliyun.com/document_detail/465979.html)
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - DescribeClientCertificateRequest
   * @returns DescribeClientCertificateResponse
   */
  async describeClientCertificate(request: $_model.DescribeClientCertificateRequest): Promise<$_model.DescribeClientCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClientCertificateWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more client certificates or server certificates by serial number.
   * 
   * @remarks
   * # Usage notes
   * This operation queries the details of one or more client certificates or server certificates by serial number, such as the serial number, subject information, content, and status of the certificates.
   * Before you call this operation, make sure that you have created a client certificate or a server certificate.
   * For more information about how to call an API operation to create a client certificate, see:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/330873.html)
   * - [CreateClientCertificateWithCsr](https://help.aliyun.com/document_detail/330875.html)
   * For more information about how to call an API operation to create a server certificate, see:
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/330877.html)
   * - [CreateServerCertificateWithCsr](https://help.aliyun.com/document_detail/330878.html)
   * # QPS limit
   * The QPS limit on this operation is 10 queries per second per account. If the number of queries per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation as needed.
   * 
   * @deprecated OpenAPI DescribeClientCertificateForSerialNumber is deprecated, please use cas::2020-06-30::DescribeClientCertificate instead.
   * 
   * @param request - DescribeClientCertificateForSerialNumberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClientCertificateForSerialNumberResponse
   */
  async describeClientCertificateForSerialNumberWithOptions(request: $_model.DescribeClientCertificateForSerialNumberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClientCertificateForSerialNumberResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serialNumber)) {
      query["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClientCertificateForSerialNumber",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClientCertificateForSerialNumberResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClientCertificateForSerialNumberResponse({}));
  }

  /**
   * Queries the details of one or more client certificates or server certificates by serial number.
   * 
   * @remarks
   * # Usage notes
   * This operation queries the details of one or more client certificates or server certificates by serial number, such as the serial number, subject information, content, and status of the certificates.
   * Before you call this operation, make sure that you have created a client certificate or a server certificate.
   * For more information about how to call an API operation to create a client certificate, see:
   * - [CreateClientCertificate](https://help.aliyun.com/document_detail/330873.html)
   * - [CreateClientCertificateWithCsr](https://help.aliyun.com/document_detail/330875.html)
   * For more information about how to call an API operation to create a server certificate, see:
   * - [CreateServerCertificate](https://help.aliyun.com/document_detail/330877.html)
   * - [CreateServerCertificateWithCsr](https://help.aliyun.com/document_detail/330878.html)
   * # QPS limit
   * The QPS limit on this operation is 10 queries per second per account. If the number of queries per second exceeds the limit, throttling is triggered, which may affect your business. Call this operation as needed.
   * 
   * @deprecated OpenAPI DescribeClientCertificateForSerialNumber is deprecated, please use cas::2020-06-30::DescribeClientCertificate instead.
   * 
   * @param request - DescribeClientCertificateForSerialNumberRequest
   * @returns DescribeClientCertificateForSerialNumberResponse
   */
  // Deprecated
  async describeClientCertificateForSerialNumber(request: $_model.DescribeClientCertificateForSerialNumberRequest): Promise<$_model.DescribeClientCertificateForSerialNumberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClientCertificateForSerialNumberWithOptions(request, runtime);
  }

  /**
   * Queries the status information of client certificates and server certificates by their unique identifiers.
   * 
   * @remarks
   * This operation allows you to query the status of client certificates or server certificates in batches by their unique identifiers. For example, you can check whether a certificate has been revoked.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DescribeClientCertificateStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClientCertificateStatusResponse
   */
  async describeClientCertificateStatusWithOptions(request: $_model.DescribeClientCertificateStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClientCertificateStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClientCertificateStatus",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClientCertificateStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClientCertificateStatusResponse({}));
  }

  /**
   * Queries the status information of client certificates and server certificates by their unique identifiers.
   * 
   * @remarks
   * This operation allows you to query the status of client certificates or server certificates in batches by their unique identifiers. For example, you can check whether a certificate has been revoked.
   * ## QPS limit
   * The single-user QPS limit for this operation is 10 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DescribeClientCertificateStatusRequest
   * @returns DescribeClientCertificateStatusResponse
   */
  async describeClientCertificateStatus(request: $_model.DescribeClientCertificateStatusRequest): Promise<$_model.DescribeClientCertificateStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClientCertificateStatusWithOptions(request, runtime);
  }

  /**
   * Queries the status information of client certificates and server certificates by certificate serial number.
   * 
   * @remarks
   * This operation queries the status of client certificates or server certificates in batches by certificate serial number, such as whether a certificate has been revoked.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - DescribeClientCertificateStatusForSerialNumberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClientCertificateStatusForSerialNumberResponse
   */
  async describeClientCertificateStatusForSerialNumberWithOptions(request: $_model.DescribeClientCertificateStatusForSerialNumberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClientCertificateStatusForSerialNumberResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serialNumber)) {
      query["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeClientCertificateStatusForSerialNumber",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClientCertificateStatusForSerialNumberResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClientCertificateStatusForSerialNumberResponse({}));
  }

  /**
   * Queries the status information of client certificates and server certificates by certificate serial number.
   * 
   * @remarks
   * This operation queries the status of client certificates or server certificates in batches by certificate serial number, such as whether a certificate has been revoked.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - DescribeClientCertificateStatusForSerialNumberRequest
   * @returns DescribeClientCertificateStatusForSerialNumberResponse
   */
  async describeClientCertificateStatusForSerialNumber(request: $_model.DescribeClientCertificateStatusForSerialNumberRequest): Promise<$_model.DescribeClientCertificateStatusForSerialNumberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClientCertificateStatusForSerialNumberWithOptions(request, runtime);
  }

  /**
   * Retrieves all CA certificates of the user, including internally generated PCA certificates and imported external certificates.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all CA certificates that you have created, including root CA certificates and subordinate CA certificates. The queried information includes the unique identifier, serial number, subject information, and certificate content of the CA certificates. The paging feature is supported.
   * ## QPS limits
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded when you call the API, throttling is applied, which may affect your services. Always call the API at a reasonable rate.
   * 
   * @param request - DescribePcaAndExternalCACertificateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePcaAndExternalCACertificateListResponse
   */
  async describePcaAndExternalCACertificateListWithOptions(request: $_model.DescribePcaAndExternalCACertificateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePcaAndExternalCACertificateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.identifiers)) {
      query["Identifiers"] = request.identifiers;
    }

    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePcaAndExternalCACertificateList",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePcaAndExternalCACertificateListResponse>(await this.callApi(params, req, runtime), new $_model.DescribePcaAndExternalCACertificateListResponse({}));
  }

  /**
   * Retrieves all CA certificates of the user, including internally generated PCA certificates and imported external certificates.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all CA certificates that you have created, including root CA certificates and subordinate CA certificates. The queried information includes the unique identifier, serial number, subject information, and certificate content of the CA certificates. The paging feature is supported.
   * ## QPS limits
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded when you call the API, throttling is applied, which may affect your services. Always call the API at a reasonable rate.
   * 
   * @param request - DescribePcaAndExternalCACertificateListRequest
   * @returns DescribePcaAndExternalCACertificateListResponse
   */
  async describePcaAndExternalCACertificateList(request: $_model.DescribePcaAndExternalCACertificateListRequest): Promise<$_model.DescribePcaAndExternalCACertificateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePcaAndExternalCACertificateListWithOptions(request, runtime);
  }

  /**
   * Queries the status information of a private root CA instance or a private subordinate CA instance that you purchased from the SSL Certificate Service console.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased from the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates contained, and the number of certificates that have been issued.
   * Before you invoke this operation, you must purchase a private CA from the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The QPS limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations will be throttled, which may affect your business. Invoke the operation at a reasonable rate.
   * 
   * @param request - GetCAInstanceStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCAInstanceStatusResponse
   */
  async getCAInstanceStatusWithOptions(request: $_model.GetCAInstanceStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCAInstanceStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCAInstanceStatus",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCAInstanceStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetCAInstanceStatusResponse({}));
  }

  /**
   * Queries the status information of a private root CA instance or a private subordinate CA instance that you purchased from the SSL Certificate Service console.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased from the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates contained, and the number of certificates that have been issued.
   * Before you invoke this operation, you must purchase a private CA from the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The QPS limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations will be throttled, which may affect your business. Invoke the operation at a reasonable rate.
   * 
   * @param request - GetCAInstanceStatusRequest
   * @returns GetCAInstanceStatusResponse
   */
  async getCAInstanceStatus(request: $_model.GetCAInstanceStatusRequest): Promise<$_model.GetCAInstanceStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCAInstanceStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the CRL URL of a CA.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased in the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the total number of certificates, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The queries-per-second (QPS) limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - GetCaInstanceCrlAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCaInstanceCrlAddressResponse
   */
  async getCaInstanceCrlAddressWithOptions(request: $_model.GetCaInstanceCrlAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCaInstanceCrlAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.caIdentifier)) {
      query["CaIdentifier"] = request.caIdentifier;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCaInstanceCrlAddress",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCaInstanceCrlAddressResponse>(await this.callApi(params, req, runtime), new $_model.GetCaInstanceCrlAddressResponse({}));
  }

  /**
   * Retrieves the CRL URL of a CA.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased in the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the total number of certificates, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The queries-per-second (QPS) limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - GetCaInstanceCrlAddressRequest
   * @returns GetCaInstanceCrlAddressResponse
   */
  async getCaInstanceCrlAddress(request: $_model.GetCaInstanceCrlAddressRequest): Promise<$_model.GetCaInstanceCrlAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCaInstanceCrlAddressWithOptions(request, runtime);
  }

  /**
   * Queries terminal instances.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance purchased through the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the number of certificates it contains, and the number of certificates that have been issued.
   * Before you call this operation, you must purchase a private CA through the [Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ListAllEndEntityInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAllEndEntityInstanceResponse
   */
  async listAllEndEntityInstanceWithOptions(request: $_model.ListAllEndEntityInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAllEndEntityInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.parentId)) {
      query["ParentId"] = request.parentId;
    }

    if (!$dara.isNull(request.recursiveChildren)) {
      query["RecursiveChildren"] = request.recursiveChildren;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAllEndEntityInstance",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAllEndEntityInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ListAllEndEntityInstanceResponse({}));
  }

  /**
   * Queries terminal instances.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance purchased through the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the number of certificates it contains, and the number of certificates that have been issued.
   * Before you call this operation, you must purchase a private CA through the [Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ListAllEndEntityInstanceRequest
   * @returns ListAllEndEntityInstanceResponse
   */
  async listAllEndEntityInstance(request: $_model.ListAllEndEntityInstanceRequest): Promise<$_model.ListAllEndEntityInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAllEndEntityInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the operation logs of a CA certificate.
   * 
   * @remarks
   * This operation queries the operation logs of CA certificates, including root CA certificates and subordinate CA certificates, such as CA certificate creation logs and status modification logs.
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ListCACertificateLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCACertificateLogResponse
   */
  async listCACertificateLogWithOptions(request: $_model.ListCACertificateLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCACertificateLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCACertificateLog",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCACertificateLogResponse>(await this.callApi(params, req, runtime), new $_model.ListCACertificateLogResponse({}));
  }

  /**
   * Queries the operation logs of a CA certificate.
   * 
   * @remarks
   * This operation queries the operation logs of CA certificates, including root CA certificates and subordinate CA certificates, such as CA certificate creation logs and status modification logs.
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency.
   * 
   * @param request - ListCACertificateLogRequest
   * @returns ListCACertificateLogResponse
   */
  async listCACertificateLog(request: $_model.ListCACertificateLogRequest): Promise<$_model.ListCACertificateLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCACertificateLogWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of certificates.
   * 
   * @remarks
   * This operation queries a list of certificates. If you need to query certificates issued by a specific intermediate CA but do not have the unique identifier of the CA certificate, you can first call [DescribeCACertificateList](https://help.aliyun.com/document_detail/465957.html) to query the identifier and pass the returned Identifier as ParentIdentifier.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - ListCertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCertResponse
   */
  async listCertWithOptions(request: $_model.ListCertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCertResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.afterDate)) {
      query["AfterDate"] = request.afterDate;
    }

    if (!$dara.isNull(request.beforeDate)) {
      query["BeforeDate"] = request.beforeDate;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.instanceUuid)) {
      query["InstanceUuid"] = request.instanceUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.parentIdentifier)) {
      query["ParentIdentifier"] = request.parentIdentifier;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCert",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCertResponse>(await this.callApi(params, req, runtime), new $_model.ListCertResponse({}));
  }

  /**
   * Retrieves a list of certificates.
   * 
   * @remarks
   * This operation queries a list of certificates. If you need to query certificates issued by a specific intermediate CA but do not have the unique identifier of the CA certificate, you can first call [DescribeCACertificateList](https://help.aliyun.com/document_detail/465957.html) to query the identifier and pass the returned Identifier as ParentIdentifier.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - ListCertRequest
   * @returns ListCertResponse
   */
  async listCert(request: $_model.ListCertRequest): Promise<$_model.ListCertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCertWithOptions(request, runtime);
  }

  /**
   * Queries the details of all client certificates and server certificates.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all client certificates and server certificates that you have created, such as the unique identifier, serial number, subject information, content, and status of the certificates.
   * ## QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - ListClientCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListClientCertificateResponse
   */
  async listClientCertificateWithOptions(request: $_model.ListClientCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListClientCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListClientCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListClientCertificateResponse>(await this.callApi(params, req, runtime), new $_model.ListClientCertificateResponse({}));
  }

  /**
   * Queries the details of all client certificates and server certificates.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all client certificates and server certificates that you have created, such as the unique identifier, serial number, subject information, content, and status of the certificates.
   * ## QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency.
   * 
   * @param request - ListClientCertificateRequest
   * @returns ListClientCertificateResponse
   */
  async listClientCertificate(request: $_model.ListClientCertificateRequest): Promise<$_model.ListClientCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listClientCertificateWithOptions(request, runtime);
  }

  /**
   * Queries private CA certificates.
   * 
   * @remarks
   * This operation queries the list of CA certificates, including root CA certificates and subordinate CA certificates.
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - ListPcaCaCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPcaCaCertificateResponse
   */
  async listPcaCaCertificateWithOptions(request: $_model.ListPcaCaCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPcaCaCertificateResponse> {
    request.validate();
    let query = { };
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
      action: "ListPcaCaCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPcaCaCertificateResponse>(await this.callApi(params, req, runtime), new $_model.ListPcaCaCertificateResponse({}));
  }

  /**
   * Queries private CA certificates.
   * 
   * @remarks
   * This operation queries the list of CA certificates, including root CA certificates and subordinate CA certificates.
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - ListPcaCaCertificateRequest
   * @returns ListPcaCaCertificateResponse
   */
  async listPcaCaCertificate(request: $_model.ListPcaCaCertificateRequest): Promise<$_model.ListPcaCaCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPcaCaCertificateWithOptions(request, runtime);
  }

  /**
   * Queries the details of all revoked client certificates and server certificates.
   * 
   * @remarks
   * This operation queries the details of all revoked client certificates and server certificates by page, such as the unique identifier, serial number, and revocation date of a certificate.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - ListRevokeCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRevokeCertificateResponse
   */
  async listRevokeCertificateWithOptions(request: $_model.ListRevokeCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRevokeCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.showSize)) {
      query["ShowSize"] = request.showSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRevokeCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRevokeCertificateResponse>(await this.callApi(params, req, runtime), new $_model.ListRevokeCertificateResponse({}));
  }

  /**
   * Queries the details of all revoked client certificates and server certificates.
   * 
   * @remarks
   * This operation queries the details of all revoked client certificates and server certificates by page, such as the unique identifier, serial number, and revocation date of a certificate.
   * ## Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - ListRevokeCertificateRequest
   * @returns ListRevokeCertificateResponse
   */
  async listRevokeCertificate(request: $_model.ListRevokeCertificateRequest): Promise<$_model.ListRevokeCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRevokeCertificateWithOptions(request, runtime);
  }

  /**
   * Queries the mappings between resources (SSL certificate instances) and tags.
   * 
   * @remarks
   * Queries the status information of a private certificate authority (CA) instance that you purchased through the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates included, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke the API at a reasonable rate.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries the mappings between resources (SSL certificate instances) and tags.
   * 
   * @remarks
   * Queries the status information of a private certificate authority (CA) instance that you purchased through the SSL Certificate Service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates included, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke the API at a reasonable rate.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group of a resource.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased from the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the total number of certificates, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA from the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The QPS limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke API operations at a reasonable rate.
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
      version: "2020-06-30",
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
   * Modifies the resource group of a resource.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased from the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the total number of certificates, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA from the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limit
   * The QPS limit for a single user is 10 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Invoke API operations at a reasonable rate.
   * 
   * @param request - MoveResourceGroupRequest
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroup(request: $_model.MoveResourceGroupRequest): Promise<$_model.MoveResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveResourceGroupWithOptions(request, runtime);
  }

  /**
   * Binds a tag to a specified resource (SSL certificate instance).
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased in the SSL Certificate service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates contained, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for this operation is 10 invocations per second per user. Exceeding this limit triggers throttling, which may affect your services. Invoke this operation as needed.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Binds a tag to a specified resource (SSL certificate instance).
   * 
   * @remarks
   * This operation queries the status information of a private CA instance that you purchased in the SSL Certificate service console by using the ID of the private CA instance. The status information includes the status of the CA instance, the number of certificates contained, and the number of issued certificates.
   * Before you invoke this operation, you must purchase a private CA in the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## Rate limit
   * The rate limit for this operation is 10 invocations per second per user. Exceeding this limit triggers throttling, which may affect your services. Invoke this operation as needed.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Removes tags.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance purchased through the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the number of certificates contained, and the number of issued certificates.
   * Before you call this operation, you must purchase a private CA through the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes tags.
   * 
   * @remarks
   * This operation queries the status information of a private CA instance purchased through the SSL Certificate Service console by using the ID of the private CA instance. The information includes the status of the CA instance, the number of certificates contained, and the number of issued certificates.
   * Before you call this operation, you must purchase a private CA through the [Digital Certificate Management Service console](https://yundun.console.aliyun.com/?p=cas#/pca/rootlist). For more information, see [Purchase a private CA](https://help.aliyun.com/document_detail/208553.html).
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Changes the status of a root CA certificate or a subordinate CA certificate from issued to revoked.
   * 
   * @remarks
   * After a CA certificate is created, its default status is issued. You can call this operation to change the status of the CA certificate from issued to revoked. In the issued status, the CA certificate can be used to issue certificates. In the revoked status, the CA certificate cannot be used to issue certificates, and the certificates issued by this CA certificate also become invalid.
   * Before you call this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate or call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate.
   * ## QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - UpdateCACertificateStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCACertificateStatusResponse
   */
  async updateCACertificateStatusWithOptions(request: $_model.UpdateCACertificateStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCACertificateStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCACertificateStatus",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCACertificateStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCACertificateStatusResponse({}));
  }

  /**
   * Changes the status of a root CA certificate or a subordinate CA certificate from issued to revoked.
   * 
   * @remarks
   * After a CA certificate is created, its default status is issued. You can call this operation to change the status of the CA certificate from issued to revoked. In the issued status, the CA certificate can be used to issue certificates. In the revoked status, the CA certificate cannot be used to issue certificates, and the certificates issued by this CA certificate also become invalid.
   * Before you call this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate or call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate.
   * ## QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - UpdateCACertificateStatusRequest
   * @returns UpdateCACertificateStatusResponse
   */
  async updateCACertificateStatus(request: $_model.UpdateCACertificateStatusRequest): Promise<$_model.UpdateCACertificateStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateCACertificateStatusWithOptions(request, runtime);
  }

  /**
   * Updates the attributes of a certificate.
   * 
   * @remarks
   * After a CA certificate is created, it is in the normal issuance state by default. You can call this operation to change the state of the CA certificate from normal issuance to revoked. In the normal issuance state, the CA certificate can be used to issue certificates. In the revoked state, the CA certificate cannot be used to issue certificates, and the certificates issued by this CA certificate also become invalid.
   * Before calling this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param request - UpdatePcaCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePcaCertificateResponse
   */
  async updatePcaCertificateWithOptions(request: $_model.UpdatePcaCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePcaCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliasName)) {
      query["AliasName"] = request.aliasName;
    }

    if (!$dara.isNull(request.identifier)) {
      query["Identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePcaCertificate",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePcaCertificateResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePcaCertificateResponse({}));
  }

  /**
   * Updates the attributes of a certificate.
   * 
   * @remarks
   * After a CA certificate is created, it is in the normal issuance state by default. You can call this operation to change the state of the CA certificate from normal issuance to revoked. In the normal issuance state, the CA certificate can be used to issue certificates. In the revoked state, the CA certificate cannot be used to issue certificates, and the certificates issued by this CA certificate also become invalid.
   * Before calling this operation, you must call [CreateRootCACertificate](https://help.aliyun.com/document_detail/465962.html) to create a root CA certificate and call [CreateSubCACertificate](https://help.aliyun.com/document_detail/465959.html) to create a subordinate CA certificate.
   * ## QPS limit
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param request - UpdatePcaCertificateRequest
   * @returns UpdatePcaCertificateResponse
   */
  async updatePcaCertificate(request: $_model.UpdatePcaCertificateRequest): Promise<$_model.UpdatePcaCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePcaCertificateWithOptions(request, runtime);
  }

  /**
   * Uploads PCA certificates to Certificate Management Service.
   * 
   * @remarks
   * This operation is typically used to upload PCA certificates to the certificate repository.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - UploadPcaCertToCasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadPcaCertToCasResponse
   */
  async uploadPcaCertToCasWithOptions(request: $_model.UploadPcaCertToCasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UploadPcaCertToCasResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadPcaCertToCas",
      version: "2020-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadPcaCertToCasResponse>(await this.callApi(params, req, runtime), new $_model.UploadPcaCertToCasResponse({}));
  }

  /**
   * Uploads PCA certificates to Certificate Management Service.
   * 
   * @remarks
   * This operation is typically used to upload PCA certificates to the certificate repository.
   * ## QPS limits
   * The QPS limit per user is 10 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - UploadPcaCertToCasRequest
   * @returns UploadPcaCertToCasResponse
   */
  async uploadPcaCertToCas(request: $_model.UploadPcaCertToCasRequest): Promise<$_model.UploadPcaCertToCasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uploadPcaCertToCasWithOptions(request, runtime);
  }

}
