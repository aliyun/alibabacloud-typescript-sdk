// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi, * as $OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "Dm";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-hangzhou': "dm.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dm", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
  }

  async _postOSSObject(bucketName: string, form: {[key: string]: any}, runtime: $dara.RuntimeOptions): Promise<{[key: string]: any}> {
    let _runtime: { [key: string]: any } = {
      key: runtime.key || this._key,
      cert: runtime.cert || this._cert,
      ca: runtime.ca || this._ca,
      readTimeout: runtime.readTimeout || this._readTimeout,
      connectTimeout: runtime.connectTimeout || this._connectTimeout,
      httpProxy: runtime.httpProxy || this._httpProxy,
      httpsProxy: runtime.httpsProxy || this._httpsProxy,
      noProxy: runtime.noProxy || this._noProxy,
      socks5Proxy: runtime.socks5Proxy || this._socks5Proxy,
      socks5NetWork: runtime.socks5NetWork || this._socks5NetWork,
      maxIdleConns: runtime.maxIdleConns || this._maxIdleConns,
      retryOptions: this._retryOptions,
      ignoreSSL: runtime.ignoreSSL || false,
      tlsMinVersion: this._tlsMinVersion,
    }

    let _retriesAttempted = 0;
    let _lastRequest = null, _lastResponse = null;
    let _context = new $dara.RetryPolicyContext({
      retriesAttempted: _retriesAttempted,
    });
    while ($dara.shouldRetry(_runtime['retryOptions'], _context)) {
      if (_retriesAttempted > 0) {
        let _backoffTime = $dara.getBackoffDelay(_runtime['retryOptions'], _context);
        if (_backoffTime > 0) {
          await $dara.sleep(_backoffTime);
        }
      }

      _retriesAttempted = _retriesAttempted + 1;
      try {
        let request_ = new $dara.Request();
        let boundary = $dara.Form.getBoundary();
        let tmp = String(form["host"]);
        let host = `${bucketName}.${tmp}`;
        request_.protocol = "HTTPS";
        request_.method = "POST";
        request_.pathname = `/`;
        request_.headers = {
          host: host,
          date: OpenApiUtil.getDateUTCString(),
          'user-agent': OpenApiUtil.getUserAgent(""),
        };
        request_.headers["content-type"] = `multipart/form-data; boundary=${boundary}`;
        request_.body = $dara.Form.toFileForm(form, boundary);
        _lastRequest = request_;
        let response_ = await $dara.doAction(request_, _runtime);
        _lastResponse = response_;

        let respMap : {[key: string]: any} = null;
        let bodyStr = await $dara.Stream.readAsString(response_.body);
        if ((response_.statusCode >= 400) && (response_.statusCode < 600)) {
          respMap = $dara.XML.parseXml(bodyStr, null);
          let err = respMap["Error"];
          throw new $OpenApi.ClientError({
            code: String(err["Code"]),
            message: String(err["Message"]),
            data: {
              httpCode: response_.statusCode,
              requestId: String(err["RequestId"]),
              hostId: String(err["HostId"]),
            },
          });
        }

        respMap = $dara.XML.parseXml(bodyStr, null);
        return {
          ...respMap,
        };
      } catch (ex) {
        _context = new $dara.RetryPolicyContext({
          retriesAttempted : _retriesAttempted,
          httpRequest : _lastRequest,
          httpResponse : _lastResponse,
          exception : ex,
        });
        continue;
      }
    }

    throw $dara.newUnretryableError(_context);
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
   * Adds an IP address whitelist.
   * 
   * @param request - AddIpfilterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddIpfilterResponse
   */
  async addIpfilterWithOptions(request: $_model.AddIpfilterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddIpfilterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipAddress)) {
      query["IpAddress"] = request.ipAddress;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddIpfilter",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddIpfilterResponse>(await this.callApi(params, req, runtime), new $_model.AddIpfilterResponse({}));
  }

  /**
   * Adds an IP address whitelist.
   * 
   * @param request - AddIpfilterRequest
   * @returns AddIpfilterResponse
   */
  async addIpfilter(request: $_model.AddIpfilterRequest): Promise<$_model.AddIpfilterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addIpfilterWithOptions(request, runtime);
  }

  /**
   * Verifies a reply-to address.
   * 
   * @param request - ApproveReplyMailAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApproveReplyMailAddressResponse
   */
  async approveReplyMailAddressWithOptions(request: $_model.ApproveReplyMailAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApproveReplyMailAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.ticket)) {
      query["Ticket"] = request.ticket;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApproveReplyMailAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApproveReplyMailAddressResponse>(await this.callApi(params, req, runtime), new $_model.ApproveReplyMailAddressResponse({}));
  }

  /**
   * Verifies a reply-to address.
   * 
   * @param request - ApproveReplyMailAddressRequest
   * @returns ApproveReplyMailAddressResponse
   */
  async approveReplyMailAddress(request: $_model.ApproveReplyMailAddressRequest): Promise<$_model.ApproveReplyMailAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.approveReplyMailAddressWithOptions(request, runtime);
  }

  /**
   * Sends bulk emails.
   * 
   * @param tmpReq - BatchSendMailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchSendMailResponse
   */
  async batchSendMailWithOptions(tmpReq: $_model.BatchSendMailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchSendMailResponse> {
    tmpReq.validate();
    let request = new $_model.BatchSendMailShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.receivers)) {
      request.receiversShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.receivers, "Receivers", "json");
    }

    if (!$dara.isNull(tmpReq.templateContent)) {
      request.templateContentShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.templateContent, "TemplateContent", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.addressType)) {
      query["AddressType"] = request.addressType;
    }

    if (!$dara.isNull(request.clickTrace)) {
      query["ClickTrace"] = request.clickTrace;
    }

    if (!$dara.isNull(request.domainAuth)) {
      query["DomainAuth"] = request.domainAuth;
    }

    if (!$dara.isNull(request.headers)) {
      query["Headers"] = request.headers;
    }

    if (!$dara.isNull(request.ipPoolId)) {
      query["IpPoolId"] = request.ipPoolId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.receiversName)) {
      query["ReceiversName"] = request.receiversName;
    }

    if (!$dara.isNull(request.replyAddress)) {
      query["ReplyAddress"] = request.replyAddress;
    }

    if (!$dara.isNull(request.replyAddressAlias)) {
      query["ReplyAddressAlias"] = request.replyAddressAlias;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.unSubscribeFilterLevel)) {
      query["UnSubscribeFilterLevel"] = request.unSubscribeFilterLevel;
    }

    if (!$dara.isNull(request.unSubscribeLinkType)) {
      query["UnSubscribeLinkType"] = request.unSubscribeLinkType;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.receiversShrink)) {
      body["Receivers"] = request.receiversShrink;
    }

    if (!$dara.isNull(request.templateContentShrink)) {
      body["TemplateContent"] = request.templateContentShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchSendMail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchSendMailResponse>(await this.callApi(params, req, runtime), new $_model.BatchSendMailResponse({}));
  }

  /**
   * Sends bulk emails.
   * 
   * @param request - BatchSendMailRequest
   * @returns BatchSendMailResponse
   */
  async batchSendMail(request: $_model.BatchSendMailRequest): Promise<$_model.BatchSendMailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchSendMailWithOptions(request, runtime);
  }

  /**
   * 修改域名DKIM记录
   * 
   * @param request - ChangeDomainDkimRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeDomainDkimRecordResponse
   */
  async changeDomainDkimRecordWithOptions(request: $_model.ChangeDomainDkimRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeDomainDkimRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dkimRsaLength)) {
      query["DkimRsaLength"] = request.dkimRsaLength;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeDomainDkimRecord",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeDomainDkimRecordResponse>(await this.callApi(params, req, runtime), new $_model.ChangeDomainDkimRecordResponse({}));
  }

  /**
   * 修改域名DKIM记录
   * 
   * @param request - ChangeDomainDkimRecordRequest
   * @returns ChangeDomainDkimRecordResponse
   */
  async changeDomainDkimRecord(request: $_model.ChangeDomainDkimRecordRequest): Promise<$_model.ChangeDomainDkimRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeDomainDkimRecordWithOptions(request, runtime);
  }

  /**
   * 检查地址是否为一次性邮箱
   * 
   * @param request - CheckDisposableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDisposableResponse
   */
  async checkDisposableWithOptions(request: $_model.CheckDisposableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDisposableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDisposable",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDisposableResponse>(await this.callApi(params, req, runtime), new $_model.CheckDisposableResponse({}));
  }

  /**
   * 检查地址是否为一次性邮箱
   * 
   * @param request - CheckDisposableRequest
   * @returns CheckDisposableResponse
   */
  async checkDisposable(request: $_model.CheckDisposableRequest): Promise<$_model.CheckDisposableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDisposableWithOptions(request, runtime);
  }

  /**
   * Verifies a domain name.
   * 
   * @param request - CheckDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDomainResponse
   */
  async checkDomainWithOptions(request: $_model.CheckDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainId)) {
      query["DomainId"] = request.domainId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDomain",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDomainResponse>(await this.callApi(params, req, runtime), new $_model.CheckDomainResponse({}));
  }

  /**
   * Verifies a domain name.
   * 
   * @param request - CheckDomainRequest
   * @returns CheckDomainResponse
   */
  async checkDomain(request: $_model.CheckDomainRequest): Promise<$_model.CheckDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDomainWithOptions(request, runtime);
  }

  /**
   * Verifies a reply-to address by sending an email.
   * 
   * @deprecated OpenAPI CheckReplyToMailAddress is deprecated
   * 
   * @param request - CheckReplyToMailAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckReplyToMailAddressResponse
   */
  async checkReplyToMailAddressWithOptions(request: $_model.CheckReplyToMailAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckReplyToMailAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.mailAddressId)) {
      query["MailAddressId"] = request.mailAddressId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckReplyToMailAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckReplyToMailAddressResponse>(await this.callApi(params, req, runtime), new $_model.CheckReplyToMailAddressResponse({}));
  }

  /**
   * Verifies a reply-to address by sending an email.
   * 
   * @deprecated OpenAPI CheckReplyToMailAddress is deprecated
   * 
   * @param request - CheckReplyToMailAddressRequest
   * @returns CheckReplyToMailAddressResponse
   */
  // Deprecated
  async checkReplyToMailAddress(request: $_model.CheckReplyToMailAddressRequest): Promise<$_model.CheckReplyToMailAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkReplyToMailAddressWithOptions(request, runtime);
  }

  /**
   * Dissociates a sender address from a configuration set.
   * 
   * @param request - ConfigSetCancelRelationFromAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetCancelRelationFromAddressResponse
   */
  async configSetCancelRelationFromAddressWithOptions(request: $_model.ConfigSetCancelRelationFromAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetCancelRelationFromAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromAddress)) {
      query["FromAddress"] = request.fromAddress;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetCancelRelationFromAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetCancelRelationFromAddressResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetCancelRelationFromAddressResponse({}));
  }

  /**
   * Dissociates a sender address from a configuration set.
   * 
   * @param request - ConfigSetCancelRelationFromAddressRequest
   * @returns ConfigSetCancelRelationFromAddressResponse
   */
  async configSetCancelRelationFromAddress(request: $_model.ConfigSetCancelRelationFromAddressRequest): Promise<$_model.ConfigSetCancelRelationFromAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetCancelRelationFromAddressWithOptions(request, runtime);
  }

  /**
   * Creates a configuration set. The maximum number of configuration sets is 100.
   * 
   * @param tmpReq - ConfigSetCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetCreateResponse
   */
  async configSetCreateWithOptions(tmpReq: $_model.ConfigSetCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetCreateResponse> {
    tmpReq.validate();
    let request = new $_model.ConfigSetCreateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.validationOption)) {
      request.validationOptionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.validationOption, "ValidationOption", "json");
    }

    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.ipPoolId)) {
      query["IpPoolId"] = request.ipPoolId;
    }

    if (!$dara.isNull(request.isPublicChannelBackoff)) {
      query["IsPublicChannelBackoff"] = request.isPublicChannelBackoff;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.validationOptionShrink)) {
      query["ValidationOption"] = request.validationOptionShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetCreate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetCreateResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetCreateResponse({}));
  }

  /**
   * Creates a configuration set. The maximum number of configuration sets is 100.
   * 
   * @param request - ConfigSetCreateRequest
   * @returns ConfigSetCreateResponse
   */
  async configSetCreate(request: $_model.ConfigSetCreateRequest): Promise<$_model.ConfigSetCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetCreateWithOptions(request, runtime);
  }

  /**
   * Deletes one or more configuration sets.
   * 
   * @param request - ConfigSetDeleteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetDeleteResponse
   */
  async configSetDeleteWithOptions(request: $_model.ConfigSetDeleteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetDeleteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    if (!$dara.isNull(request.isForce)) {
      query["IsForce"] = request.isForce;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetDelete",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetDeleteResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetDeleteResponse({}));
  }

  /**
   * Deletes one or more configuration sets.
   * 
   * @param request - ConfigSetDeleteRequest
   * @returns ConfigSetDeleteResponse
   */
  async configSetDelete(request: $_model.ConfigSetDeleteRequest): Promise<$_model.ConfigSetDeleteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetDeleteWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a configuration set.
   * 
   * @param request - ConfigSetDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetDetailResponse
   */
  async configSetDetailWithOptions(request: $_model.ConfigSetDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetDetail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetDetailResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetDetailResponse({}));
  }

  /**
   * Retrieves the details of a configuration set.
   * 
   * @param request - ConfigSetDetailRequest
   * @returns ConfigSetDetailResponse
   */
  async configSetDetail(request: $_model.ConfigSetDetailRequest): Promise<$_model.ConfigSetDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetDetailWithOptions(request, runtime);
  }

  /**
   * Lists the configuration sets.
   * 
   * @param request - ConfigSetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetListResponse
   */
  async configSetListWithOptions(request: $_model.ConfigSetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetListResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetListResponse({}));
  }

  /**
   * Lists the configuration sets.
   * 
   * @param request - ConfigSetListRequest
   * @returns ConfigSetListResponse
   */
  async configSetList(request: $_model.ConfigSetListRequest): Promise<$_model.ConfigSetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetListWithOptions(request, runtime);
  }

  /**
   * Associates a configuration set with a sender address.
   * 
   * @param request - ConfigSetRelationFromAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetRelationFromAddressResponse
   */
  async configSetRelationFromAddressWithOptions(request: $_model.ConfigSetRelationFromAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetRelationFromAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromAddress)) {
      query["FromAddress"] = request.fromAddress;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetRelationFromAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetRelationFromAddressResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetRelationFromAddressResponse({}));
  }

  /**
   * Associates a configuration set with a sender address.
   * 
   * @param request - ConfigSetRelationFromAddressRequest
   * @returns ConfigSetRelationFromAddressResponse
   */
  async configSetRelationFromAddress(request: $_model.ConfigSetRelationFromAddressRequest): Promise<$_model.ConfigSetRelationFromAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetRelationFromAddressWithOptions(request, runtime);
  }

  /**
   * Updates a configuration set.
   * 
   * @param tmpReq - ConfigSetUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigSetUpdateResponse
   */
  async configSetUpdateWithOptions(tmpReq: $_model.ConfigSetUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigSetUpdateResponse> {
    tmpReq.validate();
    let request = new $_model.ConfigSetUpdateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.validationOption)) {
      request.validationOptionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.validationOption, "ValidationOption", "json");
    }

    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.ipPoolId)) {
      query["IpPoolId"] = request.ipPoolId;
    }

    if (!$dara.isNull(request.isPublicChannelBackoff)) {
      query["IsPublicChannelBackoff"] = request.isPublicChannelBackoff;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.validationOptionShrink)) {
      query["ValidationOption"] = request.validationOptionShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigSetUpdate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigSetUpdateResponse>(await this.callApi(params, req, runtime), new $_model.ConfigSetUpdateResponse({}));
  }

  /**
   * Updates a configuration set.
   * 
   * @param request - ConfigSetUpdateRequest
   * @returns ConfigSetUpdateResponse
   */
  async configSetUpdate(request: $_model.ConfigSetUpdateRequest): Promise<$_model.ConfigSetUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configSetUpdateWithOptions(request, runtime);
  }

  /**
   * Creates a domain name.
   * 
   * @param request - CreateDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDomainResponse
   */
  async createDomainWithOptions(request: $_model.CreateDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.dkimSelector)) {
      query["dkimSelector"] = request.dkimSelector;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDomain",
      version: "2015-11-23",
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
   * Creates a domain name.
   * 
   * @param request - CreateDomainRequest
   * @returns CreateDomainResponse
   */
  async createDomain(request: $_model.CreateDomainRequest): Promise<$_model.CreateDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDomainWithOptions(request, runtime);
  }

  /**
   * Creates a sender address.
   * 
   * @param request - CreateMailAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMailAddressResponse
   */
  async createMailAddressWithOptions(request: $_model.CreateMailAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMailAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.addressType)) {
      query["AddressType"] = request.addressType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.replyAddress)) {
      query["ReplyAddress"] = request.replyAddress;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sendtype)) {
      query["Sendtype"] = request.sendtype;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMailAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMailAddressResponse>(await this.callApi(params, req, runtime), new $_model.CreateMailAddressResponse({}));
  }

  /**
   * Creates a sender address.
   * 
   * @param request - CreateMailAddressRequest
   * @returns CreateMailAddressResponse
   */
  async createMailAddress(request: $_model.CreateMailAddressRequest): Promise<$_model.CreateMailAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMailAddressWithOptions(request, runtime);
  }

  /**
   * Creates a recipient list.
   * 
   * @param request - CreateReceiverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateReceiverResponse
   */
  async createReceiverWithOptions(request: $_model.CreateReceiverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateReceiverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.desc)) {
      query["Desc"] = request.desc;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.receiversAlias)) {
      query["ReceiversAlias"] = request.receiversAlias;
    }

    if (!$dara.isNull(request.receiversName)) {
      query["ReceiversName"] = request.receiversName;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateReceiver",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateReceiverResponse>(await this.callApi(params, req, runtime), new $_model.CreateReceiverResponse({}));
  }

  /**
   * Creates a recipient list.
   * 
   * @param request - CreateReceiverRequest
   * @returns CreateReceiverResponse
   */
  async createReceiver(request: $_model.CreateReceiverRequest): Promise<$_model.CreateReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createReceiverWithOptions(request, runtime);
  }

  /**
   * Creates a tag.
   * 
   * @param request - CreateTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTagResponse
   */
  async createTagWithOptions(request: $_model.CreateTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tagDescription)) {
      query["TagDescription"] = request.tagDescription;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTag",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTagResponse>(await this.callApi(params, req, runtime), new $_model.CreateTagResponse({}));
  }

  /**
   * Creates a tag.
   * 
   * @param request - CreateTagRequest
   * @returns CreateTagResponse
   */
  async createTag(request: $_model.CreateTagRequest): Promise<$_model.CreateTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTagWithOptions(request, runtime);
  }

  /**
   * Creates a new email template in DirectMail.
   * 
   * @remarks
   * ## Request description
   * - The **templateType** field specifies the type of the template to create. A value of 0 indicates an email template.
   * - For an email template, you must specify `templateSubject` (the email subject), `templateNickName` (the sender nickname), and `templateText` (the HTML body of the email).
   * - The template name (`templateName`) must be unique within the same account.
   * - After creation, the template status is draft (TemplateStatus=0) by default. You must go to the DirectMail console > Template Management and click Submit for Review. After the template is approved (TemplateStatus=2), it can be used for BatchSendMail or batch sending in the console.
   * 
   * @param request - CreateTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTemplateResponse
   */
  async createTemplateWithOptions(request: $_model.CreateTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.smsContent)) {
      query["SmsContent"] = request.smsContent;
    }

    if (!$dara.isNull(request.smsType)) {
      query["SmsType"] = request.smsType;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateNickName)) {
      query["TemplateNickName"] = request.templateNickName;
    }

    if (!$dara.isNull(request.templateSubject)) {
      query["TemplateSubject"] = request.templateSubject;
    }

    if (!$dara.isNull(request.templateText)) {
      query["TemplateText"] = request.templateText;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTemplate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateTemplateResponse({}));
  }

  /**
   * Creates a new email template in DirectMail.
   * 
   * @remarks
   * ## Request description
   * - The **templateType** field specifies the type of the template to create. A value of 0 indicates an email template.
   * - For an email template, you must specify `templateSubject` (the email subject), `templateNickName` (the sender nickname), and `templateText` (the HTML body of the email).
   * - The template name (`templateName`) must be unique within the same account.
   * - After creation, the template status is draft (TemplateStatus=0) by default. You must go to the DirectMail console > Template Management and click Submit for Review. After the template is approved (TemplateStatus=2), it can be used for BatchSendMail or batch sending in the console.
   * 
   * @param request - CreateTemplateRequest
   * @returns CreateTemplateResponse
   */
  async createTemplate(request: $_model.CreateTemplateRequest): Promise<$_model.CreateTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTemplateWithOptions(request, runtime);
  }

  /**
   * Create User\\"s Invalid Address
   * 
   * @param request - CreateUserSuppressionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserSuppressionResponse
   */
  async createUserSuppressionWithOptions(request: $_model.CreateUserSuppressionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserSuppressionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserSuppression",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserSuppressionResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserSuppressionResponse({}));
  }

  /**
   * Create User\\"s Invalid Address
   * 
   * @param request - CreateUserSuppressionRequest
   * @returns CreateUserSuppressionResponse
   */
  async createUserSuppression(request: $_model.CreateUserSuppressionRequest): Promise<$_model.CreateUserSuppressionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUserSuppressionWithOptions(request, runtime);
  }

  /**
   * Configures auto-renewal for an IP address.
   * 
   * @param request - DedicatedIpAutoRenewalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpAutoRenewalResponse
   */
  async dedicatedIpAutoRenewalWithOptions(request: $_model.DedicatedIpAutoRenewalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpAutoRenewalResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenewal)) {
      query["AutoRenewal"] = request.autoRenewal;
    }

    if (!$dara.isNull(request.buyResourceIds)) {
      query["BuyResourceIds"] = request.buyResourceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpAutoRenewal",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpAutoRenewalResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpAutoRenewalResponse({}));
  }

  /**
   * Configures auto-renewal for an IP address.
   * 
   * @param request - DedicatedIpAutoRenewalRequest
   * @returns DedicatedIpAutoRenewalResponse
   */
  async dedicatedIpAutoRenewal(request: $_model.DedicatedIpAutoRenewalRequest): Promise<$_model.DedicatedIpAutoRenewalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpAutoRenewalWithOptions(request, runtime);
  }

  /**
   * Updates the warm-up method for a purchased IP address.
   * 
   * @param request - DedicatedIpChangeWarmupTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpChangeWarmupTypeResponse
   */
  async dedicatedIpChangeWarmupTypeWithOptions(request: $_model.DedicatedIpChangeWarmupTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpChangeWarmupTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.warmupType)) {
      query["WarmupType"] = request.warmupType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpChangeWarmupType",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpChangeWarmupTypeResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpChangeWarmupTypeResponse({}));
  }

  /**
   * Updates the warm-up method for a purchased IP address.
   * 
   * @param request - DedicatedIpChangeWarmupTypeRequest
   * @returns DedicatedIpChangeWarmupTypeResponse
   */
  async dedicatedIpChangeWarmupType(request: $_model.DedicatedIpChangeWarmupTypeRequest): Promise<$_model.DedicatedIpChangeWarmupTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpChangeWarmupTypeWithOptions(request, runtime);
  }

  /**
   * Lists the purchased IP addresses.
   * 
   * @param request - DedicatedIpListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpListResponse
   */
  async dedicatedIpListWithOptions(request: $_model.DedicatedIpListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpListResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpListResponse({}));
  }

  /**
   * Lists the purchased IP addresses.
   * 
   * @param request - DedicatedIpListRequest
   * @returns DedicatedIpListResponse
   */
  async dedicatedIpList(request: $_model.DedicatedIpListRequest): Promise<$_model.DedicatedIpListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpListWithOptions(request, runtime);
  }

  /**
   * Lists the IP addresses that are not added to the IP pool for IP pool configuration.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpNonePoolListResponse
   */
  async dedicatedIpNonePoolListWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpNonePoolListResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpNonePoolList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpNonePoolListResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpNonePoolListResponse({}));
  }

  /**
   * Lists the IP addresses that are not added to the IP pool for IP pool configuration.
   * @returns DedicatedIpNonePoolListResponse
   */
  async dedicatedIpNonePoolList(): Promise<$_model.DedicatedIpNonePoolListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpNonePoolListWithOptions(runtime);
  }

  /**
   * Creates an IP address pool.
   * 
   * @param request - DedicatedIpPoolCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpPoolCreateResponse
   */
  async dedicatedIpPoolCreateWithOptions(request: $_model.DedicatedIpPoolCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpPoolCreateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.buyResourceIds)) {
      query["BuyResourceIds"] = request.buyResourceIds;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpPoolCreate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpPoolCreateResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpPoolCreateResponse({}));
  }

  /**
   * Creates an IP address pool.
   * 
   * @param request - DedicatedIpPoolCreateRequest
   * @returns DedicatedIpPoolCreateResponse
   */
  async dedicatedIpPoolCreate(request: $_model.DedicatedIpPoolCreateRequest): Promise<$_model.DedicatedIpPoolCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpPoolCreateWithOptions(request, runtime);
  }

  /**
   * Deletes an IP pool.
   * 
   * @param request - DedicatedIpPoolDeleteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpPoolDeleteResponse
   */
  async dedicatedIpPoolDeleteWithOptions(request: $_model.DedicatedIpPoolDeleteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpPoolDeleteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpPoolDelete",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpPoolDeleteResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpPoolDeleteResponse({}));
  }

  /**
   * Deletes an IP pool.
   * 
   * @param request - DedicatedIpPoolDeleteRequest
   * @returns DedicatedIpPoolDeleteResponse
   */
  async dedicatedIpPoolDelete(request: $_model.DedicatedIpPoolDeleteRequest): Promise<$_model.DedicatedIpPoolDeleteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpPoolDeleteWithOptions(request, runtime);
  }

  /**
   * Lists IP pools.
   * 
   * @param request - DedicatedIpPoolListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpPoolListResponse
   */
  async dedicatedIpPoolListWithOptions(request: $_model.DedicatedIpPoolListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpPoolListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.poolId)) {
      query["PoolId"] = request.poolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpPoolList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpPoolListResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpPoolListResponse({}));
  }

  /**
   * Lists IP pools.
   * 
   * @param request - DedicatedIpPoolListRequest
   * @returns DedicatedIpPoolListResponse
   */
  async dedicatedIpPoolList(request: $_model.DedicatedIpPoolListRequest): Promise<$_model.DedicatedIpPoolListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpPoolListWithOptions(request, runtime);
  }

  /**
   * Updates an IP address pool.
   * 
   * @param request - DedicatedIpPoolUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DedicatedIpPoolUpdateResponse
   */
  async dedicatedIpPoolUpdateWithOptions(request: $_model.DedicatedIpPoolUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DedicatedIpPoolUpdateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.buyResourceIds)) {
      query["BuyResourceIds"] = request.buyResourceIds;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.updateResource)) {
      query["UpdateResource"] = request.updateResource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DedicatedIpPoolUpdate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DedicatedIpPoolUpdateResponse>(await this.callApi(params, req, runtime), new $_model.DedicatedIpPoolUpdateResponse({}));
  }

  /**
   * Updates an IP address pool.
   * 
   * @param request - DedicatedIpPoolUpdateRequest
   * @returns DedicatedIpPoolUpdateResponse
   */
  async dedicatedIpPoolUpdate(request: $_model.DedicatedIpPoolUpdateRequest): Promise<$_model.DedicatedIpPoolUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dedicatedIpPoolUpdateWithOptions(request, runtime);
  }

  /**
   * Delete Domain
   * 
   * @param request - DeleteDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDomainResponse
   */
  async deleteDomainWithOptions(request: $_model.DeleteDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainId)) {
      query["DomainId"] = request.domainId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDomain",
      version: "2015-11-23",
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
   * Delete Domain
   * 
   * @param request - DeleteDomainRequest
   * @returns DeleteDomainResponse
   */
  async deleteDomain(request: $_model.DeleteDomainRequest): Promise<$_model.DeleteDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDomainWithOptions(request, runtime);
  }

  /**
   * Remove invalid addresses from the invalid address database
   * 
   * @param request - DeleteInvalidAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInvalidAddressResponse
   */
  async deleteInvalidAddressWithOptions(request: $_model.DeleteInvalidAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInvalidAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.toAddress)) {
      query["ToAddress"] = request.toAddress;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInvalidAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInvalidAddressResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInvalidAddressResponse({}));
  }

  /**
   * Remove invalid addresses from the invalid address database
   * 
   * @param request - DeleteInvalidAddressRequest
   * @returns DeleteInvalidAddressResponse
   */
  async deleteInvalidAddress(request: $_model.DeleteInvalidAddressRequest): Promise<$_model.DeleteInvalidAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInvalidAddressWithOptions(request, runtime);
  }

  /**
   * Deletes IP protection information.
   * 
   * @param request - DeleteIpfilterByEdmIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpfilterByEdmIdResponse
   */
  async deleteIpfilterByEdmIdWithOptions(request: $_model.DeleteIpfilterByEdmIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpfilterByEdmIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIpfilterByEdmId",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpfilterByEdmIdResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpfilterByEdmIdResponse({}));
  }

  /**
   * Deletes IP protection information.
   * 
   * @param request - DeleteIpfilterByEdmIdRequest
   * @returns DeleteIpfilterByEdmIdResponse
   */
  async deleteIpfilterByEdmId(request: $_model.DeleteIpfilterByEdmIdRequest): Promise<$_model.DeleteIpfilterByEdmIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpfilterByEdmIdWithOptions(request, runtime);
  }

  /**
   * Delete Mail Address
   * 
   * @param request - DeleteMailAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMailAddressResponse
   */
  async deleteMailAddressWithOptions(request: $_model.DeleteMailAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMailAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mailAddressId)) {
      query["MailAddressId"] = request.mailAddressId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMailAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMailAddressResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMailAddressResponse({}));
  }

  /**
   * Delete Mail Address
   * 
   * @param request - DeleteMailAddressRequest
   * @returns DeleteMailAddressResponse
   */
  async deleteMailAddress(request: $_model.DeleteMailAddressRequest): Promise<$_model.DeleteMailAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMailAddressWithOptions(request, runtime);
  }

  /**
   * Delete Receiver List
   * 
   * @param request - DeleteReceiverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteReceiverResponse
   */
  async deleteReceiverWithOptions(request: $_model.DeleteReceiverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteReceiverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.receiverId)) {
      query["ReceiverId"] = request.receiverId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteReceiver",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteReceiverResponse>(await this.callApi(params, req, runtime), new $_model.DeleteReceiverResponse({}));
  }

  /**
   * Delete Receiver List
   * 
   * @param request - DeleteReceiverRequest
   * @returns DeleteReceiverResponse
   */
  async deleteReceiver(request: $_model.DeleteReceiverRequest): Promise<$_model.DeleteReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteReceiverWithOptions(request, runtime);
  }

  /**
   * Delete a Single Recipient
   * 
   * @param request - DeleteReceiverDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteReceiverDetailResponse
   */
  async deleteReceiverDetailWithOptions(request: $_model.DeleteReceiverDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteReceiverDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.receiverId)) {
      query["ReceiverId"] = request.receiverId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteReceiverDetail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteReceiverDetailResponse>(await this.callApi(params, req, runtime), new $_model.DeleteReceiverDetailResponse({}));
  }

  /**
   * Delete a Single Recipient
   * 
   * @param request - DeleteReceiverDetailRequest
   * @returns DeleteReceiverDetailResponse
   */
  async deleteReceiverDetail(request: $_model.DeleteReceiverDetailRequest): Promise<$_model.DeleteReceiverDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteReceiverDetailWithOptions(request, runtime);
  }

  /**
   * Delete Tag
   * 
   * @param request - DeleteTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTagResponse
   */
  async deleteTagWithOptions(request: $_model.DeleteTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTag",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTagResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTagResponse({}));
  }

  /**
   * Delete Tag
   * 
   * @param request - DeleteTagRequest
   * @returns DeleteTagResponse
   */
  async deleteTag(request: $_model.DeleteTagRequest): Promise<$_model.DeleteTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTagWithOptions(request, runtime);
  }

  /**
   * Queries template information.
   * 
   * @param request - DeleteTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTemplateResponse
   */
  async deleteTemplateWithOptions(request: $_model.DeleteTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTemplate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTemplateResponse({}));
  }

  /**
   * Queries template information.
   * 
   * @param request - DeleteTemplateRequest
   * @returns DeleteTemplateResponse
   */
  async deleteTemplate(request: $_model.DeleteTemplateRequest): Promise<$_model.DeleteTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes the check file after the check is complete.
   * 
   * @param request - DeleteValidateFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteValidateFileResponse
   */
  async deleteValidateFileWithOptions(request: $_model.DeleteValidateFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteValidateFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteValidateFile",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteValidateFileResponse>(await this.callApi(params, req, runtime), new $_model.DeleteValidateFileResponse({}));
  }

  /**
   * Deletes the check file after the check is complete.
   * 
   * @param request - DeleteValidateFileRequest
   * @returns DeleteValidateFileResponse
   */
  async deleteValidateFile(request: $_model.DeleteValidateFileRequest): Promise<$_model.DeleteValidateFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteValidateFileWithOptions(request, runtime);
  }

  /**
   * Retrieves account information.
   * 
   * @param request - DescAccountSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescAccountSummaryResponse
   */
  async descAccountSummaryWithOptions(request: $_model.DescAccountSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescAccountSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescAccountSummary",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescAccountSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescAccountSummaryResponse({}));
  }

  /**
   * Retrieves account information.
   * 
   * @param request - DescAccountSummaryRequest
   * @returns DescAccountSummaryResponse
   */
  async descAccountSummary(request: $_model.DescAccountSummaryRequest): Promise<$_model.DescAccountSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.descAccountSummaryWithOptions(request, runtime);
  }

  /**
   * Configures a domain name.
   * 
   * @param request - DescDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescDomainResponse
   */
  async descDomainWithOptions(request: $_model.DescDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainId)) {
      query["DomainId"] = request.domainId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.requireRealTimeDnsRecords)) {
      query["RequireRealTimeDnsRecords"] = request.requireRealTimeDnsRecords;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescDomain",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescDomainResponse>(await this.callApi(params, req, runtime), new $_model.DescDomainResponse({}));
  }

  /**
   * Configures a domain name.
   * 
   * @param request - DescDomainRequest
   * @returns DescDomainResponse
   */
  async descDomain(request: $_model.DescDomainRequest): Promise<$_model.DescDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.descDomainWithOptions(request, runtime);
  }

  /**
   * Queries template information.
   * 
   * @remarks
   * Queries template information.
   * 
   * @param request - DescTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescTemplateResponse
   */
  async descTemplateWithOptions(request: $_model.DescTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescTemplate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DescTemplateResponse({}));
  }

  /**
   * Queries template information.
   * 
   * @remarks
   * Queries template information.
   * 
   * @param request - DescTemplateRequest
   * @returns DescTemplateResponse
   */
  async descTemplate(request: $_model.DescTemplateRequest): Promise<$_model.DescTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.descTemplateWithOptions(request, runtime);
  }

  /**
   * 获取专属ip的预热详情信息
   * 
   * @param request - GetDedicatedIpWarmUpDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDedicatedIpWarmUpDetailResponse
   */
  async getDedicatedIpWarmUpDetailWithOptions(request: $_model.GetDedicatedIpWarmUpDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDedicatedIpWarmUpDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dedicatedIp)) {
      query["DedicatedIp"] = request.dedicatedIp;
    }

    if (!$dara.isNull(request.endDayMark)) {
      query["EndDayMark"] = request.endDayMark;
    }

    if (!$dara.isNull(request.esp)) {
      query["Esp"] = request.esp;
    }

    if (!$dara.isNull(request.startDayMark)) {
      query["StartDayMark"] = request.startDayMark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDedicatedIpWarmUpDetail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDedicatedIpWarmUpDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetDedicatedIpWarmUpDetailResponse({}));
  }

  /**
   * 获取专属ip的预热详情信息
   * 
   * @param request - GetDedicatedIpWarmUpDetailRequest
   * @returns GetDedicatedIpWarmUpDetailResponse
   */
  async getDedicatedIpWarmUpDetail(request: $_model.GetDedicatedIpWarmUpDetailRequest): Promise<$_model.GetDedicatedIpWarmUpDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDedicatedIpWarmUpDetailWithOptions(request, runtime);
  }

  /**
   * 获取专属ip的预热信息
   * 
   * @param request - GetDedicatedIpWarmUpInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDedicatedIpWarmUpInfoResponse
   */
  async getDedicatedIpWarmUpInfoWithOptions(request: $_model.GetDedicatedIpWarmUpInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDedicatedIpWarmUpInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dedicatedIp)) {
      query["DedicatedIp"] = request.dedicatedIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDedicatedIpWarmUpInfo",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDedicatedIpWarmUpInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetDedicatedIpWarmUpInfoResponse({}));
  }

  /**
   * 获取专属ip的预热信息
   * 
   * @param request - GetDedicatedIpWarmUpInfoRequest
   * @returns GetDedicatedIpWarmUpInfoResponse
   */
  async getDedicatedIpWarmUpInfo(request: $_model.GetDedicatedIpWarmUpInfoRequest): Promise<$_model.GetDedicatedIpWarmUpInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDedicatedIpWarmUpInfoWithOptions(request, runtime);
  }

  /**
   * Get IP Protection Information
   * 
   * @param request - GetIpProtectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIpProtectionResponse
   */
  async getIpProtectionWithOptions(request: $_model.GetIpProtectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIpProtectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIpProtection",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIpProtectionResponse>(await this.callApi(params, req, runtime), new $_model.GetIpProtectionResponse({}));
  }

  /**
   * Get IP Protection Information
   * 
   * @param request - GetIpProtectionRequest
   * @returns GetIpProtectionResponse
   */
  async getIpProtection(request: $_model.GetIpProtectionRequest): Promise<$_model.GetIpProtectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIpProtectionWithOptions(request, runtime);
  }

  /**
   * Retrieve IP Protection Information
   * 
   * @param request - GetIpfilterListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIpfilterListResponse
   */
  async getIpfilterListWithOptions(request: $_model.GetIpfilterListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIpfilterListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIpfilterList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIpfilterListResponse>(await this.callApi(params, req, runtime), new $_model.GetIpfilterListResponse({}));
  }

  /**
   * Retrieve IP Protection Information
   * 
   * @param request - GetIpfilterListRequest
   * @returns GetIpfilterListResponse
   */
  async getIpfilterList(request: $_model.GetIpfilterListRequest): Promise<$_model.GetIpfilterListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIpfilterListWithOptions(request, runtime);
  }

  /**
   * 获取sendify免登链接
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSendifyAutoLoginURLResponse
   */
  async getSendifyAutoLoginURLWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetSendifyAutoLoginURLResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetSendifyAutoLoginURL",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSendifyAutoLoginURLResponse>(await this.callApi(params, req, runtime), new $_model.GetSendifyAutoLoginURLResponse({}));
  }

  /**
   * 获取sendify免登链接
   * @returns GetSendifyAutoLoginURLResponse
   */
  async getSendifyAutoLoginURL(): Promise<$_model.GetSendifyAutoLoginURLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSendifyAutoLoginURLWithOptions(runtime);
  }

  /**
   * 免费试用Sendify
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSendifyInfoResponse
   */
  async getSendifyInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetSendifyInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetSendifyInfo",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSendifyInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetSendifyInfoResponse({}));
  }

  /**
   * 免费试用Sendify
   * @returns GetSendifyInfoResponse
   */
  async getSendifyInfo(): Promise<$_model.GetSendifyInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSendifyInfoWithOptions(runtime);
  }

  /**
   * 获取用户无效地址级别配置
   * 
   * @param request - GetSuppressionListLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSuppressionListLevelResponse
   */
  async getSuppressionListLevelWithOptions(request: $_model.GetSuppressionListLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSuppressionListLevelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSuppressionListLevel",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSuppressionListLevelResponse>(await this.callApi(params, req, runtime), new $_model.GetSuppressionListLevelResponse({}));
  }

  /**
   * 获取用户无效地址级别配置
   * 
   * @param request - GetSuppressionListLevelRequest
   * @returns GetSuppressionListLevelResponse
   */
  async getSuppressionListLevel(request: $_model.GetSuppressionListLevelRequest): Promise<$_model.GetSuppressionListLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSuppressionListLevelWithOptions(request, runtime);
  }

  /**
   * Retrieves sending data for email tracking.
   * 
   * @param request - GetTrackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTrackListResponse
   */
  async getTrackListWithOptions(request: $_model.GetTrackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTrackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.configSetId)) {
      query["ConfigSetId"] = request.configSetId;
    }

    if (!$dara.isNull(request.dedicatedIp)) {
      query["DedicatedIp"] = request.dedicatedIp;
    }

    if (!$dara.isNull(request.dedicatedIpPoolId)) {
      query["DedicatedIpPoolId"] = request.dedicatedIpPoolId;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.esp)) {
      query["Esp"] = request.esp;
    }

    if (!$dara.isNull(request.offset)) {
      query["Offset"] = request.offset;
    }

    if (!$dara.isNull(request.offsetCreateTime)) {
      query["OffsetCreateTime"] = request.offsetCreateTime;
    }

    if (!$dara.isNull(request.offsetCreateTimeDesc)) {
      query["OffsetCreateTimeDesc"] = request.offsetCreateTimeDesc;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    if (!$dara.isNull(request.total)) {
      query["Total"] = request.total;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTrackList",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTrackListResponse>(await this.callApi(params, req, runtime), new $_model.GetTrackListResponse({}));
  }

  /**
   * Retrieves sending data for email tracking.
   * 
   * @param request - GetTrackListRequest
   * @returns GetTrackListResponse
   */
  async getTrackList(request: $_model.GetTrackListRequest): Promise<$_model.GetTrackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTrackListWithOptions(request, runtime);
  }

  /**
   * Retrieves the sending data for email tracking under specified conditions.
   * 
   * @param request - GetTrackListByMailFromAndTagNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTrackListByMailFromAndTagNameResponse
   */
  async getTrackListByMailFromAndTagNameWithOptions(request: $_model.GetTrackListByMailFromAndTagNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTrackListByMailFromAndTagNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.configSetId)) {
      query["ConfigSetId"] = request.configSetId;
    }

    if (!$dara.isNull(request.dedicatedIp)) {
      query["DedicatedIp"] = request.dedicatedIp;
    }

    if (!$dara.isNull(request.dedicatedIpPoolId)) {
      query["DedicatedIpPoolId"] = request.dedicatedIpPoolId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.esp)) {
      query["Esp"] = request.esp;
    }

    if (!$dara.isNull(request.offset)) {
      query["Offset"] = request.offset;
    }

    if (!$dara.isNull(request.offsetCreateTime)) {
      query["OffsetCreateTime"] = request.offsetCreateTime;
    }

    if (!$dara.isNull(request.offsetCreateTimeDesc)) {
      query["OffsetCreateTimeDesc"] = request.offsetCreateTimeDesc;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    if (!$dara.isNull(request.total)) {
      query["Total"] = request.total;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTrackListByMailFromAndTagName",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTrackListByMailFromAndTagNameResponse>(await this.callApi(params, req, runtime), new $_model.GetTrackListByMailFromAndTagNameResponse({}));
  }

  /**
   * Retrieves the sending data for email tracking under specified conditions.
   * 
   * @param request - GetTrackListByMailFromAndTagNameRequest
   * @returns GetTrackListByMailFromAndTagNameResponse
   */
  async getTrackListByMailFromAndTagName(request: $_model.GetTrackListByMailFromAndTagNameRequest): Promise<$_model.GetTrackListByMailFromAndTagNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTrackListByMailFromAndTagNameWithOptions(request, runtime);
  }

  /**
   * Get Account Details
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserResponse
   */
  async getUserWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetUserResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetUser",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserResponse>(await this.callApi(params, req, runtime), new $_model.GetUserResponse({}));
  }

  /**
   * Get Account Details
   * @returns GetUserResponse
   */
  async getUser(): Promise<$_model.GetUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserWithOptions(runtime);
  }

  /**
   * Retrieves the results file of a batch validation task.
   * 
   * @param request - GetValidateFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetValidateFileResponse
   */
  async getValidateFileWithOptions(request: $_model.GetValidateFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetValidateFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetValidateFile",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetValidateFileResponse>(await this.callApi(params, req, runtime), new $_model.GetValidateFileResponse({}));
  }

  /**
   * Retrieves the results file of a batch validation task.
   * 
   * @param request - GetValidateFileRequest
   * @returns GetValidateFileResponse
   */
  async getValidateFile(request: $_model.GetValidateFileRequest): Promise<$_model.GetValidateFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getValidateFileWithOptions(request, runtime);
  }

  /**
   * Retrieves the status of a file validation task.
   * 
   * @param request - GetValidateFileStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetValidateFileStatusResponse
   */
  async getValidateFileStatusWithOptions(request: $_model.GetValidateFileStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetValidateFileStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetValidateFileStatus",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetValidateFileStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetValidateFileStatusResponse({}));
  }

  /**
   * Retrieves the status of a file validation task.
   * 
   * @param request - GetValidateFileStatusRequest
   * @returns GetValidateFileStatusResponse
   */
  async getValidateFileStatus(request: $_model.GetValidateFileStatusRequest): Promise<$_model.GetValidateFileStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getValidateFileStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the email validation quota.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetValidationQuotaResponse
   */
  async getValidationQuotaWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetValidationQuotaResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetValidationQuota",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetValidationQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetValidationQuotaResponse({}));
  }

  /**
   * Retrieves the email validation quota.
   * @returns GetValidationQuotaResponse
   */
  async getValidationQuota(): Promise<$_model.GetValidationQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getValidationQuotaWithOptions(runtime);
  }

  /**
   * Queries the email sending blacklist.
   * 
   * @remarks
   * Queries data about unsubscribes or spam reports.
   * 
   * @param request - ListBlockSendingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBlockSendingResponse
   */
  async listBlockSendingWithOptions(request: $_model.ListBlockSendingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBlockSendingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.blockEmail)) {
      query["BlockEmail"] = request.blockEmail;
    }

    if (!$dara.isNull(request.blockType)) {
      query["BlockType"] = request.blockType;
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

    if (!$dara.isNull(request.senderEmail)) {
      query["SenderEmail"] = request.senderEmail;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBlockSending",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBlockSendingResponse>(await this.callApi(params, req, runtime), new $_model.ListBlockSendingResponse({}));
  }

  /**
   * Queries the email sending blacklist.
   * 
   * @remarks
   * Queries data about unsubscribes or spam reports.
   * 
   * @param request - ListBlockSendingRequest
   * @returns ListBlockSendingResponse
   */
  async listBlockSending(request: $_model.ListBlockSendingRequest): Promise<$_model.ListBlockSendingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBlockSendingWithOptions(request, runtime);
  }

  /**
   * List User Invalid Addresses.
   * 
   * @param request - ListUserSuppressionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserSuppressionResponse
   */
  async listUserSuppressionWithOptions(request: $_model.ListUserSuppressionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserSuppressionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.endBounceTime)) {
      query["EndBounceTime"] = request.endBounceTime;
    }

    if (!$dara.isNull(request.endCreateTime)) {
      query["EndCreateTime"] = request.endCreateTime;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startBounceTime)) {
      query["StartBounceTime"] = request.startBounceTime;
    }

    if (!$dara.isNull(request.startCreateTime)) {
      query["StartCreateTime"] = request.startCreateTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserSuppression",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserSuppressionResponse>(await this.callApi(params, req, runtime), new $_model.ListUserSuppressionResponse({}));
  }

  /**
   * List User Invalid Addresses.
   * 
   * @param request - ListUserSuppressionRequest
   * @returns ListUserSuppressionResponse
   */
  async listUserSuppression(request: $_model.ListUserSuppressionRequest): Promise<$_model.ListUserSuppressionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserSuppressionWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of uploaded validation files.
   * 
   * @param request - ListValidateFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListValidateFileResponse
   */
  async listValidateFileWithOptions(request: $_model.ListValidateFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListValidateFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.fileKeyword)) {
      query["FileKeyword"] = request.fileKeyword;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListValidateFile",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListValidateFileResponse>(await this.callApi(params, req, runtime), new $_model.ListValidateFileResponse({}));
  }

  /**
   * Retrieves a list of uploaded validation files.
   * 
   * @param request - ListValidateFileRequest
   * @returns ListValidateFileResponse
   */
  async listValidateFile(request: $_model.ListValidateFileRequest): Promise<$_model.ListValidateFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listValidateFileWithOptions(request, runtime);
  }

  /**
   * Modify the sending address
   * 
   * @param request - ModifyMailAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMailAddressResponse
   */
  async modifyMailAddressWithOptions(request: $_model.ModifyMailAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMailAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mailAddressId)) {
      query["MailAddressId"] = request.mailAddressId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.replyAddress)) {
      query["ReplyAddress"] = request.replyAddress;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMailAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMailAddressResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMailAddressResponse({}));
  }

  /**
   * Modify the sending address
   * 
   * @param request - ModifyMailAddressRequest
   * @returns ModifyMailAddressResponse
   */
  async modifyMailAddress(request: $_model.ModifyMailAddressRequest): Promise<$_model.ModifyMailAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMailAddressWithOptions(request, runtime);
  }

  /**
   * Modify the domain-level password
   * 
   * @param request - ModifyPWByDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPWByDomainResponse
   */
  async modifyPWByDomainWithOptions(request: $_model.ModifyPWByDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPWByDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPWByDomain",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPWByDomainResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPWByDomainResponse({}));
  }

  /**
   * Modify the domain-level password
   * 
   * @param request - ModifyPWByDomainRequest
   * @returns ModifyPWByDomainResponse
   */
  async modifyPWByDomain(request: $_model.ModifyPWByDomainRequest): Promise<$_model.ModifyPWByDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPWByDomainWithOptions(request, runtime);
  }

  /**
   * Modify Tag
   * 
   * @param request - ModifyTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTagResponse
   */
  async modifyTagWithOptions(request: $_model.ModifyTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tagDescription)) {
      query["TagDescription"] = request.tagDescription;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTag",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTagResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTagResponse({}));
  }

  /**
   * Modify Tag
   * 
   * @param request - ModifyTagRequest
   * @returns ModifyTagResponse
   */
  async modifyTag(request: $_model.ModifyTagRequest): Promise<$_model.ModifyTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTagWithOptions(request, runtime);
  }

  /**
   * Modifies an email template.
   * 
   * @param request - ModifyTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTemplateResponse
   */
  async modifyTemplateWithOptions(request: $_model.ModifyTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.smsContent)) {
      query["SmsContent"] = request.smsContent;
    }

    if (!$dara.isNull(request.smsType)) {
      query["SmsType"] = request.smsType;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateNickName)) {
      query["TemplateNickName"] = request.templateNickName;
    }

    if (!$dara.isNull(request.templateSubject)) {
      query["TemplateSubject"] = request.templateSubject;
    }

    if (!$dara.isNull(request.templateText)) {
      query["TemplateText"] = request.templateText;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTemplate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTemplateResponse({}));
  }

  /**
   * Modifies an email template.
   * 
   * @param request - ModifyTemplateRequest
   * @returns ModifyTemplateResponse
   */
  async modifyTemplate(request: $_model.ModifyTemplateRequest): Promise<$_model.ModifyTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTemplateWithOptions(request, runtime);
  }

  /**
   * 免费试用Sendify
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenSendifyTrialServiceResponse
   */
  async openSendifyTrialServiceWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.OpenSendifyTrialServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "OpenSendifyTrialService",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenSendifyTrialServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenSendifyTrialServiceResponse({}));
  }

  /**
   * 免费试用Sendify
   * @returns OpenSendifyTrialServiceResponse
   */
  async openSendifyTrialService(): Promise<$_model.OpenSendifyTrialServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openSendifyTrialServiceWithOptions(runtime);
  }

  /**
   * Query domain information
   * 
   * @param request - QueryDomainByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDomainByParamResponse
   */
  async queryDomainByParamWithOptions(request: $_model.QueryDomainByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDomainByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDomainByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDomainByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryDomainByParamResponse({}));
  }

  /**
   * Query domain information
   * 
   * @param request - QueryDomainByParamRequest
   * @returns QueryDomainByParamResponse
   */
  async queryDomainByParam(request: $_model.QueryDomainByParamRequest): Promise<$_model.QueryDomainByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDomainByParamWithOptions(request, runtime);
  }

  /**
   * Retrieves invalid address information.
   * 
   * @remarks
   * Retrieves deduplicated invalid address information. If multiple emails are sent to the same invalid address, only the first occurrence is recorded. You must query based on the time when the address was first classified as invalid.
   * 
   * @param request - QueryInvalidAddressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryInvalidAddressResponse
   */
  async queryInvalidAddressWithOptions(request: $_model.QueryInvalidAddressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryInvalidAddressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.nextStart)) {
      query["NextStart"] = request.nextStart;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryInvalidAddress",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryInvalidAddressResponse>(await this.callApi(params, req, runtime), new $_model.QueryInvalidAddressResponse({}));
  }

  /**
   * Retrieves invalid address information.
   * 
   * @remarks
   * Retrieves deduplicated invalid address information. If multiple emails are sent to the same invalid address, only the first occurrence is recorded. You must query based on the time when the address was first classified as invalid.
   * 
   * @param request - QueryInvalidAddressRequest
   * @returns QueryInvalidAddressResponse
   */
  async queryInvalidAddress(request: $_model.QueryInvalidAddressRequest): Promise<$_model.QueryInvalidAddressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryInvalidAddressWithOptions(request, runtime);
  }

  /**
   * Queries the list of sender addresses.
   * 
   * @param request - QueryMailAddressByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMailAddressByParamResponse
   */
  async queryMailAddressByParamWithOptions(request: $_model.QueryMailAddressByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMailAddressByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sendtype)) {
      query["Sendtype"] = request.sendtype;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMailAddressByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMailAddressByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryMailAddressByParamResponse({}));
  }

  /**
   * Queries the list of sender addresses.
   * 
   * @param request - QueryMailAddressByParamRequest
   * @returns QueryMailAddressByParamResponse
   */
  async queryMailAddressByParam(request: $_model.QueryMailAddressByParamRequest): Promise<$_model.QueryMailAddressByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMailAddressByParamWithOptions(request, runtime);
  }

  /**
   * Retrieves recipient lists.
   * 
   * @param request - QueryReceiverByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryReceiverByParamResponse
   */
  async queryReceiverByParamWithOptions(request: $_model.QueryReceiverByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryReceiverByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryReceiverByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryReceiverByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryReceiverByParamResponse({}));
  }

  /**
   * Retrieves recipient lists.
   * 
   * @param request - QueryReceiverByParamRequest
   * @returns QueryReceiverByParamResponse
   */
  async queryReceiverByParam(request: $_model.QueryReceiverByParamRequest): Promise<$_model.QueryReceiverByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryReceiverByParamWithOptions(request, runtime);
  }

  /**
   * Retrieve detailed information about a recipient list
   * 
   * @param request - QueryReceiverDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryReceiverDetailResponse
   */
  async queryReceiverDetailWithOptions(request: $_model.QueryReceiverDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryReceiverDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.nextStart)) {
      query["NextStart"] = request.nextStart;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.receiverId)) {
      query["ReceiverId"] = request.receiverId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryReceiverDetail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryReceiverDetailResponse>(await this.callApi(params, req, runtime), new $_model.QueryReceiverDetailResponse({}));
  }

  /**
   * Retrieve detailed information about a recipient list
   * 
   * @param request - QueryReceiverDetailRequest
   * @returns QueryReceiverDetailResponse
   */
  async queryReceiverDetail(request: $_model.QueryReceiverDetailRequest): Promise<$_model.QueryReceiverDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryReceiverDetailWithOptions(request, runtime);
  }

  /**
   * Retrieves tags.
   * 
   * @param request - QueryTagByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTagByParamResponse
   */
  async queryTagByParamWithOptions(request: $_model.QueryTagByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTagByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTagByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTagByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryTagByParamResponse({}));
  }

  /**
   * Retrieves tags.
   * 
   * @param request - QueryTagByParamRequest
   * @returns QueryTagByParamResponse
   */
  async queryTagByParam(request: $_model.QueryTagByParamRequest): Promise<$_model.QueryTagByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTagByParamWithOptions(request, runtime);
  }

  /**
   * Queries tasks.
   * 
   * @param request - QueryTaskByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTaskByParamResponse
   */
  async queryTaskByParamWithOptions(request: $_model.QueryTaskByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTaskByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTaskByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTaskByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryTaskByParamResponse({}));
  }

  /**
   * Queries tasks.
   * 
   * @param request - QueryTaskByParamRequest
   * @returns QueryTaskByParamResponse
   */
  async queryTaskByParam(request: $_model.QueryTaskByParamRequest): Promise<$_model.QueryTaskByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTaskByParamWithOptions(request, runtime);
  }

  /**
   * Queries the template list information by using paging.
   * 
   * @remarks
   * Queries the template list information by using paging.
   * 
   * @param request - QueryTemplateByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTemplateByParamResponse
   */
  async queryTemplateByParamWithOptions(request: $_model.QueryTemplateByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTemplateByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fromType)) {
      query["FromType"] = request.fromType;
    }

    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTemplateByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTemplateByParamResponse>(await this.callApi(params, req, runtime), new $_model.QueryTemplateByParamResponse({}));
  }

  /**
   * Queries the template list information by using paging.
   * 
   * @remarks
   * Queries the template list information by using paging.
   * 
   * @param request - QueryTemplateByParamRequest
   * @returns QueryTemplateByParamResponse
   */
  async queryTemplateByParam(request: $_model.QueryTemplateByParamRequest): Promise<$_model.QueryTemplateByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTemplateByParamWithOptions(request, runtime);
  }

  /**
   * Deletes invalid addresses from the individual-level suppression list (system-identified and manually entered).
   * 
   * @param request - RemoveUserSuppressionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserSuppressionResponse
   */
  async removeUserSuppressionWithOptions(request: $_model.RemoveUserSuppressionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserSuppressionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.suppressionIds)) {
      query["SuppressionIds"] = request.suppressionIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUserSuppression",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserSuppressionResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserSuppressionResponse({}));
  }

  /**
   * Deletes invalid addresses from the individual-level suppression list (system-identified and manually entered).
   * 
   * @param request - RemoveUserSuppressionRequest
   * @returns RemoveUserSuppressionResponse
   */
  async removeUserSuppression(request: $_model.RemoveUserSuppressionRequest): Promise<$_model.RemoveUserSuppressionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeUserSuppressionWithOptions(request, runtime);
  }

  /**
   * Creates a single recipient.
   * 
   * @param request - SaveReceiverDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveReceiverDetailResponse
   */
  async saveReceiverDetailWithOptions(request: $_model.SaveReceiverDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SaveReceiverDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customDetail)) {
      query["CustomDetail"] = request.customDetail;
    }

    if (!$dara.isNull(request.detail)) {
      query["Detail"] = request.detail;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.receiverId)) {
      query["ReceiverId"] = request.receiverId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveReceiverDetail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveReceiverDetailResponse>(await this.callApi(params, req, runtime), new $_model.SaveReceiverDetailResponse({}));
  }

  /**
   * Creates a single recipient.
   * 
   * @param request - SaveReceiverDetailRequest
   * @returns SaveReceiverDetailResponse
   */
  async saveReceiverDetail(request: $_model.SaveReceiverDetailRequest): Promise<$_model.SaveReceiverDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.saveReceiverDetailWithOptions(request, runtime);
  }

  /**
   * Sends a test email using a template.
   * 
   * @param request - SendTestByTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendTestByTemplateResponse
   */
  async sendTestByTemplateWithOptions(request: $_model.SendTestByTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendTestByTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.birthday)) {
      query["Birthday"] = request.birthday;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.gender)) {
      query["Gender"] = request.gender;
    }

    if (!$dara.isNull(request.mobile)) {
      query["Mobile"] = request.mobile;
    }

    if (!$dara.isNull(request.nickName)) {
      query["NickName"] = request.nickName;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    if (!$dara.isNull(request.templateParams)) {
      query["TemplateParams"] = request.templateParams;
    }

    if (!$dara.isNull(request.userName)) {
      query["UserName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendTestByTemplate",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendTestByTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SendTestByTemplateResponse({}));
  }

  /**
   * Sends a test email using a template.
   * 
   * @param request - SendTestByTemplateRequest
   * @returns SendTestByTemplateResponse
   */
  async sendTestByTemplate(request: $_model.SendTestByTemplateRequest): Promise<$_model.SendTestByTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendTestByTemplateWithOptions(request, runtime);
  }

  /**
   * You can upload the list of addresses to be verified.
   * 
   * @param request - SendValidateFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendValidateFileResponse
   */
  async sendValidateFileWithOptions(request: $_model.SendValidateFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendValidateFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addressColumn)) {
      query["AddressColumn"] = request.addressColumn;
    }

    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.hasHeaderRow)) {
      query["HasHeaderRow"] = request.hasHeaderRow;
    }

    if (!$dara.isNull(request.removeDuplicate)) {
      query["RemoveDuplicate"] = request.removeDuplicate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendValidateFile",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendValidateFileResponse>(await this.callApi(params, req, runtime), new $_model.SendValidateFileResponse({}));
  }

  /**
   * You can upload the list of addresses to be verified.
   * 
   * @param request - SendValidateFileRequest
   * @returns SendValidateFileResponse
   */
  async sendValidateFile(request: $_model.SendValidateFileRequest): Promise<$_model.SendValidateFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendValidateFileWithOptions(request, runtime);
  }

  async sendValidateFileAdvance(request: $_model.SendValidateFileAdvanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendValidateFileResponse> {
    // Step 0: init client
    if ($dara.isNull(this._credential)) {
      throw new $OpenApi.ClientError({
        code: "InvalidCredentials",
        message: "Please set up the credentials correctly. If you are setting them through environment variables, please ensure that ALIBABA_CLOUD_ACCESS_KEY_ID and ALIBABA_CLOUD_ACCESS_KEY_SECRET are set correctly. See https://help.aliyun.com/zh/sdk/developer-reference/configure-the-alibaba-cloud-accesskey-environment-variable-on-linux-macos-and-windows-systems for more details.",
      });
    }

    let credentialModel = await this._credential.getCredential();
    let accessKeyId = credentialModel.accessKeyId;
    let accessKeySecret = credentialModel.accessKeySecret;
    let securityToken = credentialModel.securityToken;
    let credentialType = credentialModel.type;
    let openPlatformEndpoint = this._openPlatformEndpoint;
    if ($dara.isNull(openPlatformEndpoint) || openPlatformEndpoint == "") {
      openPlatformEndpoint = "openplatform.aliyuncs.com";
    }

    if ($dara.isNull(credentialType)) {
      credentialType = "access_key";
    }

    let authConfig = new $OpenApiUtil.Config({
      accessKeyId: accessKeyId,
      accessKeySecret: accessKeySecret,
      securityToken: securityToken,
      type: credentialType,
      endpoint: openPlatformEndpoint,
      protocol: this._protocol,
      regionId: this._regionId,
    });
    let authClient = new OpenApi(authConfig);
    let authRequest = {
      Product: "Dm",
      RegionId: this._regionId,
    };
    let authReq = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(authRequest),
    });
    let authParams = new $OpenApiUtil.Params({
      action: "AuthorizeFileUpload",
      version: "2019-12-19",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let authResponse : {[key: string]: any} = { };
    let fileObj = new $dara.FileField({ });
    let ossHeader : {[key: string]: any} = { };
    let tmpBody : {[key: string]: any} = { };
    let useAccelerate : boolean = false;
    let authResponseBody : {[key: string ]: string} = { };
    let sendValidateFileReq = new $_model.SendValidateFileRequest({ });
    OpenApiUtil.convert(request, sendValidateFileReq);
    if (!$dara.isNull(request.fileUrlObject)) {
      authResponse = await authClient.callApi(authParams, authReq, runtime);
      tmpBody = authResponse["body"];
      useAccelerate = Boolean(tmpBody["UseAccelerate"]);
      authResponseBody = OpenApiUtil.stringifyMapValue(tmpBody);
      fileObj = new $dara.FileField({
        filename: authResponseBody["ObjectKey"],
        content: request.fileUrlObject,
        contentType: "",
      });
      ossHeader = {
        host: authResponseBody["Endpoint"],
        OSSAccessKeyId: authResponseBody["AccessKeyId"],
        policy: authResponseBody["EncodedPolicy"],
        Signature: authResponseBody["Signature"],
        key: authResponseBody["ObjectKey"],
        file: fileObj,
        success_action_status: "201",
      };
      await this._uploadOSSObject(authResponseBody["Bucket"], ossHeader, useAccelerate, runtime);
      sendValidateFileReq.fileUrl = `http://${authResponseBody["Bucket"]}.${authResponseBody["Endpoint"]}/${authResponseBody["ObjectKey"]}`;
    }

    let sendValidateFileResp = await this.sendValidateFileWithOptions(sendValidateFileReq, runtime);
    return sendValidateFileResp;
  }

  /**
   * Retrieves sending data based on specified conditions.
   * 
   * @param request - SenderStatisticsByTagNameAndBatchIDRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SenderStatisticsByTagNameAndBatchIDResponse
   */
  async senderStatisticsByTagNameAndBatchIDWithOptions(request: $_model.SenderStatisticsByTagNameAndBatchIDRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SenderStatisticsByTagNameAndBatchIDResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.dedicatedIp)) {
      query["DedicatedIp"] = request.dedicatedIp;
    }

    if (!$dara.isNull(request.dedicatedIpPoolId)) {
      query["DedicatedIpPoolId"] = request.dedicatedIpPoolId;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.esp)) {
      query["Esp"] = request.esp;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SenderStatisticsByTagNameAndBatchID",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SenderStatisticsByTagNameAndBatchIDResponse>(await this.callApi(params, req, runtime), new $_model.SenderStatisticsByTagNameAndBatchIDResponse({}));
  }

  /**
   * Retrieves sending data based on specified conditions.
   * 
   * @param request - SenderStatisticsByTagNameAndBatchIDRequest
   * @returns SenderStatisticsByTagNameAndBatchIDResponse
   */
  async senderStatisticsByTagNameAndBatchID(request: $_model.SenderStatisticsByTagNameAndBatchIDRequest): Promise<$_model.SenderStatisticsByTagNameAndBatchIDResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.senderStatisticsByTagNameAndBatchIDWithOptions(request, runtime);
  }

  /**
   * Retrieves email sending details.
   * 
   * @param request - SenderStatisticsDetailByParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SenderStatisticsDetailByParamResponse
   */
  async senderStatisticsDetailByParamWithOptions(request: $_model.SenderStatisticsDetailByParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SenderStatisticsDetailByParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.configSetId)) {
      query["ConfigSetId"] = request.configSetId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ipPoolId)) {
      query["IpPoolId"] = request.ipPoolId;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.nextStart)) {
      query["NextStart"] = request.nextStart;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    if (!$dara.isNull(request.toAddress)) {
      query["ToAddress"] = request.toAddress;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SenderStatisticsDetailByParam",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SenderStatisticsDetailByParamResponse>(await this.callApi(params, req, runtime), new $_model.SenderStatisticsDetailByParamResponse({}));
  }

  /**
   * Retrieves email sending details.
   * 
   * @param request - SenderStatisticsDetailByParamRequest
   * @returns SenderStatisticsDetailByParamResponse
   */
  async senderStatisticsDetailByParam(request: $_model.SenderStatisticsDetailByParamRequest): Promise<$_model.SenderStatisticsDetailByParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.senderStatisticsDetailByParamWithOptions(request, runtime);
  }

  /**
   * 设置用户无效地址级别配置
   * 
   * @param request - SetSuppressionListLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetSuppressionListLevelResponse
   */
  async setSuppressionListLevelWithOptions(request: $_model.SetSuppressionListLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetSuppressionListLevelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.suppressionListLevel)) {
      query["SuppressionListLevel"] = request.suppressionListLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetSuppressionListLevel",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetSuppressionListLevelResponse>(await this.callApi(params, req, runtime), new $_model.SetSuppressionListLevelResponse({}));
  }

  /**
   * 设置用户无效地址级别配置
   * 
   * @param request - SetSuppressionListLevelRequest
   * @returns SetSuppressionListLevelResponse
   */
  async setSuppressionListLevel(request: $_model.SetSuppressionListLevelRequest): Promise<$_model.SetSuppressionListLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setSuppressionListLevelWithOptions(request, runtime);
  }

  /**
   * Sends a single email.
   * 
   * @param tmpReq - SingleSendMailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SingleSendMailResponse
   */
  async singleSendMailWithOptions(tmpReq: $_model.SingleSendMailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SingleSendMailResponse> {
    tmpReq.validate();
    let request = new $_model.SingleSendMailShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.template)) {
      request.templateShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.template, "Template", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountName)) {
      body["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.addressType)) {
      body["AddressType"] = request.addressType;
    }

    if (!$dara.isNull(request.attachments)) {
      body["Attachments"] = request.attachments;
    }

    if (!$dara.isNull(request.bccAddress)) {
      body["BccAddress"] = request.bccAddress;
    }

    if (!$dara.isNull(request.clickTrace)) {
      body["ClickTrace"] = request.clickTrace;
    }

    if (!$dara.isNull(request.domainAuth)) {
      body["DomainAuth"] = request.domainAuth;
    }

    if (!$dara.isNull(request.fromAlias)) {
      body["FromAlias"] = request.fromAlias;
    }

    if (!$dara.isNull(request.headers)) {
      body["Headers"] = request.headers;
    }

    if (!$dara.isNull(request.htmlBody)) {
      body["HtmlBody"] = request.htmlBody;
    }

    if (!$dara.isNull(request.ipPoolId)) {
      body["IpPoolId"] = request.ipPoolId;
    }

    if (!$dara.isNull(request.replyAddress)) {
      body["ReplyAddress"] = request.replyAddress;
    }

    if (!$dara.isNull(request.replyAddressAlias)) {
      body["ReplyAddressAlias"] = request.replyAddressAlias;
    }

    if (!$dara.isNull(request.replyToAddress)) {
      body["ReplyToAddress"] = request.replyToAddress;
    }

    if (!$dara.isNull(request.subject)) {
      body["Subject"] = request.subject;
    }

    if (!$dara.isNull(request.tagName)) {
      body["TagName"] = request.tagName;
    }

    if (!$dara.isNull(request.templateShrink)) {
      body["Template"] = request.templateShrink;
    }

    if (!$dara.isNull(request.textBody)) {
      body["TextBody"] = request.textBody;
    }

    if (!$dara.isNull(request.toAddress)) {
      body["ToAddress"] = request.toAddress;
    }

    if (!$dara.isNull(request.unSubscribeFilterLevel)) {
      body["UnSubscribeFilterLevel"] = request.unSubscribeFilterLevel;
    }

    if (!$dara.isNull(request.unSubscribeLinkType)) {
      body["UnSubscribeLinkType"] = request.unSubscribeLinkType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SingleSendMail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SingleSendMailResponse>(await this.callApi(params, req, runtime), new $_model.SingleSendMailResponse({}));
  }

  /**
   * Sends a single email.
   * 
   * @param request - SingleSendMailRequest
   * @returns SingleSendMailResponse
   */
  async singleSendMail(request: $_model.SingleSendMailRequest): Promise<$_model.SingleSendMailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.singleSendMailWithOptions(request, runtime);
  }

  async singleSendMailAdvance(request: $_model.SingleSendMailAdvanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SingleSendMailResponse> {
    // Step 0: init client
    if ($dara.isNull(this._credential)) {
      throw new $OpenApi.ClientError({
        code: "InvalidCredentials",
        message: "Please set up the credentials correctly. If you are setting them through environment variables, please ensure that ALIBABA_CLOUD_ACCESS_KEY_ID and ALIBABA_CLOUD_ACCESS_KEY_SECRET are set correctly. See https://help.aliyun.com/zh/sdk/developer-reference/configure-the-alibaba-cloud-accesskey-environment-variable-on-linux-macos-and-windows-systems for more details.",
      });
    }

    let credentialModel = await this._credential.getCredential();
    let accessKeyId = credentialModel.accessKeyId;
    let accessKeySecret = credentialModel.accessKeySecret;
    let securityToken = credentialModel.securityToken;
    let credentialType = credentialModel.type;
    let openPlatformEndpoint = this._openPlatformEndpoint;
    if ($dara.isNull(openPlatformEndpoint) || openPlatformEndpoint == "") {
      openPlatformEndpoint = "openplatform.aliyuncs.com";
    }

    if ($dara.isNull(credentialType)) {
      credentialType = "access_key";
    }

    let authConfig = new $OpenApiUtil.Config({
      accessKeyId: accessKeyId,
      accessKeySecret: accessKeySecret,
      securityToken: securityToken,
      type: credentialType,
      endpoint: openPlatformEndpoint,
      protocol: this._protocol,
      regionId: this._regionId,
    });
    let authClient = new OpenApi(authConfig);
    let authRequest = {
      Product: "Dm",
      RegionId: this._regionId,
    };
    let authReq = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(authRequest),
    });
    let authParams = new $OpenApiUtil.Params({
      action: "AuthorizeFileUpload",
      version: "2019-12-19",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let authResponse : {[key: string]: any} = { };
    let fileObj = new $dara.FileField({ });
    let ossHeader : {[key: string]: any} = { };
    let tmpBody : {[key: string]: any} = { };
    let useAccelerate : boolean = false;
    let authResponseBody : {[key: string ]: string} = { };
    let singleSendMailReq = new $_model.SingleSendMailRequest({ });
    OpenApiUtil.convert(request, singleSendMailReq);
    if (!$dara.isNull(request.attachments)) {
      let i0 : number = 0;

      for(let item0 of request.attachments) {
        if (!$dara.isNull(item0.attachmentUrlObject)) {
          authResponse = await authClient.callApi(authParams, authReq, runtime);
          tmpBody = authResponse["body"];
          useAccelerate = Boolean(tmpBody["UseAccelerate"]);
          authResponseBody = OpenApiUtil.stringifyMapValue(tmpBody);
          fileObj = new $dara.FileField({
            filename: authResponseBody["ObjectKey"],
            content: item0.attachmentUrlObject,
            contentType: "",
          });
          ossHeader = {
            host: authResponseBody["Endpoint"],
            OSSAccessKeyId: authResponseBody["AccessKeyId"],
            policy: authResponseBody["EncodedPolicy"],
            Signature: authResponseBody["Signature"],
            key: authResponseBody["ObjectKey"],
            file: fileObj,
            success_action_status: "201",
          };
          await this._uploadOSSObject(authResponseBody["Bucket"], ossHeader, useAccelerate, runtime);
          let tmpObj : $_model.SingleSendMailRequestAttachments = singleSendMailReq.attachments[i0];
          tmpObj.attachmentUrl = `http://${authResponseBody["Bucket"]}.${authResponseBody["Endpoint"]}/${authResponseBody["ObjectKey"]}`;
          i0++;
        }

      }
    }

    let singleSendMailResp = await this.singleSendMailWithOptions(singleSendMailReq, runtime);
    return singleSendMailResp;
  }

  /**
   * Removes sending restrictions caused by unsubscribes or complaints.
   * 
   * @param request - UnblockSendingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnblockSendingResponse
   */
  async unblockSendingWithOptions(request: $_model.UnblockSendingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnblockSendingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.blockEmail)) {
      query["BlockEmail"] = request.blockEmail;
    }

    if (!$dara.isNull(request.blockType)) {
      query["BlockType"] = request.blockType;
    }

    if (!$dara.isNull(request.senderEmail)) {
      query["SenderEmail"] = request.senderEmail;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnblockSending",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnblockSendingResponse>(await this.callApi(params, req, runtime), new $_model.UnblockSendingResponse({}));
  }

  /**
   * Removes sending restrictions caused by unsubscribes or complaints.
   * 
   * @param request - UnblockSendingRequest
   * @returns UnblockSendingResponse
   */
  async unblockSending(request: $_model.UnblockSendingRequest): Promise<$_model.UnblockSendingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unblockSendingWithOptions(request, runtime);
  }

  /**
   * Update IP Protection API
   * 
   * @param request - UpdateIpProtectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIpProtectionResponse
   */
  async updateIpProtectionWithOptions(request: $_model.UpdateIpProtectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIpProtectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ipProtection)) {
      query["IpProtection"] = request.ipProtection;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIpProtection",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIpProtectionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIpProtectionResponse({}));
  }

  /**
   * Update IP Protection API
   * 
   * @param request - UpdateIpProtectionRequest
   * @returns UpdateIpProtectionResponse
   */
  async updateIpProtection(request: $_model.UpdateIpProtectionRequest): Promise<$_model.UpdateIpProtectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIpProtectionWithOptions(request, runtime);
  }

  /**
   * Update account information
   * 
   * @param tmpReq - UpdateUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserResponse
   */
  async updateUserWithOptions(tmpReq: $_model.UpdateUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.user)) {
      request.userShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.user, "User", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userShrink)) {
      body["User"] = request.userShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUser",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserResponse({}));
  }

  /**
   * Update account information
   * 
   * @param request - UpdateUserRequest
   * @returns UpdateUserResponse
   */
  async updateUser(request: $_model.UpdateUserRequest): Promise<$_model.UpdateUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserWithOptions(request, runtime);
  }

  /**
   * Validates an email address.
   * 
   * @param request - ValidateEmailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateEmailResponse
   */
  async validateEmailWithOptions(request: $_model.ValidateEmailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateEmailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.asyncOnRateLimit)) {
      query["AsyncOnRateLimit"] = request.asyncOnRateLimit;
    }

    if (!$dara.isNull(request.checkGraylist)) {
      query["CheckGraylist"] = request.checkGraylist;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.probeType)) {
      query["ProbeType"] = request.probeType;
    }

    if (!$dara.isNull(request.timeout)) {
      query["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateEmail",
      version: "2015-11-23",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateEmailResponse>(await this.callApi(params, req, runtime), new $_model.ValidateEmailResponse({}));
  }

  /**
   * Validates an email address.
   * 
   * @param request - ValidateEmailRequest
   * @returns ValidateEmailResponse
   */
  async validateEmail(request: $_model.ValidateEmailRequest): Promise<$_model.ValidateEmailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validateEmailWithOptions(request, runtime);
  }

  async _uploadOSSObject(bucketName: string, form: {[key: string]: any}, useAccelerate: boolean, runtime: $dara.RuntimeOptions): Promise<{[key: string]: any}> {
    let ossPrivateUrl = this.getOSSPrivateUrl(runtime);
    if (!$dara.isNull(ossPrivateUrl) && ossPrivateUrl != "") {
      return await this.postOSSObjectWithURL(ossPrivateUrl, bucketName, form, runtime);
    }

    form["host"] = OpenApiUtil.getEndpoint(String(form["host"]), useAccelerate, this._endpointType);
    return await this._postOSSObject(bucketName, form, runtime);
  }

}
