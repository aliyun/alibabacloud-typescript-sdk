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
    this._productId = "DtsAI";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dtsai", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Grants authorization for clients to upload files directly to the specified bucket and object key, and then use the object URL as OssFileUrl to create a parsing task.
   * 
   * @param request - AuthorizeFileUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeFileUploadResponse
   */
  async authorizeFileUploadWithOptions(request: $_model.AuthorizeFileUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeFileUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.batchSize)) {
      query["BatchSize"] = request.batchSize;
    }

    if (!$dara.isNull(request.fileFormat)) {
      query["FileFormat"] = request.fileFormat;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeFileUpload",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeFileUploadResponse({}));
  }

  /**
   * Grants authorization for clients to upload files directly to the specified bucket and object key, and then use the object URL as OssFileUrl to create a parsing task.
   * 
   * @param request - AuthorizeFileUploadRequest
   * @returns AuthorizeFileUploadResponse
   */
  async authorizeFileUpload(request: $_model.AuthorizeFileUploadRequest): Promise<$_model.AuthorizeFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeFileUploadWithOptions(request, runtime);
  }

  /**
   * Creates a document parsing task.
   * 
   * @remarks
   * - Region: Only the China (Beijing) region is supported.
   * - Billing: Free to use during the public preview. No fees are charged.
   * 
   * @param tmpReq - CreateDocParserJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDocParserJobResponse
   */
  async createDocParserJobWithOptions(tmpReq: $_model.CreateDocParserJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDocParserJobResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDocParserJobShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.reserved)) {
      request.reservedShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.reserved, "Reserved", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.asrLanguage)) {
      query["AsrLanguage"] = request.asrLanguage;
    }

    if (!$dara.isNull(request.audioClipOutput)) {
      query["AudioClipOutput"] = request.audioClipOutput;
    }

    if (!$dara.isNull(request.audioWindowSeconds)) {
      query["AudioWindowSeconds"] = request.audioWindowSeconds;
    }

    if (!$dara.isNull(request.chunkSummary)) {
      query["ChunkSummary"] = request.chunkSummary;
    }

    if (!$dara.isNull(request.documentStructure)) {
      query["DocumentStructure"] = request.documentStructure;
    }

    if (!$dara.isNull(request.fileFormat)) {
      query["FileFormat"] = request.fileFormat;
    }

    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileUrl)) {
      query["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.frameOutput)) {
      query["FrameOutput"] = request.frameOutput;
    }

    if (!$dara.isNull(request.globalSummary)) {
      query["GlobalSummary"] = request.globalSummary;
    }

    if (!$dara.isNull(request.imageMode)) {
      query["ImageMode"] = request.imageMode;
    }

    if (!$dara.isNull(request.imageUnderstanding)) {
      query["ImageUnderstanding"] = request.imageUnderstanding;
    }

    if (!$dara.isNull(request.mediaChunkIntervalSeconds)) {
      query["MediaChunkIntervalSeconds"] = request.mediaChunkIntervalSeconds;
    }

    if (!$dara.isNull(request.mediaChunkStrategy)) {
      query["MediaChunkStrategy"] = request.mediaChunkStrategy;
    }

    if (!$dara.isNull(request.mediaFramesPerMinute)) {
      query["MediaFramesPerMinute"] = request.mediaFramesPerMinute;
    }

    if (!$dara.isNull(request.mediaMaxFrameBudget)) {
      query["MediaMaxFrameBudget"] = request.mediaMaxFrameBudget;
    }

    if (!$dara.isNull(request.mediaMinFrameBudget)) {
      query["MediaMinFrameBudget"] = request.mediaMinFrameBudget;
    }

    if (!$dara.isNull(request.ossFileUrl)) {
      query["OssFileUrl"] = request.ossFileUrl;
    }

    if (!$dara.isNull(request.outputFormat)) {
      query["OutputFormat"] = request.outputFormat;
    }

    if (!$dara.isNull(request.parseScene)) {
      query["ParseScene"] = request.parseScene;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.reservedShrink)) {
      query["Reserved"] = request.reservedShrink;
    }

    if (!$dara.isNull(request.responseMode)) {
      query["ResponseMode"] = request.responseMode;
    }

    if (!$dara.isNull(request.resultType)) {
      query["ResultType"] = request.resultType;
    }

    if (!$dara.isNull(request.tableFormat)) {
      query["TableFormat"] = request.tableFormat;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDocParserJob",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDocParserJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateDocParserJobResponse({}));
  }

  /**
   * Creates a document parsing task.
   * 
   * @remarks
   * - Region: Only the China (Beijing) region is supported.
   * - Billing: Free to use during the public preview. No fees are charged.
   * 
   * @param request - CreateDocParserJobRequest
   * @returns CreateDocParserJobResponse
   */
  async createDocParserJob(request: $_model.CreateDocParserJobRequest): Promise<$_model.CreateDocParserJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDocParserJobWithOptions(request, runtime);
  }

  async createDocParserJobAdvance(request: $_model.CreateDocParserJobAdvanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDocParserJobResponse> {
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
      Product: "DtsAI",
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
    let createDocParserJobReq = new $_model.CreateDocParserJobRequest({ });
    OpenApiUtil.convert(request, createDocParserJobReq);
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
      createDocParserJobReq.fileUrl = `http://${authResponseBody["Bucket"]}.${authResponseBody["Endpoint"]}/${authResponseBody["ObjectKey"]}`;
    }

    let createDocParserJobResp = await this.createDocParserJobWithOptions(createDocParserJobReq, runtime);
    return createDocParserJobResp;
  }

  /**
   * Retrieves the result of a document parsing task.
   * 
   * @remarks
   * - Region: Only the China (Beijing) region is supported.
   * - Billing: Free to use during the public preview. No fees are charged.
   * - Call the DescribeDocParserJobResult operation to retrieve the parsing result of a document parsing task. Call this operation only after the DescribeDocParserJobStatus operation returns success for the Status parameter. The task result is retained for 72 hours and cannot be retrieved after it expires.
   * 
   * @param request - DescribeDocParserJobResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDocParserJobResultResponse
   */
  async describeDocParserJobResultWithOptions(request: $_model.DescribeDocParserJobResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDocParserJobResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resultType)) {
      query["ResultType"] = request.resultType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDocParserJobResult",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDocParserJobResultResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDocParserJobResultResponse({}));
  }

  /**
   * Retrieves the result of a document parsing task.
   * 
   * @remarks
   * - Region: Only the China (Beijing) region is supported.
   * - Billing: Free to use during the public preview. No fees are charged.
   * - Call the DescribeDocParserJobResult operation to retrieve the parsing result of a document parsing task. Call this operation only after the DescribeDocParserJobStatus operation returns success for the Status parameter. The task result is retained for 72 hours and cannot be retrieved after it expires.
   * 
   * @param request - DescribeDocParserJobResultRequest
   * @returns DescribeDocParserJobResultResponse
   */
  async describeDocParserJobResult(request: $_model.DescribeDocParserJobResultRequest): Promise<$_model.DescribeDocParserJobResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDocParserJobResultWithOptions(request, runtime);
  }

  /**
   * Queries the status of a document parsing task.
   * 
   * @remarks
   * - Region: Only China (Beijing) is supported.
   * - Billing: Free of charge during the public preview.
   * 
   * @param request - DescribeDocParserJobStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDocParserJobStatusResponse
   */
  async describeDocParserJobStatusWithOptions(request: $_model.DescribeDocParserJobStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDocParserJobStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDocParserJobStatus",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDocParserJobStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDocParserJobStatusResponse({}));
  }

  /**
   * Queries the status of a document parsing task.
   * 
   * @remarks
   * - Region: Only China (Beijing) is supported.
   * - Billing: Free of charge during the public preview.
   * 
   * @param request - DescribeDocParserJobStatusRequest
   * @returns DescribeDocParserJobStatusResponse
   */
  async describeDocParserJobStatus(request: $_model.DescribeDocParserJobStatusRequest): Promise<$_model.DescribeDocParserJobStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDocParserJobStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the content of a web page.
   * 
   * @remarks
   * - Region: Supported regions are China (Beijing) (`cn-beijing`) and Hong Kong (China) (`cn-hongkong`).
   * - Billing: This feature is free of charge during the public preview.
   * General notes:
   * - WebFetch and WebSearch are AI-based automated information retrieval tools. Search keywords, target web pages, and content extraction results are automatically generated and processed by DTS based on your instructions. There may be misinterpretations, omissions, or errors. 
   * - The information returned by these two features is sourced from third-party public networks. DTS does not verify, review, or endorse this information. The content does not represent the views or positions of DTS. The original sources are responsible for its authenticity, accuracy, completeness, timeliness, and legality. 
   * - DTS makes no express or implied warranties regarding the accuracy, completeness, timeliness, legality, security, or fitness for a particular purpose of the search and collection results. DTS also does not guarantee that the service will always be available, uninterrupted, or error-free. 
   * - You must independently assess and assume the risks of using the results. Before using the results for decision-making, citation, external publication, commercial use, or other scenarios, verify the content and comply with relevant laws, regulations, and the terms and intellectual property requirements of third-party websites. You are solely responsible for any losses or disputes arising from the use of the results.
   * - The results do not constitute professional advice or recommendations in legal, medical, financial, investment, or other professional fields. For important matters, consult qualified professionals.
   * 
   * @param tmpReq - WebFetchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WebFetchResponse
   */
  async webFetchWithOptions(tmpReq: $_model.WebFetchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.WebFetchResponse> {
    tmpReq.validate();
    let request = new $_model.WebFetchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.reserved)) {
      request.reservedShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.reserved, "Reserved", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.includeScreenshot)) {
      query["IncludeScreenshot"] = request.includeScreenshot;
    }

    if (!$dara.isNull(request.outputFormat)) {
      query["OutputFormat"] = request.outputFormat;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.reservedShrink)) {
      query["Reserved"] = request.reservedShrink;
    }

    if (!$dara.isNull(request.url)) {
      query["Url"] = request.url;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "WebFetch",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.WebFetchResponse>(await this.callApi(params, req, runtime), new $_model.WebFetchResponse({}));
  }

  /**
   * Retrieves the content of a web page.
   * 
   * @remarks
   * - Region: Supported regions are China (Beijing) (`cn-beijing`) and Hong Kong (China) (`cn-hongkong`).
   * - Billing: This feature is free of charge during the public preview.
   * General notes:
   * - WebFetch and WebSearch are AI-based automated information retrieval tools. Search keywords, target web pages, and content extraction results are automatically generated and processed by DTS based on your instructions. There may be misinterpretations, omissions, or errors. 
   * - The information returned by these two features is sourced from third-party public networks. DTS does not verify, review, or endorse this information. The content does not represent the views or positions of DTS. The original sources are responsible for its authenticity, accuracy, completeness, timeliness, and legality. 
   * - DTS makes no express or implied warranties regarding the accuracy, completeness, timeliness, legality, security, or fitness for a particular purpose of the search and collection results. DTS also does not guarantee that the service will always be available, uninterrupted, or error-free. 
   * - You must independently assess and assume the risks of using the results. Before using the results for decision-making, citation, external publication, commercial use, or other scenarios, verify the content and comply with relevant laws, regulations, and the terms and intellectual property requirements of third-party websites. You are solely responsible for any losses or disputes arising from the use of the results.
   * - The results do not constitute professional advice or recommendations in legal, medical, financial, investment, or other professional fields. For important matters, consult qualified professionals.
   * 
   * @param request - WebFetchRequest
   * @returns WebFetchResponse
   */
  async webFetch(request: $_model.WebFetchRequest): Promise<$_model.WebFetchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.webFetchWithOptions(request, runtime);
  }

  /**
   * Searches the web.
   * 
   * @remarks
   * - Region: Supports China North 2 (Beijing, `cn-beijing`) and Hong Kong (China) (`cn-hongkong`).
   * - Billing: Free during the public preview. No fees are charged.
   * - SLA: This feature is not covered by the DTS Service-Level Agreement (SLA).
   * General notes:
   * - WebFetch and WebSearch are AI-based automated information retrieval tools. Search keywords, target web pages, and content extraction results are automatically generated and processed by DTS based on your instructions. Misunderstandings, omissions, or errors may occur. 
   * - The information returned by both features originates from third-party public networks. DTS does not verify, review, or endorse this information. The content does not represent the views or positions of DTS. The original sources are responsible for its authenticity, accuracy, completeness, timeliness, and legality. 
   * - DTS makes no express or implied warranties regarding the accuracy, completeness, timeliness, legality, security, or fitness for a particular purpose of the search and collection results. DTS also does not guarantee that the service will always be available, uninterrupted, or error-free. 
   * - You must evaluate and bear the risks of using the results. Before using the results for decision-making, citation, public release, commercial use, or other scenarios, verify the content and comply with relevant laws, regulations, and the terms and intellectual property requirements of third-party websites. You are solely responsible for any losses or disputes arising from the use of the results.
   * - The results do not constitute professional advice in legal, medical, financial, investment, or other fields. For important matters, consult qualified professionals.
   * 
   * @param tmpReq - WebSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WebSearchResponse
   */
  async webSearchWithOptions(tmpReq: $_model.WebSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.WebSearchResponse> {
    tmpReq.validate();
    let request = new $_model.WebSearchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.reserved)) {
      request.reservedShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.reserved, "Reserved", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.includeOriginalUrl)) {
      query["IncludeOriginalUrl"] = request.includeOriginalUrl;
    }

    if (!$dara.isNull(request.includeScreenshot)) {
      query["IncludeScreenshot"] = request.includeScreenshot;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.reservedShrink)) {
      query["Reserved"] = request.reservedShrink;
    }

    if (!$dara.isNull(request.searchEngine)) {
      query["SearchEngine"] = request.searchEngine;
    }

    if (!$dara.isNull(request.urlScopeDomains)) {
      query["UrlScopeDomains"] = request.urlScopeDomains;
    }

    if (!$dara.isNull(request.urlScopeMode)) {
      query["UrlScopeMode"] = request.urlScopeMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "WebSearch",
      version: "2026-04-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.WebSearchResponse>(await this.callApi(params, req, runtime), new $_model.WebSearchResponse({}));
  }

  /**
   * Searches the web.
   * 
   * @remarks
   * - Region: Supports China North 2 (Beijing, `cn-beijing`) and Hong Kong (China) (`cn-hongkong`).
   * - Billing: Free during the public preview. No fees are charged.
   * - SLA: This feature is not covered by the DTS Service-Level Agreement (SLA).
   * General notes:
   * - WebFetch and WebSearch are AI-based automated information retrieval tools. Search keywords, target web pages, and content extraction results are automatically generated and processed by DTS based on your instructions. Misunderstandings, omissions, or errors may occur. 
   * - The information returned by both features originates from third-party public networks. DTS does not verify, review, or endorse this information. The content does not represent the views or positions of DTS. The original sources are responsible for its authenticity, accuracy, completeness, timeliness, and legality. 
   * - DTS makes no express or implied warranties regarding the accuracy, completeness, timeliness, legality, security, or fitness for a particular purpose of the search and collection results. DTS also does not guarantee that the service will always be available, uninterrupted, or error-free. 
   * - You must evaluate and bear the risks of using the results. Before using the results for decision-making, citation, public release, commercial use, or other scenarios, verify the content and comply with relevant laws, regulations, and the terms and intellectual property requirements of third-party websites. You are solely responsible for any losses or disputes arising from the use of the results.
   * - The results do not constitute professional advice in legal, medical, financial, investment, or other fields. For important matters, consult qualified professionals.
   * 
   * @param request - WebSearchRequest
   * @returns WebSearchResponse
   */
  async webSearch(request: $_model.WebSearchRequest): Promise<$_model.WebSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.webSearchWithOptions(request, runtime);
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
