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
    this._productId = "BDRC";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("bdrc", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Archives a specified session. After the session is archived, it becomes read-only. You can view historical events but cannot send messages or make modifications.
   * 
   * @param request - ArchiveAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ArchiveAgentSessionResponse
   */
  async archiveAgentSessionWithOptions(SessionId: string, request: $_model.ArchiveAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ArchiveAgentSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ArchiveAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/archive`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ArchiveAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.ArchiveAgentSessionResponse({}));
  }

  /**
   * Archives a specified session. After the session is archived, it becomes read-only. You can view historical events but cannot send messages or make modifications.
   * 
   * @param request - ArchiveAgentSessionRequest
   * @returns ArchiveAgentSessionResponse
   */
  async archiveAgentSession(SessionId: string, request: $_model.ArchiveAgentSessionRequest): Promise<$_model.ArchiveAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.archiveAgentSessionWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Checks data protection scoring rules. Calling this operation triggers an asynchronous task to check whether your resources meet the requirements of data protection scoring.
   * 
   * @param request - CheckRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckRulesResponse
   */
  async checkRulesWithOptions(request: $_model.CheckRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceArn)) {
      body["ResourceArn"] = request.resourceArn;
    }

    if (!$dara.isNull(request.ruleId)) {
      body["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckRules",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/rules/check`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckRulesResponse>(await this.callApi(params, req, runtime), new $_model.CheckRulesResponse({}));
  }

  /**
   * Checks data protection scoring rules. Calling this operation triggers an asynchronous task to check whether your resources meet the requirements of data protection scoring.
   * 
   * @param request - CheckRulesRequest
   * @returns CheckRulesResponse
   */
  async checkRules(request: $_model.CheckRulesRequest): Promise<$_model.CheckRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkRulesWithOptions(request, headers, runtime);
  }

  /**
   * Closes the data disaster recovery center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseBdrcServiceResponse
   */
  async closeBdrcServiceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CloseBdrcServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseBdrcService",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/service/close`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseBdrcServiceResponse>(await this.callApi(params, req, runtime), new $_model.CloseBdrcServiceResponse({}));
  }

  /**
   * Closes the data disaster recovery center.
   * @returns CloseBdrcServiceResponse
   */
  async closeBdrcService(): Promise<$_model.CloseBdrcServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.closeBdrcServiceWithOptions(headers, runtime);
  }

  /**
   * Creates a Data Protection Expert agent session and returns the session ID. After the session is created, you can call SendAgentMessage to send messages.
   * 
   * @param request - CreateAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentSessionResponse
   */
  async createAgentSessionWithOptions(request: $_model.CreateAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.title)) {
      body["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentSessionResponse({}));
  }

  /**
   * Creates a Data Protection Expert agent session and returns the session ID. After the session is created, you can call SendAgentMessage to send messages.
   * 
   * @param request - CreateAgentSessionRequest
   * @returns CreateAgentSessionResponse
   */
  async createAgentSession(request: $_model.CreateAgentSessionRequest): Promise<$_model.CreateAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAgentSessionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a protection policy.
   * 
   * @param tmpReq - CreateProtectionPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProtectionPolicyResponse
   */
  async createProtectionPolicyWithOptions(tmpReq: $_model.CreateProtectionPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProtectionPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.CreateProtectionPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.boundResourceCategoryIds)) {
      request.boundResourceCategoryIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.boundResourceCategoryIds, "BoundResourceCategoryIds", "json");
    }

    if (!$dara.isNull(tmpReq.subProtectionPolicies)) {
      request.subProtectionPoliciesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subProtectionPolicies, "SubProtectionPolicies", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.boundResourceCategoryIdsShrink)) {
      body["BoundResourceCategoryIds"] = request.boundResourceCategoryIdsShrink;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.protectionPolicyName)) {
      body["ProtectionPolicyName"] = request.protectionPolicyName;
    }

    if (!$dara.isNull(request.protectionPolicyRegionId)) {
      body["ProtectionPolicyRegionId"] = request.protectionPolicyRegionId;
    }

    if (!$dara.isNull(request.subProtectionPoliciesShrink)) {
      body["SubProtectionPolicies"] = request.subProtectionPoliciesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProtectionPolicy",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProtectionPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateProtectionPolicyResponse({}));
  }

  /**
   * Creates a protection policy.
   * 
   * @param request - CreateProtectionPolicyRequest
   * @returns CreateProtectionPolicyResponse
   */
  async createProtectionPolicy(request: $_model.CreateProtectionPolicyRequest): Promise<$_model.CreateProtectionPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createProtectionPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a resource category.
   * 
   * @param request - CreateResourceCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceCategoryResponse
   */
  async createResourceCategoryWithOptions(request: $_model.CreateResourceCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceCategoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceCategoryName)) {
      body["ResourceCategoryName"] = request.resourceCategoryName;
    }

    if (!$dara.isNull(request.resourceMatcher)) {
      body["ResourceMatcher"] = request.resourceMatcher;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResourceCategory",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resource-categories/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceCategoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceCategoryResponse({}));
  }

  /**
   * Creates a resource category.
   * 
   * @param request - CreateResourceCategoryRequest
   * @returns CreateResourceCategoryResponse
   */
  async createResourceCategory(request: $_model.CreateResourceCategoryRequest): Promise<$_model.CreateResourceCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createResourceCategoryWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a specified session and its associated events and file resources. This operation is irreversible.
   * 
   * @param request - DeleteAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentSessionResponse
   */
  async deleteAgentSessionWithOptions(SessionId: string, request: $_model.DeleteAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentSessionResponse({}));
  }

  /**
   * Deletes a specified session and its associated events and file resources. This operation is irreversible.
   * 
   * @param request - DeleteAgentSessionRequest
   * @returns DeleteAgentSessionResponse
   */
  async deleteAgentSession(SessionId: string, request: $_model.DeleteAgentSessionRequest): Promise<$_model.DeleteAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentSessionWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Deletes a protection policy.
   * 
   * @param request - DeleteProtectionPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProtectionPolicyResponse
   */
  async deleteProtectionPolicyWithOptions(ProtectionPolicyId: string, request: $_model.DeleteProtectionPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProtectionPolicyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProtectionPolicy",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies/${$dara.URL.percentEncode(ProtectionPolicyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProtectionPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProtectionPolicyResponse({}));
  }

  /**
   * Deletes a protection policy.
   * 
   * @param request - DeleteProtectionPolicyRequest
   * @returns DeleteProtectionPolicyResponse
   */
  async deleteProtectionPolicy(ProtectionPolicyId: string, request: $_model.DeleteProtectionPolicyRequest): Promise<$_model.DeleteProtectionPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteProtectionPolicyWithOptions(ProtectionPolicyId, request, headers, runtime);
  }

  /**
   * Deletes a resource category.
   * 
   * @param request - DeleteResourceCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceCategoryResponse
   */
  async deleteResourceCategoryWithOptions(request: $_model.DeleteResourceCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceCategoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceCategoryId)) {
      body["ResourceCategoryId"] = request.resourceCategoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceCategory",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resource-categories/delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceCategoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceCategoryResponse({}));
  }

  /**
   * Deletes a resource category.
   * 
   * @param request - DeleteResourceCategoryRequest
   * @returns DeleteResourceCategoryResponse
   */
  async deleteResourceCategory(request: $_model.DeleteResourceCategoryRequest): Promise<$_model.DeleteResourceCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteResourceCategoryWithOptions(request, headers, runtime);
  }

  /**
   * Queries the check results of data protection rules.
   * 
   * @param request - DescribeCheckDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCheckDetailsResponse
   */
  async describeCheckDetailsWithOptions(request: $_model.DescribeCheckDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCheckDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceArn)) {
      query["ResourceArn"] = request.resourceArn;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCheckDetails",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/check-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCheckDetailsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCheckDetailsResponse({}));
  }

  /**
   * Queries the check results of data protection rules.
   * 
   * @param request - DescribeCheckDetailsRequest
   * @returns DescribeCheckDetailsResponse
   */
  async describeCheckDetails(request: $_model.DescribeCheckDetailsRequest): Promise<$_model.DescribeCheckDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeCheckDetailsWithOptions(request, headers, runtime);
  }

  /**
   * Queries statistics information on data redundancy types for cloud services.
   * 
   * @param tmpReq - DescribeProductDataRedundancyTypeStatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProductDataRedundancyTypeStatResponse
   */
  async describeProductDataRedundancyTypeStatWithOptions(tmpReq: $_model.DescribeProductDataRedundancyTypeStatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProductDataRedundancyTypeStatResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeProductDataRedundancyTypeStatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceOwnerIds)) {
      request.resourceOwnerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceOwnerIds, "ResourceOwnerIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceOwnerIdsShrink)) {
      query["ResourceOwnerIds"] = request.resourceOwnerIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProductDataRedundancyTypeStat",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/products/data-redundancy-type-stat`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProductDataRedundancyTypeStatResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProductDataRedundancyTypeStatResponse({}));
  }

  /**
   * Queries statistics information on data redundancy types for cloud services.
   * 
   * @param request - DescribeProductDataRedundancyTypeStatRequest
   * @returns DescribeProductDataRedundancyTypeStatResponse
   */
  async describeProductDataRedundancyTypeStat(request: $_model.DescribeProductDataRedundancyTypeStatRequest): Promise<$_model.DescribeProductDataRedundancyTypeStatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeProductDataRedundancyTypeStatWithOptions(request, headers, runtime);
  }

  /**
   * Queries the data protection score status of cloud services.
   * 
   * @param tmpReq - DescribeProductsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProductsResponse
   */
  async describeProductsWithOptions(tmpReq: $_model.DescribeProductsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProductsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeProductsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceOwnerIds)) {
      request.resourceOwnerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceOwnerIds, "ResourceOwnerIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceOwnerIdsShrink)) {
      query["ResourceOwnerIds"] = request.resourceOwnerIdsShrink;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProducts",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/products`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProductsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProductsResponse({}));
  }

  /**
   * Queries the data protection score status of cloud services.
   * 
   * @param request - DescribeProductsRequest
   * @returns DescribeProductsResponse
   */
  async describeProducts(request: $_model.DescribeProductsRequest): Promise<$_model.DescribeProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeProductsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of regions. BDRC is a centralized service. This operation is used for features that are related to specific regions.
   * 
   * @remarks
   * BDRC is a centralized service. This operation is used for features that are related to specific regions.
   * 
   * @param request - DescribeRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the list of regions. BDRC is a centralized service. This operation is used for features that are related to specific regions.
   * 
   * @remarks
   * BDRC is a centralized service. This operation is used for features that are related to specific regions.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRegionsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of resources.
   * 
   * @param tmpReq - DescribeResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourcesResponse
   */
  async describeResourcesWithOptions(tmpReq: $_model.DescribeResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceOwnerIds)) {
      request.resourceOwnerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceOwnerIds, "ResourceOwnerIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataRedundancyType)) {
      query["DataRedundancyType"] = request.dataRedundancyType;
    }

    if (!$dara.isNull(request.failedRuleTemplate)) {
      query["FailedRuleTemplate"] = request.failedRuleTemplate;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceArn)) {
      query["ResourceArn"] = request.resourceArn;
    }

    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerIdsShrink)) {
      query["ResourceOwnerIds"] = request.resourceOwnerIdsShrink;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.sortBy)) {
      query["SortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["SortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.storageClass)) {
      query["StorageClass"] = request.storageClass;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResources",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourcesResponse({}));
  }

  /**
   * Queries a list of resources.
   * 
   * @param request - DescribeResourcesRequest
   * @returns DescribeResourcesResponse
   */
  async describeResources(request: $_model.DescribeResourcesRequest): Promise<$_model.DescribeResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of data protection rules.
   * 
   * @param tmpReq - DescribeRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRulesResponse
   */
  async describeRulesWithOptions(tmpReq: $_model.DescribeRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceOwnerIds)) {
      request.resourceOwnerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceOwnerIds, "ResourceOwnerIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceOwnerIdsShrink)) {
      query["ResourceOwnerIds"] = request.resourceOwnerIdsShrink;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRules",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRulesResponse({}));
  }

  /**
   * Queries a list of data protection rules.
   * 
   * @param request - DescribeRulesRequest
   * @returns DescribeRulesResponse
   */
  async describeRules(request: $_model.DescribeRulesRequest): Promise<$_model.DescribeRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRulesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of an asynchronous task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTaskResponse
   */
  async describeTaskWithOptions(TaskId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTaskResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTask",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/tasks/${$dara.URL.percentEncode(TaskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTaskResponse({}));
  }

  /**
   * Queries the details of an asynchronous task.
   * @returns DescribeTaskResponse
   */
  async describeTask(TaskId: string): Promise<$_model.DescribeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeTaskWithOptions(TaskId, headers, runtime);
  }

  /**
   * Queries the list of asynchronous tasks.
   * 
   * @param request - DescribeTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTasksResponse
   */
  async describeTasksWithOptions(request: $_model.DescribeTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.taskStatus)) {
      query["TaskStatus"] = request.taskStatus;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTasks",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTasksResponse({}));
  }

  /**
   * Queries the list of asynchronous tasks.
   * 
   * @param request - DescribeTasksRequest
   * @returns DescribeTasksResponse
   */
  async describeTasks(request: $_model.DescribeTasksRequest): Promise<$_model.DescribeTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeTasksWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of resources with the most risks.
   * 
   * @param tmpReq - DescribeTopRiskyResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTopRiskyResourcesResponse
   */
  async describeTopRiskyResourcesWithOptions(tmpReq: $_model.DescribeTopRiskyResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTopRiskyResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeTopRiskyResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceOwnerIds)) {
      request.resourceOwnerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceOwnerIds, "ResourceOwnerIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceOwnerIdsShrink)) {
      query["ResourceOwnerIds"] = request.resourceOwnerIdsShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTopRiskyResources",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources/top-risky`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTopRiskyResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTopRiskyResourcesResponse({}));
  }

  /**
   * Queries the list of resources with the most risks.
   * 
   * @param request - DescribeTopRiskyResourcesRequest
   * @returns DescribeTopRiskyResourcesResponse
   */
  async describeTopRiskyResources(request: $_model.DescribeTopRiskyResourcesRequest): Promise<$_model.DescribeTopRiskyResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeTopRiskyResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Disables the data protection scoring for a cloud service.
   * 
   * @param request - DisableCheckProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableCheckProductResponse
   */
  async disableCheckProductWithOptions(request: $_model.DisableCheckProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableCheckProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableCheckProduct",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/products/disable-check`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableCheckProductResponse>(await this.callApi(params, req, runtime), new $_model.DisableCheckProductResponse({}));
  }

  /**
   * Disables the data protection scoring for a cloud service.
   * 
   * @param request - DisableCheckProductRequest
   * @returns DisableCheckProductResponse
   */
  async disableCheckProduct(request: $_model.DisableCheckProductRequest): Promise<$_model.DisableCheckProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableCheckProductWithOptions(request, headers, runtime);
  }

  /**
   * Disables the data protection scoring for a resource.
   * 
   * @param request - DisableCheckResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableCheckResourceResponse
   */
  async disableCheckResourceWithOptions(request: $_model.DisableCheckResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableCheckResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceArn)) {
      body["ResourceArn"] = request.resourceArn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableCheckResource",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources/disable-check`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableCheckResourceResponse>(await this.callApi(params, req, runtime), new $_model.DisableCheckResourceResponse({}));
  }

  /**
   * Disables the data protection scoring for a resource.
   * 
   * @param request - DisableCheckResourceRequest
   * @returns DisableCheckResourceResponse
   */
  async disableCheckResource(request: $_model.DisableCheckResourceRequest): Promise<$_model.DisableCheckResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableCheckResourceWithOptions(request, headers, runtime);
  }

  /**
   * Enables the data protection scoring for an Alibaba Cloud service.
   * 
   * @param request - EnableCheckProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableCheckProductResponse
   */
  async enableCheckProductWithOptions(request: $_model.EnableCheckProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableCheckProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableCheckProduct",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/products/enable-check`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableCheckProductResponse>(await this.callApi(params, req, runtime), new $_model.EnableCheckProductResponse({}));
  }

  /**
   * Enables the data protection scoring for an Alibaba Cloud service.
   * 
   * @param request - EnableCheckProductRequest
   * @returns EnableCheckProductResponse
   */
  async enableCheckProduct(request: $_model.EnableCheckProductRequest): Promise<$_model.EnableCheckProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableCheckProductWithOptions(request, headers, runtime);
  }

  /**
   * Enables the data protection score for a single resource.
   * 
   * @param request - EnableCheckResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableCheckResourceResponse
   */
  async enableCheckResourceWithOptions(request: $_model.EnableCheckResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableCheckResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceArn)) {
      body["ResourceArn"] = request.resourceArn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableCheckResource",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources/enable-check`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableCheckResourceResponse>(await this.callApi(params, req, runtime), new $_model.EnableCheckResourceResponse({}));
  }

  /**
   * Enables the data protection score for a single resource.
   * 
   * @param request - EnableCheckResourceRequest
   * @returns EnableCheckResourceResponse
   */
  async enableCheckResource(request: $_model.EnableCheckResourceRequest): Promise<$_model.EnableCheckResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableCheckResourceWithOptions(request, headers, runtime);
  }

  /**
   * Enables cross-account management. Only a BDRC delegated administrator can call this operation. This operation starts the trusted service on the resource directory side.
   * 
   * @param request - EnableCrossAccountManagementRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableCrossAccountManagementResponse
   */
  async enableCrossAccountManagementWithOptions(request: $_model.EnableCrossAccountManagementRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableCrossAccountManagementResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableCrossAccountManagement",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/cross-accounts/enable-management`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableCrossAccountManagementResponse>(await this.callApi(params, req, runtime), new $_model.EnableCrossAccountManagementResponse({}));
  }

  /**
   * Enables cross-account management. Only a BDRC delegated administrator can call this operation. This operation starts the trusted service on the resource directory side.
   * 
   * @param request - EnableCrossAccountManagementRequest
   * @returns EnableCrossAccountManagementResponse
   */
  async enableCrossAccountManagement(request: $_model.EnableCrossAccountManagementRequest): Promise<$_model.EnableCrossAccountManagementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableCrossAccountManagementWithOptions(request, headers, runtime);
  }

  /**
   * Generates a temporary download URL for a file generated in a session. You must regenerate the URL after it expires.
   * 
   * @param request - GenerateAgentFileDownloadLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateAgentFileDownloadLinkResponse
   */
  async generateAgentFileDownloadLinkWithOptions(FileId: string, request: $_model.GenerateAgentFileDownloadLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateAgentFileDownloadLinkResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateAgentFileDownloadLink",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/files/${$dara.URL.percentEncode(FileId)}/generate-download-link`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateAgentFileDownloadLinkResponse>(await this.callApi(params, req, runtime), new $_model.GenerateAgentFileDownloadLinkResponse({}));
  }

  /**
   * Generates a temporary download URL for a file generated in a session. You must regenerate the URL after it expires.
   * 
   * @param request - GenerateAgentFileDownloadLinkRequest
   * @returns GenerateAgentFileDownloadLinkResponse
   */
  async generateAgentFileDownloadLink(FileId: string, request: $_model.GenerateAgentFileDownloadLinkRequest): Promise<$_model.GenerateAgentFileDownloadLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.generateAgentFileDownloadLinkWithOptions(FileId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified session, including the session title, creation time, last message time, and archiving time.
   * 
   * @param request - GetAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentSessionResponse
   */
  async getAgentSessionWithOptions(SessionId: string, request: $_model.GetAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentSessionResponse({}));
  }

  /**
   * Queries the details of a specified session, including the session title, creation time, last message time, and archiving time.
   * 
   * @param request - GetAgentSessionRequest
   * @returns GetAgentSessionResponse
   */
  async getAgentSession(SessionId: string, request: $_model.GetAgentSessionRequest): Promise<$_model.GetAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentSessionWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Queries the activation status and activation time of the Data Protection Expert Agent service. If the service is not activated or is closed, the AgentServiceNotOpened error code is returned.
   * 
   * @param request - GetBdrcAgentServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBdrcAgentServiceResponse
   */
  async getBdrcAgentServiceWithOptions(request: $_model.GetBdrcAgentServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBdrcAgentServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBdrcAgentService",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/service`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBdrcAgentServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetBdrcAgentServiceResponse({}));
  }

  /**
   * Queries the activation status and activation time of the Data Protection Expert Agent service. If the service is not activated or is closed, the AgentServiceNotOpened error code is returned.
   * 
   * @param request - GetBdrcAgentServiceRequest
   * @returns GetBdrcAgentServiceResponse
   */
  async getBdrcAgentService(request: $_model.GetBdrcAgentServiceRequest): Promise<$_model.GetBdrcAgentServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBdrcAgentServiceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the status of the Data Disaster Recovery center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBdrcServiceResponse
   */
  async getBdrcServiceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBdrcServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBdrcService",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/service`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBdrcServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetBdrcServiceResponse({}));
  }

  /**
   * Queries the status of the Data Disaster Recovery center.
   * @returns GetBdrcServiceResponse
   */
  async getBdrcService(): Promise<$_model.GetBdrcServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBdrcServiceWithOptions(headers, runtime);
  }

  /**
   * Retrieves a single message.
   * 
   * @param request - GetMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMessageResponse
   */
  async getMessageWithOptions(MessageId: string, request: $_model.GetMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMessageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMessage",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/messages/${$dara.URL.percentEncode(MessageId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMessageResponse>(await this.callApi(params, req, runtime), new $_model.GetMessageResponse({}));
  }

  /**
   * Retrieves a single message.
   * 
   * @param request - GetMessageRequest
   * @returns GetMessageResponse
   */
  async getMessage(MessageId: string, request: $_model.GetMessageRequest): Promise<$_model.GetMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMessageWithOptions(MessageId, request, headers, runtime);
  }

  /**
   * Retrieves a protection policy.
   * 
   * @param request - GetProtectionPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProtectionPolicyResponse
   */
  async getProtectionPolicyWithOptions(ProtectionPolicyId: string, request: $_model.GetProtectionPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProtectionPolicyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProtectionPolicy",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies/${$dara.URL.percentEncode(ProtectionPolicyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProtectionPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetProtectionPolicyResponse({}));
  }

  /**
   * Retrieves a protection policy.
   * 
   * @param request - GetProtectionPolicyRequest
   * @returns GetProtectionPolicyResponse
   */
  async getProtectionPolicy(ProtectionPolicyId: string, request: $_model.GetProtectionPolicyRequest): Promise<$_model.GetProtectionPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProtectionPolicyWithOptions(ProtectionPolicyId, request, headers, runtime);
  }

  /**
   * Retrieves a single resource category.
   * 
   * @param request - GetResourceCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceCategoryResponse
   */
  async getResourceCategoryWithOptions(request: $_model.GetResourceCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceCategoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceCategory",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resource-categories/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceCategoryResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceCategoryResponse({}));
  }

  /**
   * Retrieves a single resource category.
   * 
   * @param request - GetResourceCategoryRequest
   * @returns GetResourceCategoryResponse
   */
  async getResourceCategory(request: $_model.GetResourceCategoryRequest): Promise<$_model.GetResourceCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getResourceCategoryWithOptions(request, headers, runtime);
  }

  /**
   * Interrupts the task running in a specified session and returns the session to the idle state. Archived sessions cannot be interrupted.
   * 
   * @param request - InterruptAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InterruptAgentSessionResponse
   */
  async interruptAgentSessionWithOptions(SessionId: string, request: $_model.InterruptAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InterruptAgentSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "InterruptAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/interrupt`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InterruptAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.InterruptAgentSessionResponse({}));
  }

  /**
   * Interrupts the task running in a specified session and returns the session to the idle state. Archived sessions cannot be interrupted.
   * 
   * @param request - InterruptAgentSessionRequest
   * @returns InterruptAgentSessionResponse
   */
  async interruptAgentSession(SessionId: string, request: $_model.InterruptAgentSessionRequest): Promise<$_model.InterruptAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.interruptAgentSessionWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the events of a specified session. By default, events are returned in ascending order of processing time. You can use the Order parameter to specify the sort order.
   * 
   * @param request - ListAgentEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentEventsResponse
   */
  async listAgentEventsWithOptions(SessionId: string, request: $_model.ListAgentEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentEvents",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentEventsResponse({}));
  }

  /**
   * Performs a paging query to retrieve the events of a specified session. By default, events are returned in ascending order of processing time. You can use the Order parameter to specify the sort order.
   * 
   * @param request - ListAgentEventsRequest
   * @returns ListAgentEventsResponse
   */
  async listAgentEvents(SessionId: string, request: $_model.ListAgentEventsRequest): Promise<$_model.ListAgentEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentEventsWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Performs a paging query to list the sessions created by the current caller, sorted in descending order by creation time.
   * 
   * @param request - ListAgentSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentSessionsResponse
   */
  async listAgentSessionsWithOptions(request: $_model.ListAgentSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentSessions",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentSessionsResponse({}));
  }

  /**
   * Performs a paging query to list the sessions created by the current caller, sorted in descending order by creation time.
   * 
   * @param request - ListAgentSessionsRequest
   * @returns ListAgentSessionsResponse
   */
  async listAgentSessions(request: $_model.ListAgentSessionsRequest): Promise<$_model.ListAgentSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentSessionsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the list of available skills for the Data Protection Expert agent.
   * 
   * @param request - ListAgentSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentSkillsResponse
   */
  async listAgentSkillsWithOptions(request: $_model.ListAgentSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentSkillsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentSkills",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/skills`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentSkillsResponse({}));
  }

  /**
   * Performs a paging query to retrieve the list of available skills for the Data Protection Expert agent.
   * 
   * @param request - ListAgentSkillsRequest
   * @returns ListAgentSkillsResponse
   */
  async listAgentSkills(request: $_model.ListAgentSkillsRequest): Promise<$_model.ListAgentSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentSkillsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of cross-account management relationships.
   * 
   * @param request - ListCrossAccountsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCrossAccountsResponse
   */
  async listCrossAccountsWithOptions(request: $_model.ListCrossAccountsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCrossAccountsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.crossAccountOwnerId)) {
      query["CrossAccountOwnerId"] = request.crossAccountOwnerId;
    }

    if (!$dara.isNull(request.managementMode)) {
      query["ManagementMode"] = request.managementMode;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.targetId)) {
      query["TargetId"] = request.targetId;
    }

    if (!$dara.isNull(request.targetType)) {
      query["TargetType"] = request.targetType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCrossAccounts",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/cross-accounts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCrossAccountsResponse>(await this.callApi(params, req, runtime), new $_model.ListCrossAccountsResponse({}));
  }

  /**
   * Queries the list of cross-account management relationships.
   * 
   * @param request - ListCrossAccountsRequest
   * @returns ListCrossAccountsResponse
   */
  async listCrossAccounts(request: $_model.ListCrossAccountsRequest): Promise<$_model.ListCrossAccountsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCrossAccountsWithOptions(request, headers, runtime);
  }

  /**
   * Queries messages in batches.
   * 
   * @param request - ListMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMessagesResponse
   */
  async listMessagesWithOptions(request: $_model.ListMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.messageLevel)) {
      query["MessageLevel"] = request.messageLevel;
    }

    if (!$dara.isNull(request.messageTimeEarlierThan)) {
      query["MessageTimeEarlierThan"] = request.messageTimeEarlierThan;
    }

    if (!$dara.isNull(request.messageTimeLaterThan)) {
      query["MessageTimeLaterThan"] = request.messageTimeLaterThan;
    }

    if (!$dara.isNull(request.messageType)) {
      query["MessageType"] = request.messageType;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMessages",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListMessagesResponse({}));
  }

  /**
   * Queries messages in batches.
   * 
   * @param request - ListMessagesRequest
   * @returns ListMessagesResponse
   */
  async listMessages(request: $_model.ListMessagesRequest): Promise<$_model.ListMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMessagesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of protection policies.
   * 
   * @param request - ListProtectionPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProtectionPoliciesResponse
   */
  async listProtectionPoliciesWithOptions(request: $_model.ListProtectionPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProtectionPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.protectionPolicyId)) {
      query["ProtectionPolicyId"] = request.protectionPolicyId;
    }

    if (!$dara.isNull(request.protectionPolicyRegionId)) {
      query["ProtectionPolicyRegionId"] = request.protectionPolicyRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProtectionPolicies",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProtectionPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListProtectionPoliciesResponse({}));
  }

  /**
   * Retrieves a list of protection policies.
   * 
   * @param request - ListProtectionPoliciesRequest
   * @returns ListProtectionPoliciesResponse
   */
  async listProtectionPolicies(request: $_model.ListProtectionPoliciesRequest): Promise<$_model.ListProtectionPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProtectionPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the application history of a protection policy.
   * 
   * @param request - ListProtectionPolicyApplicationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProtectionPolicyApplicationsResponse
   */
  async listProtectionPolicyApplicationsWithOptions(ProtectionPolicyId: string, request: $_model.ListProtectionPolicyApplicationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProtectionPolicyApplicationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applyStatus)) {
      query["ApplyStatus"] = request.applyStatus;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.subProtectionPolicyType)) {
      query["SubProtectionPolicyType"] = request.subProtectionPolicyType;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProtectionPolicyApplications",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies/${$dara.URL.percentEncode(ProtectionPolicyId)}/list-applications`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProtectionPolicyApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListProtectionPolicyApplicationsResponse({}));
  }

  /**
   * Retrieves the application history of a protection policy.
   * 
   * @param request - ListProtectionPolicyApplicationsRequest
   * @returns ListProtectionPolicyApplicationsResponse
   */
  async listProtectionPolicyApplications(ProtectionPolicyId: string, request: $_model.ListProtectionPolicyApplicationsRequest): Promise<$_model.ListProtectionPolicyApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProtectionPolicyApplicationsWithOptions(ProtectionPolicyId, request, headers, runtime);
  }

  /**
   * Retrieves the list of resource categories.
   * 
   * @param request - ListResourceCategoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourceCategoriesResponse
   */
  async listResourceCategoriesWithOptions(request: $_model.ListResourceCategoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourceCategoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceCategoryId)) {
      query["ResourceCategoryId"] = request.resourceCategoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourceCategories",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resource-categories/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourceCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListResourceCategoriesResponse({}));
  }

  /**
   * Retrieves the list of resource categories.
   * 
   * @param request - ListResourceCategoriesRequest
   * @returns ListResourceCategoriesResponse
   */
  async listResourceCategories(request: $_model.ListResourceCategoriesRequest): Promise<$_model.ListResourceCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listResourceCategoriesWithOptions(request, headers, runtime);
  }

  /**
   * Activates the Data Protection Expert Agent service. The service is activated directly without placing an order. If the service is already activated, repeated calls still return a success response to ensure idempotence.
   * 
   * @param request - OpenBdrcAgentServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenBdrcAgentServiceResponse
   */
  async openBdrcAgentServiceWithOptions(request: $_model.OpenBdrcAgentServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenBdrcAgentServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenBdrcAgentService",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/service/open`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenBdrcAgentServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenBdrcAgentServiceResponse({}));
  }

  /**
   * Activates the Data Protection Expert Agent service. The service is activated directly without placing an order. If the service is already activated, repeated calls still return a success response to ensure idempotence.
   * 
   * @param request - OpenBdrcAgentServiceRequest
   * @returns OpenBdrcAgentServiceResponse
   */
  async openBdrcAgentService(request: $_model.OpenBdrcAgentServiceRequest): Promise<$_model.OpenBdrcAgentServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openBdrcAgentServiceWithOptions(request, headers, runtime);
  }

  /**
   * Enables the data disaster recovery center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenBdrcServiceResponse
   */
  async openBdrcServiceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenBdrcServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenBdrcService",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/service/open`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenBdrcServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenBdrcServiceResponse({}));
  }

  /**
   * Enables the data disaster recovery center.
   * @returns OpenBdrcServiceResponse
   */
  async openBdrcService(): Promise<$_model.OpenBdrcServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openBdrcServiceWithOptions(headers, runtime);
  }

  /**
   * Prechecks the resource count.
   * 
   * @param tmpReq - PrecheckResourceCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PrecheckResourceCountResponse
   */
  async precheckResourceCountWithOptions(tmpReq: $_model.PrecheckResourceCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PrecheckResourceCountResponse> {
    tmpReq.validate();
    let request = new $_model.PrecheckResourceCountShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tagResourceMatchers)) {
      request.tagResourceMatchersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagResourceMatchers, "TagResourceMatchers", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagResourceMatchersShrink)) {
      body["TagResourceMatchers"] = request.tagResourceMatchersShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PrecheckResourceCount",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources/precheck-count`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PrecheckResourceCountResponse>(await this.callApi(params, req, runtime), new $_model.PrecheckResourceCountResponse({}));
  }

  /**
   * Prechecks the resource count.
   * 
   * @param request - PrecheckResourceCountRequest
   * @returns PrecheckResourceCountResponse
   */
  async precheckResourceCount(request: $_model.PrecheckResourceCountRequest): Promise<$_model.PrecheckResourceCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.precheckResourceCountWithOptions(request, headers, runtime);
  }

  /**
   * Sends a user message to a specified session, triggers asynchronous processing by the agent, and returns the event ID of the user message. You can receive agent replies in real time by calling StreamAgentEvents or query them by calling ListAgentEvents.
   * 
   * @param request - SendAgentMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendAgentMessageResponse
   */
  async sendAgentMessageWithOptions(SessionId: string, request: $_model.SendAgentMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SendAgentMessageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.message)) {
      body["Message"] = request.message;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendAgentMessage",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/send-message`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendAgentMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendAgentMessageResponse({}));
  }

  /**
   * Sends a user message to a specified session, triggers asynchronous processing by the agent, and returns the event ID of the user message. You can receive agent replies in real time by calling StreamAgentEvents or query them by calling ListAgentEvents.
   * 
   * @param request - SendAgentMessageRequest
   * @returns SendAgentMessageResponse
   */
  async sendAgentMessage(SessionId: string, request: $_model.SendAgentMessageRequest): Promise<$_model.SendAgentMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sendAgentMessageWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Receives events for a specified session in real time over Server-Sent Events (SSE) (text/event-stream). If the connection is interrupted, you can resume the stream from the breakpoint by recalling the operation with the ID of the last received event (LastEventId).
   * 
   * @param request - StreamAgentEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamAgentEventsResponse
   */
  async *streamAgentEventsWithSSE(SessionId: string, request: $_model.StreamAgentEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.StreamAgentEventsResponse, any, unknown> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lastEventId)) {
      query["LastEventId"] = request.lastEventId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamAgentEvents",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/events/stream`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.StreamAgentEventsResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.StreamAgentEventsResponse({}));
      }

    }
  }

  /**
   * Receives events for a specified session in real time over Server-Sent Events (SSE) (text/event-stream). If the connection is interrupted, you can resume the stream from the breakpoint by recalling the operation with the ID of the last received event (LastEventId).
   * 
   * @param request - StreamAgentEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamAgentEventsResponse
   */
  async streamAgentEventsWithOptions(SessionId: string, request: $_model.StreamAgentEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StreamAgentEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lastEventId)) {
      query["LastEventId"] = request.lastEventId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamAgentEvents",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/events/stream`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StreamAgentEventsResponse>(await this.callApi(params, req, runtime), new $_model.StreamAgentEventsResponse({}));
  }

  /**
   * Receives events for a specified session in real time over Server-Sent Events (SSE) (text/event-stream). If the connection is interrupted, you can resume the stream from the breakpoint by recalling the operation with the ID of the last received event (LastEventId).
   * 
   * @param request - StreamAgentEventsRequest
   * @returns StreamAgentEventsResponse
   */
  async streamAgentEvents(SessionId: string, request: $_model.StreamAgentEventsRequest): Promise<$_model.StreamAgentEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.streamAgentEventsWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Submits the execute result of a custom tool (such as a follow-up card) to recover a session that is waiting for a response. The corresponding tool calling invoke must still be waiting for a response. Otherwise, a fault is returned.
   * 
   * @param request - SubmitAgentToolResultRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAgentToolResultResponse
   */
  async submitAgentToolResultWithOptions(SessionId: string, request: $_model.SubmitAgentToolResultRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAgentToolResultResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["Content"] = request.content;
    }

    if (!$dara.isNull(request.customToolUseId)) {
      body["CustomToolUseId"] = request.customToolUseId;
    }

    if (!$dara.isNull(request.isError)) {
      body["IsError"] = request.isError;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAgentToolResult",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}/submit-tool-result`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAgentToolResultResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAgentToolResultResponse({}));
  }

  /**
   * Submits the execute result of a custom tool (such as a follow-up card) to recover a session that is waiting for a response. The corresponding tool calling invoke must still be waiting for a response. Otherwise, a fault is returned.
   * 
   * @param request - SubmitAgentToolResultRequest
   * @returns SubmitAgentToolResultResponse
   */
  async submitAgentToolResult(SessionId: string, request: $_model.SubmitAgentToolResultRequest): Promise<$_model.SubmitAgentToolResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitAgentToolResultWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Modifies the title of a specified session. The title can be up to 128 characters in length. Archived sessions are read-only and cannot be modified.
   * 
   * @param request - UpdateAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentSessionResponse
   */
  async updateAgentSessionWithOptions(SessionId: string, request: $_model.UpdateAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.title)) {
      body["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentSession",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/agent/sessions/${$dara.URL.percentEncode(SessionId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentSessionResponse({}));
  }

  /**
   * Modifies the title of a specified session. The title can be up to 128 characters in length. Archived sessions are read-only and cannot be modified.
   * 
   * @param request - UpdateAgentSessionRequest
   * @returns UpdateAgentSessionResponse
   */
  async updateAgentSession(SessionId: string, request: $_model.UpdateAgentSessionRequest): Promise<$_model.UpdateAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentSessionWithOptions(SessionId, request, headers, runtime);
  }

  /**
   * Incrementally updates cross-account management relationships. Only BDRC delegated administrators can call this operation.
   * 
   * @param tmpReq - UpdateCrossAccountsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCrossAccountsResponse
   */
  async updateCrossAccountsWithOptions(tmpReq: $_model.UpdateCrossAccountsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCrossAccountsResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateCrossAccountsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createTargets)) {
      request.createTargetsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createTargets, "CreateTargets", "json");
    }

    if (!$dara.isNull(tmpReq.deleteTargets)) {
      request.deleteTargetsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteTargets, "DeleteTargets", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createTargetsShrink)) {
      body["CreateTargets"] = request.createTargetsShrink;
    }

    if (!$dara.isNull(request.deleteTargetsShrink)) {
      body["DeleteTargets"] = request.deleteTargetsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCrossAccounts",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/cross-accounts`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCrossAccountsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCrossAccountsResponse({}));
  }

  /**
   * Incrementally updates cross-account management relationships. Only BDRC delegated administrators can call this operation.
   * 
   * @param request - UpdateCrossAccountsRequest
   * @returns UpdateCrossAccountsResponse
   */
  async updateCrossAccounts(request: $_model.UpdateCrossAccountsRequest): Promise<$_model.UpdateCrossAccountsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCrossAccountsWithOptions(request, headers, runtime);
  }

  /**
   * Updates a protection policy.
   * 
   * @param tmpReq - UpdateProtectionPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProtectionPolicyResponse
   */
  async updateProtectionPolicyWithOptions(ProtectionPolicyId: string, tmpReq: $_model.UpdateProtectionPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProtectionPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateProtectionPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.boundResourceCategoryIds)) {
      request.boundResourceCategoryIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.boundResourceCategoryIds, "BoundResourceCategoryIds", "json");
    }

    if (!$dara.isNull(tmpReq.subProtectionPolicies)) {
      request.subProtectionPoliciesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.subProtectionPolicies, "SubProtectionPolicies", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.boundResourceCategoryIdsShrink)) {
      body["BoundResourceCategoryIds"] = request.boundResourceCategoryIdsShrink;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.protectionPolicyName)) {
      body["ProtectionPolicyName"] = request.protectionPolicyName;
    }

    if (!$dara.isNull(request.subProtectionPoliciesShrink)) {
      body["SubProtectionPolicies"] = request.subProtectionPoliciesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProtectionPolicy",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/protection-policies/${$dara.URL.percentEncode(ProtectionPolicyId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProtectionPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProtectionPolicyResponse({}));
  }

  /**
   * Updates a protection policy.
   * 
   * @param request - UpdateProtectionPolicyRequest
   * @returns UpdateProtectionPolicyResponse
   */
  async updateProtectionPolicy(ProtectionPolicyId: string, request: $_model.UpdateProtectionPolicyRequest): Promise<$_model.UpdateProtectionPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProtectionPolicyWithOptions(ProtectionPolicyId, request, headers, runtime);
  }

  /**
   * Updates a resource categorization.
   * 
   * @param request - UpdateResourceCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceCategoryResponse
   */
  async updateResourceCategoryWithOptions(request: $_model.UpdateResourceCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceCategoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceCategoryId)) {
      body["ResourceCategoryId"] = request.resourceCategoryId;
    }

    if (!$dara.isNull(request.resourceCategoryName)) {
      body["ResourceCategoryName"] = request.resourceCategoryName;
    }

    if (!$dara.isNull(request.resourceMatcher)) {
      body["ResourceMatcher"] = request.resourceMatcher;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResourceCategory",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resource-categories/update`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceCategoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceCategoryResponse({}));
  }

  /**
   * Updates a resource categorization.
   * 
   * @param request - UpdateResourceCategoryRequest
   * @returns UpdateResourceCategoryResponse
   */
  async updateResourceCategory(request: $_model.UpdateResourceCategoryRequest): Promise<$_model.UpdateResourceCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourceCategoryWithOptions(request, headers, runtime);
  }

  /**
   * Updates the resources. After you call this operation, an asynchronous task is triggered to update your resources and data protection score.
   * 
   * @param request - UpdateResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourcesResponse
   */
  async updateResourcesWithOptions(request: $_model.UpdateResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResources",
      version: "2023-08-08",
      protocol: "HTTPS",
      pathname: `/api/v1/resources/update`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourcesResponse({}));
  }

  /**
   * Updates the resources. After you call this operation, an asynchronous task is triggered to update your resources and data protection score.
   * 
   * @param request - UpdateResourcesRequest
   * @returns UpdateResourcesResponse
   */
  async updateResources(request: $_model.UpdateResourcesRequest): Promise<$_model.UpdateResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateResourcesWithOptions(request, headers, runtime);
  }

}
