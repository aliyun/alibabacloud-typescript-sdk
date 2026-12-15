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
    this._productId = "AccessAnalyzer";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("accessanalyzer", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Archives findings that match the specified archive rule.
   * 
   * @param request - ApplyArchiveRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyArchiveRuleResponse
   */
  async applyArchiveRuleWithOptions(request: $_model.ApplyArchiveRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyArchiveRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyArchiveRule",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyArchiveRuleResponse>(await this.callApi(params, req, runtime), new $_model.ApplyArchiveRuleResponse({}));
  }

  /**
   * Archives findings that match the specified archive rule.
   * 
   * @param request - ApplyArchiveRuleRequest
   * @returns ApplyArchiveRuleResponse
   */
  async applyArchiveRule(request: $_model.ApplyArchiveRuleRequest): Promise<$_model.ApplyArchiveRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.applyArchiveRuleWithOptions(request, runtime);
  }

  /**
   * Creates a new Analyzer to analyze over-privileged access or external access for an account or resource directory.
   * 
   * @param request - CreateAnalyzerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAnalyzerResponse
   */
  async createAnalyzerWithOptions(request: $_model.CreateAnalyzerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAnalyzerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.configuration)) {
      bodyFlat["Configuration"] = request.configuration;
    }

    if (!$dara.isNull(request.scope)) {
      body["Scope"] = request.scope;
    }

    if (!$dara.isNull(request.type)) {
      body["Type"] = request.type;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAnalyzer",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAnalyzerResponse>(await this.callApi(params, req, runtime), new $_model.CreateAnalyzerResponse({}));
  }

  /**
   * Creates a new Analyzer to analyze over-privileged access or external access for an account or resource directory.
   * 
   * @param request - CreateAnalyzerRequest
   * @returns CreateAnalyzerResponse
   */
  async createAnalyzer(request: $_model.CreateAnalyzerRequest): Promise<$_model.CreateAnalyzerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAnalyzerWithOptions(request, runtime);
  }

  /**
   * Creates an archive rule for an analyzer to automatically archive findings that meet the specified conditions.
   * 
   * @remarks
   * Note: The Filter field does not support Status as a filter key. You can create a maximum of 100 archive rules for each analyzer.
   * 
   * @param request - CreateArchiveRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateArchiveRuleResponse
   */
  async createArchiveRuleWithOptions(request: $_model.CreateArchiveRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateArchiveRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      bodyFlat["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.ruleName)) {
      body["RuleName"] = request.ruleName;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateArchiveRule",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateArchiveRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateArchiveRuleResponse({}));
  }

  /**
   * Creates an archive rule for an analyzer to automatically archive findings that meet the specified conditions.
   * 
   * @remarks
   * Note: The Filter field does not support Status as a filter key. You can create a maximum of 100 archive rules for each analyzer.
   * 
   * @param request - CreateArchiveRuleRequest
   * @returns CreateArchiveRuleResponse
   */
  async createArchiveRule(request: $_model.CreateArchiveRuleRequest): Promise<$_model.CreateArchiveRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createArchiveRuleWithOptions(request, runtime);
  }

  /**
   * Deletes an Analyzer with the specified name.
   * 
   * @param request - DeleteAnalyzerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAnalyzerResponse
   */
  async deleteAnalyzerWithOptions(request: $_model.DeleteAnalyzerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAnalyzerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAnalyzer",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAnalyzerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAnalyzerResponse({}));
  }

  /**
   * Deletes an Analyzer with the specified name.
   * 
   * @param request - DeleteAnalyzerRequest
   * @returns DeleteAnalyzerResponse
   */
  async deleteAnalyzer(request: $_model.DeleteAnalyzerRequest): Promise<$_model.DeleteAnalyzerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAnalyzerWithOptions(request, runtime);
  }

  /**
   * Deletes an archive rule under a specified Analyzer.
   * 
   * @param request - DeleteArchiveRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteArchiveRuleResponse
   */
  async deleteArchiveRuleWithOptions(request: $_model.DeleteArchiveRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteArchiveRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.ruleName)) {
      body["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteArchiveRule",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteArchiveRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteArchiveRuleResponse({}));
  }

  /**
   * Deletes an archive rule under a specified Analyzer.
   * 
   * @param request - DeleteArchiveRuleRequest
   * @returns DeleteArchiveRuleResponse
   */
  async deleteArchiveRule(request: $_model.DeleteArchiveRuleRequest): Promise<$_model.DeleteArchiveRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteArchiveRuleWithOptions(request, runtime);
  }

  /**
   * Generates governance recommendations based on the specified analyzer and finding.
   * 
   * @param request - GenerateFindingRecommendationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateFindingRecommendationResponse
   */
  async generateFindingRecommendationWithOptions(request: $_model.GenerateFindingRecommendationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateFindingRecommendationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.findingId)) {
      query["FindingId"] = request.findingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateFindingRecommendation",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateFindingRecommendationResponse>(await this.callApi(params, req, runtime), new $_model.GenerateFindingRecommendationResponse({}));
  }

  /**
   * Generates governance recommendations based on the specified analyzer and finding.
   * 
   * @param request - GenerateFindingRecommendationRequest
   * @returns GenerateFindingRecommendationResponse
   */
  async generateFindingRecommendation(request: $_model.GenerateFindingRecommendationRequest): Promise<$_model.GenerateFindingRecommendationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.generateFindingRecommendationWithOptions(request, runtime);
  }

  /**
   * Queries the analysis details of a specified resource in Analyzer.
   * 
   * @param request - GetAnalyzedResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAnalyzedResourceResponse
   */
  async getAnalyzedResourceWithOptions(request: $_model.GetAnalyzedResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAnalyzedResourceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAnalyzedResource",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAnalyzedResourceResponse>(await this.callApi(params, req, runtime), new $_model.GetAnalyzedResourceResponse({}));
  }

  /**
   * Queries the analysis details of a specified resource in Analyzer.
   * 
   * @param request - GetAnalyzedResourceRequest
   * @returns GetAnalyzedResourceResponse
   */
  async getAnalyzedResource(request: $_model.GetAnalyzedResourceRequest): Promise<$_model.GetAnalyzedResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAnalyzedResourceWithOptions(request, runtime);
  }

  /**
   * Queries the details of an Analyzer with the specified name.
   * 
   * @param request - GetAnalyzerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAnalyzerResponse
   */
  async getAnalyzerWithOptions(request: $_model.GetAnalyzerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAnalyzerResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAnalyzer",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAnalyzerResponse>(await this.callApi(params, req, runtime), new $_model.GetAnalyzerResponse({}));
  }

  /**
   * Queries the details of an Analyzer with the specified name.
   * 
   * @param request - GetAnalyzerRequest
   * @returns GetAnalyzerResponse
   */
  async getAnalyzer(request: $_model.GetAnalyzerRequest): Promise<$_model.GetAnalyzerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAnalyzerWithOptions(request, runtime);
  }

  /**
   * Queries the details of an archive rule under a specified analyzer.
   * 
   * @param request - GetArchiveRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetArchiveRuleResponse
   */
  async getArchiveRuleWithOptions(request: $_model.GetArchiveRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetArchiveRuleResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetArchiveRule",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetArchiveRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetArchiveRuleResponse({}));
  }

  /**
   * Queries the details of an archive rule under a specified analyzer.
   * 
   * @param request - GetArchiveRuleRequest
   * @returns GetArchiveRuleResponse
   */
  async getArchiveRule(request: $_model.GetArchiveRuleRequest): Promise<$_model.GetArchiveRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getArchiveRuleWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified finding.
   * 
   * @param request - GetFindingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFindingResponse
   */
  async getFindingWithOptions(request: $_model.GetFindingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFindingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.findingId)) {
      query["FindingId"] = request.findingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFinding",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFindingResponse>(await this.callApi(params, req, runtime), new $_model.GetFindingResponse({}));
  }

  /**
   * Queries the details of a specified finding.
   * 
   * @param request - GetFindingRequest
   * @returns GetFindingResponse
   */
  async getFinding(request: $_model.GetFindingRequest): Promise<$_model.GetFindingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFindingWithOptions(request, runtime);
  }

  /**
   * Queries the governance recommendations generated for a specified finding.
   * 
   * @param request - GetFindingRecommendationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFindingRecommendationResponse
   */
  async getFindingRecommendationWithOptions(request: $_model.GetFindingRecommendationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFindingRecommendationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.findingId)) {
      query["FindingId"] = request.findingId;
    }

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
      action: "GetFindingRecommendation",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFindingRecommendationResponse>(await this.callApi(params, req, runtime), new $_model.GetFindingRecommendationResponse({}));
  }

  /**
   * Queries the governance recommendations generated for a specified finding.
   * 
   * @param request - GetFindingRecommendationRequest
   * @returns GetFindingRecommendationResponse
   */
  async getFindingRecommendation(request: $_model.GetFindingRecommendationRequest): Promise<$_model.GetFindingRecommendationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFindingRecommendationWithOptions(request, runtime);
  }

  /**
   * Retrieves the statistics information of analysis results for a specified analyzer.
   * 
   * @param request - GetFindingsStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFindingsStatisticsResponse
   */
  async getFindingsStatisticsWithOptions(request: $_model.GetFindingsStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFindingsStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFindingsStatistics",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFindingsStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.GetFindingsStatisticsResponse({}));
  }

  /**
   * Retrieves the statistics information of analysis results for a specified analyzer.
   * 
   * @param request - GetFindingsStatisticsRequest
   * @returns GetFindingsStatisticsResponse
   */
  async getFindingsStatistics(request: $_model.GetFindingsStatisticsRequest): Promise<$_model.GetFindingsStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFindingsStatisticsWithOptions(request, runtime);
  }

  /**
   * Lists the analyzed resources.
   * 
   * @param request - ListAnalyzedResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAnalyzedResourcesResponse
   */
  async listAnalyzedResourcesWithOptions(request: $_model.ListAnalyzedResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAnalyzedResourcesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAnalyzedResources",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAnalyzedResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListAnalyzedResourcesResponse({}));
  }

  /**
   * Lists the analyzed resources.
   * 
   * @param request - ListAnalyzedResourcesRequest
   * @returns ListAnalyzedResourcesResponse
   */
  async listAnalyzedResources(request: $_model.ListAnalyzedResourcesRequest): Promise<$_model.ListAnalyzedResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAnalyzedResourcesWithOptions(request, runtime);
  }

  /**
   * Lists all analyzers and supports filtering results based on specified conditions.
   * 
   * @param request - ListAnalyzersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAnalyzersResponse
   */
  async listAnalyzersWithOptions(request: $_model.ListAnalyzersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAnalyzersResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAnalyzers",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAnalyzersResponse>(await this.callApi(params, req, runtime), new $_model.ListAnalyzersResponse({}));
  }

  /**
   * Lists all analyzers and supports filtering results based on specified conditions.
   * 
   * @param request - ListAnalyzersRequest
   * @returns ListAnalyzersResponse
   */
  async listAnalyzers(request: $_model.ListAnalyzersRequest): Promise<$_model.ListAnalyzersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAnalyzersWithOptions(request, runtime);
  }

  /**
   * Queries all archive rules under a specified analyzer.
   * 
   * @param request - ListArchiveRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListArchiveRulesResponse
   */
  async listArchiveRulesWithOptions(request: $_model.ListArchiveRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListArchiveRulesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListArchiveRules",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListArchiveRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListArchiveRulesResponse({}));
  }

  /**
   * Queries all archive rules under a specified analyzer.
   * 
   * @param request - ListArchiveRulesRequest
   * @returns ListArchiveRulesResponse
   */
  async listArchiveRules(request: $_model.ListArchiveRulesRequest): Promise<$_model.ListArchiveRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listArchiveRulesWithOptions(request, runtime);
  }

  /**
   * Lists all findings under a specified analyzer. You can filter results by specifying filter conditions.
   * 
   * @param request - ListFindingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFindingsResponse
   */
  async listFindingsWithOptions(request: $_model.ListFindingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFindingsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFindings",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFindingsResponse>(await this.callApi(params, req, runtime), new $_model.ListFindingsResponse({}));
  }

  /**
   * Lists all findings under a specified analyzer. You can filter results by specifying filter conditions.
   * 
   * @param request - ListFindingsRequest
   * @returns ListFindingsResponse
   */
  async listFindings(request: $_model.ListFindingsRequest): Promise<$_model.ListFindingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFindingsWithOptions(request, runtime);
  }

  /**
   * Initiates an analysis scan for a specified resource.
   * 
   * @param request - StartResourceScanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartResourceScanResponse
   */
  async startResourceScanWithOptions(request: $_model.StartResourceScanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartResourceScanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyzerName)) {
      query["AnalyzerName"] = request.analyzerName;
    }

    if (!$dara.isNull(request.resourceArn)) {
      query["ResourceArn"] = request.resourceArn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartResourceScan",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartResourceScanResponse>(await this.callApi(params, req, runtime), new $_model.StartResourceScanResponse({}));
  }

  /**
   * Initiates an analysis scan for a specified resource.
   * 
   * @param request - StartResourceScanRequest
   * @returns StartResourceScanResponse
   */
  async startResourceScan(request: $_model.StartResourceScanRequest): Promise<$_model.StartResourceScanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startResourceScanWithOptions(request, runtime);
  }

  /**
   * Updates an existing archive rule.
   * 
   * @param request - UpdateArchiveRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateArchiveRuleResponse
   */
  async updateArchiveRuleWithOptions(request: $_model.UpdateArchiveRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateArchiveRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      bodyFlat["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.ruleName)) {
      body["RuleName"] = request.ruleName;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateArchiveRule",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateArchiveRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateArchiveRuleResponse({}));
  }

  /**
   * Updates an existing archive rule.
   * 
   * @param request - UpdateArchiveRuleRequest
   * @returns UpdateArchiveRuleResponse
   */
  async updateArchiveRule(request: $_model.UpdateArchiveRuleRequest): Promise<$_model.UpdateArchiveRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateArchiveRuleWithOptions(request, runtime);
  }

  /**
   * Modifies the status of one or more specified findings. Findings with a resolved status cannot be modified.
   * 
   * @param request - UpdateFindingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFindingsResponse
   */
  async updateFindingsWithOptions(request: $_model.UpdateFindingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFindingsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.analyzerName)) {
      body["AnalyzerName"] = request.analyzerName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.findingIds)) {
      bodyFlat["FindingIds"] = request.findingIds;
    }

    if (!$dara.isNull(request.resourceArn)) {
      body["ResourceArn"] = request.resourceArn;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFindings",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFindingsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFindingsResponse({}));
  }

  /**
   * Modifies the status of one or more specified findings. Findings with a resolved status cannot be modified.
   * 
   * @param request - UpdateFindingsRequest
   * @returns UpdateFindingsResponse
   */
  async updateFindings(request: $_model.UpdateFindingsRequest): Promise<$_model.UpdateFindingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateFindingsWithOptions(request, runtime);
  }

  /**
   * Validates an access policy and returns a list of analysis results.
   * 
   * @param request - ValidatePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidatePolicyResponse
   */
  async validatePolicyWithOptions(request: $_model.ValidatePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidatePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.policyDocument)) {
      body["PolicyDocument"] = request.policyDocument;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.validatePolicyResourceType)) {
      body["ValidatePolicyResourceType"] = request.validatePolicyResourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidatePolicy",
      version: "2024-02-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidatePolicyResponse>(await this.callApi(params, req, runtime), new $_model.ValidatePolicyResponse({}));
  }

  /**
   * Validates an access policy and returns a list of analysis results.
   * 
   * @param request - ValidatePolicyRequest
   * @returns ValidatePolicyResponse
   */
  async validatePolicy(request: $_model.ValidatePolicyRequest): Promise<$_model.ValidatePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validatePolicyWithOptions(request, runtime);
  }

}
