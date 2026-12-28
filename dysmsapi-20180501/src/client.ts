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
   * Sends text messages in batches to destinations outside the Chinese mainland.
   * 
   * @remarks
   * - This operation does not support sending text messages to the Chinese mainland.
   * - The BatchSendMessageToGlobe operation is mainly used for sending small batches of promotional and notification text messages. To send text messages in large batches, use the quick send feature in the Short Message Service (SMS) console.
   * - If you have requirements for text message timeliness, use the [SendMessageToGlobe](https://www.alibabacloud.com/help/zh/sms/developer-reference/api-dysmsapi-2018-05-01-batchsendmessagetoglobe) operation.
   * - In a single request, you can send text messages to up to 1,000 mobile phone numbers.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user (the same Alibaba Cloud account) is 1 call per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - BatchSendMessageToGlobeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchSendMessageToGlobeResponse
   */
  async batchSendMessageToGlobeWithOptions(request: $_model.BatchSendMessageToGlobeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchSendMessageToGlobeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channelId)) {
      query["ChannelId"] = request.channelId;
    }

    if (!$dara.isNull(request.from)) {
      query["From"] = request.from;
    }

    if (!$dara.isNull(request.message)) {
      query["Message"] = request.message;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.to)) {
      query["To"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.validityPeriod)) {
      query["ValidityPeriod"] = request.validityPeriod;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchSendMessageToGlobe",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchSendMessageToGlobeResponse>(await this.callApi(params, req, runtime), new $_model.BatchSendMessageToGlobeResponse({}));
  }

  /**
   * Sends text messages in batches to destinations outside the Chinese mainland.
   * 
   * @remarks
   * - This operation does not support sending text messages to the Chinese mainland.
   * - The BatchSendMessageToGlobe operation is mainly used for sending small batches of promotional and notification text messages. To send text messages in large batches, use the quick send feature in the Short Message Service (SMS) console.
   * - If you have requirements for text message timeliness, use the [SendMessageToGlobe](https://www.alibabacloud.com/help/zh/sms/developer-reference/api-dysmsapi-2018-05-01-batchsendmessagetoglobe) operation.
   * - In a single request, you can send text messages to up to 1,000 mobile phone numbers.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user (the same Alibaba Cloud account) is 1 call per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency.
   * 
   * @param request - BatchSendMessageToGlobeRequest
   * @returns BatchSendMessageToGlobeResponse
   */
  async batchSendMessageToGlobe(request: $_model.BatchSendMessageToGlobeRequest): Promise<$_model.BatchSendMessageToGlobeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchSendMessageToGlobeWithOptions(request, runtime);
  }

  /**
   * Reports SMS conversion rate statistics to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric descriptions:
   * - OTP sent: The number of OTP messages sent.
   * - OTP conversions: The number of OTP conversions. (The user successfully receives the verification code, and the event is reported back.)
   * Conversion rate = OTP conversions / OTP sent.
   * 
   * @param request - ConversionDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConversionDataResponse
   */
  async conversionDataWithOptions(request: $_model.ConversionDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConversionDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conversionRate)) {
      body["ConversionRate"] = request.conversionRate;
    }

    if (!$dara.isNull(request.reportTime)) {
      body["ReportTime"] = request.reportTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConversionData",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConversionDataResponse>(await this.callApi(params, req, runtime), new $_model.ConversionDataResponse({}));
  }

  /**
   * Reports SMS conversion rate statistics to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric descriptions:
   * - OTP sent: The number of OTP messages sent.
   * - OTP conversions: The number of OTP conversions. (The user successfully receives the verification code, and the event is reported back.)
   * Conversion rate = OTP conversions / OTP sent.
   * 
   * @param request - ConversionDataRequest
   * @returns ConversionDataResponse
   */
  async conversionData(request: $_model.ConversionDataRequest): Promise<$_model.ConversionDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.conversionDataWithOptions(request, runtime);
  }

  /**
   * Queries the SMS delivery records by using the message ID.
   * 
   * @remarks
   * ### QPS limits
   * The queries per second (QPS) limit on this API operation for a single user (within the same Alibaba Cloud account) is 300 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable frequency.
   * 
   * @param request - QueryMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMessageResponse
   */
  async queryMessageWithOptions(request: $_model.QueryMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMessageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.messageId)) {
      query["MessageId"] = request.messageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMessage",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMessageResponse>(await this.callApi(params, req, runtime), new $_model.QueryMessageResponse({}));
  }

  /**
   * Queries the SMS delivery records by using the message ID.
   * 
   * @remarks
   * ### QPS limits
   * The queries per second (QPS) limit on this API operation for a single user (within the same Alibaba Cloud account) is 300 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this API operation at a reasonable frequency.
   * 
   * @param request - QueryMessageRequest
   * @returns QueryMessageResponse
   */
  async queryMessage(request: $_model.QueryMessageRequest): Promise<$_model.QueryMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMessageWithOptions(request, runtime);
  }

  /**
   * Sends a text message to Hong Kong (China), Macao (China), Taiwan (China), and regions outside the Chinese mainland.
   * 
   * @remarks
   * - You can invoke this operation to send text messages to Hong Kong (China), Macao (China), Taiwan (China), and regions outside the Chinese mainland, or manually send text messages on the [Send node](https://sms.console.alibabacloud.com/batch) interface.
   * - This operation does not support sending text messages to the Chinese mainland.
   * - Resource plans cannot be used when your account has an overdue payment. Check your [account balance](https://home.console.alibabacloud.com/home/dashboard/ProductAndService) and [resource plan balance](https://sms-intl.console.aliyun.com/expense) before you invoke this operation.
   * - Short Message Service (SMS) on the international site is billed based on the commit status of text messages. You are still charged even if the carrier receipt indicates "failed". For details about resource plans and the pay-as-you-go billing method, see [Billing](https://www.alibabacloud.com/help/zh/sms/product-overview/pricing).
   * ### QPS limit
   * The queries per second (QPS) limit for a single user (the same Alibaba Cloud account) on this operation is 2,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - SendMessageToGlobeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendMessageToGlobeResponse
   */
  async sendMessageToGlobeWithOptions(request: $_model.SendMessageToGlobeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendMessageToGlobeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channelId)) {
      query["ChannelId"] = request.channelId;
    }

    if (!$dara.isNull(request.from)) {
      query["From"] = request.from;
    }

    if (!$dara.isNull(request.message)) {
      query["Message"] = request.message;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.to)) {
      query["To"] = request.to;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.validityPeriod)) {
      query["ValidityPeriod"] = request.validityPeriod;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendMessageToGlobe",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendMessageToGlobeResponse>(await this.callApi(params, req, runtime), new $_model.SendMessageToGlobeResponse({}));
  }

  /**
   * Sends a text message to Hong Kong (China), Macao (China), Taiwan (China), and regions outside the Chinese mainland.
   * 
   * @remarks
   * - You can invoke this operation to send text messages to Hong Kong (China), Macao (China), Taiwan (China), and regions outside the Chinese mainland, or manually send text messages on the [Send node](https://sms.console.alibabacloud.com/batch) interface.
   * - This operation does not support sending text messages to the Chinese mainland.
   * - Resource plans cannot be used when your account has an overdue payment. Check your [account balance](https://home.console.alibabacloud.com/home/dashboard/ProductAndService) and [resource plan balance](https://sms-intl.console.aliyun.com/expense) before you invoke this operation.
   * - Short Message Service (SMS) on the international site is billed based on the commit status of text messages. You are still charged even if the carrier receipt indicates "failed". For details about resource plans and the pay-as-you-go billing method, see [Billing](https://www.alibabacloud.com/help/zh/sms/product-overview/pricing).
   * ### QPS limit
   * The queries per second (QPS) limit for a single user (the same Alibaba Cloud account) on this operation is 2,000 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency.
   * 
   * @param request - SendMessageToGlobeRequest
   * @returns SendMessageToGlobeResponse
   */
  async sendMessageToGlobe(request: $_model.SendMessageToGlobeRequest): Promise<$_model.SendMessageToGlobeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendMessageToGlobeWithOptions(request, runtime);
  }

  /**
   * Sends a text message by using a message template. This operation supports sending text messages only to the Chinese mainland.
   * 
   * @remarks
   * ### Usage notes
   * The SendMessageWithTemplate operation only supports sending text messages to the Chinese mainland.
   * 
   * @param request - SendMessageWithTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendMessageWithTemplateResponse
   */
  async sendMessageWithTemplateWithOptions(request: $_model.SendMessageWithTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendMessageWithTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channelId)) {
      query["ChannelId"] = request.channelId;
    }

    if (!$dara.isNull(request.from)) {
      query["From"] = request.from;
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

    if (!$dara.isNull(request.to)) {
      query["To"] = request.to;
    }

    if (!$dara.isNull(request.validityPeriod)) {
      query["ValidityPeriod"] = request.validityPeriod;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendMessageWithTemplate",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendMessageWithTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SendMessageWithTemplateResponse({}));
  }

  /**
   * Sends a text message by using a message template. This operation supports sending text messages only to the Chinese mainland.
   * 
   * @remarks
   * ### Usage notes
   * The SendMessageWithTemplate operation only supports sending text messages to the Chinese mainland.
   * 
   * @param request - SendMessageWithTemplateRequest
   * @returns SendMessageWithTemplateResponse
   */
  async sendMessageWithTemplate(request: $_model.SendMessageWithTemplateRequest): Promise<$_model.SendMessageWithTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendMessageWithTemplateWithOptions(request, runtime);
  }

  /**
   * Sends an RCS text, image, video, standalone card, or carousel message to an international mobile phone number. This operation is only supported for international site customers who have activated the international SMS and RCS services. Before calling this operation, ensure that the agent used for sending is registered in the target country or region and the carrier network. The operation synchronously returns the acceptance result. Confirm the delivery and read statuses through receipts.
   * 
   * @param tmpReq - SendRcsMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendRcsMessageResponse
   */
  async sendRcsMessageWithOptions(tmpReq: $_model.SendRcsMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendRcsMessageResponse> {
    tmpReq.validate();
    let request = new $_model.SendRcsMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.content)) {
      request.contentShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.content, "Content", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentId)) {
      query["AgentId"] = request.agentId;
    }

    if (!$dara.isNull(request.contentShrink)) {
      query["Content"] = request.contentShrink;
    }

    if (!$dara.isNull(request.extra)) {
      query["Extra"] = request.extra;
    }

    if (!$dara.isNull(request.recipient)) {
      query["Recipient"] = request.recipient;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendRcsMessage",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendRcsMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendRcsMessageResponse({}));
  }

  /**
   * Sends an RCS text, image, video, standalone card, or carousel message to an international mobile phone number. This operation is only supported for international site customers who have activated the international SMS and RCS services. Before calling this operation, ensure that the agent used for sending is registered in the target country or region and the carrier network. The operation synchronously returns the acceptance result. Confirm the delivery and read statuses through receipts.
   * 
   * @param request - SendRcsMessageRequest
   * @returns SendRcsMessageResponse
   */
  async sendRcsMessage(request: $_model.SendRcsMessageRequest): Promise<$_model.SendRcsMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendRcsMessageWithOptions(request, runtime);
  }

  /**
   * Reports the delivery status of the SMS message corresponding to each message ID to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric description:
   * - OTP sent: The number of verification codes sent.
   * - OTP conversions: The number of verification codes successfully received and reported back by users.
   * Conversion rate = OTP conversions / OTP sent.
   * > The conversion rate feedback feature may intrude on your business system to some extent. To prevent API call fluctuations from affecting your business logic, consider the following measures:
   * - Use an asynchronous mode, such as a queue or event-driven approach, to call the API.
   * - Implement a fallback mechanism to protect your business logic, such as manual fallback or automatic fallback by using a circuit breaker.
   * 
   * @param request - SmsConversionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SmsConversionResponse
   */
  async smsConversionWithOptions(request: $_model.SmsConversionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SmsConversionResponse> {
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

    if (!$dara.isNull(request.to)) {
      query["To"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SmsConversion",
      version: "2018-05-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SmsConversionResponse>(await this.callApi(params, req, runtime), new $_model.SmsConversionResponse({}));
  }

  /**
   * Reports the delivery status of the SMS message corresponding to each message ID to the Alibaba Cloud international SMS platform.
   * 
   * @remarks
   * Metric description:
   * - OTP sent: The number of verification codes sent.
   * - OTP conversions: The number of verification codes successfully received and reported back by users.
   * Conversion rate = OTP conversions / OTP sent.
   * > The conversion rate feedback feature may intrude on your business system to some extent. To prevent API call fluctuations from affecting your business logic, consider the following measures:
   * - Use an asynchronous mode, such as a queue or event-driven approach, to call the API.
   * - Implement a fallback mechanism to protect your business logic, such as manual fallback or automatic fallback by using a circuit breaker.
   * 
   * @param request - SmsConversionRequest
   * @returns SmsConversionResponse
   */
  async smsConversion(request: $_model.SmsConversionRequest): Promise<$_model.SmsConversionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.smsConversionWithOptions(request, runtime);
  }

}
