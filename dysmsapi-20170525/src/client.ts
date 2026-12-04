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
    this._productId = "Dysmsapi";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'ap-southeast-1': "dysmsapi.ap-southeast-1.aliyuncs.com",
      'ap-southeast-5': "dysmsapi.ap-southeast-5.aliyuncs.com",
      'cn-beijing': "dysmsapi-proxy.cn-beijing.aliyuncs.com",
      'cn-hongkong': "dysmsapi-xman.cn-hongkong.aliyuncs.com",
      'eu-central-1': "dysmsapi.eu-central-1.aliyuncs.com",
      'us-east-1': "dysmsapi.us-east-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dysmsapi", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 添加验证码签名信息
   * 
   * @param request - AddExtCodeSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddExtCodeSignResponse
   */
  async addExtCodeSignWithOptions(request: $_model.AddExtCodeSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddExtCodeSignResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.extCode)) {
      query["ExtCode"] = request.extCode;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddExtCodeSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddExtCodeSignResponse>(await this.callApi(params, req, runtime), new $_model.AddExtCodeSignResponse({}));
  }

  /**
   * 添加验证码签名信息
   * 
   * @param request - AddExtCodeSignRequest
   * @returns AddExtCodeSignResponse
   */
  async addExtCodeSign(request: $_model.AddExtCodeSignRequest): Promise<$_model.AddExtCodeSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addExtCodeSignWithOptions(request, runtime);
  }

  /**
   * Creates or modifies a fixed menu for 5G messaging.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G messaging signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Usage notes
   * - Only one fixed menu is supported under the same signature. Repeated calls overwrite the existing menu content.
   * ## QPS limit
   * The queries per second (QPS) limit per user for this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - AddRcsSignMenuRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddRcsSignMenuResponse
   */
  async addRcsSignMenuWithOptions(request: $_model.AddRcsSignMenuRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddRcsSignMenuResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.menuContent)) {
      query["MenuContent"] = request.menuContent;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddRcsSignMenu",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddRcsSignMenuResponse>(await this.callApi(params, req, runtime), new $_model.AddRcsSignMenuResponse({}));
  }

  /**
   * Creates or modifies a fixed menu for 5G messaging.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G messaging signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Usage notes
   * - Only one fixed menu is supported under the same signature. Repeated calls overwrite the existing menu content.
   * ## QPS limit
   * The queries per second (QPS) limit per user for this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation as needed.
   * 
   * @param request - AddRcsSignMenuRequest
   * @returns AddRcsSignMenuResponse
   */
  async addRcsSignMenu(request: $_model.AddRcsSignMenuRequest): Promise<$_model.AddRcsSignMenuResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addRcsSignMenuWithOptions(request, runtime);
  }

  /**
   * Creates a short URL.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not currently support this operation.
   * - You can create up to 3,000 short URLs per calendar year day.
   * - After a short URL is generated, it must undergo a security review. The review typically takes 10 minutes to 2 hours. The short URL cannot be accessed until the security review is passed.
   * 
   * @param request - AddShortUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddShortUrlResponse
   */
  async addShortUrlWithOptions(request: $_model.AddShortUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddShortUrlResponse> {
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

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.effectiveDays)) {
      body["EffectiveDays"] = request.effectiveDays;
    }

    if (!$dara.isNull(request.shortUrlName)) {
      body["ShortUrlName"] = request.shortUrlName;
    }

    if (!$dara.isNull(request.sourceUrl)) {
      body["SourceUrl"] = request.sourceUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddShortUrl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddShortUrlResponse>(await this.callApi(params, req, runtime), new $_model.AddShortUrlResponse({}));
  }

  /**
   * Creates a short URL.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not currently support this operation.
   * - You can create up to 3,000 short URLs per calendar year day.
   * - After a short URL is generated, it must undergo a security review. The review typically takes 10 minutes to 2 hours. The short URL cannot be accessed until the security review is passed.
   * 
   * @param request - AddShortUrlRequest
   * @returns AddShortUrlResponse
   */
  async addShortUrl(request: $_model.AddShortUrlRequest): Promise<$_model.AddShortUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addShortUrlWithOptions(request, runtime);
  }

  /**
   * This operation is deprecated.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and [carrier requirements](https://help.aliyun.com/document_detail/2806975.html), Alibaba Cloud has upgraded the signature-related API feature. To improve the review efficiency and approval rate of your signatures, use the new operation [CreateSmsSign](https://help.aliyun.com/document_detail/2807427.html).
   * - Individual users can apply for one signature per calendar day per Alibaba Cloud account. Enterprise users have no limit on the number of applications. For more information about the differences between individual and enterprise user privileges, see [Before you begin](https://help.aliyun.com/document_detail/55324.html).
   * - Signatures applied for through this operation are synchronized to the Short Message Service console. For information about how to manage signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * - After you submit a signature application, you can call the [QuerySmsSign](https://help.aliyun.com/document_detail/419283.html) operation to query the review status and details of the signature. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and call the [SignSmsReport](https://help.aliyun.com/document_detail/120998.html) operation to obtain the review status of the signature.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1 call per second. If this limit is exceeded, throttling is triggered, which may affect your business. Call this operation as needed.
   * 
   * @param request - AddSmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddSmsSignResponse
   */
  async addSmsSignWithOptions(request: $_model.AddSmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddSmsSignResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.signSource)) {
      query["SignSource"] = request.signSource;
    }

    if (!$dara.isNull(request.signType)) {
      query["SignType"] = request.signType;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.signFileList)) {
      body["SignFileList"] = request.signFileList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddSmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddSmsSignResponse>(await this.callApi(params, req, runtime), new $_model.AddSmsSignResponse({}));
  }

  /**
   * This operation is deprecated.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and [carrier requirements](https://help.aliyun.com/document_detail/2806975.html), Alibaba Cloud has upgraded the signature-related API feature. To improve the review efficiency and approval rate of your signatures, use the new operation [CreateSmsSign](https://help.aliyun.com/document_detail/2807427.html).
   * - Individual users can apply for one signature per calendar day per Alibaba Cloud account. Enterprise users have no limit on the number of applications. For more information about the differences between individual and enterprise user privileges, see [Before you begin](https://help.aliyun.com/document_detail/55324.html).
   * - Signatures applied for through this operation are synchronized to the Short Message Service console. For information about how to manage signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * - After you submit a signature application, you can call the [QuerySmsSign](https://help.aliyun.com/document_detail/419283.html) operation to query the review status and details of the signature. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and call the [SignSmsReport](https://help.aliyun.com/document_detail/120998.html) operation to obtain the review status of the signature.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1 call per second. If this limit is exceeded, throttling is triggered, which may affect your business. Call this operation as needed.
   * 
   * @param request - AddSmsSignRequest
   * @returns AddSmsSignResponse
   */
  async addSmsSign(request: $_model.AddSmsSignRequest): Promise<$_model.AddSmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addSmsSignWithOptions(request, runtime);
  }

  /**
   * This operation has been discontinued.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology and [carrier requirements](https://help.aliyun.com/document_detail/2806975.html), Alibaba Cloud has upgraded the template-related API features. To improve the review efficiency and approval rate of your templates, use the new operation [CreateSmsTemplate](https://help.aliyun.com/document_detail/2807431.html).
   * - You can commit up to 100 SMS template applications per calendar day through the API. Wait at least 30 seconds between submissions. If you apply for SMS templates through the [console](https://dysms.console.aliyun.com/domestic/text/template), there is no limit on the number of submissions.
   * - Template information submitted through the API is synchronized with the China Short Message Service (China SMS) console. For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * - After you commit a template application, you can call the [QuerySmsTemplate](https://help.aliyun.com/document_detail/419289.html) operation to query the template review status and details. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and obtain the template review status through [TemplateSmsReport](https://help.aliyun.com/document_detail/120999.html).
   * - China SMS templates and international/Hong Kong, Macao, and Taiwan SMS templates are not interchangeable. Apply for templates based on your business scenarios.
   * - Only users who verify your identity - Enterprise account can apply for promotional SMS messages and international/Hong Kong, Macao, and Taiwan messages. For more information about the differences between individual and enterprise user privileges, see [Before you begin](https://help.aliyun.com/document_detail/55324.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @deprecated OpenAPI AddSmsTemplate is deprecated, please use Dysmsapi::2017-05-25::CreateSmsTemplate instead.
   * 
   * @param request - AddSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddSmsTemplateResponse
   */
  async addSmsTemplateWithOptions(request: $_model.AddSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddSmsTemplateResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.templateContent)) {
      query["TemplateContent"] = request.templateContent;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.AddSmsTemplateResponse({}));
  }

  /**
   * This operation has been discontinued.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology and [carrier requirements](https://help.aliyun.com/document_detail/2806975.html), Alibaba Cloud has upgraded the template-related API features. To improve the review efficiency and approval rate of your templates, use the new operation [CreateSmsTemplate](https://help.aliyun.com/document_detail/2807431.html).
   * - You can commit up to 100 SMS template applications per calendar day through the API. Wait at least 30 seconds between submissions. If you apply for SMS templates through the [console](https://dysms.console.aliyun.com/domestic/text/template), there is no limit on the number of submissions.
   * - Template information submitted through the API is synchronized with the China Short Message Service (China SMS) console. For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * - After you commit a template application, you can call the [QuerySmsTemplate](https://help.aliyun.com/document_detail/419289.html) operation to query the template review status and details. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and obtain the template review status through [TemplateSmsReport](https://help.aliyun.com/document_detail/120999.html).
   * - China SMS templates and international/Hong Kong, Macao, and Taiwan SMS templates are not interchangeable. Apply for templates based on your business scenarios.
   * - Only users who verify your identity - Enterprise account can apply for promotional SMS messages and international/Hong Kong, Macao, and Taiwan messages. For more information about the differences between individual and enterprise user privileges, see [Before you begin](https://help.aliyun.com/document_detail/55324.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @deprecated OpenAPI AddSmsTemplate is deprecated, please use Dysmsapi::2017-05-25::CreateSmsTemplate instead.
   * 
   * @param request - AddSmsTemplateRequest
   * @returns AddSmsTemplateResponse
   */
  // Deprecated
  async addSmsTemplate(request: $_model.AddSmsTemplateRequest): Promise<$_model.AddSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Associates signatures with a template. When you use this template to send messages, the SMS service specifications corresponding to the template are applied to the associated signatures.
   * 
   * @param request - AddTemplateSignRelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTemplateSignRelResponse
   */
  async addTemplateSignRelWithOptions(request: $_model.AddTemplateSignRelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTemplateSignRelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.signNames)) {
      query["SignNames"] = request.signNames;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTemplateSignRel",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTemplateSignRelResponse>(await this.callApi(params, req, runtime), new $_model.AddTemplateSignRelResponse({}));
  }

  /**
   * Associates signatures with a template. When you use this template to send messages, the SMS service specifications corresponding to the template are applied to the associated signatures.
   * 
   * @param request - AddTemplateSignRelRequest
   * @returns AddTemplateSignRelResponse
   */
  async addTemplateSignRel(request: $_model.AddTemplateSignRelRequest): Promise<$_model.AddTemplateSignRelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTemplateSignRelWithOptions(request, runtime);
  }

  /**
   * Replaces the qualification and authorization letter for a signature.
   * 
   * @param request - ChangeSignatureQualificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeSignatureQualificationResponse
   */
  async changeSignatureQualificationWithOptions(request: $_model.ChangeSignatureQualificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeSignatureQualificationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authorizationLetterId)) {
      query["AuthorizationLetterId"] = request.authorizationLetterId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationId)) {
      query["QualificationId"] = request.qualificationId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.signatureName)) {
      query["SignatureName"] = request.signatureName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeSignatureQualification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeSignatureQualificationResponse>(await this.callApi(params, req, runtime), new $_model.ChangeSignatureQualificationResponse({}));
  }

  /**
   * Replaces the qualification and authorization letter for a signature.
   * 
   * @param request - ChangeSignatureQualificationRequest
   * @returns ChangeSignatureQualificationResponse
   */
  async changeSignatureQualification(request: $_model.ChangeSignatureQualificationRequest): Promise<$_model.ChangeSignatureQualificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeSignatureQualificationWithOptions(request, runtime);
  }

  /**
   * Checks whether a phone number supports card messages.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card message service cannot call this API.
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * - Use the new operation [QueryMobilesCardSupport](~~QueryMobilesCardSupport~~) to query whether a phone number supports card messages.
   * ### QPS limit
   * The single-user QPS limit for this operation is 2,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - CheckMobilesCardSupportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckMobilesCardSupportResponse
   */
  async checkMobilesCardSupportWithOptions(request: $_model.CheckMobilesCardSupportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckMobilesCardSupportResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mobiles)) {
      query["Mobiles"] = request.mobiles;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckMobilesCardSupport",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckMobilesCardSupportResponse>(await this.callApi(params, req, runtime), new $_model.CheckMobilesCardSupportResponse({}));
  }

  /**
   * Checks whether a phone number supports card messages.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card message service cannot call this API.
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * - Use the new operation [QueryMobilesCardSupport](~~QueryMobilesCardSupport~~) to query whether a phone number supports card messages.
   * ### QPS limit
   * The single-user QPS limit for this operation is 2,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - CheckMobilesCardSupportRequest
   * @returns CheckMobilesCardSupportResponse
   */
  async checkMobilesCardSupport(request: $_model.CheckMobilesCardSupportRequest): Promise<$_model.CheckMobilesCardSupportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkMobilesCardSupportWithOptions(request, runtime);
  }

  /**
   * Reports SMS conversion rate statistics to the Alibaba Cloud SMS platform.
   * 
   * @remarks
   * Metric description: Conversion rate = OTP conversions / OTP sends.
   * - OTP sends: The number of verification codes sent.
   * - OTP conversions: The number of verification codes converted (the user successfully obtains the verification code and reports it back).
   * >The conversion rate feedback feature is somewhat intrusive to your business system. To prevent jitter from calling the conversion rate API from affecting your business logic, consider the following: 
   * >- Use an asynchronous mode (such as a queue or event-driven approach) to call the API. 
   * >- Add a degradable solution to protect your business logic (such as manual degradation or automatic degradation using a circuit breaker).
   * 
   * @param request - ConversionDataIntlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConversionDataIntlResponse
   */
  async conversionDataIntlWithOptions(request: $_model.ConversionDataIntlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConversionDataIntlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.conversionRate)) {
      query["ConversionRate"] = request.conversionRate;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.reportTime)) {
      query["ReportTime"] = request.reportTime;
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
      action: "ConversionDataIntl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConversionDataIntlResponse>(await this.callApi(params, req, runtime), new $_model.ConversionDataIntlResponse({}));
  }

  /**
   * Reports SMS conversion rate statistics to the Alibaba Cloud SMS platform.
   * 
   * @remarks
   * Metric description: Conversion rate = OTP conversions / OTP sends.
   * - OTP sends: The number of verification codes sent.
   * - OTP conversions: The number of verification codes converted (the user successfully obtains the verification code and reports it back).
   * >The conversion rate feedback feature is somewhat intrusive to your business system. To prevent jitter from calling the conversion rate API from affecting your business logic, consider the following: 
   * >- Use an asynchronous mode (such as a queue or event-driven approach) to call the API. 
   * >- Add a degradable solution to protect your business logic (such as manual degradation or automatic degradation using a circuit breaker).
   * 
   * @param request - ConversionDataIntlRequest
   * @returns ConversionDataIntlResponse
   */
  async conversionDataIntl(request: $_model.ConversionDataIntlRequest): Promise<$_model.ConversionDataIntlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.conversionDataIntlWithOptions(request, runtime);
  }

  /**
   * Creates a card SMS template.
   * 
   * @remarks
   * - Card SMS is currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation, or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213273d4Xe6UEu#section-81n-72q-ybm).
   * - Saves the card SMS template information, submits it to mobile phone manufacturers for review, and returns the template code.
   * - When you use CreateCardSmsTemplate to create a card SMS template, if the template contains templatetypes or events that are not supported by a manufacturer, the template is not committed to that manufacturer for review. For more information, see [Template types supported by manufacturers](https://help.aliyun.com/document_detail/434611.html).
   * - For more card SMS template examples, see [Card SMS template examples](https://help.aliyun.com/document_detail/435361.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 300 calls per second. If this limit is exceeded, the API invocations are throttled, which may affect your business. Invoke this operation as appropriate.
   * 
   * @param tmpReq - CreateCardSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCardSmsTemplateResponse
   */
  async createCardSmsTemplateWithOptions(tmpReq: $_model.CreateCardSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCardSmsTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCardSmsTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.template)) {
      request.templateShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.template, "Template", "json");
    }

    let query = { };
    if (!$dara.isNull(request.factorys)) {
      query["Factorys"] = request.factorys;
    }

    if (!$dara.isNull(request.memo)) {
      query["Memo"] = request.memo;
    }

    if (!$dara.isNull(request.templateShrink)) {
      query["Template"] = request.templateShrink;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCardSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCardSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateCardSmsTemplateResponse({}));
  }

  /**
   * Creates a card SMS template.
   * 
   * @remarks
   * - Card SMS is currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation, or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213273d4Xe6UEu#section-81n-72q-ybm).
   * - Saves the card SMS template information, submits it to mobile phone manufacturers for review, and returns the template code.
   * - When you use CreateCardSmsTemplate to create a card SMS template, if the template contains templatetypes or events that are not supported by a manufacturer, the template is not committed to that manufacturer for review. For more information, see [Template types supported by manufacturers](https://help.aliyun.com/document_detail/434611.html).
   * - For more card SMS template examples, see [Card SMS template examples](https://help.aliyun.com/document_detail/435361.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 300 calls per second. If this limit is exceeded, the API invocations are throttled, which may affect your business. Invoke this operation as appropriate.
   * 
   * @param request - CreateCardSmsTemplateRequest
   * @returns CreateCardSmsTemplateResponse
   */
  async createCardSmsTemplate(request: $_model.CreateCardSmsTemplateRequest): Promise<$_model.CreateCardSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCardSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Manages operation orders for digital SMS signatures.
   * 
   * @remarks
   * Creates, updates, or deletes a signature.
   * 
   * @param tmpReq - CreateDigitalSignOrderRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalSignOrderResponse
   */
  async createDigitalSignOrderWithOptions(tmpReq: $_model.CreateDigitalSignOrderRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalSignOrderResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDigitalSignOrderShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.orderContext)) {
      request.orderContextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderContext, "OrderContext", "json");
    }

    let query = { };
    if (!$dara.isNull(request.extendMessage)) {
      query["ExtendMessage"] = request.extendMessage;
    }

    if (!$dara.isNull(request.orderContextShrink)) {
      query["OrderContext"] = request.orderContextShrink;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationId)) {
      query["QualificationId"] = request.qualificationId;
    }

    if (!$dara.isNull(request.qualificationVersion)) {
      query["QualificationVersion"] = request.qualificationVersion;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.signId)) {
      query["SignId"] = request.signId;
    }

    if (!$dara.isNull(request.signIndustry)) {
      query["SignIndustry"] = request.signIndustry;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.signSource)) {
      query["SignSource"] = request.signSource;
    }

    if (!$dara.isNull(request.submitter)) {
      query["Submitter"] = request.submitter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalSignOrder",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalSignOrderResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalSignOrderResponse({}));
  }

  /**
   * Manages operation orders for digital SMS signatures.
   * 
   * @remarks
   * Creates, updates, or deletes a signature.
   * 
   * @param request - CreateDigitalSignOrderRequest
   * @returns CreateDigitalSignOrderResponse
   */
  async createDigitalSignOrder(request: $_model.CreateDigitalSignOrderRequest): Promise<$_model.CreateDigitalSignOrderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDigitalSignOrderWithOptions(request, runtime);
  }

  /**
   * Creates a digital SMS template.
   * 
   * @remarks
   * Creates a digital SMS template.
   * 
   * @param request - CreateDigitalSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalSmsTemplateResponse
   */
  async createDigitalSmsTemplateWithOptions(request: $_model.CreateDigitalSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalSmsTemplateResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateContents)) {
      query["TemplateContents"] = request.templateContents;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalSmsTemplateResponse({}));
  }

  /**
   * Creates a digital SMS template.
   * 
   * @remarks
   * Creates a digital SMS template.
   * 
   * @param request - CreateDigitalSmsTemplateRequest
   * @returns CreateDigitalSmsTemplateResponse
   */
  async createDigitalSmsTemplate(request: $_model.CreateDigitalSmsTemplateRequest): Promise<$_model.CreateDigitalSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDigitalSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a 5G messaging asset.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G messaging signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have obtained the OSS upload information by calling the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation with the BusinessType parameter set to fcMediaSms, and uploaded the file directly to OSS. For more information, see [How to upload files to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * ### Usage notes
   * - After you pass in the OSS key, an asset record is synchronously created and the asset code (assetCode) is returned. The format is ASSET_ followed by a timestamp and a random suffix. The review task is triggered asynchronously.
   * - The maximum size of an image is 20 MB. Supported formats include JPG, JPEG, PNG, BMP, and GIF. The maximum size of an audio file is 20 MB. Supported formats include AMR, MP3, M4A, and AAC. The maximum size of a video file is 20 MB. Supported formats include 3GP, MP4, and WEBM. The maximum size of a thumbnail is 10 KB. Supported formats include JPG, JPEG, PNG, and BMP.
   * - Thumbnails are optional for images, but required for audio and video files.
   * ### Asset validity period and limits
   * - If an asset is not used for more than one month, it expires. Expired assets do not count towards the asset quantity and storage capacity quotas.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the call fails, the Success parameter returns false and the Code parameter returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter verification failed. The Message parameter returns the specific verification error message.
   * - **SIGN_NOT_FOUND**: The signature does not exist.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The QPS limit per user for this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - CreateRCSAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRCSAssetResponse
   */
  async createRCSAssetWithOptions(request: $_model.CreateRCSAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRCSAssetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetFileOssKey)) {
      query["AssetFileOssKey"] = request.assetFileOssKey;
    }

    if (!$dara.isNull(request.assetFileType)) {
      query["AssetFileType"] = request.assetFileType;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.thumbnailFileOssKey)) {
      query["ThumbnailFileOssKey"] = request.thumbnailFileOssKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRCSAsset",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRCSAssetResponse>(await this.callApi(params, req, runtime), new $_model.CreateRCSAssetResponse({}));
  }

  /**
   * Creates a 5G messaging asset.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G messaging signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have obtained the OSS upload information by calling the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation with the BusinessType parameter set to fcMediaSms, and uploaded the file directly to OSS. For more information, see [How to upload files to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * ### Usage notes
   * - After you pass in the OSS key, an asset record is synchronously created and the asset code (assetCode) is returned. The format is ASSET_ followed by a timestamp and a random suffix. The review task is triggered asynchronously.
   * - The maximum size of an image is 20 MB. Supported formats include JPG, JPEG, PNG, BMP, and GIF. The maximum size of an audio file is 20 MB. Supported formats include AMR, MP3, M4A, and AAC. The maximum size of a video file is 20 MB. Supported formats include 3GP, MP4, and WEBM. The maximum size of a thumbnail is 10 KB. Supported formats include JPG, JPEG, PNG, and BMP.
   * - Thumbnails are optional for images, but required for audio and video files.
   * ### Asset validity period and limits
   * - If an asset is not used for more than one month, it expires. Expired assets do not count towards the asset quantity and storage capacity quotas.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the call fails, the Success parameter returns false and the Code parameter returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter verification failed. The Message parameter returns the specific verification error message.
   * - **SIGN_NOT_FOUND**: The signature does not exist.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The QPS limit per user for this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - CreateRCSAssetRequest
   * @returns CreateRCSAssetResponse
   */
  async createRCSAsset(request: $_model.CreateRCSAssetRequest): Promise<$_model.CreateRCSAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRCSAssetWithOptions(request, runtime);
  }

  /**
   * Creates an asynchronous task to query the 5G compatibility of terminals.
   * 
   * @remarks
   * Calls the CreateRCSMobileCapableTask operation to create a task that queries the 5G compatibility of terminals.
   * ### Usage notes
   * - The maximum QPS for the task submission operation is 5, and up to 100,000 mobile phone numbers can be submitted in a single request.
   * - After submission, you must asynchronously poll the results by calling the QueryRCSMobileCapableTaskResult operation.
   * - The task completes the query within a maximum of 1 hour.
   * 
   * @param request - CreateRCSMobileCapableTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRCSMobileCapableTaskResponse
   */
  async createRCSMobileCapableTaskWithOptions(request: $_model.CreateRCSMobileCapableTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRCSMobileCapableTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.phoneNumbersFile)) {
      query["PhoneNumbersFile"] = request.phoneNumbersFile;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRCSMobileCapableTask",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRCSMobileCapableTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateRCSMobileCapableTaskResponse({}));
  }

  /**
   * Creates an asynchronous task to query the 5G compatibility of terminals.
   * 
   * @remarks
   * Calls the CreateRCSMobileCapableTask operation to create a task that queries the 5G compatibility of terminals.
   * ### Usage notes
   * - The maximum QPS for the task submission operation is 5, and up to 100,000 mobile phone numbers can be submitted in a single request.
   * - After submission, you must asynchronously poll the results by calling the QueryRCSMobileCapableTaskResult operation.
   * - The task completes the query within a maximum of 1 hour.
   * 
   * @param request - CreateRCSMobileCapableTaskRequest
   * @returns CreateRCSMobileCapableTaskResponse
   */
  async createRCSMobileCapableTask(request: $_model.CreateRCSMobileCapableTaskRequest): Promise<$_model.CreateRCSMobileCapableTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRCSMobileCapableTaskWithOptions(request, runtime);
  }

  /**
   * Creates a 5G message template.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Usage notes
   * After a template is created and submitted, it must be reviewed. You can use the template to send messages only after it passes the review. The TemplateCode returned after a successful creation can be used as an input parameter for the [SendRCS](~~SendRCS~~) and [SendRCSReply](~~SendRCSReply~~) operations to send messages. The template variable rules specified in TemplateRule must correspond one-to-one with the variables in the template content.
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param request - CreateRCSTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRCSTemplateResponse
   */
  async createRCSTemplateWithOptions(request: $_model.CreateRCSTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRCSTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.relatedSignNames)) {
      query["RelatedSignNames"] = request.relatedSignNames;
    }

    if (!$dara.isNull(request.templateContent)) {
      query["TemplateContent"] = request.templateContent;
    }

    if (!$dara.isNull(request.templateFormat)) {
      query["TemplateFormat"] = request.templateFormat;
    }

    if (!$dara.isNull(request.templateMenu)) {
      query["TemplateMenu"] = request.templateMenu;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateRule)) {
      query["TemplateRule"] = request.templateRule;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRCSTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRCSTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateRCSTemplateResponse({}));
  }

  /**
   * Creates a 5G message template.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Usage notes
   * After a template is created and submitted, it must be reviewed. You can use the template to send messages only after it passes the review. The TemplateCode returned after a successful creation can be used as an input parameter for the [SendRCS](~~SendRCS~~) and [SendRCSReply](~~SendRCSReply~~) operations to send messages. The template variable rules specified in TemplateRule must correspond one-to-one with the variables in the template content.
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * 
   * @param request - CreateRCSTemplateRequest
   * @returns CreateRCSTemplateResponse
   */
  async createRCSTemplate(request: $_model.CreateRCSTemplateRequest): Promise<$_model.CreateRCSTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRCSTemplateWithOptions(request, runtime);
  }

  /**
   * 创建短链
   * 
   * @param request - CreateSmartShortUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmartShortUrlResponse
   */
  async createSmartShortUrlWithOptions(request: $_model.CreateSmartShortUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmartShortUrlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.phoneNumbers)) {
      query["PhoneNumbers"] = request.phoneNumbers;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sourceUrl)) {
      query["SourceUrl"] = request.sourceUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSmartShortUrl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmartShortUrlResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmartShortUrlResponse({}));
  }

  /**
   * 创建短链
   * 
   * @param request - CreateSmartShortUrlRequest
   * @returns CreateSmartShortUrlResponse
   */
  async createSmartShortUrl(request: $_model.CreateSmartShortUrlRequest): Promise<$_model.CreateSmartShortUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmartShortUrlWithOptions(request, runtime);
  }

  /**
   * Creates an APP-ICP filing entity. Scenarios: ICP filing information must be uploaded when the signature source is APP. The signature source online APP is no longer supported.
   * 
   * @remarks
   * <notice>The signature source **Released APP** is no longer supported.</notice>
   * If you select Released APP as the signature source, you must upload an ICP filing screenshot.
   * 
   * @param request - CreateSmsAppIcpRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmsAppIcpRecordResponse
   */
  async createSmsAppIcpRecordWithOptions(request: $_model.CreateSmsAppIcpRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmsAppIcpRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appApprovalDate)) {
      query["AppApprovalDate"] = request.appApprovalDate;
    }

    if (!$dara.isNull(request.appIcpLicenseNumber)) {
      query["AppIcpLicenseNumber"] = request.appIcpLicenseNumber;
    }

    if (!$dara.isNull(request.appIcpRecordPic)) {
      query["AppIcpRecordPic"] = request.appIcpRecordPic;
    }

    if (!$dara.isNull(request.appPrincipalUnitName)) {
      query["AppPrincipalUnitName"] = request.appPrincipalUnitName;
    }

    if (!$dara.isNull(request.appRuntimePic)) {
      query["AppRuntimePic"] = request.appRuntimePic;
    }

    if (!$dara.isNull(request.appServiceName)) {
      query["AppServiceName"] = request.appServiceName;
    }

    if (!$dara.isNull(request.appStoreDownloadPic)) {
      query["AppStoreDownloadPic"] = request.appStoreDownloadPic;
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
      action: "CreateSmsAppIcpRecord",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmsAppIcpRecordResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmsAppIcpRecordResponse({}));
  }

  /**
   * Creates an APP-ICP filing entity. Scenarios: ICP filing information must be uploaded when the signature source is APP. The signature source online APP is no longer supported.
   * 
   * @remarks
   * <notice>The signature source **Released APP** is no longer supported.</notice>
   * If you select Released APP as the signature source, you must upload an ICP filing screenshot.
   * 
   * @param request - CreateSmsAppIcpRecordRequest
   * @returns CreateSmsAppIcpRecordResponse
   */
  async createSmsAppIcpRecord(request: $_model.CreateSmsAppIcpRecordRequest): Promise<$_model.CreateSmsAppIcpRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmsAppIcpRecordWithOptions(request, runtime);
  }

  /**
   * Creates an authorization letter. If the qualification is applied for third-party use or the signature involves third-party rights, you must obtain third-party authorization and create an authorization letter before submitting the application.
   * 
   * @remarks
   * - Before you begin, read the [Authorization letter specifications](https://help.aliyun.com/document_detail/56741.html), download the [authorization letter template](https://help-static-aliyun-doc.aliyuncs.com/file-manage-files/zh-CN/20250414/bvpcmo/%E6%8E%88%E6%9D%83%E5%A7%94%E6%89%98%E4%B9%A6%E6%A8%A1%E7%89%88.doc), fill in the template according to the specifications, stamp it, and upload it.
   * - The authorization letter you create can be used when you apply for SMS qualifications or SMS signatures. If your qualification or signature involves third-party use, you must create and submit an authorization letter.
   * - After creating an authorization letter, you can call [QuerySmsAuthorizationLetter](~~QuerySmsAuthorizationLetter~~) to query the details of the created authorization letter. Authorization letter information created through the API is synchronized to the Short Message Service console.
   * 
   * @param tmpReq - CreateSmsAuthorizationLetterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmsAuthorizationLetterResponse
   */
  async createSmsAuthorizationLetterWithOptions(tmpReq: $_model.CreateSmsAuthorizationLetterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmsAuthorizationLetterResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSmsAuthorizationLetterShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.signList)) {
      request.signListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.signList, "SignList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.authorization)) {
      query["Authorization"] = request.authorization;
    }

    if (!$dara.isNull(request.authorizationLetterExpDate)) {
      query["AuthorizationLetterExpDate"] = request.authorizationLetterExpDate;
    }

    if (!$dara.isNull(request.authorizationLetterName)) {
      query["AuthorizationLetterName"] = request.authorizationLetterName;
    }

    if (!$dara.isNull(request.authorizationLetterPic)) {
      query["AuthorizationLetterPic"] = request.authorizationLetterPic;
    }

    if (!$dara.isNull(request.organizationCode)) {
      query["OrganizationCode"] = request.organizationCode;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.proxyAuthorization)) {
      query["ProxyAuthorization"] = request.proxyAuthorization;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.signListShrink)) {
      query["SignList"] = request.signListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSmsAuthorizationLetter",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmsAuthorizationLetterResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmsAuthorizationLetterResponse({}));
  }

  /**
   * Creates an authorization letter. If the qualification is applied for third-party use or the signature involves third-party rights, you must obtain third-party authorization and create an authorization letter before submitting the application.
   * 
   * @remarks
   * - Before you begin, read the [Authorization letter specifications](https://help.aliyun.com/document_detail/56741.html), download the [authorization letter template](https://help-static-aliyun-doc.aliyuncs.com/file-manage-files/zh-CN/20250414/bvpcmo/%E6%8E%88%E6%9D%83%E5%A7%94%E6%89%98%E4%B9%A6%E6%A8%A1%E7%89%88.doc), fill in the template according to the specifications, stamp it, and upload it.
   * - The authorization letter you create can be used when you apply for SMS qualifications or SMS signatures. If your qualification or signature involves third-party use, you must create and submit an authorization letter.
   * - After creating an authorization letter, you can call [QuerySmsAuthorizationLetter](~~QuerySmsAuthorizationLetter~~) to query the details of the created authorization letter. Authorization letter information created through the API is synchronized to the Short Message Service console.
   * 
   * @param request - CreateSmsAuthorizationLetterRequest
   * @returns CreateSmsAuthorizationLetterResponse
   */
  async createSmsAuthorizationLetter(request: $_model.CreateSmsAuthorizationLetterRequest): Promise<$_model.CreateSmsAuthorizationLetterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmsAuthorizationLetterWithOptions(request, runtime);
  }

  /**
   * Creates a text message signature. A text message signature identifies the sender of a text message. Before you send text messages, you must apply for a signature and a template. The system adds the approved signature to the beginning of the message content and sends it to the recipient along with the content.
   * 
   * @remarks
   * - For details about the changes between the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Users who verify your identity - Individual account can apply for one formal signature per natural day under the same Alibaba Cloud account. Users who verify your identity - Enterprise account currently have no limits. For details about the differences in benefits between individual and enterprise users, see [Usage notes](https://help.aliyun.com/document_detail/55324.html).
   * - Read the [Signature specifications](https://help.aliyun.com/document_detail/108076.html) to understand the specific review specifications for text message signatures.
   * - Signature information applied through the API operation undergoes synchronization in the Short Message Service console. For console Related operations, see [Text message signatures](https://help.aliyun.com/document_detail/108073.html).
   * - After committing a signature application, you can call the [GetSmsSign](https://help.aliyun.com/document_detail/2807429.html) API operation to query the review status and details of the signature. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) to obtain the review status messages of the signature through [SignSmsReport](https://help.aliyun.com/document_detail/120998.html).
   * 
   * @param tmpReq - CreateSmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmsSignResponse
   */
  async createSmsSignWithOptions(tmpReq: $_model.CreateSmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmsSignResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSmsSignShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.moreData)) {
      request.moreDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.moreData, "MoreData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appIcpRecordId)) {
      query["AppIcpRecordId"] = request.appIcpRecordId;
    }

    if (!$dara.isNull(request.applySceneContent)) {
      query["ApplySceneContent"] = request.applySceneContent;
    }

    if (!$dara.isNull(request.authorizationLetterId)) {
      query["AuthorizationLetterId"] = request.authorizationLetterId;
    }

    if (!$dara.isNull(request.moreDataShrink)) {
      query["MoreData"] = request.moreDataShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationId)) {
      query["QualificationId"] = request.qualificationId;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.signSource)) {
      query["SignSource"] = request.signSource;
    }

    if (!$dara.isNull(request.signType)) {
      query["SignType"] = request.signType;
    }

    if (!$dara.isNull(request.thirdParty)) {
      query["ThirdParty"] = request.thirdParty;
    }

    if (!$dara.isNull(request.trademarkId)) {
      query["TrademarkId"] = request.trademarkId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmsSignResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmsSignResponse({}));
  }

  /**
   * Creates a text message signature. A text message signature identifies the sender of a text message. Before you send text messages, you must apply for a signature and a template. The system adds the approved signature to the beginning of the message content and sends it to the recipient along with the content.
   * 
   * @remarks
   * - For details about the changes between the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Users who verify your identity - Individual account can apply for one formal signature per natural day under the same Alibaba Cloud account. Users who verify your identity - Enterprise account currently have no limits. For details about the differences in benefits between individual and enterprise users, see [Usage notes](https://help.aliyun.com/document_detail/55324.html).
   * - Read the [Signature specifications](https://help.aliyun.com/document_detail/108076.html) to understand the specific review specifications for text message signatures.
   * - Signature information applied through the API operation undergoes synchronization in the Short Message Service console. For console Related operations, see [Text message signatures](https://help.aliyun.com/document_detail/108073.html).
   * - After committing a signature application, you can call the [GetSmsSign](https://help.aliyun.com/document_detail/2807429.html) API operation to query the review status and details of the signature. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) to obtain the review status messages of the signature through [SignSmsReport](https://help.aliyun.com/document_detail/120998.html).
   * 
   * @param request - CreateSmsSignRequest
   * @returns CreateSmsSignResponse
   */
  async createSmsSign(request: $_model.CreateSmsSignRequest): Promise<$_model.CreateSmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmsSignWithOptions(request, runtime);
  }

  /**
   * An SMS template defines the content that recipients receive, including variables and template body. You can apply for verification code, notification, or promotional SMS templates based on your business needs. SMS messages can be sent only after the template is approved.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and template operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - When applying for SMS templates through the API, allow at least 30 seconds between consecutive requests.
   * - Templates applied through the API are synchronized to the Short Message Service console in synchronization. For console-based operations on templates, see [SMS templates](https://help.aliyun.com/document_detail/108085.html). For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * - After you submit a template application, you can call the [GetSmsTemplate](https://help.aliyun.com/document_detail/2807433.html) operation to query the template review status and details. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and use [TemplateSmsReport](https://help.aliyun.com/document_detail/120999.html) to obtain the template review status.
   * - China mainland SMS templates and international/Hong Kong (China), Macao (China), and Taiwan (China) SMS templates are not interchangeable. Apply for templates based on your business scenarios.
   * - Only users that have completed verify your identity - Enterprise account can apply for promotional SMS and international/Hong Kong (China), Macao (China), and Taiwan (China) messages. For differences between individual and enterprise user privileges, see [Usage notes](https://help.aliyun.com/document_detail/55324.html).
   * 
   * @param tmpReq - CreateSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmsTemplateResponse
   */
  async createSmsTemplateWithOptions(tmpReq: $_model.CreateSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmsTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSmsTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.moreData)) {
      request.moreDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.moreData, "MoreData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.applySceneContent)) {
      query["ApplySceneContent"] = request.applySceneContent;
    }

    if (!$dara.isNull(request.intlType)) {
      query["IntlType"] = request.intlType;
    }

    if (!$dara.isNull(request.moreDataShrink)) {
      query["MoreData"] = request.moreDataShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.relatedSignName)) {
      query["RelatedSignName"] = request.relatedSignName;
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

    if (!$dara.isNull(request.saleSkuCode)) {
      query["SaleSkuCode"] = request.saleSkuCode;
    }

    if (!$dara.isNull(request.templateContent)) {
      query["TemplateContent"] = request.templateContent;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateRule)) {
      query["TemplateRule"] = request.templateRule;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    if (!$dara.isNull(request.trafficDriving)) {
      query["TrafficDriving"] = request.trafficDriving;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmsTemplateResponse({}));
  }

  /**
   * An SMS template defines the content that recipients receive, including variables and template body. You can apply for verification code, notification, or promotional SMS templates based on your business needs. SMS messages can be sent only after the template is approved.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and template operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - When applying for SMS templates through the API, allow at least 30 seconds between consecutive requests.
   * - Templates applied through the API are synchronized to the Short Message Service console in synchronization. For console-based operations on templates, see [SMS templates](https://help.aliyun.com/document_detail/108085.html). For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * - After you submit a template application, you can call the [GetSmsTemplate](https://help.aliyun.com/document_detail/2807433.html) operation to query the template review status and details. You can also [configure receipt messages](https://help.aliyun.com/document_detail/101508.html) and use [TemplateSmsReport](https://help.aliyun.com/document_detail/120999.html) to obtain the template review status.
   * - China mainland SMS templates and international/Hong Kong (China), Macao (China), and Taiwan (China) SMS templates are not interchangeable. Apply for templates based on your business scenarios.
   * - Only users that have completed verify your identity - Enterprise account can apply for promotional SMS and international/Hong Kong (China), Macao (China), and Taiwan (China) messages. For differences between individual and enterprise user privileges, see [Usage notes](https://help.aliyun.com/document_detail/55324.html).
   * 
   * @param request - CreateSmsTemplateRequest
   * @returns CreateSmsTemplateResponse
   */
  async createSmsTemplate(request: $_model.CreateSmsTemplateRequest): Promise<$_model.CreateSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a trademark entity. Scenarios: Upload trademark information when the signature source is set to trademark.
   * 
   * @remarks
   * The trademark must be searchable on the China Trademark Office website of the National Intellectual Property Administration, and the trademark owner must match the enterprise name.
   * 
   * @param request - CreateSmsTrademarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSmsTrademarkResponse
   */
  async createSmsTrademarkWithOptions(request: $_model.CreateSmsTrademarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSmsTrademarkResponse> {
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

    if (!$dara.isNull(request.trademarkApplicantName)) {
      query["TrademarkApplicantName"] = request.trademarkApplicantName;
    }

    if (!$dara.isNull(request.trademarkEffExpDate)) {
      query["TrademarkEffExpDate"] = request.trademarkEffExpDate;
    }

    if (!$dara.isNull(request.trademarkName)) {
      query["TrademarkName"] = request.trademarkName;
    }

    if (!$dara.isNull(request.trademarkPic)) {
      query["TrademarkPic"] = request.trademarkPic;
    }

    if (!$dara.isNull(request.trademarkRegistrationNumber)) {
      query["TrademarkRegistrationNumber"] = request.trademarkRegistrationNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSmsTrademark",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSmsTrademarkResponse>(await this.callApi(params, req, runtime), new $_model.CreateSmsTrademarkResponse({}));
  }

  /**
   * Creates a trademark entity. Scenarios: Upload trademark information when the signature source is set to trademark.
   * 
   * @remarks
   * The trademark must be searchable on the China Trademark Office website of the National Intellectual Property Administration, and the trademark owner must match the enterprise name.
   * 
   * @param request - CreateSmsTrademarkRequest
   * @returns CreateSmsTrademarkResponse
   */
  async createSmsTrademark(request: $_model.CreateSmsTrademarkRequest): Promise<$_model.CreateSmsTrademarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSmsTrademarkWithOptions(request, runtime);
  }

  /**
   * 删除验证码签名
   * 
   * @param request - DeleteExtCodeSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExtCodeSignResponse
   */
  async deleteExtCodeSignWithOptions(request: $_model.DeleteExtCodeSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExtCodeSignResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.extCode)) {
      query["ExtCode"] = request.extCode;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExtCodeSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExtCodeSignResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExtCodeSignResponse({}));
  }

  /**
   * 删除验证码签名
   * 
   * @param request - DeleteExtCodeSignRequest
   * @returns DeleteExtCodeSignResponse
   */
  async deleteExtCodeSign(request: $_model.DeleteExtCodeSignRequest): Promise<$_model.DeleteExtCodeSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteExtCodeSignWithOptions(request, runtime);
  }

  /**
   * Deletes a 5G message asset.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded a 5G message asset by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Usage notes
   * - Synchronously marks the asset as deleted and asynchronously triggers the vendor to clean up files.
   * - Deleted assets cannot be recovered. If you attempt to delete an already deleted asset, an error is returned.
   * ### Error codes
   * If the call fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter verification failed. The specific error message is returned in Message.
   * - **ASSET_NOT_FOUND**: The asset does not exist.
   * - **ASSET_ALREADY_DELETED**: The asset is already deleted.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls within the limit.
   * 
   * @param request - DeleteRCSAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRCSAssetResponse
   */
  async deleteRCSAssetWithOptions(request: $_model.DeleteRCSAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRCSAssetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetCode)) {
      query["AssetCode"] = request.assetCode;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRCSAsset",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRCSAssetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRCSAssetResponse({}));
  }

  /**
   * Deletes a 5G message asset.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded a 5G message asset by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Usage notes
   * - Synchronously marks the asset as deleted and asynchronously triggers the vendor to clean up files.
   * - Deleted assets cannot be recovered. If you attempt to delete an already deleted asset, an error is returned.
   * ### Error codes
   * If the call fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter verification failed. The specific error message is returned in Message.
   * - **ASSET_NOT_FOUND**: The asset does not exist.
   * - **ASSET_ALREADY_DELETED**: The asset is already deleted.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls within the limit.
   * 
   * @param request - DeleteRCSAssetRequest
   * @returns DeleteRCSAssetResponse
   */
  async deleteRCSAsset(request: $_model.DeleteRCSAssetRequest): Promise<$_model.DeleteRCSAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRCSAssetWithOptions(request, runtime);
  }

  /**
   * Deletes a short URL. After deletion, the short URL becomes unusable and cannot be restored to the original URL.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not currently support this operation.
   * ### QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DeleteShortUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteShortUrlResponse
   */
  async deleteShortUrlWithOptions(request: $_model.DeleteShortUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteShortUrlResponse> {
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

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceUrl)) {
      body["SourceUrl"] = request.sourceUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteShortUrl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteShortUrlResponse>(await this.callApi(params, req, runtime), new $_model.DeleteShortUrlResponse({}));
  }

  /**
   * Deletes a short URL. After deletion, the short URL becomes unusable and cannot be restored to the original URL.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not currently support this operation.
   * ### QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - DeleteShortUrlRequest
   * @returns DeleteShortUrlResponse
   */
  async deleteShortUrl(request: $_model.DeleteShortUrlRequest): Promise<$_model.DeleteShortUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteShortUrlWithOptions(request, runtime);
  }

  /**
   * Deletes an SMS qualification that is no longer needed.
   * 
   * @remarks
   * >Warning: A deleted qualification cannot be recovered and cannot be selected when you apply for signatures later. Proceed with caution.
   * - Qualifications under review cannot be modified or deleted. You can withdraw the application on the Short Message Service [console](https://dysms.console.aliyun.com/domestic/text/qualification) before performing the operation.
   * - An approved qualification that is already bound to a signature cannot be deleted.
   * - A rejected qualification can be resubmitted for review after you [update the qualification information](~~UpdateSmsQualification~~).
   * 
   * @param request - DeleteSmsQualificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSmsQualificationResponse
   */
  async deleteSmsQualificationWithOptions(request: $_model.DeleteSmsQualificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSmsQualificationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.orderId)) {
      query["OrderId"] = request.orderId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationGroupId)) {
      query["QualificationGroupId"] = request.qualificationGroupId;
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
      action: "DeleteSmsQualification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSmsQualificationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSmsQualificationResponse({}));
  }

  /**
   * Deletes an SMS qualification that is no longer needed.
   * 
   * @remarks
   * >Warning: A deleted qualification cannot be recovered and cannot be selected when you apply for signatures later. Proceed with caution.
   * - Qualifications under review cannot be modified or deleted. You can withdraw the application on the Short Message Service [console](https://dysms.console.aliyun.com/domestic/text/qualification) before performing the operation.
   * - An approved qualification that is already bound to a signature cannot be deleted.
   * - A rejected qualification can be resubmitted for review after you [update the qualification information](~~UpdateSmsQualification~~).
   * 
   * @param request - DeleteSmsQualificationRequest
   * @returns DeleteSmsQualificationResponse
   */
  async deleteSmsQualification(request: $_model.DeleteSmsQualificationRequest): Promise<$_model.DeleteSmsQualificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSmsQualificationWithOptions(request, runtime);
  }

  /**
   * Deletes an SMS signature that is no longer needed.
   * 
   * @remarks
   * - You can delete signatures that have been withdrawn, failed the review, or passed the review. Signatures that are under review cannot be deleted.
   * - Deleted SMS signatures cannot be recovered, and the deleted signature can no longer be used to send messages. Proceed with caution.
   * - Signature deletions performed through this API are subject to synchronization with the China Short Message Service console. For related operations on templates in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param request - DeleteSmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSmsSignResponse
   */
  async deleteSmsSignWithOptions(request: $_model.DeleteSmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSmsSignResponse> {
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSmsSignResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSmsSignResponse({}));
  }

  /**
   * Deletes an SMS signature that is no longer needed.
   * 
   * @remarks
   * - You can delete signatures that have been withdrawn, failed the review, or passed the review. Signatures that are under review cannot be deleted.
   * - Deleted SMS signatures cannot be recovered, and the deleted signature can no longer be used to send messages. Proceed with caution.
   * - Signature deletions performed through this API are subject to synchronization with the China Short Message Service console. For related operations on templates in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param request - DeleteSmsSignRequest
   * @returns DeleteSmsSignResponse
   */
  async deleteSmsSign(request: $_model.DeleteSmsSignRequest): Promise<$_model.DeleteSmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSmsSignWithOptions(request, runtime);
  }

  /**
   * Deletes an SMS template that is no longer needed.
   * 
   * @remarks
   * - You can delete templates that are withdrawn, rejected, or approved. Templates that are under review cannot be deleted.
   * - Deleted SMS templates cannot be recovered, and the deleted template can no longer be used to send messages. Proceed with caution.
   * - Deleting a template through this API operation is synchronized to the Short Message Service (SMS) console. For information about template-related operations in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The single-user QPS limit for this API is 1,000 calls per second. If this limit is exceeded, throttling is triggered, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - DeleteSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSmsTemplateResponse
   */
  async deleteSmsTemplateWithOptions(request: $_model.DeleteSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSmsTemplateResponse> {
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

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSmsTemplateResponse({}));
  }

  /**
   * Deletes an SMS template that is no longer needed.
   * 
   * @remarks
   * - You can delete templates that are withdrawn, rejected, or approved. Templates that are under review cannot be deleted.
   * - Deleted SMS templates cannot be recovered, and the deleted template can no longer be used to send messages. Proceed with caution.
   * - Deleting a template through this API operation is synchronized to the Short Message Service (SMS) console. For information about template-related operations in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The single-user QPS limit for this API is 1,000 calls per second. If this limit is exceeded, throttling is triggered, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - DeleteSmsTemplateRequest
   * @returns DeleteSmsTemplateResponse
   */
  async deleteSmsTemplate(request: $_model.DeleteSmsTemplateRequest): Promise<$_model.DeleteSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Dissociates signatures from a template. After the dissociation, the SMS service specifications associated with the signatures no longer apply when the template is used to send messages.
   * 
   * @param request - DeleteTemplateSignRelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTemplateSignRelResponse
   */
  async deleteTemplateSignRelWithOptions(request: $_model.DeleteTemplateSignRelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTemplateSignRelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.signNames)) {
      query["SignNames"] = request.signNames;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTemplateSignRel",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTemplateSignRelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTemplateSignRelResponse({}));
  }

  /**
   * Dissociates signatures from a template. After the dissociation, the SMS service specifications associated with the signatures no longer apply when the template is used to send messages.
   * 
   * @param request - DeleteTemplateSignRelRequest
   * @returns DeleteTemplateSignRelResponse
   */
  async deleteTemplateSignRel(request: $_model.DeleteTemplateSignRelRequest): Promise<$_model.DeleteTemplateSignRelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTemplateSignRelWithOptions(request, runtime);
  }

  /**
   * Queries the sending records and sending status of card SMS messages for a single phone number.
   * 
   * @param request - GetCardSmsDetailsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCardSmsDetailsResponse
   */
  async getCardSmsDetailsWithOptions(request: $_model.GetCardSmsDetailsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCardSmsDetailsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizCardId)) {
      query["BizCardId"] = request.bizCardId;
    }

    if (!$dara.isNull(request.bizDigitId)) {
      query["BizDigitId"] = request.bizDigitId;
    }

    if (!$dara.isNull(request.bizSmsId)) {
      query["BizSmsId"] = request.bizSmsId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phoneNumber)) {
      query["PhoneNumber"] = request.phoneNumber;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sendDate)) {
      query["SendDate"] = request.sendDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCardSmsDetails",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCardSmsDetailsResponse>(await this.callApi(params, req, runtime), new $_model.GetCardSmsDetailsResponse({}));
  }

  /**
   * Queries the sending records and sending status of card SMS messages for a single phone number.
   * 
   * @param request - GetCardSmsDetailsRequest
   * @returns GetCardSmsDetailsResponse
   */
  async getCardSmsDetails(request: $_model.GetCardSmsDetailsRequest): Promise<$_model.GetCardSmsDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCardSmsDetailsWithOptions(request, runtime);
  }

  /**
   * Retrieves the short link for a card message.
   * 
   * @remarks
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213273d4Xe6UEu#section-81n-72q-ybm).
   * ### QPS limits
   * - The QPS limit for a single user calling this API operation is 1,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - GetCardSmsLinkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCardSmsLinkResponse
   */
  async getCardSmsLinkWithOptions(request: $_model.GetCardSmsLinkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCardSmsLinkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cardCodeType)) {
      query["CardCodeType"] = request.cardCodeType;
    }

    if (!$dara.isNull(request.cardLinkType)) {
      query["CardLinkType"] = request.cardLinkType;
    }

    if (!$dara.isNull(request.cardTemplateCode)) {
      query["CardTemplateCode"] = request.cardTemplateCode;
    }

    if (!$dara.isNull(request.cardTemplateParamJson)) {
      query["CardTemplateParamJson"] = request.cardTemplateParamJson;
    }

    if (!$dara.isNull(request.customShortCodeJson)) {
      query["CustomShortCodeJson"] = request.customShortCodeJson;
    }

    if (!$dara.isNull(request.domain)) {
      query["Domain"] = request.domain;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.phoneNumberJson)) {
      query["PhoneNumberJson"] = request.phoneNumberJson;
    }

    if (!$dara.isNull(request.signNameJson)) {
      query["SignNameJson"] = request.signNameJson;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCardSmsLink",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCardSmsLinkResponse>(await this.callApi(params, req, runtime), new $_model.GetCardSmsLinkResponse({}));
  }

  /**
   * Retrieves the short link for a card message.
   * 
   * @remarks
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213273d4Xe6UEu#section-81n-72q-ybm).
   * ### QPS limits
   * - The QPS limit for a single user calling this API operation is 1,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency.
   * 
   * @param request - GetCardSmsLinkRequest
   * @returns GetCardSmsLinkResponse
   */
  async getCardSmsLink(request: $_model.GetCardSmsLinkRequest): Promise<$_model.GetCardSmsLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCardSmsLinkWithOptions(request, runtime);
  }

  /**
   * Converts images and videos uploaded by users to the card message OSS storage into resource data for unified management, and returns resource IDs that users can manage on their own.
   * 
   * @remarks
   * ### QPS limit
   * The single-user QPS limit for this operation is 300 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - GetMediaResourceIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMediaResourceIdResponse
   */
  async getMediaResourceIdWithOptions(request: $_model.GetMediaResourceIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMediaResourceIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.extendInfo)) {
      query["ExtendInfo"] = request.extendInfo;
    }

    if (!$dara.isNull(request.fileSize)) {
      query["FileSize"] = request.fileSize;
    }

    if (!$dara.isNull(request.memo)) {
      query["Memo"] = request.memo;
    }

    if (!$dara.isNull(request.ossKey)) {
      query["OssKey"] = request.ossKey;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMediaResourceId",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMediaResourceIdResponse>(await this.callApi(params, req, runtime), new $_model.GetMediaResourceIdResponse({}));
  }

  /**
   * Converts images and videos uploaded by users to the card message OSS storage into resource data for unified management, and returns resource IDs that users can manage on their own.
   * 
   * @remarks
   * ### QPS limit
   * The single-user QPS limit for this operation is 300 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - GetMediaResourceIdRequest
   * @returns GetMediaResourceIdResponse
   */
  async getMediaResourceId(request: $_model.GetMediaResourceIdRequest): Promise<$_model.GetMediaResourceIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMediaResourceIdWithOptions(request, runtime);
  }

  /**
   * Retrieves the Object Storage Service (OSS) resource configuration information for card text messages. This configuration information is used for subsequent OSS file upload operations.
   * 
   * @remarks
   * - Before you invoke API operations related to card text messages, you must activate the card text message feature. Currently, the card text message feature is in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html).
   * - Media assets such as images and videos used in card text message templates can be uploaded to the OSS file system for storage. For file upload operations, refer to [OSS file upload](https://help.aliyun.com/document_detail/437303.html).
   * ### QPS limits
   * The queries per second (QPS) limit for a single user invoking this API operation is 300. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API operation at a reasonable frequency.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOSSInfoForCardTemplateResponse
   */
  async getOSSInfoForCardTemplateWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetOSSInfoForCardTemplateResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetOSSInfoForCardTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOSSInfoForCardTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetOSSInfoForCardTemplateResponse({}));
  }

  /**
   * Retrieves the Object Storage Service (OSS) resource configuration information for card text messages. This configuration information is used for subsequent OSS file upload operations.
   * 
   * @remarks
   * - Before you invoke API operations related to card text messages, you must activate the card text message feature. Currently, the card text message feature is in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html).
   * - Media assets such as images and videos used in card text message templates can be uploaded to the OSS file system for storage. For file upload operations, refer to [OSS file upload](https://help.aliyun.com/document_detail/437303.html).
   * ### QPS limits
   * The queries per second (QPS) limit for a single user invoking this API operation is 300. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke the API operation at a reasonable frequency.
   * @returns GetOSSInfoForCardTemplateResponse
   */
  async getOSSInfoForCardTemplate(): Promise<$_model.GetOSSInfoForCardTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOSSInfoForCardTemplateWithOptions(runtime);
  }

  /**
   * Retrieves the OSS resource configuration information that is used for subsequent OSS file upload operations.
   * 
   * @remarks
   * - When you create a signature or template, you can upload materials such as login page screenshots with links, backend page screenshots, software copyright certificates, and supplementary agreements. These materials help reviewers understand your business details. If you have multiple materials, you can combine them into a single file. Supported formats include png, jpg, jpeg, doc, docx, and pdf.
   * - Additional materials required for creating a signature or template can be uploaded to the OSS file system for storage. For file upload operations, see [Upload files to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * @param request - GetOSSInfoForUploadFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOSSInfoForUploadFileResponse
   */
  async getOSSInfoForUploadFileWithOptions(request: $_model.GetOSSInfoForUploadFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOSSInfoForUploadFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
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
      action: "GetOSSInfoForUploadFile",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOSSInfoForUploadFileResponse>(await this.callApi(params, req, runtime), new $_model.GetOSSInfoForUploadFileResponse({}));
  }

  /**
   * Retrieves the OSS resource configuration information that is used for subsequent OSS file upload operations.
   * 
   * @remarks
   * - When you create a signature or template, you can upload materials such as login page screenshots with links, backend page screenshots, software copyright certificates, and supplementary agreements. These materials help reviewers understand your business details. If you have multiple materials, you can combine them into a single file. Supported formats include png, jpg, jpeg, doc, docx, and pdf.
   * - Additional materials required for creating a signature or template can be uploaded to the OSS file system for storage. For file upload operations, see [Upload files to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * @param request - GetOSSInfoForUploadFileRequest
   * @returns GetOSSInfoForUploadFileResponse
   */
  async getOSSInfoForUploadFile(request: $_model.GetOSSInfoForUploadFileRequest): Promise<$_model.GetOSSInfoForUploadFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOSSInfoForUploadFileWithOptions(request, runtime);
  }

  /**
   * Obtains the OSS resource configuration information for qualification materials. This configuration information will be used for subsequent uploads of qualification files such as authorization letters and enterprise certificates.
   * 
   * @remarks
   * - When you apply for a qualification or signature, if the purpose is for other use or involves a third party, you must provide an [authorization letter](https://help.aliyun.com/document_detail/56741.html).
   * - After you use this API to obtain the OSS resource configuration information, upload the related qualification materials through OSS. For more information, see [Upload files through OSS](https://help.aliyun.com/document_detail/2833114.html).
   * - The names of files to be uploaded cannot contain Chinese characters or special symbols.
   * 
   * @param request - GetQualificationOssInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualificationOssInfoResponse
   */
  async getQualificationOssInfoWithOptions(request: $_model.GetQualificationOssInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualificationOssInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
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
      action: "GetQualificationOssInfo",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualificationOssInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetQualificationOssInfoResponse({}));
  }

  /**
   * Obtains the OSS resource configuration information for qualification materials. This configuration information will be used for subsequent uploads of qualification files such as authorization letters and enterprise certificates.
   * 
   * @remarks
   * - When you apply for a qualification or signature, if the purpose is for other use or involves a third party, you must provide an [authorization letter](https://help.aliyun.com/document_detail/56741.html).
   * - After you use this API to obtain the OSS resource configuration information, upload the related qualification materials through OSS. For more information, see [Upload files through OSS](https://help.aliyun.com/document_detail/2833114.html).
   * - The names of files to be uploaded cannot contain Chinese characters or special symbols.
   * 
   * @param request - GetQualificationOssInfoRequest
   * @returns GetQualificationOssInfoResponse
   */
  async getQualificationOssInfo(request: $_model.GetQualificationOssInfoRequest): Promise<$_model.GetQualificationOssInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualificationOssInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of a 5G message signature.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Operation description
   * Queries the complete information of a signature by signature name, including Chatbot information, service information, registration results, and listing results.
   * ## Rate limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - GetRCSSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRCSSignatureResponse
   */
  async getRCSSignatureWithOptions(request: $_model.GetRCSSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRCSSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRCSSignature",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRCSSignatureResponse>(await this.callApi(params, req, runtime), new $_model.GetRCSSignatureResponse({}));
  }

  /**
   * Queries the details of a 5G message signature.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * ## Operation description
   * Queries the complete information of a signature by signature name, including Chatbot information, service information, registration results, and listing results.
   * ## Rate limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - GetRCSSignatureRequest
   * @returns GetRCSSignatureResponse
   */
  async getRCSSignature(request: $_model.GetRCSSignatureRequest): Promise<$_model.GetRCSSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRCSSignatureWithOptions(request, runtime);
  }

  /**
   * Retrieves the OSS information for OCR.
   * 
   * @param request - GetSmsOcrOssInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSmsOcrOssInfoResponse
   */
  async getSmsOcrOssInfoWithOptions(request: $_model.GetSmsOcrOssInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSmsOcrOssInfoResponse> {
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

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSmsOcrOssInfo",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSmsOcrOssInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetSmsOcrOssInfoResponse({}));
  }

  /**
   * Retrieves the OSS information for OCR.
   * 
   * @param request - GetSmsOcrOssInfoRequest
   * @returns GetSmsOcrOssInfoResponse
   */
  async getSmsOcrOssInfo(request: $_model.GetSmsOcrOssInfoRequest): Promise<$_model.GetSmsOcrOssInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSmsOcrOssInfoWithOptions(request, runtime);
  }

  /**
   * Queries the review details of a text message signature after the application is submitted.
   * 
   * @remarks
   * - You can query only the information of signatures that are **created for the first time** or **most recently approved**.
   * - For more information about the changes to the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Review duration: In most cases, Alibaba Cloud completes the review within 2 hours after a signature is submitted. Review working hours are 09:00 to 19:00 from Monday to Sunday. The review time is extended for statutory holidays.
   * - If a signature fails the review, the reason for the failure is returned. Refer to [Suggestions for handling text message review failures](https://help.aliyun.com/document_detail/65990.html), call the [UpdateSmsSign](https://help.aliyun.com/document_detail/2807428.html) operation, or modify the unapproved text message signature on the [Signature Management](https://dysms.console.aliyun.com/domestic/text/sign) page.
   * - You can call the [QuerySmsSignList](~~QuerySmsSignList~~) operation to query all signatures under your account, including the signature review status, signature type, and signature name.
   * - The queries per second (QPS) limit for a single user on this operation is 150. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - GetSmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSmsSignResponse
   */
  async getSmsSignWithOptions(request: $_model.GetSmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSmsSignResponse> {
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSmsSignResponse>(await this.callApi(params, req, runtime), new $_model.GetSmsSignResponse({}));
  }

  /**
   * Queries the review details of a text message signature after the application is submitted.
   * 
   * @remarks
   * - You can query only the information of signatures that are **created for the first time** or **most recently approved**.
   * - For more information about the changes to the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Review duration: In most cases, Alibaba Cloud completes the review within 2 hours after a signature is submitted. Review working hours are 09:00 to 19:00 from Monday to Sunday. The review time is extended for statutory holidays.
   * - If a signature fails the review, the reason for the failure is returned. Refer to [Suggestions for handling text message review failures](https://help.aliyun.com/document_detail/65990.html), call the [UpdateSmsSign](https://help.aliyun.com/document_detail/2807428.html) operation, or modify the unapproved text message signature on the [Signature Management](https://dysms.console.aliyun.com/domestic/text/sign) page.
   * - You can call the [QuerySmsSignList](~~QuerySmsSignList~~) operation to query all signatures under your account, including the signature review status, signature type, and signature name.
   * - The queries per second (QPS) limit for a single user on this operation is 150. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - GetSmsSignRequest
   * @returns GetSmsSignResponse
   */
  async getSmsSign(request: $_model.GetSmsSignRequest): Promise<$_model.GetSmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSmsSignWithOptions(request, runtime);
  }

  /**
   * Queries the review details of a message template to check the review status after the template is submitted.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and template operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Review time: In most cases, Alibaba Cloud completes the review within 2 hours after the template is submitted. The review working hours are 09:00 to 19:00 from Monday to Sunday, and the review time is extended for statutory holidays.
   * - If the template fails the review, the reason for the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [UpdateSmsTemplate](~~UpdateSmsTemplate~~) operation, or modify the message template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - This operation queries the review details of a single template by template code. You can call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) operation to query the details of all templates under your current account.
   * 
   * @param request - GetSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSmsTemplateResponse
   */
  async getSmsTemplateWithOptions(request: $_model.GetSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSmsTemplateResponse> {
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

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetSmsTemplateResponse({}));
  }

  /**
   * Queries the review details of a message template to check the review status after the template is submitted.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and template operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Review time: In most cases, Alibaba Cloud completes the review within 2 hours after the template is submitted. The review working hours are 09:00 to 19:00 from Monday to Sunday, and the review time is extended for statutory holidays.
   * - If the template fails the review, the reason for the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [UpdateSmsTemplate](~~UpdateSmsTemplate~~) operation, or modify the message template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - This operation queries the review details of a single template by template code. You can call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) operation to query the details of all templates under your current account.
   * 
   * @param request - GetSmsTemplateRequest
   * @returns GetSmsTemplateResponse
   */
  async getSmsTemplate(request: $_model.GetSmsTemplateRequest): Promise<$_model.GetSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the details of a template list (new operation).
   * 
   * @param tmpReq - GetSmsTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSmsTemplateListResponse
   */
  async getSmsTemplateListWithOptions(tmpReq: $_model.GetSmsTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSmsTemplateListResponse> {
    tmpReq.validate();
    let request = new $_model.GetSmsTemplateListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.usableStateList)) {
      request.usableStateListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.usableStateList, "UsableStateList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.auditStatus)) {
      query["AuditStatus"] = request.auditStatus;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateTag)) {
      query["TemplateTag"] = request.templateTag;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    if (!$dara.isNull(request.usableStateListShrink)) {
      query["UsableStateList"] = request.usableStateListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSmsTemplateList",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSmsTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.GetSmsTemplateListResponse({}));
  }

  /**
   * Queries the details of a template list (new operation).
   * 
   * @param request - GetSmsTemplateListRequest
   * @returns GetSmsTemplateListResponse
   */
  async getSmsTemplateList(request: $_model.GetSmsTemplateListRequest): Promise<$_model.GetSmsTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSmsTemplateListWithOptions(request, runtime);
  }

  /**
   * Tags are markers that you add to templates. Each tag consists of a key-value pair (Key-Value). You can query the template codes bound to a tag key-value pair, or query all tags bound to a specific template.
   * 
   * @remarks
   * You can log on to the Short Message Service (SMS) console and go to the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page to filter SMS templates that are bound to tag key-value pairs, or click **Details** in the Actions column to view the tags that are bound to the current template.
   * ### QPS limit
   * The per-user QPS limit of this operation is 50 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Call this operation properly.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.prodCode)) {
      query["ProdCode"] = request.prodCode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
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
      version: "2017-05-25",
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
   * Tags are markers that you add to templates. Each tag consists of a key-value pair (Key-Value). You can query the template codes bound to a tag key-value pair, or query all tags bound to a specific template.
   * 
   * @remarks
   * You can log on to the Short Message Service (SMS) console and go to the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page to filter SMS templates that are bound to tag key-value pairs, or click **Details** in the Actions column to view the tags that are bound to the current template.
   * ### QPS limit
   * The per-user QPS limit of this operation is 50 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Call this operation properly.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of signature-related API operations. To improve the review efficiency and approval rate of your signatures, use the new [UpdateSmsSign - Update SMS signature](https://help.aliyun.com/document_detail/2807428.html) API operation.
   * - You can only modify signatures that have failed the review. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). After you invoke this API operation to modify a signature, an autocommit is triggered to commit the signature for review, and the signature enters the pending review state.
   * - Signature modifications made by invoking this API operation undergo synchronization to the Short Message Service console. For related operations on signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param request - ModifySmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySmsSignResponse
   */
  async modifySmsSignWithOptions(request: $_model.ModifySmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySmsSignResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.signSource)) {
      query["SignSource"] = request.signSource;
    }

    if (!$dara.isNull(request.signType)) {
      query["SignType"] = request.signType;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.signFileList)) {
      body["SignFileList"] = request.signFileList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySmsSignResponse>(await this.callApi(params, req, runtime), new $_model.ModifySmsSignResponse({}));
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of signature-related API operations. To improve the review efficiency and approval rate of your signatures, use the new [UpdateSmsSign - Update SMS signature](https://help.aliyun.com/document_detail/2807428.html) API operation.
   * - You can only modify signatures that have failed the review. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). After you invoke this API operation to modify a signature, an autocommit is triggered to commit the signature for review, and the signature enters the pending review state.
   * - Signature modifications made by invoking this API operation undergo synchronization to the Short Message Service console. For related operations on signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param request - ModifySmsSignRequest
   * @returns ModifySmsSignResponse
   */
  async modifySmsSign(request: $_model.ModifySmsSignRequest): Promise<$_model.ModifySmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySmsSignWithOptions(request, runtime);
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of telecom carriers, Alibaba Cloud has upgraded the features of template-related API operations. To improve the review efficiency and approval rate of your templates, use the new [UpdateSmsTemplate - Modify SMS templates](https://help.aliyun.com/document_detail/2807432.html) API operation.
   * - You can only modify templates that failed the review. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). After modifying the template by calling this API operation, resubmit it for review.
   * - Template modifications made through API operations are synchronized to the Short Message Service console. For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The QPS limit for a single user is 1,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @deprecated OpenAPI ModifySmsTemplate is deprecated, please use Dysmsapi::2017-05-25::UpdateSmsTemplate instead.
   * 
   * @param request - ModifySmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySmsTemplateResponse
   */
  async modifySmsTemplateWithOptions(request: $_model.ModifySmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySmsTemplateResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateContent)) {
      query["TemplateContent"] = request.templateContent;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ModifySmsTemplateResponse({}));
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of telecom carriers, Alibaba Cloud has upgraded the features of template-related API operations. To improve the review efficiency and approval rate of your templates, use the new [UpdateSmsTemplate - Modify SMS templates](https://help.aliyun.com/document_detail/2807432.html) API operation.
   * - You can only modify templates that failed the review. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). After modifying the template by calling this API operation, resubmit it for review.
   * - Template modifications made through API operations are synchronized to the Short Message Service console. For related operations on templates in the console, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The QPS limit for a single user is 1,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @deprecated OpenAPI ModifySmsTemplate is deprecated, please use Dysmsapi::2017-05-25::UpdateSmsTemplate instead.
   * 
   * @param request - ModifySmsTemplateRequest
   * @returns ModifySmsTemplateResponse
   */
  // Deprecated
  async modifySmsTemplate(request: $_model.ModifySmsTemplateRequest): Promise<$_model.ModifySmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySmsTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the review status of a card message template and returns review information from mobile phone manufacturers.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card message service cannot call this API.
   * - The card message service is currently in an internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * - You can also log on to the console and go to the [China Card Messages](https://dysms.console.aliyun.com/domestic/card) page to view the review status of card message templates on the Template Management tab.
   * ### QPS limit
   * The single-user QPS limit for this API is 300 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this API appropriately.
   * 
   * @param request - QueryCardSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryCardSmsTemplateResponse
   */
  async queryCardSmsTemplateWithOptions(request: $_model.QueryCardSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryCardSmsTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryCardSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryCardSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.QueryCardSmsTemplateResponse({}));
  }

  /**
   * Queries the review status of a card message template and returns review information from mobile phone manufacturers.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card message service cannot call this API.
   * - The card message service is currently in an internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * - You can also log on to the console and go to the [China Card Messages](https://dysms.console.aliyun.com/domestic/card) page to view the review status of card message templates on the Template Management tab.
   * ### QPS limit
   * The single-user QPS limit for this API is 300 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this API appropriately.
   * 
   * @param request - QueryCardSmsTemplateRequest
   * @returns QueryCardSmsTemplateResponse
   */
  async queryCardSmsTemplate(request: $_model.QueryCardSmsTemplateRequest): Promise<$_model.QueryCardSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryCardSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the parsing data of a specified card SMS template. The parsing data includes the number of successful SMS parsing receipts, the number of message exposures, and the number of message clicks.
   * 
   * @remarks
   * ### QPS limit
   * The QPS limit on this operation is 300 calls per second per user. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Call this operation at a reasonable pace.
   * 
   * @param request - QueryCardSmsTemplateReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryCardSmsTemplateReportResponse
   */
  async queryCardSmsTemplateReportWithOptions(request: $_model.QueryCardSmsTemplateReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryCardSmsTemplateReportResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.templateCodes)) {
      query["TemplateCodes"] = request.templateCodes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryCardSmsTemplateReport",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryCardSmsTemplateReportResponse>(await this.callApi(params, req, runtime), new $_model.QueryCardSmsTemplateReportResponse({}));
  }

  /**
   * Queries the parsing data of a specified card SMS template. The parsing data includes the number of successful SMS parsing receipts, the number of message exposures, and the number of message clicks.
   * 
   * @remarks
   * ### QPS limit
   * The QPS limit on this operation is 300 calls per second per user. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Call this operation at a reasonable pace.
   * 
   * @param request - QueryCardSmsTemplateReportRequest
   * @returns QueryCardSmsTemplateReportResponse
   */
  async queryCardSmsTemplateReport(request: $_model.QueryCardSmsTemplateReportRequest): Promise<$_model.QueryCardSmsTemplateReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryCardSmsTemplateReportWithOptions(request, runtime);
  }

  /**
   * Retrieves the name of an approved digital SMS signature.
   * 
   * @remarks
   * Query scope: Only digital SMS signatures applied for under the current Alibaba Cloud account can be queried.
   * 
   * @param request - QueryDigitalSignByNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDigitalSignByNameResponse
   */
  async queryDigitalSignByNameWithOptions(request: $_model.QueryDigitalSignByNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDigitalSignByNameResponse> {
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDigitalSignByName",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDigitalSignByNameResponse>(await this.callApi(params, req, runtime), new $_model.QueryDigitalSignByNameResponse({}));
  }

  /**
   * Retrieves the name of an approved digital SMS signature.
   * 
   * @remarks
   * Query scope: Only digital SMS signatures applied for under the current Alibaba Cloud account can be queried.
   * 
   * @param request - QueryDigitalSignByNameRequest
   * @returns QueryDigitalSignByNameResponse
   */
  async queryDigitalSignByName(request: $_model.QueryDigitalSignByNameRequest): Promise<$_model.QueryDigitalSignByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDigitalSignByNameWithOptions(request, runtime);
  }

  /**
   * 查询验证码签名
   * 
   * @param request - QueryExtCodeSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryExtCodeSignResponse
   */
  async queryExtCodeSignWithOptions(request: $_model.QueryExtCodeSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryExtCodeSignResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.extCode)) {
      query["ExtCode"] = request.extCode;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryExtCodeSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryExtCodeSignResponse>(await this.callApi(params, req, runtime), new $_model.QueryExtCodeSignResponse({}));
  }

  /**
   * 查询验证码签名
   * 
   * @param request - QueryExtCodeSignRequest
   * @returns QueryExtCodeSignResponse
   */
  async queryExtCodeSign(request: $_model.QueryExtCodeSignRequest): Promise<$_model.QueryExtCodeSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryExtCodeSignWithOptions(request, runtime);
  }

  /**
   * Queries whether phone numbers support card SMS.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card SMS service cannot call this API operation.
   * - Card SMS is currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * 
   * @param tmpReq - QueryMobilesCardSupportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMobilesCardSupportResponse
   */
  async queryMobilesCardSupportWithOptions(tmpReq: $_model.QueryMobilesCardSupportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMobilesCardSupportResponse> {
    tmpReq.validate();
    let request = new $_model.QueryMobilesCardSupportShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.mobiles)) {
      request.mobilesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mobiles, "Mobiles", "json");
    }

    let query = { };
    if (!$dara.isNull(request.encryptType)) {
      query["EncryptType"] = request.encryptType;
    }

    if (!$dara.isNull(request.mobilesShrink)) {
      query["Mobiles"] = request.mobilesShrink;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMobilesCardSupport",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMobilesCardSupportResponse>(await this.callApi(params, req, runtime), new $_model.QueryMobilesCardSupportResponse({}));
  }

  /**
   * Queries whether phone numbers support card SMS.
   * 
   * @remarks
   * - Alibaba Cloud accounts that have not activated the card SMS service cannot call this API operation.
   * - Card SMS is currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or [contact Alibaba Cloud pre-sales consulting](https://help.aliyun.com/document_detail/464625.html).
   * 
   * @param request - QueryMobilesCardSupportRequest
   * @returns QueryMobilesCardSupportResponse
   */
  async queryMobilesCardSupport(request: $_model.QueryMobilesCardSupportRequest): Promise<$_model.QueryMobilesCardSupportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMobilesCardSupportWithOptions(request, runtime);
  }

  /**
   * 点击明细查询
   * 
   * @param request - QueryPageSmartShortUrlLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPageSmartShortUrlLogResponse
   */
  async queryPageSmartShortUrlLogWithOptions(request: $_model.QueryPageSmartShortUrlLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPageSmartShortUrlLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.createDateEnd)) {
      query["CreateDateEnd"] = request.createDateEnd;
    }

    if (!$dara.isNull(request.createDateStart)) {
      query["CreateDateStart"] = request.createDateStart;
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

    if (!$dara.isNull(request.phoneNumber)) {
      query["PhoneNumber"] = request.phoneNumber;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.shortUrl)) {
      query["ShortUrl"] = request.shortUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPageSmartShortUrlLog",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPageSmartShortUrlLogResponse>(await this.callApi(params, req, runtime), new $_model.QueryPageSmartShortUrlLogResponse({}));
  }

  /**
   * 点击明细查询
   * 
   * @param request - QueryPageSmartShortUrlLogRequest
   * @returns QueryPageSmartShortUrlLogResponse
   */
  async queryPageSmartShortUrlLog(request: $_model.QueryPageSmartShortUrlLogRequest): Promise<$_model.QueryPageSmartShortUrlLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPageSmartShortUrlLogWithOptions(request, runtime);
  }

  /**
   * Queries the details of a single 5G message asset.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded a 5G message asset by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Operation description
   * - Returns basic asset information, including the file type, file size, download URL, and expiration status. The file size is in kB.
   * - Returns a list of review statuses aggregated by carrier and product type. Review failure information is returned only when the review fails.
   * - The download URLs for asset files and thumbnails include signatures and expiration times. Use them promptly.
   * ### Asset validity period and limits
   * - If an asset is not used for more than one month, it changes to the expired status. Expired assets do not count toward the asset quantity or storage capacity quota.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the invocation fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter validation failed. The specific validation error message is returned in Message.
   * - **ASSET_NOT_FOUND**: The asset does not exist.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - QueryRCSAssetDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSAssetDetailResponse
   */
  async queryRCSAssetDetailWithOptions(request: $_model.QueryRCSAssetDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSAssetDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetCode)) {
      query["AssetCode"] = request.assetCode;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSAssetDetail",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSAssetDetailResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSAssetDetailResponse({}));
  }

  /**
   * Queries the details of a single 5G message asset.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded a 5G message asset by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Operation description
   * - Returns basic asset information, including the file type, file size, download URL, and expiration status. The file size is in kB.
   * - Returns a list of review statuses aggregated by carrier and product type. Review failure information is returned only when the review fails.
   * - The download URLs for asset files and thumbnails include signatures and expiration times. Use them promptly.
   * ### Asset validity period and limits
   * - If an asset is not used for more than one month, it changes to the expired status. Expired assets do not count toward the asset quantity or storage capacity quota.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the invocation fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter validation failed. The specific validation error message is returned in Message.
   * - **ASSET_NOT_FOUND**: The asset does not exist.
   * - **SYSTEM_ERROR**: A system error occurred.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - QueryRCSAssetDetailRequest
   * @returns QueryRCSAssetDetailResponse
   */
  async queryRCSAssetDetail(request: $_model.QueryRCSAssetDetailRequest): Promise<$_model.QueryRCSAssetDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSAssetDetailWithOptions(request, runtime);
  }

  /**
   * Queries the details of 5G message assets in batches.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded 5G message assets by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Operation description
   * - This operation performs a paged query of the asset list by signature with paging. It returns the total number of assets, total size, and the review status of each asset with aggregation by carrier and product type. The file size in the list items is in kB.
   * - You can filter assets by expiration status. If you do not specify ExpireStatus, all assets are returned.
   * - The download URLs for asset files and thumbnails contain signatures and expiration times. Use them promptly.
   * ### Asset validity period and limits
   * - An asset that has not been used for more than one month becomes expired. Expired assets do not count toward the asset quantity or storage capacity quota.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the invoke fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter validation failed. The Message field returns the specific validation error message.
   * - **SYSTEM_ERROR**: A system fault occurred.
   * ### Rate limit
   * The single-user queries per second (QPS) limit for this operation is 50. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - QueryRCSAssetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSAssetListResponse
   */
  async queryRCSAssetListWithOptions(request: $_model.QueryRCSAssetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSAssetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetCode)) {
      query["AssetCode"] = request.assetCode;
    }

    if (!$dara.isNull(request.expireStatus)) {
      query["ExpireStatus"] = request.expireStatus;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSAssetList",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSAssetListResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSAssetListResponse({}));
  }

  /**
   * Queries the details of 5G message assets in batches.
   * 
   * @remarks
   * ### Before you begin
   * You have uploaded 5G message assets by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * ### Operation description
   * - This operation performs a paged query of the asset list by signature with paging. It returns the total number of assets, total size, and the review status of each asset with aggregation by carrier and product type. The file size in the list items is in kB.
   * - You can filter assets by expiration status. If you do not specify ExpireStatus, all assets are returned.
   * - The download URLs for asset files and thumbnails contain signatures and expiration times. Use them promptly.
   * ### Asset validity period and limits
   * - An asset that has not been used for more than one month becomes expired. Expired assets do not count toward the asset quantity or storage capacity quota.
   * - Assets under a single signature are subject to the following limits:
   *   - The total number of assets cannot exceed 100.
   *   - The total size of assets cannot exceed 450 MB.
   * ### Error codes
   * If the invoke fails, Success returns false and Code returns the corresponding error code:
   * - **ILLEGAL_PARAM**: Parameter validation failed. The Message field returns the specific validation error message.
   * - **SYSTEM_ERROR**: A system fault occurred.
   * ### Rate limit
   * The single-user queries per second (QPS) limit for this operation is 50. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - QueryRCSAssetListRequest
   * @returns QueryRCSAssetListResponse
   */
  async queryRCSAssetList(request: $_model.QueryRCSAssetListRequest): Promise<$_model.QueryRCSAssetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSAssetListWithOptions(request, runtime);
  }

  /**
   * Synchronously queries the 5G message compatibility of terminals in batches.
   * 
   * @remarks
   * ## Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation.
   * ## Usage notes
   * - The query results are returned synchronously in the API response.
   * - You can query up to 100 mobile phone numbers at a time. Separate multiple mobile phone numbers with commas (,).
   * - The response includes four lists of mobile phone numbers: supported, not supported, unknown, and invalid.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this API operation is 5. If the limit is exceeded, API calls are throttled. This may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - QueryRCSMobileCapableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSMobileCapableResponse
   */
  async queryRCSMobileCapableWithOptions(request: $_model.QueryRCSMobileCapableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSMobileCapableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.phoneNumbers)) {
      query["PhoneNumbers"] = request.phoneNumbers;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSMobileCapable",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSMobileCapableResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSMobileCapableResponse({}));
  }

  /**
   * Synchronously queries the 5G message compatibility of terminals in batches.
   * 
   * @remarks
   * ## Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation.
   * ## Usage notes
   * - The query results are returned synchronously in the API response.
   * - You can query up to 100 mobile phone numbers at a time. Separate multiple mobile phone numbers with commas (,).
   * - The response includes four lists of mobile phone numbers: supported, not supported, unknown, and invalid.
   * ## QPS limits
   * The queries per second (QPS) limit per user for this API operation is 5. If the limit is exceeded, API calls are throttled. This may affect your business. Call the operation at a reasonable rate.
   * 
   * @param request - QueryRCSMobileCapableRequest
   * @returns QueryRCSMobileCapableResponse
   */
  async queryRCSMobileCapable(request: $_model.QueryRCSMobileCapableRequest): Promise<$_model.QueryRCSMobileCapableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSMobileCapableWithOptions(request, runtime);
  }

  /**
   * Queries the result of the terminal 5G compatibility check task.
   * 
   * @remarks
   * Call the QueryRCSMobileCapableTaskResult operation to query the execution result of an asynchronous task.
   * ### Usage notes
   * - After you create a task by calling the CreateRCSMobileCapableTask operation, use this operation to poll the result.
   * - When Finished is set to true, it indicates that the task is completed, and the result is returned as a Base64-encoded TXT file.
   * - The task takes up to 1 hour to complete.
   * ### QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled. Use the API properly.
   * 
   * @param request - QueryRCSMobileCapableTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSMobileCapableTaskResultResponse
   */
  async queryRCSMobileCapableTaskResultWithOptions(request: $_model.QueryRCSMobileCapableTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSMobileCapableTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSMobileCapableTaskResult",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSMobileCapableTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSMobileCapableTaskResultResponse({}));
  }

  /**
   * Queries the result of the terminal 5G compatibility check task.
   * 
   * @remarks
   * Call the QueryRCSMobileCapableTaskResult operation to query the execution result of an asynchronous task.
   * ### Usage notes
   * - After you create a task by calling the CreateRCSMobileCapableTask operation, use this operation to poll the result.
   * - When Finished is set to true, it indicates that the task is completed, and the result is returned as a Base64-encoded TXT file.
   * - The task takes up to 1 hour to complete.
   * ### QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled. Use the API properly.
   * 
   * @param request - QueryRCSMobileCapableTaskResultRequest
   * @returns QueryRCSMobileCapableTaskResultResponse
   */
  async queryRCSMobileCapableTaskResult(request: $_model.QueryRCSMobileCapableTaskResultRequest): Promise<$_model.QueryRCSMobileCapableTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSMobileCapableTaskResultWithOptions(request, runtime);
  }

  /**
   * Queries the sending details of 5G messages.
   * 
   * @param request - QueryRCSSendRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSSendRecordsResponse
   */
  async queryRCSSendRecordsWithOptions(request: $_model.QueryRCSSendRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSSendRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizId)) {
      query["BizId"] = request.bizId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phoneNumber)) {
      query["PhoneNumber"] = request.phoneNumber;
    }

    if (!$dara.isNull(request.rcsId)) {
      query["RcsId"] = request.rcsId;
    }

    if (!$dara.isNull(request.readStatus)) {
      query["ReadStatus"] = request.readStatus;
    }

    if (!$dara.isNull(request.sendStatus)) {
      query["SendStatus"] = request.sendStatus;
    }

    if (!$dara.isNull(request.sendTimeEnd)) {
      query["SendTimeEnd"] = request.sendTimeEnd;
    }

    if (!$dara.isNull(request.sendTimeStart)) {
      query["SendTimeStart"] = request.sendTimeStart;
    }

    if (!$dara.isNull(request.sendType)) {
      query["SendType"] = request.sendType;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateFormat)) {
      query["TemplateFormat"] = request.templateFormat;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSSendRecords",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSSendRecordsResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSSendRecordsResponse({}));
  }

  /**
   * Queries the sending details of 5G messages.
   * 
   * @param request - QueryRCSSendRecordsRequest
   * @returns QueryRCSSendRecordsResponse
   */
  async queryRCSSendRecords(request: $_model.QueryRCSSendRecordsRequest): Promise<$_model.QueryRCSSendRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSSendRecordsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a 5G message template.
   * 
   * @remarks
   * ### Before you begin
   * A 5G message template has been created by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation.
   * ### Description
   * You can query the complete information of a template by template code, including the template content, variable rules, floating menu, review status, and validity status.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - QueryRCSTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSTemplateResponse
   */
  async queryRCSTemplateWithOptions(request: $_model.QueryRCSTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSTemplateResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSTemplateResponse({}));
  }

  /**
   * Queries the details of a 5G message template.
   * 
   * @remarks
   * ### Before you begin
   * A 5G message template has been created by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation.
   * ### Description
   * You can query the complete information of a template by template code, including the template content, variable rules, floating menu, review status, and validity status.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation as needed.
   * 
   * @param request - QueryRCSTemplateRequest
   * @returns QueryRCSTemplateResponse
   */
  async queryRCSTemplate(request: $_model.QueryRCSTemplateRequest): Promise<$_model.QueryRCSTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the details of upstream 5G messages.
   * 
   * @param request - QueryRCSUpRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRCSUpRecordsResponse
   */
  async queryRCSUpRecordsWithOptions(request: $_model.QueryRCSUpRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRCSUpRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.inReplyToRcsId)) {
      query["InReplyToRcsId"] = request.inReplyToRcsId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phoneNumber)) {
      query["PhoneNumber"] = request.phoneNumber;
    }

    if (!$dara.isNull(request.sendTimeEnd)) {
      query["SendTimeEnd"] = request.sendTimeEnd;
    }

    if (!$dara.isNull(request.sendTimeStart)) {
      query["SendTimeStart"] = request.sendTimeStart;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.upType)) {
      query["UpType"] = request.upType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRCSUpRecords",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRCSUpRecordsResponse>(await this.callApi(params, req, runtime), new $_model.QueryRCSUpRecordsResponse({}));
  }

  /**
   * Queries the details of upstream 5G messages.
   * 
   * @param request - QueryRCSUpRecordsRequest
   * @returns QueryRCSUpRecordsResponse
   */
  async queryRCSUpRecords(request: $_model.QueryRCSUpRecordsRequest): Promise<$_model.QueryRCSUpRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRCSUpRecordsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a 5G message fixed menu for a specified version.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation, and created a fixed menu by calling the [AddRcsSignMenu](~~AddRcsSignMenu~~) operation.
   * ## Usage notes
   * You can only query the most recently submitted version, as well as versions that are partially or fully effective.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user calling this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - QueryRcsSignMenuByVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRcsSignMenuByVersionResponse
   */
  async queryRcsSignMenuByVersionWithOptions(request: $_model.QueryRcsSignMenuByVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRcsSignMenuByVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.rcsMenuVersion)) {
      query["RcsMenuVersion"] = request.rcsMenuVersion;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRcsSignMenuByVersion",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRcsSignMenuByVersionResponse>(await this.callApi(params, req, runtime), new $_model.QueryRcsSignMenuByVersionResponse({}));
  }

  /**
   * Queries the details of a 5G message fixed menu for a specified version.
   * 
   * @remarks
   * ## Before you begin
   * You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation, and created a fixed menu by calling the [AddRcsSignMenu](~~AddRcsSignMenu~~) operation.
   * ## Usage notes
   * You can only query the most recently submitted version, as well as versions that are partially or fully effective.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user calling this operation is 50. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - QueryRcsSignMenuByVersionRequest
   * @returns QueryRcsSignMenuByVersionResponse
   */
  async queryRcsSignMenuByVersion(request: $_model.QueryRcsSignMenuByVersionRequest): Promise<$_model.QueryRcsSignMenuByVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRcsSignMenuByVersionWithOptions(request, runtime);
  }

  /**
   * Queries the SMS sending records and sending status of a single phone number.
   * 
   * @remarks
   * - This operation queries the details of SMS messages sent to a specific phone number on a specified date. You can also specify the sending serial number (BizId) to query a specific sending record for the phone number.
   * - This operation only supports querying the sending details of a single phone number. To view the sending details of SMS messages in batches, call the [QuerySendStatistics](https://help.aliyun.com/document_detail/419276.html) operation to query the statistical details of SMS sending, or log on to the [Sending Record Query](https://dysms.console.aliyun.com/record) page in the console.
   * ### QPS limit
   * The QPS limit for a single user is 5,000 requests per second. If the limit is exceeded, API calls are throttled. Use the API properly.
   * 
   * @param request - QuerySendDetailsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySendDetailsResponse
   */
  async querySendDetailsWithOptions(request: $_model.QuerySendDetailsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySendDetailsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizId)) {
      query["BizId"] = request.bizId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phoneNumber)) {
      query["PhoneNumber"] = request.phoneNumber;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.sendDate)) {
      query["SendDate"] = request.sendDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySendDetails",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySendDetailsResponse>(await this.callApi(params, req, runtime), new $_model.QuerySendDetailsResponse({}));
  }

  /**
   * Queries the SMS sending records and sending status of a single phone number.
   * 
   * @remarks
   * - This operation queries the details of SMS messages sent to a specific phone number on a specified date. You can also specify the sending serial number (BizId) to query a specific sending record for the phone number.
   * - This operation only supports querying the sending details of a single phone number. To view the sending details of SMS messages in batches, call the [QuerySendStatistics](https://help.aliyun.com/document_detail/419276.html) operation to query the statistical details of SMS sending, or log on to the [Sending Record Query](https://dysms.console.aliyun.com/record) page in the console.
   * ### QPS limit
   * The QPS limit for a single user is 5,000 requests per second. If the limit is exceeded, API calls are throttled. Use the API properly.
   * 
   * @param request - QuerySendDetailsRequest
   * @returns QuerySendDetailsResponse
   */
  async querySendDetails(request: $_model.QuerySendDetailsRequest): Promise<$_model.QuerySendDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySendDetailsWithOptions(request, runtime);
  }

  /**
   * Queries the details of SMS sending statistics, including the sending time, the number of successfully sent messages, and the number of received receipts.
   * 
   * @remarks
   * - If the selected time range is long, you can view the records by page. Specify the number of SMS details to display on each page and the page number to view the sending records by page.
   * - You can log on to the [Short Message Service console](https://dysms.console.aliyun.com/dysms.htm#/overview) and choose **Business Statistics** > **Sending Records** to query the sending details.
   * 
   * @param request - QuerySendStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySendStatisticsResponse
   */
  async querySendStatisticsWithOptions(request: $_model.QuerySendStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySendStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.isGlobe)) {
      query["IsGlobe"] = request.isGlobe;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.skuCode)) {
      query["SkuCode"] = request.skuCode;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySendStatistics",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySendStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.QuerySendStatisticsResponse({}));
  }

  /**
   * Queries the details of SMS sending statistics, including the sending time, the number of successfully sent messages, and the number of received receipts.
   * 
   * @remarks
   * - If the selected time range is long, you can view the records by page. Specify the number of SMS details to display on each page and the page number to view the sending records by page.
   * - You can log on to the [Short Message Service console](https://dysms.console.aliyun.com/dysms.htm#/overview) and choose **Business Statistics** > **Sending Records** to query the sending details.
   * 
   * @param request - QuerySendStatisticsRequest
   * @returns QuerySendStatisticsResponse
   */
  async querySendStatistics(request: $_model.QuerySendStatisticsRequest): Promise<$_model.QuerySendStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySendStatisticsWithOptions(request, runtime);
  }

  /**
   * Queries the status of a short URL to determine whether the short URL is available.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not support this operation.
   * ### QPS limit
   * The single-user QPS limit for this operation is 20 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - QueryShortUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryShortUrlResponse
   */
  async queryShortUrlWithOptions(request: $_model.QueryShortUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryShortUrlResponse> {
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

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.shortUrl)) {
      body["ShortUrl"] = request.shortUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryShortUrl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryShortUrlResponse>(await this.callApi(params, req, runtime), new $_model.QueryShortUrlResponse({}));
  }

  /**
   * Queries the status of a short URL to determine whether the short URL is available.
   * 
   * @remarks
   * >Notice: Short Message Service (SMS) does not support this operation.
   * ### QPS limit
   * The single-user QPS limit for this operation is 20 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - QueryShortUrlRequest
   * @returns QueryShortUrlResponse
   */
  async queryShortUrl(request: $_model.QueryShortUrlRequest): Promise<$_model.QueryShortUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryShortUrlWithOptions(request, runtime);
  }

  /**
   * Queries the details of a single SMS qualification.
   * 
   * @remarks
   * - This operation queries the details of a single qualification, including enterprise information, legal representative information, and administrator information.
   * - To query all qualifications under your current account or to query review details, call [Query qualification list](~~QuerySmsQualificationRecord~~).
   * - Due to the real-name registration requirements for SMS signatures, the volume of qualification review tickets is growing rapidly, and the review time may be extended. Please be patient. The review is expected to be completed within 2 business days (review working hours: Monday to Sunday, 09:00 to 19:00, postponed on statutory holidays). In special cases, the review time may be further extended. Please be patient.
   * 
   * @param request - QuerySingleSmsQualificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySingleSmsQualificationResponse
   */
  async querySingleSmsQualificationWithOptions(request: $_model.QuerySingleSmsQualificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySingleSmsQualificationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.orderId)) {
      query["OrderId"] = request.orderId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationGroupId)) {
      query["QualificationGroupId"] = request.qualificationGroupId;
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
      action: "QuerySingleSmsQualification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySingleSmsQualificationResponse>(await this.callApi(params, req, runtime), new $_model.QuerySingleSmsQualificationResponse({}));
  }

  /**
   * Queries the details of a single SMS qualification.
   * 
   * @remarks
   * - This operation queries the details of a single qualification, including enterprise information, legal representative information, and administrator information.
   * - To query all qualifications under your current account or to query review details, call [Query qualification list](~~QuerySmsQualificationRecord~~).
   * - Due to the real-name registration requirements for SMS signatures, the volume of qualification review tickets is growing rapidly, and the review time may be extended. Please be patient. The review is expected to be completed within 2 business days (review working hours: Monday to Sunday, 09:00 to 19:00, postponed on statutory holidays). In special cases, the review time may be further extended. Please be patient.
   * 
   * @param request - QuerySingleSmsQualificationRequest
   * @returns QuerySingleSmsQualificationResponse
   */
  async querySingleSmsQualification(request: $_model.QuerySingleSmsQualificationRequest): Promise<$_model.QuerySingleSmsQualificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySingleSmsQualificationWithOptions(request, runtime);
  }

  /**
   * Queries the details of ICP filings.
   * 
   * @remarks
   * Queries the details of ICP filings based on a list of ICP filing IDs. For example, you can obtain ICP filing IDs by calling signature query operations such as QuerySmsSignList or GetSmsSign, and then use this operation to query the details.
   * 
   * @param tmpReq - QuerySmsAppIcpRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsAppIcpRecordResponse
   */
  async querySmsAppIcpRecordWithOptions(tmpReq: $_model.QuerySmsAppIcpRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsAppIcpRecordResponse> {
    tmpReq.validate();
    let request = new $_model.QuerySmsAppIcpRecordShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.appIcpRecordIdList)) {
      request.appIcpRecordIdListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.appIcpRecordIdList, "AppIcpRecordIdList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appIcpRecordIdListShrink)) {
      query["AppIcpRecordIdList"] = request.appIcpRecordIdListShrink;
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
      action: "QuerySmsAppIcpRecord",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsAppIcpRecordResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsAppIcpRecordResponse({}));
  }

  /**
   * Queries the details of ICP filings.
   * 
   * @remarks
   * Queries the details of ICP filings based on a list of ICP filing IDs. For example, you can obtain ICP filing IDs by calling signature query operations such as QuerySmsSignList or GetSmsSign, and then use this operation to query the details.
   * 
   * @param request - QuerySmsAppIcpRecordRequest
   * @returns QuerySmsAppIcpRecordResponse
   */
  async querySmsAppIcpRecord(request: $_model.QuerySmsAppIcpRecordRequest): Promise<$_model.QuerySmsAppIcpRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsAppIcpRecordWithOptions(request, runtime);
  }

  /**
   * Queries created authorization letters to view the review status and authorized signature scope.
   * 
   * @remarks
   * - Supports full query or conditional query:
   *   - **Full query**: Queries all authorization letters under your current account. No parameters are required. This is the default query mode.
   *   - **Conditional query**: Supports querying by authorization letter ID, signature name, and authorization letter review status. Specify the parameters that you want to use for filtering.
   * - Review time: Due to the real-name registration requirements for SMS signatures, the volume of qualification verification tickets is increasing rapidly, which may extend the review time. The review is expected to be completed within two business days. SMS signatures and templates are expected to be reviewed within 2 hours after submission. If government or enterprise entities are involved, the review is generally completed within two business days. In case of upgraded verification, a large number of review tasks, or non-working hours, the review time may be extended (review working hours: Monday to Sunday, 09:00 to 19:00, postponed on statutory holidays).
   * 
   * @param tmpReq - QuerySmsAuthorizationLetterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsAuthorizationLetterResponse
   */
  async querySmsAuthorizationLetterWithOptions(tmpReq: $_model.QuerySmsAuthorizationLetterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsAuthorizationLetterResponse> {
    tmpReq.validate();
    let request = new $_model.QuerySmsAuthorizationLetterShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.authorizationLetterIdList)) {
      request.authorizationLetterIdListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.authorizationLetterIdList, "AuthorizationLetterIdList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.authorizationLetterIdListShrink)) {
      query["AuthorizationLetterIdList"] = request.authorizationLetterIdListShrink;
    }

    if (!$dara.isNull(request.organizationCode)) {
      query["OrganizationCode"] = request.organizationCode;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsAuthorizationLetter",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsAuthorizationLetterResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsAuthorizationLetterResponse({}));
  }

  /**
   * Queries created authorization letters to view the review status and authorized signature scope.
   * 
   * @remarks
   * - Supports full query or conditional query:
   *   - **Full query**: Queries all authorization letters under your current account. No parameters are required. This is the default query mode.
   *   - **Conditional query**: Supports querying by authorization letter ID, signature name, and authorization letter review status. Specify the parameters that you want to use for filtering.
   * - Review time: Due to the real-name registration requirements for SMS signatures, the volume of qualification verification tickets is increasing rapidly, which may extend the review time. The review is expected to be completed within two business days. SMS signatures and templates are expected to be reviewed within 2 hours after submission. If government or enterprise entities are involved, the review is generally completed within two business days. In case of upgraded verification, a large number of review tasks, or non-working hours, the review time may be extended (review working hours: Monday to Sunday, 09:00 to 19:00, postponed on statutory holidays).
   * 
   * @param request - QuerySmsAuthorizationLetterRequest
   * @returns QuerySmsAuthorizationLetterResponse
   */
  async querySmsAuthorizationLetter(request: $_model.QuerySmsAuthorizationLetterRequest): Promise<$_model.QuerySmsAuthorizationLetterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsAuthorizationLetterWithOptions(request, runtime);
  }

  /**
   * Queries the list of SMS qualifications and their qualification verification details, and supports conditional filtered queries.
   * 
   * @remarks
   * - Supports full or conditional queries:
   *   - **Full query**: Queries all SMS qualifications under your current account. No parameters are required. This is the default query mode.
   *   - **Conditional query**: Queries SMS qualifications based on the qualification name, enterprise name, legal representative name, review status, review ticket ID, or qualification purpose. Specify the parameters you want to filter by.
   * - This operation is used to query qualifications and their review information. To query the specific information of a single qualification, such as enterprise information, legal representative information, and administrator information, call the [Query the details of a single SMS qualification](~~QuerySingleSmsQualification~~) operation.
   * - Due to the real-name registration requirements for SMS signatures, the number of qualification verification tickets is growing rapidly, and the qualification verification time may be extended. Please wait patiently. The qualification verification is expected to be completed within 2 business days (qualification verification business hours: Monday to Sunday, 09:00 to 19:00, extended on statutory holidays). In special cases, the qualification verification time may be further extended. Please wait patiently.
   * - If a qualification fails the qualification verification, the qualification verification remark `AuditRemark` returns the reason for the failure. Refer to [Suggestions for handling qualification verification failures](~~2384377#a96cc318b94x1~~), call the [Update an SMS qualification](~~UpdateSmsQualification~~) operation, or modify the qualification information on the [Qualification Management](https://dysms.console.aliyun.com/domestic/text/qualification) page in the console, and then resubmit the qualification for verification.
   * 
   * @param request - QuerySmsQualificationRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsQualificationRecordResponse
   */
  async querySmsQualificationRecordWithOptions(request: $_model.QuerySmsQualificationRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsQualificationRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.companyName)) {
      query["CompanyName"] = request.companyName;
    }

    if (!$dara.isNull(request.legalPersonName)) {
      query["LegalPersonName"] = request.legalPersonName;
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

    if (!$dara.isNull(request.qualificationGroupName)) {
      query["QualificationGroupName"] = request.qualificationGroupName;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.useBySelf)) {
      query["UseBySelf"] = request.useBySelf;
    }

    if (!$dara.isNull(request.workOrderId)) {
      query["WorkOrderId"] = request.workOrderId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsQualificationRecord",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsQualificationRecordResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsQualificationRecordResponse({}));
  }

  /**
   * Queries the list of SMS qualifications and their qualification verification details, and supports conditional filtered queries.
   * 
   * @remarks
   * - Supports full or conditional queries:
   *   - **Full query**: Queries all SMS qualifications under your current account. No parameters are required. This is the default query mode.
   *   - **Conditional query**: Queries SMS qualifications based on the qualification name, enterprise name, legal representative name, review status, review ticket ID, or qualification purpose. Specify the parameters you want to filter by.
   * - This operation is used to query qualifications and their review information. To query the specific information of a single qualification, such as enterprise information, legal representative information, and administrator information, call the [Query the details of a single SMS qualification](~~QuerySingleSmsQualification~~) operation.
   * - Due to the real-name registration requirements for SMS signatures, the number of qualification verification tickets is growing rapidly, and the qualification verification time may be extended. Please wait patiently. The qualification verification is expected to be completed within 2 business days (qualification verification business hours: Monday to Sunday, 09:00 to 19:00, extended on statutory holidays). In special cases, the qualification verification time may be further extended. Please wait patiently.
   * - If a qualification fails the qualification verification, the qualification verification remark `AuditRemark` returns the reason for the failure. Refer to [Suggestions for handling qualification verification failures](~~2384377#a96cc318b94x1~~), call the [Update an SMS qualification](~~UpdateSmsQualification~~) operation, or modify the qualification information on the [Qualification Management](https://dysms.console.aliyun.com/domestic/text/qualification) page in the console, and then resubmit the qualification for verification.
   * 
   * @param request - QuerySmsQualificationRecordRequest
   * @returns QuerySmsQualificationRecordResponse
   */
  async querySmsQualificationRecord(request: $_model.QuerySmsQualificationRecordRequest): Promise<$_model.QuerySmsQualificationRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsQualificationRecordWithOptions(request, runtime);
  }

  /**
   * Queries the review status of a signature.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of signature-related API operations. Use the new [GetSmsSign - Query signature details](https://help.aliyun.com/document_detail/2807429.html) operation. The response parameters of the new operation return more signature details than the original operation.
   * - Review time: Generally, Alibaba Cloud completes the review within 2 hours after a signature is submitted. The review working hours are from 09:00 to 19:00 (UTC+8) Monday to Sunday, excluding public holidays. Submit your application before 18:00.
   * - If a signature fails the review, the reason for the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [ModifySmsTemplate](https://help.aliyun.com/document_detail/419287.html) operation, or modify the SMS signature on the [Signature Management](https://dysms.console.aliyun.com/domestic/text) page.
   * - This operation queries the review details of a single signature by signature name. You can call the [QuerySmsSignList](https://help.aliyun.com/document_detail/419288.html) operation to query the details of all signatures under your current account.
   * 
   * @param request - QuerySmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsSignResponse
   */
  async querySmsSignWithOptions(request: $_model.QuerySmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsSignResponse> {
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsSignResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsSignResponse({}));
  }

  /**
   * Queries the review status of a signature.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of signature-related API operations. Use the new [GetSmsSign - Query signature details](https://help.aliyun.com/document_detail/2807429.html) operation. The response parameters of the new operation return more signature details than the original operation.
   * - Review time: Generally, Alibaba Cloud completes the review within 2 hours after a signature is submitted. The review working hours are from 09:00 to 19:00 (UTC+8) Monday to Sunday, excluding public holidays. Submit your application before 18:00.
   * - If a signature fails the review, the reason for the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [ModifySmsTemplate](https://help.aliyun.com/document_detail/419287.html) operation, or modify the SMS signature on the [Signature Management](https://dysms.console.aliyun.com/domestic/text) page.
   * - This operation queries the review details of a single signature by signature name. You can call the [QuerySmsSignList](https://help.aliyun.com/document_detail/419288.html) operation to query the details of all signatures under your current account.
   * 
   * @param request - QuerySmsSignRequest
   * @returns QuerySmsSignResponse
   */
  async querySmsSign(request: $_model.QuerySmsSignRequest): Promise<$_model.QuerySmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsSignWithOptions(request, runtime);
  }

  /**
   * Queries all signatures under your account, allowing you to view signature details, including the signature approval status, signature type, and signature name.
   * 
   * @remarks
   * This operation queries the signature details that were **initially created** or **most recently approved** under your current account. To query additional information such as common scenarios content or file materials uploaded during the application, invoke the [GetSmsSign](~~GetSmsSign~~) operation to query the approval details of a single signature by signature name.
   * 
   * @param request - QuerySmsSignListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsSignListResponse
   */
  async querySmsSignListWithOptions(request: $_model.QuerySmsSignListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsSignListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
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
      action: "QuerySmsSignList",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsSignListResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsSignListResponse({}));
  }

  /**
   * Queries all signatures under your account, allowing you to view signature details, including the signature approval status, signature type, and signature name.
   * 
   * @remarks
   * This operation queries the signature details that were **initially created** or **most recently approved** under your current account. To query additional information such as common scenarios content or file materials uploaded during the application, invoke the [GetSmsSign](~~GetSmsSign~~) operation to query the approval details of a single signature by signature name.
   * 
   * @param request - QuerySmsSignListRequest
   * @returns QuerySmsSignListResponse
   */
  async querySmsSignList(request: $_model.QuerySmsSignListRequest): Promise<$_model.QuerySmsSignListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsSignListWithOptions(request, runtime);
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of template-related API operations. Use the new [GetSmsTemplate - Query template review details](https://help.aliyun.com/document_detail/2807433.html) API operation. The new API operation returns more template details in the response parameters than the original API operation.
   * - Review time: In most cases, Alibaba Cloud completes the review within 2 hours after a template is submitted. The review working hours are from 09:00 to 19:00 from Monday to Sunday, and the time is extended for statutory holidays. Submit your application before 18:00.
   * - If a template fails the review, the cause of the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [ModifySmsTemplate](https://help.aliyun.com/document_detail/419287.html) API operation, or modify the SMS template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - The QuerySmsTemplate API operation queries the review details of a single template by template code. The [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) API operation queries the details of all templates under your current account.
   * 
   * @deprecated OpenAPI QuerySmsTemplate is deprecated, please use Dysmsapi::2017-05-25::GetSmsTemplate instead.
   * 
   * @param request - QuerySmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsTemplateResponse
   */
  async querySmsTemplateWithOptions(request: $_model.QuerySmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsTemplateResponse> {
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

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsTemplateResponse({}));
  }

  /**
   * This API operation is offline.
   * 
   * @remarks
   * - In accordance with the regulations of the Ministry of Industry and Information Technology (MIIT) and the [relevant requirements](https://help.aliyun.com/document_detail/2806975.html) of carriers, Alibaba Cloud has upgraded the features of template-related API operations. Use the new [GetSmsTemplate - Query template review details](https://help.aliyun.com/document_detail/2807433.html) API operation. The new API operation returns more template details in the response parameters than the original API operation.
   * - Review time: In most cases, Alibaba Cloud completes the review within 2 hours after a template is submitted. The review working hours are from 09:00 to 19:00 from Monday to Sunday, and the time is extended for statutory holidays. Submit your application before 18:00.
   * - If a template fails the review, the cause of the failure is returned. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), call the [ModifySmsTemplate](https://help.aliyun.com/document_detail/419287.html) API operation, or modify the SMS template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - The QuerySmsTemplate API operation queries the review details of a single template by template code. The [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) API operation queries the details of all templates under your current account.
   * 
   * @deprecated OpenAPI QuerySmsTemplate is deprecated, please use Dysmsapi::2017-05-25::GetSmsTemplate instead.
   * 
   * @param request - QuerySmsTemplateRequest
   * @returns QuerySmsTemplateResponse
   */
  // Deprecated
  async querySmsTemplate(request: $_model.QuerySmsTemplateRequest): Promise<$_model.QuerySmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsTemplateWithOptions(request, runtime);
  }

  /**
   * Queries all templates under your account to facilitate viewing template details, including the review status, templatetype, and template content.
   * 
   * @remarks
   * - This operation queries the details of all templates under your current account. If you need to query more information such as the template variable content and the file materials uploaded during the application, you can call the [GetSmsTemplate](~~GetSmsTemplate~~) operation to query the review details of a single template by template code.
   * - You can also log on to the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page in the Short Message Service console to view the details of all templates under your current account.
   * 
   * @param request - QuerySmsTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsTemplateListResponse
   */
  async querySmsTemplateListWithOptions(request: $_model.QuerySmsTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsTemplateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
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

    if (!$dara.isNull(request.skuCode)) {
      query["SkuCode"] = request.skuCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsTemplateList",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsTemplateListResponse({}));
  }

  /**
   * Queries all templates under your account to facilitate viewing template details, including the review status, templatetype, and template content.
   * 
   * @remarks
   * - This operation queries the details of all templates under your current account. If you need to query more information such as the template variable content and the file materials uploaded during the application, you can call the [GetSmsTemplate](~~GetSmsTemplate~~) operation to query the review details of a single template by template code.
   * - You can also log on to the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page in the Short Message Service console to view the details of all templates under your current account.
   * 
   * @param request - QuerySmsTemplateListRequest
   * @returns QuerySmsTemplateListResponse
   */
  async querySmsTemplateList(request: $_model.QuerySmsTemplateListRequest): Promise<$_model.QuerySmsTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsTemplateListWithOptions(request, runtime);
  }

  /**
   * Queries the details of trademark entities.
   * 
   * @remarks
   * Pass in a list of trademark IDs to retrieve trademark details.
   * If you call a signature query operation (QuerySmsSignList/GetSmsSign), the response returns trademark IDs. You can then use this operation to query the details.
   * 
   * @param tmpReq - QuerySmsTrademarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmsTrademarkResponse
   */
  async querySmsTrademarkWithOptions(tmpReq: $_model.QuerySmsTrademarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmsTrademarkResponse> {
    tmpReq.validate();
    let request = new $_model.QuerySmsTrademarkShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.trademarkIdList)) {
      request.trademarkIdListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.trademarkIdList, "TrademarkIdList", "json");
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

    if (!$dara.isNull(request.trademarkIdListShrink)) {
      query["TrademarkIdList"] = request.trademarkIdListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmsTrademark",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmsTrademarkResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmsTrademarkResponse({}));
  }

  /**
   * Queries the details of trademark entities.
   * 
   * @remarks
   * Pass in a list of trademark IDs to retrieve trademark details.
   * If you call a signature query operation (QuerySmsSignList/GetSmsSign), the response returns trademark IDs. You can then use this operation to query the details.
   * 
   * @param request - QuerySmsTrademarkRequest
   * @returns QuerySmsTrademarkResponse
   */
  async querySmsTrademark(request: $_model.QuerySmsTrademarkRequest): Promise<$_model.QuerySmsTrademarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmsTrademarkWithOptions(request, runtime);
  }

  /**
   * Obtains an SMS verification code for verifying the administrator phone number when applying for SMS qualifications.
   * 
   * @remarks
   * - After receiving the phone verification code, pass it to the `CertifyCode` parameter of the [Apply for SMS qualifications](~~SubmitSmsQualification~~) or [Update SMS qualifications](~~UpdateSmsQualification~~) operation.
   * - You can call the [ValidPhoneCode](~~ValidPhoneCode~~) operation to check whether the SMS verification code is correct.
   * - This operation has [rate limits](~~44335#section-0wh-xn6-0t7~~) for obtaining SMS verification codes. Do not call this operation frequently. A maximum of 1 message per minute, 5 messages per hour, and 10 messages per day can be sent to the same phone number.
   * 
   * @param request - RequiredPhoneCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RequiredPhoneCodeResponse
   */
  async requiredPhoneCodeWithOptions(request: $_model.RequiredPhoneCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RequiredPhoneCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.phoneNo)) {
      query["PhoneNo"] = request.phoneNo;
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
      action: "RequiredPhoneCode",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RequiredPhoneCodeResponse>(await this.callApi(params, req, runtime), new $_model.RequiredPhoneCodeResponse({}));
  }

  /**
   * Obtains an SMS verification code for verifying the administrator phone number when applying for SMS qualifications.
   * 
   * @remarks
   * - After receiving the phone verification code, pass it to the `CertifyCode` parameter of the [Apply for SMS qualifications](~~SubmitSmsQualification~~) or [Update SMS qualifications](~~UpdateSmsQualification~~) operation.
   * - You can call the [ValidPhoneCode](~~ValidPhoneCode~~) operation to check whether the SMS verification code is correct.
   * - This operation has [rate limits](~~44335#section-0wh-xn6-0t7~~) for obtaining SMS verification codes. Do not call this operation frequently. A maximum of 1 message per minute, 5 messages per hour, and 10 messages per day can be sent to the same phone number.
   * 
   * @param request - RequiredPhoneCodeRequest
   * @returns RequiredPhoneCodeResponse
   */
  async requiredPhoneCode(request: $_model.RequiredPhoneCodeRequest): Promise<$_model.RequiredPhoneCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.requiredPhoneCodeWithOptions(request, runtime);
  }

  /**
   * Sends card messages to multiple recipients in a batch.
   * 
   * @remarks
   * - Sending card messages is a billable operation. You are not charged if the card message fails to be sent or rendered. For more information, see [Multimedia message pricing](https://help.aliyun.com/document_detail/437951.html).
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213219fcSn2Ykj#section-81n-72q-ybm).
   * - Set the timeout period for card messages to 3 seconds or more. If a timeout failure occurs, check the receipt status before deciding whether to retry. Do not enable the SDK retry logic when calling this operation. Otherwise, the message may be sent multiple times. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - Domestic messages, international messages, and multimedia messages do not support idempotence. Implement idempotence control to prevent duplicate operations caused by multiple retries.
   * - Before sending card messages, add a card message template and ensure it passes the review. This operation verifies whether the phone number supports card messages. If the phone number does not support card messages, you can configure fallback to digital messages or text messages to improve the delivery rate.
   * - When sending card messages in a batch, each phone number can use a different signature and a different fallback. You can send card messages to up to 100 phone numbers in a single request.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - SendBatchCardSmsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendBatchCardSmsResponse
   */
  async sendBatchCardSmsWithOptions(request: $_model.SendBatchCardSmsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendBatchCardSmsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cardTemplateCode)) {
      query["CardTemplateCode"] = request.cardTemplateCode;
    }

    if (!$dara.isNull(request.cardTemplateParamJson)) {
      query["CardTemplateParamJson"] = request.cardTemplateParamJson;
    }

    if (!$dara.isNull(request.digitalTemplateCode)) {
      query["DigitalTemplateCode"] = request.digitalTemplateCode;
    }

    if (!$dara.isNull(request.digitalTemplateParamJson)) {
      query["DigitalTemplateParamJson"] = request.digitalTemplateParamJson;
    }

    if (!$dara.isNull(request.fallbackType)) {
      query["FallbackType"] = request.fallbackType;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.phoneNumberJson)) {
      query["PhoneNumberJson"] = request.phoneNumberJson;
    }

    if (!$dara.isNull(request.signNameJson)) {
      query["SignNameJson"] = request.signNameJson;
    }

    if (!$dara.isNull(request.smsTemplateCode)) {
      query["SmsTemplateCode"] = request.smsTemplateCode;
    }

    if (!$dara.isNull(request.smsTemplateParamJson)) {
      query["SmsTemplateParamJson"] = request.smsTemplateParamJson;
    }

    if (!$dara.isNull(request.smsUpExtendCodeJson)) {
      query["SmsUpExtendCodeJson"] = request.smsUpExtendCodeJson;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParamJson)) {
      query["TemplateParamJson"] = request.templateParamJson;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendBatchCardSms",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendBatchCardSmsResponse>(await this.callApi(params, req, runtime), new $_model.SendBatchCardSmsResponse({}));
  }

  /**
   * Sends card messages to multiple recipients in a batch.
   * 
   * @remarks
   * - Sending card messages is a billable operation. You are not charged if the card message fails to be sent or rendered. For more information, see [Multimedia message pricing](https://help.aliyun.com/document_detail/437951.html).
   * - Card messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213219fcSn2Ykj#section-81n-72q-ybm).
   * - Set the timeout period for card messages to 3 seconds or more. If a timeout failure occurs, check the receipt status before deciding whether to retry. Do not enable the SDK retry logic when calling this operation. Otherwise, the message may be sent multiple times. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - Domestic messages, international messages, and multimedia messages do not support idempotence. Implement idempotence control to prevent duplicate operations caused by multiple retries.
   * - Before sending card messages, add a card message template and ensure it passes the review. This operation verifies whether the phone number supports card messages. If the phone number does not support card messages, you can configure fallback to digital messages or text messages to improve the delivery rate.
   * - When sending card messages in a batch, each phone number can use a different signature and a different fallback. You can send card messages to up to 100 phone numbers in a single request.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - SendBatchCardSmsRequest
   * @returns SendBatchCardSmsResponse
   */
  async sendBatchCardSms(request: $_model.SendBatchCardSmsRequest): Promise<$_model.SendBatchCardSmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendBatchCardSmsWithOptions(request, runtime);
  }

  /**
   * This operation sends messages to different phone numbers using a single template, with different signatures and template variables for each recipient.
   * 
   * @remarks
   * ### Basic information
   * - You can send messages to a maximum of 100 phone numbers in a single call.
   * - The global [endpoint](https://help.aliyun.com/document_detail/419270.html) is `dysmsapi.aliyuncs.com`. For a list of region-specific endpoints, see [Endpoints](https://help.aliyun.com/document_detail/419270.html).
   * ### API calls
   * - We recommend calling this operation using an SDK. For more information, see [Make your first API call](https://help.aliyun.com/document_detail/2841024.html).
   * - To send messages from the console, see [Send group messages](https://help.aliyun.com/document_detail/108266.html).
   * - To build your own API requests, see [V3 request body and signature mechanism](https://help.aliyun.com/document_detail/2593177.html).
   * ### Usage notes
   * - For domestic SMS, we recommend setting the timeout period to 1 second or longer. If a timeout occurs, check the delivery receipt status before you retry the request. For more information about timeout and retry settings, see [timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - This operation does not support idempotence for domestic SMS, international SMS, or Multimedia Messaging Service (MMS) messages. You must implement your own idempotence controls to prevent duplicate operations caused by multiple retries.
   * - This is a billable operation. For domestic SMS, you are charged based on the delivery receipt status from the carrier. You are not charged for messages that are successfully submitted but fail carrier delivery. For more information, see [Billing overview](https://help.aliyun.com/document_detail/44340.html).
   *   >Warning: 
   *   Batch message delivery may be delayed due to system capacity limits. For time-sensitive messages, such as verification codes or alert notifications, use the SendSms operation to send messages individually.
   *   
   * ### QPS limit
   * The Queries Per Second (QPS) limit for a single user is 5,000. Calls that exceed this limit are throttled. Plan your usage accordingly.
   * 
   * @param request - SendBatchSmsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendBatchSmsResponse
   */
  async sendBatchSmsWithOptions(request: $_model.SendBatchSmsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendBatchSmsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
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

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.phoneNumberJson)) {
      body["PhoneNumberJson"] = request.phoneNumberJson;
    }

    if (!$dara.isNull(request.signNameJson)) {
      body["SignNameJson"] = request.signNameJson;
    }

    if (!$dara.isNull(request.smsUpExtendCodeJson)) {
      body["SmsUpExtendCodeJson"] = request.smsUpExtendCodeJson;
    }

    if (!$dara.isNull(request.templateParamJson)) {
      body["TemplateParamJson"] = request.templateParamJson;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendBatchSms",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendBatchSmsResponse>(await this.callApi(params, req, runtime), new $_model.SendBatchSmsResponse({}));
  }

  /**
   * This operation sends messages to different phone numbers using a single template, with different signatures and template variables for each recipient.
   * 
   * @remarks
   * ### Basic information
   * - You can send messages to a maximum of 100 phone numbers in a single call.
   * - The global [endpoint](https://help.aliyun.com/document_detail/419270.html) is `dysmsapi.aliyuncs.com`. For a list of region-specific endpoints, see [Endpoints](https://help.aliyun.com/document_detail/419270.html).
   * ### API calls
   * - We recommend calling this operation using an SDK. For more information, see [Make your first API call](https://help.aliyun.com/document_detail/2841024.html).
   * - To send messages from the console, see [Send group messages](https://help.aliyun.com/document_detail/108266.html).
   * - To build your own API requests, see [V3 request body and signature mechanism](https://help.aliyun.com/document_detail/2593177.html).
   * ### Usage notes
   * - For domestic SMS, we recommend setting the timeout period to 1 second or longer. If a timeout occurs, check the delivery receipt status before you retry the request. For more information about timeout and retry settings, see [timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - This operation does not support idempotence for domestic SMS, international SMS, or Multimedia Messaging Service (MMS) messages. You must implement your own idempotence controls to prevent duplicate operations caused by multiple retries.
   * - This is a billable operation. For domestic SMS, you are charged based on the delivery receipt status from the carrier. You are not charged for messages that are successfully submitted but fail carrier delivery. For more information, see [Billing overview](https://help.aliyun.com/document_detail/44340.html).
   *   >Warning: 
   *   Batch message delivery may be delayed due to system capacity limits. For time-sensitive messages, such as verification codes or alert notifications, use the SendSms operation to send messages individually.
   *   
   * ### QPS limit
   * The Queries Per Second (QPS) limit for a single user is 5,000. Calls that exceed this limit are throttled. Plan your usage accordingly.
   * 
   * @param request - SendBatchSmsRequest
   * @returns SendBatchSmsResponse
   */
  async sendBatchSms(request: $_model.SendBatchSmsRequest): Promise<$_model.SendBatchSmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendBatchSmsWithOptions(request, runtime);
  }

  /**
   * Sends a card short message.
   * 
   * @remarks
   * - Sending card short messages is a billable operation. You are not charged if the card short message fails to be sent or rendered. For more information, see [Multimedia message pricing](https://help.aliyun.com/document_detail/437951.html).
   * - Card short messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213219fcSn2Ykj#section-81n-72q-ybm).
   * - Set the timeout period for card short messages to 3 seconds or more. If a timeout failure occurs, check the receipt status before deciding whether to retry. Do not enable the SDK retry logic when calling this operation. Otherwise, the message may be sent multiple times. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - Domestic messages, international messages, and multimedia messages do not support idempotence. Implement idempotence control to prevent duplicate operations caused by multiple retries.
   * - Before sending a card short message, add a card short message template and ensure that the template passes the review. This operation verifies whether the phone number supports card short messages. If the phone number does not support card short messages, you can specify whether to fall back to a digital short message or a text short message to improve the delivery rate.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - SendCardSmsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendCardSmsResponse
   */
  async sendCardSmsWithOptions(request: $_model.SendCardSmsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendCardSmsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cardObjects)) {
      query["CardObjects"] = request.cardObjects;
    }

    if (!$dara.isNull(request.cardTemplateCode)) {
      query["CardTemplateCode"] = request.cardTemplateCode;
    }

    if (!$dara.isNull(request.digitalTemplateCode)) {
      query["DigitalTemplateCode"] = request.digitalTemplateCode;
    }

    if (!$dara.isNull(request.digitalTemplateParam)) {
      query["DigitalTemplateParam"] = request.digitalTemplateParam;
    }

    if (!$dara.isNull(request.fallbackType)) {
      query["FallbackType"] = request.fallbackType;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.smsTemplateCode)) {
      query["SmsTemplateCode"] = request.smsTemplateCode;
    }

    if (!$dara.isNull(request.smsTemplateParam)) {
      query["SmsTemplateParam"] = request.smsTemplateParam;
    }

    if (!$dara.isNull(request.smsUpExtendCode)) {
      query["SmsUpExtendCode"] = request.smsUpExtendCode;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParam)) {
      query["TemplateParam"] = request.templateParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendCardSms",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendCardSmsResponse>(await this.callApi(params, req, runtime), new $_model.SendCardSmsResponse({}));
  }

  /**
   * Sends a card short message.
   * 
   * @remarks
   * - Sending card short messages is a billable operation. You are not charged if the card short message fails to be sent or rendered. For more information, see [Multimedia message pricing](https://help.aliyun.com/document_detail/437951.html).
   * - Card short messages are currently in the internal invitation phase. Contact your Alibaba Cloud account manager to apply for activation or contact [Alibaba Cloud pre-sales consultation](https://help.aliyun.com/document_detail/464625.html?spm=a2c4g.11186623.0.0.213219fcSn2Ykj#section-81n-72q-ybm).
   * - Set the timeout period for card short messages to 3 seconds or more. If a timeout failure occurs, check the receipt status before deciding whether to retry. Do not enable the SDK retry logic when calling this operation. Otherwise, the message may be sent multiple times. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - Domestic messages, international messages, and multimedia messages do not support idempotence. Implement idempotence control to prevent duplicate operations caused by multiple retries.
   * - Before sending a card short message, add a card short message template and ensure that the template passes the review. This operation verifies whether the phone number supports card short messages. If the phone number does not support card short messages, you can specify whether to fall back to a digital short message or a text short message to improve the delivery rate.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - SendCardSmsRequest
   * @returns SendCardSmsResponse
   */
  async sendCardSms(request: $_model.SendCardSmsRequest): Promise<$_model.SendCardSmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendCardSmsWithOptions(request, runtime);
  }

  /**
   * 发送物流短信
   * 
   * @param request - SendLogisticsSmsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendLogisticsSmsResponse
   */
  async sendLogisticsSmsWithOptions(request: $_model.SendLogisticsSmsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendLogisticsSmsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressCompanyCode)) {
      query["ExpressCompanyCode"] = request.expressCompanyCode;
    }

    if (!$dara.isNull(request.mailNo)) {
      query["MailNo"] = request.mailNo;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.platformCompanyCode)) {
      query["PlatformCompanyCode"] = request.platformCompanyCode;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParam)) {
      query["TemplateParam"] = request.templateParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendLogisticsSms",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendLogisticsSmsResponse>(await this.callApi(params, req, runtime), new $_model.SendLogisticsSmsResponse({}));
  }

  /**
   * 发送物流短信
   * 
   * @param request - SendLogisticsSmsRequest
   * @returns SendLogisticsSmsResponse
   */
  async sendLogisticsSms(request: $_model.SendLogisticsSmsRequest): Promise<$_model.SendLogisticsSmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendLogisticsSmsWithOptions(request, runtime);
  }

  /**
   * Sends an initial outbound 5G message.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation, and the template has been approved.
   * ### Usage notes
   * - Supports sending 5G message templates such as plain text and rich media cards.
   * - Initial outbound messages do not need to be associated with an inbound message ID.
   * - If the terminal does not support 5G messages, the message automatically falls back to a text message.
   * - Delivery results are pushed through receipt messages, which carry the BizId and OutId.
   * ### Supported scope
   * - Supported carriers: China Mobile, China Unicom, and China Telecom.
   * - Supported terminals: Requires support from the terminal operating system or SMS app, and the corresponding switches must be enabled. Supported terminal operating systems and SMS apps include:
   *   - iPhone 11 and later, with iOS 18.1 and later.
   *   - Huawei HarmonyOS 2.0, or EMUI 9.0 to 11.0, with Messages app version 11.1.0.551 and later.
   *   - Xiaomi 2 to 15, with SMS app version 12.3.2.7.
   *   - Honor Magic OS or Magic UI 4.0 and later, with Smart SMS plugin 8.0.1.300 and later.
   *   - vivo Android 7.0 and later, FuntouchOS or OriginOS, with Quick App framework version 1.09.40900 and later, and SMS app 6.0.0 and later.
   *   - OPPO ColorOS 11 and later, or ColorOS 7.0 and later with Android 10 to 11, Quick App 5.7 and later, and SMS app 5.17 and later.
   *   - Samsung OneUI 4.1 and later, with SMS app 13.2.20.13.
   * - Mobile terminals must also enable switches for 5G, RCS messaging, smart SMS recognition, rich text SMS, smart information services, and information card display based on the device model.
   * ### QPS limits
   * - The QPS limit for a single user calling this operation is 1,000 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * - The maximum message sending rate is 300 messages per second. Messages that exceed the maximum sending rate are queued and sent one by one.
   * 
   * @param request - SendRCSRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendRCSResponse
   */
  async sendRCSWithOptions(request: $_model.SendRCSRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendRCSResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fallbackStrategy)) {
      query["FallbackStrategy"] = request.fallbackStrategy;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.phoneNumbers)) {
      query["PhoneNumbers"] = request.phoneNumbers;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParam)) {
      query["TemplateParam"] = request.templateParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendRCS",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendRCSResponse>(await this.callApi(params, req, runtime), new $_model.SendRCSResponse({}));
  }

  /**
   * Sends an initial outbound 5G message.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation, and the template has been approved.
   * ### Usage notes
   * - Supports sending 5G message templates such as plain text and rich media cards.
   * - Initial outbound messages do not need to be associated with an inbound message ID.
   * - If the terminal does not support 5G messages, the message automatically falls back to a text message.
   * - Delivery results are pushed through receipt messages, which carry the BizId and OutId.
   * ### Supported scope
   * - Supported carriers: China Mobile, China Unicom, and China Telecom.
   * - Supported terminals: Requires support from the terminal operating system or SMS app, and the corresponding switches must be enabled. Supported terminal operating systems and SMS apps include:
   *   - iPhone 11 and later, with iOS 18.1 and later.
   *   - Huawei HarmonyOS 2.0, or EMUI 9.0 to 11.0, with Messages app version 11.1.0.551 and later.
   *   - Xiaomi 2 to 15, with SMS app version 12.3.2.7.
   *   - Honor Magic OS or Magic UI 4.0 and later, with Smart SMS plugin 8.0.1.300 and later.
   *   - vivo Android 7.0 and later, FuntouchOS or OriginOS, with Quick App framework version 1.09.40900 and later, and SMS app 6.0.0 and later.
   *   - OPPO ColorOS 11 and later, or ColorOS 7.0 and later with Android 10 to 11, Quick App 5.7 and later, and SMS app 5.17 and later.
   *   - Samsung OneUI 4.1 and later, with SMS app 13.2.20.13.
   * - Mobile terminals must also enable switches for 5G, RCS messaging, smart SMS recognition, rich text SMS, smart information services, and information card display based on the device model.
   * ### QPS limits
   * - The QPS limit for a single user calling this operation is 1,000 requests per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * - The maximum message sending rate is 300 messages per second. Messages that exceed the maximum sending rate are queued and sent one by one.
   * 
   * @param request - SendRCSRequest
   * @returns SendRCSResponse
   */
  async sendRCS(request: $_model.SendRCSRequest): Promise<$_model.SendRCSResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendRCSWithOptions(request, runtime);
  }

  /**
   * Sends an interactive downstream 5G message to reply to an upstream message from a user.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation, and the template has been approved.
   * - You have received the upstream message receipt from the user and obtained the rcs_id from the receipt.
   * ### Usage notes
   * - An interactive downstream message must be associated with the RcsID of the user\\"s upstream message.
   * - You can only specify the rcs_id of the user\\"s upstream message for InReplyToRcsID. Do not specify the ID of a downstream message.
   * - The sending result is pushed through a receipt message. The receipt contains BizId and OutId.
   * ### Supported scope
   * - Supported carriers: China Mobile, China Unicom, and China Telecom.
   * - Supported devices: The device operating system or SMS app must support 5G messages, and the corresponding switches must be turned on. Supported operating systems and SMS apps include:
   *   - iPhone 11 or later with iOS 18.1 or later.
   *   - Huawei HarmonyOS 2.0, or EMUI 9.0 to 11.0, with Messages app version 11.1.0.551 or later.
   *   - Xiaomi 2 to 15 with SMS app version 12.3.2.7.
   *   - Honor Magic OS or Magic UI 4.0 or later with Smart SMS plugin 8.0.1.300 or later.
   *   - vivo devices with Android 7.0 or later, running FuntouchOS or OriginOS, with Quick App framework version 1.09.40900 or later and SMS app 6.0.0 or later.
   *   - OPPO devices with ColorOS 11 or later, or ColorOS 7.0 or later with Android 10 to 11, Quick App 5.7 or later, and SMS app 5.17 or later.
   *   - Samsung devices with One UI 4.1 or later and SMS app 13.2.20.13.
   * - You must also turn on switches for 5G, RCS messages, smart SMS recognition, rich media SMS, smart information services, and information card display on the mobile device based on the device model.
   * ### QPS limits
   * - The queries per second (QPS) limit per user for this operation is 1,000. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * - The maximum message sending rate is 300 messages per second. If the maximum rate is exceeded, messages are queued and sent one by one.
   * 
   * @param request - SendRCSReplyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendRCSReplyResponse
   */
  async sendRCSReplyWithOptions(request: $_model.SendRCSReplyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendRCSReplyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inReplyToRcsID)) {
      query["InReplyToRcsID"] = request.inReplyToRcsID;
    }

    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.phoneNumbers)) {
      query["PhoneNumbers"] = request.phoneNumbers;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParam)) {
      query["TemplateParam"] = request.templateParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendRCSReply",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendRCSReplyResponse>(await this.callApi(params, req, runtime), new $_model.SendRCSReplyResponse({}));
  }

  /**
   * Sends an interactive downstream 5G message to reply to an upstream message from a user.
   * 
   * @remarks
   * ### Before you begin
   * - You have upgraded a text message signature to a 5G message signature by calling the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation.
   * - You have created a 5G message template by calling the [CreateRCSTemplate](~~CreateRCSTemplate~~) operation, and the template has been approved.
   * - You have received the upstream message receipt from the user and obtained the rcs_id from the receipt.
   * ### Usage notes
   * - An interactive downstream message must be associated with the RcsID of the user\\"s upstream message.
   * - You can only specify the rcs_id of the user\\"s upstream message for InReplyToRcsID. Do not specify the ID of a downstream message.
   * - The sending result is pushed through a receipt message. The receipt contains BizId and OutId.
   * ### Supported scope
   * - Supported carriers: China Mobile, China Unicom, and China Telecom.
   * - Supported devices: The device operating system or SMS app must support 5G messages, and the corresponding switches must be turned on. Supported operating systems and SMS apps include:
   *   - iPhone 11 or later with iOS 18.1 or later.
   *   - Huawei HarmonyOS 2.0, or EMUI 9.0 to 11.0, with Messages app version 11.1.0.551 or later.
   *   - Xiaomi 2 to 15 with SMS app version 12.3.2.7.
   *   - Honor Magic OS or Magic UI 4.0 or later with Smart SMS plugin 8.0.1.300 or later.
   *   - vivo devices with Android 7.0 or later, running FuntouchOS or OriginOS, with Quick App framework version 1.09.40900 or later and SMS app 6.0.0 or later.
   *   - OPPO devices with ColorOS 11 or later, or ColorOS 7.0 or later with Android 10 to 11, Quick App 5.7 or later, and SMS app 5.17 or later.
   *   - Samsung devices with One UI 4.1 or later and SMS app 13.2.20.13.
   * - You must also turn on switches for 5G, RCS messages, smart SMS recognition, rich media SMS, smart information services, and information card display on the mobile device based on the device model.
   * ### QPS limits
   * - The queries per second (QPS) limit per user for this operation is 1,000. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate.
   * - The maximum message sending rate is 300 messages per second. If the maximum rate is exceeded, messages are queued and sent one by one.
   * 
   * @param request - SendRCSReplyRequest
   * @returns SendRCSReplyResponse
   */
  async sendRCSReply(request: $_model.SendRCSReplyRequest): Promise<$_model.SendRCSReplyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendRCSReplyWithOptions(request, runtime);
  }

  /**
   * Sends an SMS message to one or more specified mobile numbers.
   * 
   * @remarks
   * Use this API to send an SMS message to a single mobile number. This API also supports sending messages with the same signature and template variables to multiple mobile numbers, up to 1,000 per request. Note that bulk sending may experience some latency. If you need to send messages with different signatures or template variables to multiple recipients, use the [SendBatchSms](https://help.aliyun.com/document_detail/419274.html) API, which supports up to 100 mobile numbers per request.
   * ### Usage notes
   * - For SMS messages sent to the Chinese mainland, we recommend setting the timeout period to 1 second or longer. If a timeout occurs, check the delivery receipt status before retrying the request. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - This API does not support idempotence for domestic, international, or multimedia SMS messages. You must implement your own idempotence controls to prevent sending duplicate messages during retries.
   * - This is a billable API. For messages sent to the Chinese mainland, billing is based on the delivery receipt status from the carrier. You are not charged if the API call is successful but the carrier fails to deliver the message. For more information, see [Billing](https://help.aliyun.com/document_detail/44340.html).
   * ### QPS limit
   * This API has a queries per second (QPS) limit of 5,000 for each user. The system throttles calls that exceed this limit. To avoid throttling, use this API within the specified limit.
   * 
   * @param request - SendSmsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendSmsResponse
   */
  async sendSmsWithOptions(request: $_model.SendSmsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendSmsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.outId)) {
      query["OutId"] = request.outId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.phoneNumbers)) {
      query["PhoneNumbers"] = request.phoneNumbers;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.smsUpExtendCode)) {
      query["SmsUpExtendCode"] = request.smsUpExtendCode;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateParam)) {
      query["TemplateParam"] = request.templateParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendSms",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendSmsResponse>(await this.callApi(params, req, runtime), new $_model.SendSmsResponse({}));
  }

  /**
   * Sends an SMS message to one or more specified mobile numbers.
   * 
   * @remarks
   * Use this API to send an SMS message to a single mobile number. This API also supports sending messages with the same signature and template variables to multiple mobile numbers, up to 1,000 per request. Note that bulk sending may experience some latency. If you need to send messages with different signatures or template variables to multiple recipients, use the [SendBatchSms](https://help.aliyun.com/document_detail/419274.html) API, which supports up to 100 mobile numbers per request.
   * ### Usage notes
   * - For SMS messages sent to the Chinese mainland, we recommend setting the timeout period to 1 second or longer. If a timeout occurs, check the delivery receipt status before retrying the request. For more information about timeout and retry settings, see [Timeout mechanism](https://help.aliyun.com/document_detail/262079.html) and [Retry mechanism](https://help.aliyun.com/document_detail/262080.html).
   * - This API does not support idempotence for domestic, international, or multimedia SMS messages. You must implement your own idempotence controls to prevent sending duplicate messages during retries.
   * - This is a billable API. For messages sent to the Chinese mainland, billing is based on the delivery receipt status from the carrier. You are not charged if the API call is successful but the carrier fails to deliver the message. For more information, see [Billing](https://help.aliyun.com/document_detail/44340.html).
   * ### QPS limit
   * This API has a queries per second (QPS) limit of 5,000 for each user. The system throttles calls that exceed this limit. To avoid throttling, use this API within the specified limit.
   * 
   * @param request - SendSmsRequest
   * @returns SendSmsResponse
   */
  async sendSms(request: $_model.SendSmsRequest): Promise<$_model.SendSmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendSmsWithOptions(request, runtime);
  }

  /**
   * Sends a test verification code SMS message.
   * 
   * @param request - SendTestVerificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendTestVerificationResponse
   */
  async sendTestVerificationWithOptions(request: $_model.SendTestVerificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendTestVerificationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.phone)) {
      query["Phone"] = request.phone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendTestVerification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendTestVerificationResponse>(await this.callApi(params, req, runtime), new $_model.SendTestVerificationResponse({}));
  }

  /**
   * Sends a test verification code SMS message.
   * 
   * @param request - SendTestVerificationRequest
   * @returns SendTestVerificationResponse
   */
  async sendTestVerification(request: $_model.SendTestVerificationRequest): Promise<$_model.SendTestVerificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendTestVerificationWithOptions(request, runtime);
  }

  /**
   * Reports the delivery status of each message (by MessageId) to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric description:
   * - OTP send volume: The number of verification codes sent.
   * - OTP conversion volume: The number of verification codes converted. (The user successfully receives the verification code and reports it back.)
   * Conversion rate = OTP conversion volume / OTP send volume.
   * > The conversion rate feedback feature is somewhat intrusive to your business system. To prevent jitter in conversion rate API calls from affecting your business logic, consider the following:  - Use an asynchronous mode (such as a queue or event-driven approach) to call the API.  - Add a degradable solution to protect your business logic (such as manual degradation or automatic degradation using a circuit breaker).
   * 
   * @param request - SmsConversionIntlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SmsConversionIntlResponse
   */
  async smsConversionIntlWithOptions(request: $_model.SmsConversionIntlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SmsConversionIntlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.conversionTime)) {
      query["ConversionTime"] = request.conversionTime;
    }

    if (!$dara.isNull(request.delivered)) {
      query["Delivered"] = request.delivered;
    }

    if (!$dara.isNull(request.messageId)) {
      query["MessageId"] = request.messageId;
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
      action: "SmsConversionIntl",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SmsConversionIntlResponse>(await this.callApi(params, req, runtime), new $_model.SmsConversionIntlResponse({}));
  }

  /**
   * Reports the delivery status of each message (by MessageId) to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric description:
   * - OTP send volume: The number of verification codes sent.
   * - OTP conversion volume: The number of verification codes converted. (The user successfully receives the verification code and reports it back.)
   * Conversion rate = OTP conversion volume / OTP send volume.
   * > The conversion rate feedback feature is somewhat intrusive to your business system. To prevent jitter in conversion rate API calls from affecting your business logic, consider the following:  - Use an asynchronous mode (such as a queue or event-driven approach) to call the API.  - Add a degradable solution to protect your business logic (such as manual degradation or automatic degradation using a circuit breaker).
   * 
   * @param request - SmsConversionIntlRequest
   * @returns SmsConversionIntlResponse
   */
  async smsConversionIntl(request: $_model.SmsConversionIntlRequest): Promise<$_model.SmsConversionIntlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.smsConversionIntlWithOptions(request, runtime);
  }

  /**
   * Applies for an SMS qualification. According to the real-name registration requirements of the Ministry of Industry and Information Technology (MIIT) and carriers, qualification certificate information of the signature owner is required for domestic SMS messages. Apply for an SMS qualification before applying for signatures and templates.
   * 
   * @remarks
   * - Before submitting an application, read the [Qualification material instructions](https://help.aliyun.com/document_detail/2384377.html) and prepare the relevant qualification materials.
   * - Currently, only users who have completed **verify your identity - Enterprise account** can use the API to apply for SMS qualifications. If your current Alibaba Cloud account has completed **verify your identity - Individual account**, apply for qualifications through the SMS Service [console](https://dysms.console.aliyun.com/domestic/text/qualification/add), or [upgrade to verify your identity - Enterprise account](https://help.aliyun.com/document_detail/37178.html). [View my account verification type](https://myaccount.console.aliyun.com/cert-info)
   * - Batch applications for SMS qualifications are not supported. Leave an interval of at least 5 seconds between applications.
   * 
   * @param tmpReq - SubmitSmsQualificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSmsQualificationResponse
   */
  async submitSmsQualificationWithOptions(tmpReq: $_model.SubmitSmsQualificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSmsQualificationResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitSmsQualificationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.businessLicensePics)) {
      request.businessLicensePicsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.businessLicensePics, "BusinessLicensePics", "json");
    }

    if (!$dara.isNull(tmpReq.otherFiles)) {
      request.otherFilesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.otherFiles, "OtherFiles", "json");
    }

    let query = { };
    if (!$dara.isNull(request.adminIDCardExpDate)) {
      query["AdminIDCardExpDate"] = request.adminIDCardExpDate;
    }

    if (!$dara.isNull(request.adminIDCardFrontFace)) {
      query["AdminIDCardFrontFace"] = request.adminIDCardFrontFace;
    }

    if (!$dara.isNull(request.adminIDCardNo)) {
      query["AdminIDCardNo"] = request.adminIDCardNo;
    }

    if (!$dara.isNull(request.adminIDCardPic)) {
      query["AdminIDCardPic"] = request.adminIDCardPic;
    }

    if (!$dara.isNull(request.adminIDCardType)) {
      query["AdminIDCardType"] = request.adminIDCardType;
    }

    if (!$dara.isNull(request.adminName)) {
      query["AdminName"] = request.adminName;
    }

    if (!$dara.isNull(request.adminPhoneNo)) {
      query["AdminPhoneNo"] = request.adminPhoneNo;
    }

    if (!$dara.isNull(request.businessLicensePicsShrink)) {
      query["BusinessLicensePics"] = request.businessLicensePicsShrink;
    }

    if (!$dara.isNull(request.bussinessLicenseExpDate)) {
      query["BussinessLicenseExpDate"] = request.bussinessLicenseExpDate;
    }

    if (!$dara.isNull(request.certifyCode)) {
      query["CertifyCode"] = request.certifyCode;
    }

    if (!$dara.isNull(request.companyName)) {
      query["CompanyName"] = request.companyName;
    }

    if (!$dara.isNull(request.companyType)) {
      query["CompanyType"] = request.companyType;
    }

    if (!$dara.isNull(request.legalPersonIDCardNo)) {
      query["LegalPersonIDCardNo"] = request.legalPersonIDCardNo;
    }

    if (!$dara.isNull(request.legalPersonIDCardType)) {
      query["LegalPersonIDCardType"] = request.legalPersonIDCardType;
    }

    if (!$dara.isNull(request.legalPersonIdCardBackSide)) {
      query["LegalPersonIdCardBackSide"] = request.legalPersonIdCardBackSide;
    }

    if (!$dara.isNull(request.legalPersonIdCardEffTime)) {
      query["LegalPersonIdCardEffTime"] = request.legalPersonIdCardEffTime;
    }

    if (!$dara.isNull(request.legalPersonIdCardFrontSide)) {
      query["LegalPersonIdCardFrontSide"] = request.legalPersonIdCardFrontSide;
    }

    if (!$dara.isNull(request.legalPersonName)) {
      query["LegalPersonName"] = request.legalPersonName;
    }

    if (!$dara.isNull(request.organizationCode)) {
      query["OrganizationCode"] = request.organizationCode;
    }

    if (!$dara.isNull(request.otherFilesShrink)) {
      query["OtherFiles"] = request.otherFilesShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationName)) {
      query["QualificationName"] = request.qualificationName;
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

    if (!$dara.isNull(request.useBySelf)) {
      query["UseBySelf"] = request.useBySelf;
    }

    if (!$dara.isNull(request.whetherShare)) {
      query["WhetherShare"] = request.whetherShare;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSmsQualification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSmsQualificationResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSmsQualificationResponse({}));
  }

  /**
   * Applies for an SMS qualification. According to the real-name registration requirements of the Ministry of Industry and Information Technology (MIIT) and carriers, qualification certificate information of the signature owner is required for domestic SMS messages. Apply for an SMS qualification before applying for signatures and templates.
   * 
   * @remarks
   * - Before submitting an application, read the [Qualification material instructions](https://help.aliyun.com/document_detail/2384377.html) and prepare the relevant qualification materials.
   * - Currently, only users who have completed **verify your identity - Enterprise account** can use the API to apply for SMS qualifications. If your current Alibaba Cloud account has completed **verify your identity - Individual account**, apply for qualifications through the SMS Service [console](https://dysms.console.aliyun.com/domestic/text/qualification/add), or [upgrade to verify your identity - Enterprise account](https://help.aliyun.com/document_detail/37178.html). [View my account verification type](https://myaccount.console.aliyun.com/cert-info)
   * - Batch applications for SMS qualifications are not supported. Leave an interval of at least 5 seconds between applications.
   * 
   * @param request - SubmitSmsQualificationRequest
   * @returns SubmitSmsQualificationResponse
   */
  async submitSmsQualification(request: $_model.SubmitSmsQualificationRequest): Promise<$_model.SubmitSmsQualificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitSmsQualificationWithOptions(request, runtime);
  }

  /**
   * Tags can mark resources, allowing enterprises or individuals to categorize templates of the same type for easier search and resource aggregation. Calls this operation to attach tags to SMS templates.
   * 
   * @remarks
   * - Each template can have up to 20 tags attached.
   * - Tag keys must be unique for the same template. If two tags with the same key but different values are set for a template, the new value overwrites the old value.
   * - This feature applies only to China site domestic text messages of Short Message Service.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.prodCode)) {
      query["ProdCode"] = request.prodCode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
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
      version: "2017-05-25",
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
   * Tags can mark resources, allowing enterprises or individuals to categorize templates of the same type for easier search and resource aggregation. Calls this operation to attach tags to SMS templates.
   * 
   * @remarks
   * - Each template can have up to 20 tags attached.
   * - Tag keys must be unique for the same template. If two tags with the same key but different values are set for a template, the new value overwrites the old value.
   * - This feature applies only to China site domestic text messages of Short Message Service.
   * ### QPS limit
   * The single-user QPS limit for this operation is 50 calls per second. If this limit is exceeded, the API call is throttled, which may affect your business. Call this operation appropriately.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Tags can mark resources, allowing enterprises or individuals to categorize templates of the same type for easier search and resource aggregation. If a template is no longer applicable to its currently bound tags, you can unbind the tags from the template. You can delete a single tag or delete tags in batches.
   * 
   * @remarks
   * ### QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Please call the operation reasonably.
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

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.prodCode)) {
      query["ProdCode"] = request.prodCode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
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
      version: "2017-05-25",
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
   * Tags can mark resources, allowing enterprises or individuals to categorize templates of the same type for easier search and resource aggregation. If a template is no longer applicable to its currently bound tags, you can unbind the tags from the template. You can delete a single tag or delete tags in batches.
   * 
   * @remarks
   * ### QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls will be throttled, which may affect your business. Please call the operation reasonably.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * 修改验证码签名
   * 
   * @param request - UpdateExtCodeSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateExtCodeSignResponse
   */
  async updateExtCodeSignWithOptions(request: $_model.UpdateExtCodeSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateExtCodeSignResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.existExtCode)) {
      query["ExistExtCode"] = request.existExtCode;
    }

    if (!$dara.isNull(request.newExtCode)) {
      query["NewExtCode"] = request.newExtCode;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateExtCodeSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateExtCodeSignResponse>(await this.callApi(params, req, runtime), new $_model.UpdateExtCodeSignResponse({}));
  }

  /**
   * 修改验证码签名
   * 
   * @param request - UpdateExtCodeSignRequest
   * @returns UpdateExtCodeSignResponse
   */
  async updateExtCodeSign(request: $_model.UpdateExtCodeSignRequest): Promise<$_model.UpdateExtCodeSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateExtCodeSignWithOptions(request, runtime);
  }

  /**
   * Modifies the signature information of an existing 5G message signature.
   * 
   * @remarks
   * ## Before you begin
   * Use the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation to upgrade a text SMS signature to a 5G message signature.
   * ## Instructions
   * - The edited signature information is resubmitted for review and takes effect after approval.
   * - The signature name SignName cannot be modified. It is used only to locate the 5G signature to edit.
   * ### QPS limit
   * The QPS limit for this operation is 50 calls per second per user. Requests that exceed this limit are throttled. Use this operation responsibly.
   * 
   * @param request - UpdateRCSSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRCSSignatureResponse
   */
  async updateRCSSignatureWithOptions(request: $_model.UpdateRCSSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRCSSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.latitude)) {
      query["Latitude"] = request.latitude;
    }

    if (!$dara.isNull(request.logo)) {
      query["Logo"] = request.logo;
    }

    if (!$dara.isNull(request.longitude)) {
      query["Longitude"] = request.longitude;
    }

    if (!$dara.isNull(request.officeAddress)) {
      query["OfficeAddress"] = request.officeAddress;
    }

    if (!$dara.isNull(request.serviceEmail)) {
      query["ServiceEmail"] = request.serviceEmail;
    }

    if (!$dara.isNull(request.servicePhone)) {
      query["ServicePhone"] = request.servicePhone;
    }

    if (!$dara.isNull(request.serviceTerms)) {
      query["ServiceTerms"] = request.serviceTerms;
    }

    if (!$dara.isNull(request.serviceWebsite)) {
      query["ServiceWebsite"] = request.serviceWebsite;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRCSSignature",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRCSSignatureResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRCSSignatureResponse({}));
  }

  /**
   * Modifies the signature information of an existing 5G message signature.
   * 
   * @remarks
   * ## Before you begin
   * Use the [UpgradeToRCSSignature](~~UpgradeToRCSSignature~~) operation to upgrade a text SMS signature to a 5G message signature.
   * ## Instructions
   * - The edited signature information is resubmitted for review and takes effect after approval.
   * - The signature name SignName cannot be modified. It is used only to locate the 5G signature to edit.
   * ### QPS limit
   * The QPS limit for this operation is 50 calls per second per user. Requests that exceed this limit are throttled. Use this operation responsibly.
   * 
   * @param request - UpdateRCSSignatureRequest
   * @returns UpdateRCSSignatureResponse
   */
  async updateRCSSignature(request: $_model.UpdateRCSSignatureRequest): Promise<$_model.UpdateRCSSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRCSSignatureWithOptions(request, runtime);
  }

  /**
   * Submits a modification request to update SMS qualification information. The qualification re-enters the review process after submission.
   * 
   * @remarks
   * - Qualifications under review cannot be modified. Wait for the review process to finish or [withdraw the application](https://dysms.console.aliyun.com/domestic/text/qualification) in the Short Message Service console before making modifications.
   * - Modified SMS qualifications **must be reviewed again** (including approved qualifications). Upload materials that meet the specifications according to the [qualification material instructions](https://help.aliyun.com/document_detail/2384377.html).
   * - You **cannot modify** the qualification name, application purpose, or unified social credit code.
   * - Batch modification of SMS qualifications is not supported. Leave an interval of at least 5 seconds between modifications.
   * 
   * @param tmpReq - UpdateSmsQualificationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSmsQualificationResponse
   */
  async updateSmsQualificationWithOptions(tmpReq: $_model.UpdateSmsQualificationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSmsQualificationResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSmsQualificationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.businessLicensePics)) {
      request.businessLicensePicsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.businessLicensePics, "BusinessLicensePics", "json");
    }

    if (!$dara.isNull(tmpReq.otherFiles)) {
      request.otherFilesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.otherFiles, "OtherFiles", "json");
    }

    let query = { };
    if (!$dara.isNull(request.adminIDCardExpDate)) {
      query["AdminIDCardExpDate"] = request.adminIDCardExpDate;
    }

    if (!$dara.isNull(request.adminIDCardFrontFace)) {
      query["AdminIDCardFrontFace"] = request.adminIDCardFrontFace;
    }

    if (!$dara.isNull(request.adminIDCardNo)) {
      query["AdminIDCardNo"] = request.adminIDCardNo;
    }

    if (!$dara.isNull(request.adminIDCardPic)) {
      query["AdminIDCardPic"] = request.adminIDCardPic;
    }

    if (!$dara.isNull(request.adminIDCardType)) {
      query["AdminIDCardType"] = request.adminIDCardType;
    }

    if (!$dara.isNull(request.adminName)) {
      query["AdminName"] = request.adminName;
    }

    if (!$dara.isNull(request.adminPhoneNo)) {
      query["AdminPhoneNo"] = request.adminPhoneNo;
    }

    if (!$dara.isNull(request.businessLicensePicsShrink)) {
      query["BusinessLicensePics"] = request.businessLicensePicsShrink;
    }

    if (!$dara.isNull(request.bussinessLicenseExpDate)) {
      query["BussinessLicenseExpDate"] = request.bussinessLicenseExpDate;
    }

    if (!$dara.isNull(request.certifyCode)) {
      query["CertifyCode"] = request.certifyCode;
    }

    if (!$dara.isNull(request.companyName)) {
      query["CompanyName"] = request.companyName;
    }

    if (!$dara.isNull(request.legalPersonIDCardNo)) {
      query["LegalPersonIDCardNo"] = request.legalPersonIDCardNo;
    }

    if (!$dara.isNull(request.legalPersonIDCardType)) {
      query["LegalPersonIDCardType"] = request.legalPersonIDCardType;
    }

    if (!$dara.isNull(request.legalPersonIdCardBackSide)) {
      query["LegalPersonIdCardBackSide"] = request.legalPersonIdCardBackSide;
    }

    if (!$dara.isNull(request.legalPersonIdCardEffTime)) {
      query["LegalPersonIdCardEffTime"] = request.legalPersonIdCardEffTime;
    }

    if (!$dara.isNull(request.legalPersonIdCardFrontSide)) {
      query["LegalPersonIdCardFrontSide"] = request.legalPersonIdCardFrontSide;
    }

    if (!$dara.isNull(request.legalPersonName)) {
      query["LegalPersonName"] = request.legalPersonName;
    }

    if (!$dara.isNull(request.orderId)) {
      query["OrderId"] = request.orderId;
    }

    if (!$dara.isNull(request.otherFilesShrink)) {
      query["OtherFiles"] = request.otherFilesShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationGroupId)) {
      query["QualificationGroupId"] = request.qualificationGroupId;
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
      action: "UpdateSmsQualification",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSmsQualificationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSmsQualificationResponse({}));
  }

  /**
   * Submits a modification request to update SMS qualification information. The qualification re-enters the review process after submission.
   * 
   * @remarks
   * - Qualifications under review cannot be modified. Wait for the review process to finish or [withdraw the application](https://dysms.console.aliyun.com/domestic/text/qualification) in the Short Message Service console before making modifications.
   * - Modified SMS qualifications **must be reviewed again** (including approved qualifications). Upload materials that meet the specifications according to the [qualification material instructions](https://help.aliyun.com/document_detail/2384377.html).
   * - You **cannot modify** the qualification name, application purpose, or unified social credit code.
   * - Batch modification of SMS qualifications is not supported. Leave an interval of at least 5 seconds between modifications.
   * 
   * @param request - UpdateSmsQualificationRequest
   * @returns UpdateSmsQualificationResponse
   */
  async updateSmsQualification(request: $_model.UpdateSmsQualificationRequest): Promise<$_model.UpdateSmsQualificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSmsQualificationWithOptions(request, runtime);
  }

  /**
   * Modifies SMS signatures that have failed the review or have been approved. After the modification, an autocommit is performed to commit the signature for review, and the signature enters the pending review state.
   * 
   * @remarks
   * - For details about the changes between the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - You can modify signatures that **failed the review** or **have been approved**. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). Call this API operation to modify the signature and resubmit it for review.
   * - This API operation does not support editing the name of a signature that **failed the review**. To edit the name, go to the console. [Short Message Service signature console](https://dysms.console.aliyun.com/domestic/text/sign).
   * - Signature information applied for through API operations is synchronized to the Short Message Service console. For related operations on signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param tmpReq - UpdateSmsSignRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSmsSignResponse
   */
  async updateSmsSignWithOptions(tmpReq: $_model.UpdateSmsSignRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSmsSignResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSmsSignShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.moreData)) {
      request.moreDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.moreData, "MoreData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appIcpRecordId)) {
      query["AppIcpRecordId"] = request.appIcpRecordId;
    }

    if (!$dara.isNull(request.applySceneContent)) {
      query["ApplySceneContent"] = request.applySceneContent;
    }

    if (!$dara.isNull(request.authorizationLetterId)) {
      query["AuthorizationLetterId"] = request.authorizationLetterId;
    }

    if (!$dara.isNull(request.moreDataShrink)) {
      query["MoreData"] = request.moreDataShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.qualificationId)) {
      query["QualificationId"] = request.qualificationId;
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

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    if (!$dara.isNull(request.signSource)) {
      query["SignSource"] = request.signSource;
    }

    if (!$dara.isNull(request.signType)) {
      query["SignType"] = request.signType;
    }

    if (!$dara.isNull(request.thirdParty)) {
      query["ThirdParty"] = request.thirdParty;
    }

    if (!$dara.isNull(request.trademarkId)) {
      query["TrademarkId"] = request.trademarkId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSmsSign",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSmsSignResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSmsSignResponse({}));
  }

  /**
   * Modifies SMS signatures that have failed the review or have been approved. After the modification, an autocommit is performed to commit the signature for review, and the signature enters the pending review state.
   * 
   * @remarks
   * - For details about the changes between the new and original API operations, see [Announcement on updating the signature and template API operations of Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - You can modify signatures that **failed the review** or **have been approved**. For more information, see [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html). Call this API operation to modify the signature and resubmit it for review.
   * - This API operation does not support editing the name of a signature that **failed the review**. To edit the name, go to the console. [Short Message Service signature console](https://dysms.console.aliyun.com/domestic/text/sign).
   * - Signature information applied for through API operations is synchronized to the Short Message Service console. For related operations on signatures in the console, see [SMS signatures](https://help.aliyun.com/document_detail/108073.html).
   * 
   * @param request - UpdateSmsSignRequest
   * @returns UpdateSmsSignResponse
   */
  async updateSmsSign(request: $_model.UpdateSmsSignRequest): Promise<$_model.UpdateSmsSignResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSmsSignWithOptions(request, runtime);
  }

  /**
   * Modifies an SMS template that failed the review. The modified template is automatically submitted for review after this operation is called.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and Related operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Only templates that failed the review can be modified. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), modify the template by calling this operation, and resubmit it for review.
   * - Template modifications made through this operation are synchronized to the Short Message Service console. For console-based Related operations, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param tmpReq - UpdateSmsTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSmsTemplateResponse
   */
  async updateSmsTemplateWithOptions(tmpReq: $_model.UpdateSmsTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSmsTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSmsTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.moreData)) {
      request.moreDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.moreData, "MoreData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.applySceneContent)) {
      query["ApplySceneContent"] = request.applySceneContent;
    }

    if (!$dara.isNull(request.intlType)) {
      query["IntlType"] = request.intlType;
    }

    if (!$dara.isNull(request.moreDataShrink)) {
      query["MoreData"] = request.moreDataShrink;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.relatedSignName)) {
      query["RelatedSignName"] = request.relatedSignName;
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

    if (!$dara.isNull(request.saleSkuCode)) {
      query["SaleSkuCode"] = request.saleSkuCode;
    }

    if (!$dara.isNull(request.templateCode)) {
      query["TemplateCode"] = request.templateCode;
    }

    if (!$dara.isNull(request.templateContent)) {
      query["TemplateContent"] = request.templateContent;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    if (!$dara.isNull(request.templateRule)) {
      query["TemplateRule"] = request.templateRule;
    }

    if (!$dara.isNull(request.templateType)) {
      query["TemplateType"] = request.templateType;
    }

    if (!$dara.isNull(request.trafficDriving)) {
      query["TrafficDriving"] = request.trafficDriving;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSmsTemplate",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSmsTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSmsTemplateResponse({}));
  }

  /**
   * Modifies an SMS template that failed the review. The modified template is automatically submitted for review after this operation is called.
   * 
   * @remarks
   * - For details about the changes between the new and original operations, see [Announcement on updating signature and Related operations for Short Message Service](https://help.aliyun.com/document_detail/2806975.html).
   * - Only templates that failed the review can be modified. Refer to [Suggestions for handling SMS review failures](https://help.aliyun.com/document_detail/65990.html), modify the template by calling this operation, and resubmit it for review.
   * - Template modifications made through this operation are synchronized to the Short Message Service console. For console-based Related operations, see [SMS templates](https://help.aliyun.com/document_detail/108085.html).
   * ### QPS limit
   * The single-user QPS limit for this operation is 1,000 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - UpdateSmsTemplateRequest
   * @returns UpdateSmsTemplateResponse
   */
  async updateSmsTemplate(request: $_model.UpdateSmsTemplateRequest): Promise<$_model.UpdateSmsTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSmsTemplateWithOptions(request, runtime);
  }

  /**
   * Upgrades an approved SMS signature to a 5G message signature.
   * 
   * @remarks
   * Upgrades an approved SMS signature to a 5G message signature. After a successful upgrade, the system assigns a unique SignId and ChatbotCode to the signature for use in subsequent 5G message sending.
   * ## Before you begin
   * - You have created an SMS signature in the SMS console, and the signature approval status is **Approved**.
   * - You have activated the 5G message service.
   * ## Usage notes
   * - After you submit a signature upgrade, the carrier must review it.
   * - The fileKey for the Logo and BackgroundImage parameters must be obtained by uploading files through the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation.
   * 
   * @param request - UpgradeToRCSSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeToRCSSignatureResponse
   */
  async upgradeToRCSSignatureWithOptions(request: $_model.UpgradeToRCSSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeToRCSSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.latitude)) {
      query["Latitude"] = request.latitude;
    }

    if (!$dara.isNull(request.logo)) {
      query["Logo"] = request.logo;
    }

    if (!$dara.isNull(request.longitude)) {
      query["Longitude"] = request.longitude;
    }

    if (!$dara.isNull(request.officeAddress)) {
      query["OfficeAddress"] = request.officeAddress;
    }

    if (!$dara.isNull(request.serviceEmail)) {
      query["ServiceEmail"] = request.serviceEmail;
    }

    if (!$dara.isNull(request.servicePhone)) {
      query["ServicePhone"] = request.servicePhone;
    }

    if (!$dara.isNull(request.serviceTerms)) {
      query["ServiceTerms"] = request.serviceTerms;
    }

    if (!$dara.isNull(request.serviceWebsite)) {
      query["ServiceWebsite"] = request.serviceWebsite;
    }

    if (!$dara.isNull(request.signName)) {
      query["SignName"] = request.signName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeToRCSSignature",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeToRCSSignatureResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeToRCSSignatureResponse({}));
  }

  /**
   * Upgrades an approved SMS signature to a 5G message signature.
   * 
   * @remarks
   * Upgrades an approved SMS signature to a 5G message signature. After a successful upgrade, the system assigns a unique SignId and ChatbotCode to the signature for use in subsequent 5G message sending.
   * ## Before you begin
   * - You have created an SMS signature in the SMS console, and the signature approval status is **Approved**.
   * - You have activated the 5G message service.
   * ## Usage notes
   * - After you submit a signature upgrade, the carrier must review it.
   * - The fileKey for the Logo and BackgroundImage parameters must be obtained by uploading files through the [GetOSSInfoForUploadFile](~~GetOSSInfoForUploadFile~~) operation.
   * 
   * @param request - UpgradeToRCSSignatureRequest
   * @returns UpgradeToRCSSignatureResponse
   */
  async upgradeToRCSSignature(request: $_model.UpgradeToRCSSignatureRequest): Promise<$_model.UpgradeToRCSSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeToRCSSignatureWithOptions(request, runtime);
  }

  /**
   * Verifies the phone number and the verification code received when applying for SMS qualifications, which requires administrator phone number verification.
   * 
   * @remarks
   * - Call the [Get phone verification code](~~RequiredPhoneCode~~) operation first. Alibaba Cloud will send an SMS verification code to the phone number you provided.
   * - This operation does not affect the SMS qualification application process and is only used to verify the SMS verification code. When actually applying, pass the verification code in the `CertifyCode` parameter of the [Apply for SMS qualification](~~SubmitSmsQualification~~) operation.
   * 
   * @param request - ValidPhoneCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidPhoneCodeResponse
   */
  async validPhoneCodeWithOptions(request: $_model.ValidPhoneCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidPhoneCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.certifyCode)) {
      query["CertifyCode"] = request.certifyCode;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.phoneNo)) {
      query["PhoneNo"] = request.phoneNo;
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
      action: "ValidPhoneCode",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidPhoneCodeResponse>(await this.callApi(params, req, runtime), new $_model.ValidPhoneCodeResponse({}));
  }

  /**
   * Verifies the phone number and the verification code received when applying for SMS qualifications, which requires administrator phone number verification.
   * 
   * @remarks
   * - Call the [Get phone verification code](~~RequiredPhoneCode~~) operation first. Alibaba Cloud will send an SMS verification code to the phone number you provided.
   * - This operation does not affect the SMS qualification application process and is only used to verify the SMS verification code. When actually applying, pass the verification code in the `CertifyCode` parameter of the [Apply for SMS qualification](~~SubmitSmsQualification~~) operation.
   * 
   * @param request - ValidPhoneCodeRequest
   * @returns ValidPhoneCodeResponse
   */
  async validPhoneCode(request: $_model.ValidPhoneCodeRequest): Promise<$_model.ValidPhoneCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validPhoneCodeWithOptions(request, runtime);
  }

  /**
   * 物流短信运单号校验
   * 
   * @param request - VerifyLogisticsSmsMailNoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyLogisticsSmsMailNoResponse
   */
  async verifyLogisticsSmsMailNoWithOptions(request: $_model.VerifyLogisticsSmsMailNoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyLogisticsSmsMailNoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressCompanyCode)) {
      query["ExpressCompanyCode"] = request.expressCompanyCode;
    }

    if (!$dara.isNull(request.mailNo)) {
      query["MailNo"] = request.mailNo;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.platformCompanyCode)) {
      query["PlatformCompanyCode"] = request.platformCompanyCode;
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
      action: "VerifyLogisticsSmsMailNo",
      version: "2017-05-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyLogisticsSmsMailNoResponse>(await this.callApi(params, req, runtime), new $_model.VerifyLogisticsSmsMailNoResponse({}));
  }

  /**
   * 物流短信运单号校验
   * 
   * @param request - VerifyLogisticsSmsMailNoRequest
   * @returns VerifyLogisticsSmsMailNoResponse
   */
  async verifyLogisticsSmsMailNo(request: $_model.VerifyLogisticsSmsMailNoRequest): Promise<$_model.VerifyLogisticsSmsMailNoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.verifyLogisticsSmsMailNoWithOptions(request, runtime);
  }

}
