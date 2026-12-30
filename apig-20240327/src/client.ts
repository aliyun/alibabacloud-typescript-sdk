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
    this._productId = "APIG";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("apig", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates a gateway quota throttling rule.
   * 
   * @remarks
   * This operation adds a quota rule based on consumers or consumer groups for an AI gateway. Note that this operation takes effect only for AI gateways of a version later than 2.1.21.
   * > 
   * >  Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview containing a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - If no conflicts exist: Set dryRun=false and overwrite=false.
   * > - - If conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - AddGatewayQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddGatewayQuotaRuleResponse
   */
  async addGatewayQuotaRuleWithOptions(gatewayId: string, request: $_model.AddGatewayQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddGatewayQuotaRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conflictHash)) {
      body["conflictHash"] = request.conflictHash;
    }

    if (!$dara.isNull(request.consumerGroupIds)) {
      body["consumerGroupIds"] = request.consumerGroupIds;
    }

    if (!$dara.isNull(request.consumerIds)) {
      body["consumerIds"] = request.consumerIds;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.overwrite)) {
      body["overwrite"] = request.overwrite;
    }

    if (!$dara.isNull(request.periodMultiplier)) {
      body["periodMultiplier"] = request.periodMultiplier;
    }

    if (!$dara.isNull(request.periodType)) {
      body["periodType"] = request.periodType;
    }

    if (!$dara.isNull(request.quotaDimension)) {
      body["quotaDimension"] = request.quotaDimension;
    }

    if (!$dara.isNull(request.quotaLimit)) {
      body["quotaLimit"] = request.quotaLimit;
    }

    if (!$dara.isNull(request.ruleName)) {
      body["ruleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.subjectType)) {
      body["subjectType"] = request.subjectType;
    }

    if (!$dara.isNull(request.timezone)) {
      body["timezone"] = request.timezone;
    }

    if (!$dara.isNull(request.windowAlignment)) {
      body["windowAlignment"] = request.windowAlignment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddGatewayQuotaRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddGatewayQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.AddGatewayQuotaRuleResponse({}));
  }

  /**
   * Creates a gateway quota throttling rule.
   * 
   * @remarks
   * This operation adds a quota rule based on consumers or consumer groups for an AI gateway. Note that this operation takes effect only for AI gateways of a version later than 2.1.21.
   * > 
   * >  Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview containing a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - If no conflicts exist: Set dryRun=false and overwrite=false.
   * > - - If conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - AddGatewayQuotaRuleRequest
   * @returns AddGatewayQuotaRuleResponse
   */
  async addGatewayQuotaRule(gatewayId: string, request: $_model.AddGatewayQuotaRuleRequest): Promise<$_model.AddGatewayQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addGatewayQuotaRuleWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Authorizes a security group for gateway access to services.
   * 
   * @param request - AddGatewaySecurityGroupRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddGatewaySecurityGroupRuleResponse
   */
  async addGatewaySecurityGroupRuleWithOptions(gatewayId: string, request: $_model.AddGatewaySecurityGroupRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddGatewaySecurityGroupRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.portRanges)) {
      body["portRanges"] = request.portRanges;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      body["securityGroupId"] = request.securityGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddGatewaySecurityGroupRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/security-group-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddGatewaySecurityGroupRuleResponse>(await this.callApi(params, req, runtime), new $_model.AddGatewaySecurityGroupRuleResponse({}));
  }

  /**
   * Authorizes a security group for gateway access to services.
   * 
   * @param request - AddGatewaySecurityGroupRuleRequest
   * @returns AddGatewaySecurityGroupRuleResponse
   */
  async addGatewaySecurityGroupRule(gatewayId: string, request: $_model.AddGatewaySecurityGroupRuleRequest): Promise<$_model.AddGatewaySecurityGroupRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addGatewaySecurityGroupRuleWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Grants model card licenses to consumers.
   * 
   * @param request - AuthorizeConsumerModelCardGrantsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeConsumerModelCardGrantsResponse
   */
  async authorizeConsumerModelCardGrantsWithOptions(httpApiId: string, request: $_model.AuthorizeConsumerModelCardGrantsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeConsumerModelCardGrantsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelCardIds)) {
      body["modelCardIds"] = request.modelCardIds;
    }

    if (!$dara.isNull(request.modelGroupIds)) {
      body["modelGroupIds"] = request.modelGroupIds;
    }

    if (!$dara.isNull(request.principalId)) {
      body["principalId"] = request.principalId;
    }

    if (!$dara.isNull(request.principalType)) {
      body["principalType"] = request.principalType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeConsumerModelCardGrants",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}/model-card-grants`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeConsumerModelCardGrantsResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeConsumerModelCardGrantsResponse({}));
  }

  /**
   * Grants model card licenses to consumers.
   * 
   * @param request - AuthorizeConsumerModelCardGrantsRequest
   * @returns AuthorizeConsumerModelCardGrantsResponse
   */
  async authorizeConsumerModelCardGrants(httpApiId: string, request: $_model.AuthorizeConsumerModelCardGrantsRequest): Promise<$_model.AuthorizeConsumerModelCardGrantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.authorizeConsumerModelCardGrantsWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Adds members to a consumer group in batches.
   * 
   * @param request - BatchAddConsumerGroupConsumersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchAddConsumerGroupConsumersResponse
   */
  async batchAddConsumerGroupConsumersWithOptions(consumerGroupId: string, request: $_model.BatchAddConsumerGroupConsumersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchAddConsumerGroupConsumersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerIds)) {
      body["consumerIds"] = request.consumerIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchAddConsumerGroupConsumers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}/consumers/batch-add`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchAddConsumerGroupConsumersResponse>(await this.callApi(params, req, runtime), new $_model.BatchAddConsumerGroupConsumersResponse({}));
  }

  /**
   * Adds members to a consumer group in batches.
   * 
   * @param request - BatchAddConsumerGroupConsumersRequest
   * @returns BatchAddConsumerGroupConsumersResponse
   */
  async batchAddConsumerGroupConsumers(consumerGroupId: string, request: $_model.BatchAddConsumerGroupConsumersRequest): Promise<$_model.BatchAddConsumerGroupConsumersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchAddConsumerGroupConsumersWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Revokes consumer authorization rules in batches.
   * 
   * @param request - BatchDeleteConsumerAuthorizationRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteConsumerAuthorizationRuleResponse
   */
  async batchDeleteConsumerAuthorizationRuleWithOptions(request: $_model.BatchDeleteConsumerAuthorizationRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteConsumerAuthorizationRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerAuthorizationRuleIds)) {
      query["consumerAuthorizationRuleIds"] = request.consumerAuthorizationRuleIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/authorization-rules`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Revokes consumer authorization rules in batches.
   * 
   * @param request - BatchDeleteConsumerAuthorizationRuleRequest
   * @returns BatchDeleteConsumerAuthorizationRuleResponse
   */
  async batchDeleteConsumerAuthorizationRule(request: $_model.BatchDeleteConsumerAuthorizationRuleRequest): Promise<$_model.BatchDeleteConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchDeleteConsumerAuthorizationRuleWithOptions(request, headers, runtime);
  }

  /**
   * Synchronously deletes multiple routes under a specified HTTP API and returns the deletion result for each route along with the count of successful and failed deletions.
   * 
   * @remarks
   * Built-in routes cannot be deleted. Non-built-in routes can be deleted only when they are unpublished (`NotDeployed`), failed to publish (`DeployFailed`), or failed to go offline (`UndeployFailed`). Published routes must be taken offline first. If a route is being published or taken offline, you must wait until the operation completes. If clearing the route configuration fails, the route is retained. The failure of a single deletion does not affect other routes in the same batch, and deleted routes are not rolled back.
   * 
   * @param request - BatchDeleteHttpApiRoutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteHttpApiRoutesResponse
   */
  async batchDeleteHttpApiRoutesWithOptions(httpApiId: string, request: $_model.BatchDeleteHttpApiRoutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteHttpApiRoutesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteAll)) {
      body["deleteAll"] = request.deleteAll;
    }

    if (!$dara.isNull(request.routeIds)) {
      body["routeIds"] = request.routeIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteHttpApiRoutes",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/batch-delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteHttpApiRoutesResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteHttpApiRoutesResponse({}));
  }

  /**
   * Synchronously deletes multiple routes under a specified HTTP API and returns the deletion result for each route along with the count of successful and failed deletions.
   * 
   * @remarks
   * Built-in routes cannot be deleted. Non-built-in routes can be deleted only when they are unpublished (`NotDeployed`), failed to publish (`DeployFailed`), or failed to go offline (`UndeployFailed`). Published routes must be taken offline first. If a route is being published or taken offline, you must wait until the operation completes. If clearing the route configuration fails, the route is retained. The failure of a single deletion does not affect other routes in the same batch, and deleted routes are not rolled back.
   * 
   * @param request - BatchDeleteHttpApiRoutesRequest
   * @returns BatchDeleteHttpApiRoutesResponse
   */
  async batchDeleteHttpApiRoutes(httpApiId: string, request: $_model.BatchDeleteHttpApiRoutesRequest): Promise<$_model.BatchDeleteHttpApiRoutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchDeleteHttpApiRoutesWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Publishes the specified routes or all visible routes under the same HTTP API in a batch.
   * 
   * @remarks
   * Batch requests are processed individually after passing route ownership validation. If the publishing of some routes fails, other successfully published routes remain valid.
   * 
   * @param request - BatchDeployHttpApiRoutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeployHttpApiRoutesResponse
   */
  async batchDeployHttpApiRoutesWithOptions(httpApiId: string, request: $_model.BatchDeployHttpApiRoutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeployHttpApiRoutesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.async)) {
      body["async"] = request.async;
    }

    if (!$dara.isNull(request.deployAll)) {
      body["deployAll"] = request.deployAll;
    }

    if (!$dara.isNull(request.routeIds)) {
      body["routeIds"] = request.routeIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeployHttpApiRoutes",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/batch-deploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeployHttpApiRoutesResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeployHttpApiRoutesResponse({}));
  }

  /**
   * Publishes the specified routes or all visible routes under the same HTTP API in a batch.
   * 
   * @remarks
   * Batch requests are processed individually after passing route ownership validation. If the publishing of some routes fails, other successfully published routes remain valid.
   * 
   * @param request - BatchDeployHttpApiRoutesRequest
   * @returns BatchDeployHttpApiRoutesResponse
   */
  async batchDeployHttpApiRoutes(httpApiId: string, request: $_model.BatchDeployHttpApiRoutesRequest): Promise<$_model.BatchDeployHttpApiRoutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchDeployHttpApiRoutesWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Performs a batch export of HTTP APIs.
   * 
   * @param request - BatchExportHttpApisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchExportHttpApisResponse
   */
  async batchExportHttpApisWithOptions(request: $_model.BatchExportHttpApisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchExportHttpApisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiIds)) {
      body["apiIds"] = request.apiIds;
    }

    if (!$dara.isNull(request.apiType)) {
      body["apiType"] = request.apiType;
    }

    if (!$dara.isNull(request.extensionConfig)) {
      body["extensionConfig"] = request.extensionConfig;
    }

    if (!$dara.isNull(request.format)) {
      body["format"] = request.format;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchExportHttpApis",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/batch-export`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchExportHttpApisResponse>(await this.callApi(params, req, runtime), new $_model.BatchExportHttpApisResponse({}));
  }

  /**
   * Performs a batch export of HTTP APIs.
   * 
   * @param request - BatchExportHttpApisRequest
   * @returns BatchExportHttpApisResponse
   */
  async batchExportHttpApis(request: $_model.BatchExportHttpApisRequest): Promise<$_model.BatchExportHttpApisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchExportHttpApisWithOptions(request, headers, runtime);
  }

  /**
   * Imports HTTP APIs in batches.
   * 
   * @param request - BatchImportHttpApisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchImportHttpApisResponse
   */
  async batchImportHttpApisWithOptions(request: $_model.BatchImportHttpApisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchImportHttpApisResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allowUpdate)) {
      body["allowUpdate"] = request.allowUpdate;
    }

    if (!$dara.isNull(request.apiType)) {
      body["apiType"] = request.apiType;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.specContentBase64)) {
      body["specContentBase64"] = request.specContentBase64;
    }

    if (!$dara.isNull(request.specFileUrl)) {
      body["specFileUrl"] = request.specFileUrl;
    }

    if (!$dara.isNull(request.specOssConfig)) {
      body["specOssConfig"] = request.specOssConfig;
    }

    if (!$dara.isNull(request.strategy)) {
      body["strategy"] = request.strategy;
    }

    if (!$dara.isNull(request.withGatewayExtension)) {
      body["withGatewayExtension"] = request.withGatewayExtension;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchImportHttpApis",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/batch-import`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchImportHttpApisResponse>(await this.callApi(params, req, runtime), new $_model.BatchImportHttpApisResponse({}));
  }

  /**
   * Imports HTTP APIs in batches.
   * 
   * @param request - BatchImportHttpApisRequest
   * @returns BatchImportHttpApisResponse
   */
  async batchImportHttpApis(request: $_model.BatchImportHttpApisRequest): Promise<$_model.BatchImportHttpApisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchImportHttpApisWithOptions(request, headers, runtime);
  }

  /**
   * Removes members from a consumer group in batches.
   * 
   * @param request - BatchRemoveConsumerGroupConsumersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchRemoveConsumerGroupConsumersResponse
   */
  async batchRemoveConsumerGroupConsumersWithOptions(consumerGroupId: string, request: $_model.BatchRemoveConsumerGroupConsumersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchRemoveConsumerGroupConsumersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerIds)) {
      body["consumerIds"] = request.consumerIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchRemoveConsumerGroupConsumers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}/consumers/batch-remove`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchRemoveConsumerGroupConsumersResponse>(await this.callApi(params, req, runtime), new $_model.BatchRemoveConsumerGroupConsumersResponse({}));
  }

  /**
   * Removes members from a consumer group in batches.
   * 
   * @param request - BatchRemoveConsumerGroupConsumersRequest
   * @returns BatchRemoveConsumerGroupConsumersResponse
   */
  async batchRemoveConsumerGroupConsumers(consumerGroupId: string, request: $_model.BatchRemoveConsumerGroupConsumersRequest): Promise<$_model.BatchRemoveConsumerGroupConsumersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchRemoveConsumerGroupConsumersWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Undeploys routes in batches under a specified HTTP API while retaining route definitions. By default, the request is processed asynchronously, but you can also synchronously wait for the undeployment result of each route.
   * 
   * @remarks
   * Routes that are already in the unpublished state (`NotDeployed`) are skipped. The undeployment can partially succeed, and the failure of a single route does not affect other routes in the same batch. Asynchronous calls return the acceptance results. For routes that return `Pending`, you can call `GetHttpApiRoute` to check the subsequent deployment status. To obtain the final results in the current response, set `async=false`.
   * 
   * @param request - BatchUndeployHttpApiRoutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchUndeployHttpApiRoutesResponse
   */
  async batchUndeployHttpApiRoutesWithOptions(httpApiId: string, request: $_model.BatchUndeployHttpApiRoutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchUndeployHttpApiRoutesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.async)) {
      body["async"] = request.async;
    }

    if (!$dara.isNull(request.routeIds)) {
      body["routeIds"] = request.routeIds;
    }

    if (!$dara.isNull(request.undeployAll)) {
      body["undeployAll"] = request.undeployAll;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchUndeployHttpApiRoutes",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/batch-undeploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchUndeployHttpApiRoutesResponse>(await this.callApi(params, req, runtime), new $_model.BatchUndeployHttpApiRoutesResponse({}));
  }

  /**
   * Undeploys routes in batches under a specified HTTP API while retaining route definitions. By default, the request is processed asynchronously, but you can also synchronously wait for the undeployment result of each route.
   * 
   * @remarks
   * Routes that are already in the unpublished state (`NotDeployed`) are skipped. The undeployment can partially succeed, and the failure of a single route does not affect other routes in the same batch. Asynchronous calls return the acceptance results. For routes that return `Pending`, you can call `GetHttpApiRoute` to check the subsequent deployment status. To obtain the final results in the current response, set `async=false`.
   * 
   * @param request - BatchUndeployHttpApiRoutesRequest
   * @returns BatchUndeployHttpApiRoutesResponse
   */
  async batchUndeployHttpApiRoutes(httpApiId: string, request: $_model.BatchUndeployHttpApiRoutesRequest): Promise<$_model.BatchUndeployHttpApiRoutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchUndeployHttpApiRoutesWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Batch updates HTTP API operations.
   * 
   * @param request - BatchUpdateHttpApiOperationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchUpdateHttpApiOperationResponse
   */
  async batchUpdateHttpApiOperationWithOptions(httpApiId: string, request: $_model.BatchUpdateHttpApiOperationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchUpdateHttpApiOperationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authConfig)) {
      body["authConfig"] = request.authConfig;
    }

    if (!$dara.isNull(request.enableAuth)) {
      body["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.operationIds)) {
      body["operationIds"] = request.operationIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchUpdateHttpApiOperation",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchUpdateHttpApiOperationResponse>(await this.callApi(params, req, runtime), new $_model.BatchUpdateHttpApiOperationResponse({}));
  }

  /**
   * Batch updates HTTP API operations.
   * 
   * @param request - BatchUpdateHttpApiOperationRequest
   * @returns BatchUpdateHttpApiOperationResponse
   */
  async batchUpdateHttpApiOperation(httpApiId: string, request: $_model.BatchUpdateHttpApiOperationRequest): Promise<$_model.BatchUpdateHttpApiOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchUpdateHttpApiOperationWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Converts a specified pay-as-you-go gateway to a subscription gateway in place. The subscription is fixed for one month and auto-renewal is disabled. You can view the expiration time by using the ExpireTimestamp parameter in the GetGateway operation. The gateway must belong to the current caller and be in the Running state. Serverless and MultiTenantServerless gateways do not support this conversion. A successful response only indicates that the conversion order has been accepted and submitted. Payment and fulfillment are completed asynchronously. Duplicate orders for the same gateway and target billing method are not placed within the acceptance window. If the order result is unknown, the acceptance lock is retained until the validity period expires before you can retry. If the target billing method is the same as the current billing method, the Conflict.GatewayChargeTypeUnchanged error is returned.
   * 
   * @remarks
   * Converts a specified pay-as-you-go gateway to a subscription gateway in place. The conversion is fixed for one month and auto-renewal is disabled. A successful response only indicates that the order has been accepted. Payment and fulfillment are completed asynchronously.
   * 
   * @param request - ChangeGatewayChargeTypeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeGatewayChargeTypeResponse
   */
  async changeGatewayChargeTypeWithOptions(gatewayId: string, request: $_model.ChangeGatewayChargeTypeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeGatewayChargeTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      body["chargeType"] = request.chargeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeGatewayChargeType",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/charge-type`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeGatewayChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.ChangeGatewayChargeTypeResponse({}));
  }

  /**
   * Converts a specified pay-as-you-go gateway to a subscription gateway in place. The subscription is fixed for one month and auto-renewal is disabled. You can view the expiration time by using the ExpireTimestamp parameter in the GetGateway operation. The gateway must belong to the current caller and be in the Running state. Serverless and MultiTenantServerless gateways do not support this conversion. A successful response only indicates that the conversion order has been accepted and submitted. Payment and fulfillment are completed asynchronously. Duplicate orders for the same gateway and target billing method are not placed within the acceptance window. If the order result is unknown, the acceptance lock is retained until the validity period expires before you can retry. If the target billing method is the same as the current billing method, the Conflict.GatewayChargeTypeUnchanged error is returned.
   * 
   * @remarks
   * Converts a specified pay-as-you-go gateway to a subscription gateway in place. The conversion is fixed for one month and auto-renewal is disabled. A successful response only indicates that the order has been accepted. Payment and fulfillment are completed asynchronously.
   * 
   * @param request - ChangeGatewayChargeTypeRequest
   * @returns ChangeGatewayChargeTypeResponse
   */
  async changeGatewayChargeType(gatewayId: string, request: $_model.ChangeGatewayChargeTypeRequest): Promise<$_model.ChangeGatewayChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.changeGatewayChargeTypeWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Submits an upgrade or downgrade order for a dedicated API gateway.
   * 
   * @remarks
   * Submits an order to upgrade or downgrade a running dedicated API gateway. Both pay-as-you-go and subscription billing methods are supported. Before you call this operation, make sure that you have the apig:ChangeGatewaySpec permission on the gateway and disable auto-scaling. The system determines whether to upgrade or downgrade based on the capacity difference between the current and target specifications. The order is automatically paid, which may result in additional charges, refunds, or changes to subsequent unit prices.
   * Each call is submitted independently. Disable automatic retries in the SDK. A response of Ok indicates that the transaction has been accepted. You can use data.orderId to query the order in the Order Center. If the order ID is missing, a call timeout occurs, a concurrent conflict occurs, or the acceptance result is unknown, query the order in the Order Center by gateway instance and submission time first, and retry only after confirming that no order was generated. Call GetGateway until the target specification is returned and the gateway status is Running to confirm that the specification change has taken effect.
   * 
   * @param request - ChangeGatewaySpecRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeGatewaySpecResponse
   */
  async changeGatewaySpecWithOptions(gatewayId: string, request: $_model.ChangeGatewaySpecRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeGatewaySpecResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.spec)) {
      body["spec"] = request.spec;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeGatewaySpec",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/spec-orders`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeGatewaySpecResponse>(await this.callApi(params, req, runtime), new $_model.ChangeGatewaySpecResponse({}));
  }

  /**
   * Submits an upgrade or downgrade order for a dedicated API gateway.
   * 
   * @remarks
   * Submits an order to upgrade or downgrade a running dedicated API gateway. Both pay-as-you-go and subscription billing methods are supported. Before you call this operation, make sure that you have the apig:ChangeGatewaySpec permission on the gateway and disable auto-scaling. The system determines whether to upgrade or downgrade based on the capacity difference between the current and target specifications. The order is automatically paid, which may result in additional charges, refunds, or changes to subsequent unit prices.
   * Each call is submitted independently. Disable automatic retries in the SDK. A response of Ok indicates that the transaction has been accepted. You can use data.orderId to query the order in the Order Center. If the order ID is missing, a call timeout occurs, a concurrent conflict occurs, or the acceptance result is unknown, query the order in the Order Center by gateway instance and submission time first, and retry only after confirming that no order was generated. Call GetGateway until the target specification is returned and the gateway status is Running to confirm that the specification change has taken effect.
   * 
   * @param request - ChangeGatewaySpecRequest
   * @returns ChangeGatewaySpecResponse
   */
  async changeGatewaySpec(gatewayId: string, request: $_model.ChangeGatewaySpecRequest): Promise<$_model.ChangeGatewaySpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.changeGatewaySpecWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Moves a resource to a different resource group.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.service)) {
      query["Service"] = request.service;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/move-resource-group`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Moves a resource to a different resource group.
   * 
   * @param request - ChangeResourceGroupRequest
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroup(request: $_model.ChangeResourceGroupRequest): Promise<$_model.ChangeResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.changeResourceGroupWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the activation status of the API management service.
   * 
   * @param request - CheckCommodityStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckCommodityStatusResponse
   */
  async checkCommodityStatusWithOptions(request: $_model.CheckCommodityStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckCommodityStatusResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckCommodityStatus",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sales/commodity-status`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckCommodityStatusResponse>(await this.callApi(params, req, runtime), new $_model.CheckCommodityStatusResponse({}));
  }

  /**
   * Retrieves the activation status of the API management service.
   * 
   * @param request - CheckCommodityStatusRequest
   * @returns CheckCommodityStatusResponse
   */
  async checkCommodityStatus(request: $_model.CheckCommodityStatusRequest): Promise<$_model.CheckCommodityStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkCommodityStatusWithOptions(request, headers, runtime);
  }

  /**
   * Creates an AI model card.
   * 
   * @remarks
   * Creates a model card for model creation under an existing model provider of a specified AI gateway instance. The target gateway must exist, belong to the current account, and be of the AI gateway type. The modelProvider parameter must reference an existing model provider in the gateway.
   * The modelName must be unique within the same AI gateway instance and model provider. A single gateway instance supports up to 1,000 model cards. The credit parameter currently supports only the fixed type, and the billing unit is Credits per million tokens. If this parameter is not specified, the type defaults to fixed and all costs default to 0. Each item in availablePaths must include both path and type.
   * 
   * @param request - CreateAiModelCardRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAiModelCardResponse
   */
  async createAiModelCardWithOptions(request: $_model.CreateAiModelCardRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAiModelCardResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.availablePaths)) {
      body["availablePaths"] = request.availablePaths;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.features)) {
      body["features"] = request.features;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.meta)) {
      body["meta"] = request.meta;
    }

    if (!$dara.isNull(request.modelName)) {
      body["modelName"] = request.modelName;
    }

    if (!$dara.isNull(request.modelProvider)) {
      body["modelProvider"] = request.modelProvider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAiModelCard",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-cards`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAiModelCardResponse>(await this.callApi(params, req, runtime), new $_model.CreateAiModelCardResponse({}));
  }

  /**
   * Creates an AI model card.
   * 
   * @remarks
   * Creates a model card for model creation under an existing model provider of a specified AI gateway instance. The target gateway must exist, belong to the current account, and be of the AI gateway type. The modelProvider parameter must reference an existing model provider in the gateway.
   * The modelName must be unique within the same AI gateway instance and model provider. A single gateway instance supports up to 1,000 model cards. The credit parameter currently supports only the fixed type, and the billing unit is Credits per million tokens. If this parameter is not specified, the type defaults to fixed and all costs default to 0. Each item in availablePaths must include both path and type.
   * 
   * @param request - CreateAiModelCardRequest
   * @returns CreateAiModelCardResponse
   */
  async createAiModelCard(request: $_model.CreateAiModelCardRequest): Promise<$_model.CreateAiModelCardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAiModelCardWithOptions(request, headers, runtime);
  }

  /**
   * Creates an AI model provider.
   * 
   * @param request - CreateAiModelProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAiModelProviderResponse
   */
  async createAiModelProviderWithOptions(request: $_model.CreateAiModelProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAiModelProviderResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultServiceId)) {
      body["defaultServiceId"] = request.defaultServiceId;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.provider)) {
      body["provider"] = request.provider;
    }

    if (!$dara.isNull(request.serviceIds)) {
      body["serviceIds"] = request.serviceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAiModelProvider",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-providers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAiModelProviderResponse>(await this.callApi(params, req, runtime), new $_model.CreateAiModelProviderResponse({}));
  }

  /**
   * Creates an AI model provider.
   * 
   * @param request - CreateAiModelProviderRequest
   * @returns CreateAiModelProviderResponse
   */
  async createAiModelProvider(request: $_model.CreateAiModelProviderRequest): Promise<$_model.CreateAiModelProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAiModelProviderWithOptions(request, headers, runtime);
  }

  /**
   * Creates a standalone AI model source.
   * 
   * @param request - CreateAiModelSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAiModelSourceResponse
   */
  async createAiModelSourceWithOptions(request: $_model.CreateAiModelSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAiModelSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.callNamePrefix)) {
      body["callNamePrefix"] = request.callNamePrefix;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.provider)) {
      body["provider"] = request.provider;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAiModelSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAiModelSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateAiModelSourceResponse({}));
  }

  /**
   * Creates a standalone AI model source.
   * 
   * @param request - CreateAiModelSourceRequest
   * @returns CreateAiModelSourceResponse
   */
  async createAiModelSource(request: $_model.CreateAiModelSourceRequest): Promise<$_model.CreateAiModelSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAiModelSourceWithOptions(request, headers, runtime);
  }

  /**
   * Creates an in-source AI model.
   * 
   * @remarks
   * Confirm the pricing template from ListModelCards by using the provider and model name of the model source. When configuring multimodal unit prices for a dedicated Professional AI gateway, commit itemized unit prices in meta.usageWeights and explicitly set the three token unit prices for credit to 0 to avoid using the default catalog prices. The current DPI engine version must be 2.1.30 or later.
   * 
   * @param request - CreateAiModelSourceModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAiModelSourceModelResponse
   */
  async createAiModelSourceModelWithOptions(request: $_model.CreateAiModelSourceModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAiModelSourceModelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.availablePaths)) {
      body["availablePaths"] = request.availablePaths;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.endpointSchemaVersion)) {
      body["endpointSchemaVersion"] = request.endpointSchemaVersion;
    }

    if (!$dara.isNull(request.expectedEndpointBasis)) {
      body["expectedEndpointBasis"] = request.expectedEndpointBasis;
    }

    if (!$dara.isNull(request.features)) {
      body["features"] = request.features;
    }

    if (!$dara.isNull(request.meta)) {
      body["meta"] = request.meta;
    }

    if (!$dara.isNull(request.modelName)) {
      body["modelName"] = request.modelName;
    }

    if (!$dara.isNull(request.modelSourceId)) {
      body["modelSourceId"] = request.modelSourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAiModelSourceModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAiModelSourceModelResponse>(await this.callApi(params, req, runtime), new $_model.CreateAiModelSourceModelResponse({}));
  }

  /**
   * Creates an in-source AI model.
   * 
   * @remarks
   * Confirm the pricing template from ListModelCards by using the provider and model name of the model source. When configuring multimodal unit prices for a dedicated Professional AI gateway, commit itemized unit prices in meta.usageWeights and explicitly set the three token unit prices for credit to 0 to avoid using the default catalog prices. The current DPI engine version must be 2.1.30 or later.
   * 
   * @param request - CreateAiModelSourceModelRequest
   * @returns CreateAiModelSourceModelResponse
   */
  async createAiModelSourceModel(request: $_model.CreateAiModelSourceModelRequest): Promise<$_model.CreateAiModelSourceModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAiModelSourceModelWithOptions(request, headers, runtime);
  }

  /**
   * Creates and attaches a policy.
   * 
   * @param request - CreateAndAttachPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAndAttachPolicyResponse
   */
  async createAndAttachPolicyWithOptions(request: $_model.CreateAndAttachPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAndAttachPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceIds)) {
      body["attachResourceIds"] = request.attachResourceIds;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      body["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.className)) {
      body["className"] = request.className;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAndAttachPolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAndAttachPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateAndAttachPolicyResponse({}));
  }

  /**
   * Creates and attaches a policy.
   * 
   * @param request - CreateAndAttachPolicyRequest
   * @returns CreateAndAttachPolicyResponse
   */
  async createAndAttachPolicy(request: $_model.CreateAndAttachPolicyRequest): Promise<$_model.CreateAndAttachPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAndAttachPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a HiMarket chat session with a specified conversation type and associated products, and returns the ID of the newly created session.
   * 
   * @param request - CreateChatSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateChatSessionResponse
   */
  async createChatSessionWithOptions(request: $_model.CreateChatSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateChatSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.products)) {
      body["products"] = request.products;
    }

    if (!$dara.isNull(request.talkType)) {
      body["talkType"] = request.talkType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateChatSession",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/sessions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateChatSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateChatSessionResponse({}));
  }

  /**
   * Creates a HiMarket chat session with a specified conversation type and associated products, and returns the ID of the newly created session.
   * 
   * @param request - CreateChatSessionRequest
   * @returns CreateChatSessionResponse
   */
  async createChatSession(request: $_model.CreateChatSessionRequest): Promise<$_model.CreateChatSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createChatSessionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a consumer.
   * 
   * @param request - CreateConsumerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConsumerResponse
   */
  async createConsumerWithOptions(request: $_model.CreateConsumerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConsumerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.akSkIdentityConfigs)) {
      body["akSkIdentityConfigs"] = request.akSkIdentityConfigs;
    }

    if (!$dara.isNull(request.apikeyIdentityConfig)) {
      body["apikeyIdentityConfig"] = request.apikeyIdentityConfig;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.expireAt)) {
      body["expireAt"] = request.expireAt;
    }

    if (!$dara.isNull(request.extInfo)) {
      body["extInfo"] = request.extInfo;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.jwtIdentityConfig)) {
      body["jwtIdentityConfig"] = request.jwtIdentityConfig;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConsumer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConsumerResponse>(await this.callApi(params, req, runtime), new $_model.CreateConsumerResponse({}));
  }

  /**
   * Creates a consumer.
   * 
   * @param request - CreateConsumerRequest
   * @returns CreateConsumerResponse
   */
  async createConsumer(request: $_model.CreateConsumerRequest): Promise<$_model.CreateConsumerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConsumerWithOptions(request, headers, runtime);
  }

  /**
   * Creates a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. To create consumer authorization rules, use CreateConsumerAuthorizationRules (POST /v1/authorization-rules) instead. Move the consumerId from the original path to the authorizationRules array element in the request body, and specify the resourceType and resourceIdentifier for each authorized resource. Even if you create only one rule, you must pass an array containing a single element. After the rules are created, read the list of authorization rule IDs from data.consumerAuthorizationRuleIds.
   * 
   * @deprecated OpenAPI CreateConsumerAuthorizationRule is deprecated
   * 
   * @param request - CreateConsumerAuthorizationRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConsumerAuthorizationRuleResponse
   */
  async createConsumerAuthorizationRuleWithOptions(consumerId: string, request: $_model.CreateConsumerAuthorizationRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConsumerAuthorizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authorizationResourceInfos)) {
      body["authorizationResourceInfos"] = request.authorizationResourceInfos;
    }

    if (!$dara.isNull(request.expireMode)) {
      body["expireMode"] = request.expireMode;
    }

    if (!$dara.isNull(request.expireTimestamp)) {
      body["expireTimestamp"] = request.expireTimestamp;
    }

    if (!$dara.isNull(request.parentResourceType)) {
      body["parentResourceType"] = request.parentResourceType;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/authorization-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Creates a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. To create consumer authorization rules, use CreateConsumerAuthorizationRules (POST /v1/authorization-rules) instead. Move the consumerId from the original path to the authorizationRules array element in the request body, and specify the resourceType and resourceIdentifier for each authorized resource. Even if you create only one rule, you must pass an array containing a single element. After the rules are created, read the list of authorization rule IDs from data.consumerAuthorizationRuleIds.
   * 
   * @deprecated OpenAPI CreateConsumerAuthorizationRule is deprecated
   * 
   * @param request - CreateConsumerAuthorizationRuleRequest
   * @returns CreateConsumerAuthorizationRuleResponse
   */
  // Deprecated
  async createConsumerAuthorizationRule(consumerId: string, request: $_model.CreateConsumerAuthorizationRuleRequest): Promise<$_model.CreateConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConsumerAuthorizationRuleWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Creates a consumer authorization rule.
   * 
   * @remarks
   * Prerequisites: Before creating a consumer authorization rule, you must prepare resources according to the following dependency chain (the parentheses indicate the corresponding creation API and ID passing relationship):
   * Gateway instance (CreateGateway → gatewayId, gw- prefix)
   * Environment (A default environment is automatically created after the gateway is created. You can also call CreateEnvironment → environmentId, env- prefix. The environment must be associated with the gatewayId from Step 1.)
   * HTTP API (CreateHttpApi → httpApiId, api- prefix)
   * Route and publish (CreateHttpApiRoute → routeId, hr- prefix, which belongs to the API from Step 3; then call DeployHttpApi to publish the route to the environment from Step 2. Unpublished routes cannot be authorized.)
   * Consumer (CreateConsumer → consumerId, cs- prefix; or consumer group consumerGroupId, csg- prefix. Specify either consumerId or consumerGroupId.)
   * 
   * @param request - CreateConsumerAuthorizationRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConsumerAuthorizationRulesResponse
   */
  async createConsumerAuthorizationRulesWithOptions(request: $_model.CreateConsumerAuthorizationRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConsumerAuthorizationRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authorizationRules)) {
      body["authorizationRules"] = request.authorizationRules;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConsumerAuthorizationRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/authorization-rules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConsumerAuthorizationRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreateConsumerAuthorizationRulesResponse({}));
  }

  /**
   * Creates a consumer authorization rule.
   * 
   * @remarks
   * Prerequisites: Before creating a consumer authorization rule, you must prepare resources according to the following dependency chain (the parentheses indicate the corresponding creation API and ID passing relationship):
   * Gateway instance (CreateGateway → gatewayId, gw- prefix)
   * Environment (A default environment is automatically created after the gateway is created. You can also call CreateEnvironment → environmentId, env- prefix. The environment must be associated with the gatewayId from Step 1.)
   * HTTP API (CreateHttpApi → httpApiId, api- prefix)
   * Route and publish (CreateHttpApiRoute → routeId, hr- prefix, which belongs to the API from Step 3; then call DeployHttpApi to publish the route to the environment from Step 2. Unpublished routes cannot be authorized.)
   * Consumer (CreateConsumer → consumerId, cs- prefix; or consumer group consumerGroupId, csg- prefix. Specify either consumerId or consumerGroupId.)
   * 
   * @param request - CreateConsumerAuthorizationRulesRequest
   * @returns CreateConsumerAuthorizationRulesResponse
   */
  async createConsumerAuthorizationRules(request: $_model.CreateConsumerAuthorizationRulesRequest): Promise<$_model.CreateConsumerAuthorizationRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConsumerAuthorizationRulesWithOptions(request, headers, runtime);
  }

  /**
   * Creates a consumer group.
   * 
   * @param request - CreateConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConsumerGroupResponse
   */
  async createConsumerGroupWithOptions(request: $_model.CreateConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConsumerGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerGroupId)) {
      body["consumerGroupId"] = request.consumerGroupId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConsumerGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateConsumerGroupResponse({}));
  }

  /**
   * Creates a consumer group.
   * 
   * @param request - CreateConsumerGroupRequest
   * @returns CreateConsumerGroupResponse
   */
  async createConsumerGroup(request: $_model.CreateConsumerGroupRequest): Promise<$_model.CreateConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConsumerGroupWithOptions(request, headers, runtime);
  }

  /**
   * Registers a HiMarket developer account and returns the ID of the new developer.
   * 
   * @param request - CreateDeveloperRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeveloperResponse
   */
  async createDeveloperWithOptions(request: $_model.CreateDeveloperRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeveloperResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.password)) {
      body["password"] = request.password;
    }

    if (!$dara.isNull(request.username)) {
      body["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeveloper",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeveloperResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeveloperResponse({}));
  }

  /**
   * Registers a HiMarket developer account and returns the ID of the new developer.
   * 
   * @param request - CreateDeveloperRequest
   * @returns CreateDeveloperResponse
   */
  async createDeveloper(request: $_model.CreateDeveloperRequest): Promise<$_model.CreateDeveloperResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDeveloperWithOptions(request, headers, runtime);
  }

  /**
   * Creates a domain name.
   * 
   * @param request - CreateDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDomainResponse
   */
  async createDomainWithOptions(request: $_model.CreateDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDomainResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.caCertIdentifier)) {
      body["caCertIdentifier"] = request.caCertIdentifier;
    }

    if (!$dara.isNull(request.certIdentifier)) {
      body["certIdentifier"] = request.certIdentifier;
    }

    if (!$dara.isNull(request.clientCACert)) {
      body["clientCACert"] = request.clientCACert;
    }

    if (!$dara.isNull(request.domainScope)) {
      body["domainScope"] = request.domainScope;
    }

    if (!$dara.isNull(request.forceHttps)) {
      body["forceHttps"] = request.forceHttps;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.http2Option)) {
      body["http2Option"] = request.http2Option;
    }

    if (!$dara.isNull(request.mTLSEnabled)) {
      body["mTLSEnabled"] = request.mTLSEnabled;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.protocol)) {
      body["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tlsCipherSuitesConfig)) {
      body["tlsCipherSuitesConfig"] = request.tlsCipherSuitesConfig;
    }

    if (!$dara.isNull(request.tlsMax)) {
      body["tlsMax"] = request.tlsMax;
    }

    if (!$dara.isNull(request.tlsMin)) {
      body["tlsMin"] = request.tlsMin;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDomain",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/domains`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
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
    let headers : {[key: string ]: string} = { };
    return await this.createDomainWithOptions(request, headers, runtime);
  }

  /**
   * Creates an environment.
   * 
   * @deprecated OpenAPI CreateEnvironment is deprecated
   * 
   * @param request - CreateEnvironmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnvironmentResponse
   */
  async createEnvironmentWithOptions(request: $_model.CreateEnvironmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnvironmentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alias)) {
      body["alias"] = request.alias;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnvironment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/environments`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnvironmentResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnvironmentResponse({}));
  }

  /**
   * Creates an environment.
   * 
   * @deprecated OpenAPI CreateEnvironment is deprecated
   * 
   * @param request - CreateEnvironmentRequest
   * @returns CreateEnvironmentResponse
   */
  // Deprecated
  async createEnvironment(request: $_model.CreateEnvironmentRequest): Promise<$_model.CreateEnvironmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEnvironmentWithOptions(request, headers, runtime);
  }

  /**
   * Creates a cloud-native gateway.
   * 
   * @remarks
   * Creates a cloud-native API gateway instance. You can specify the instance edition, gateway type, node specifications, network access configuration, zones, and log configuration.
   * 
   * @param request - CreateGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayResponse
   */
  async createGatewayWithOptions(request: $_model.CreateGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chargeType)) {
      body["chargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.gatewayEdition)) {
      body["gatewayEdition"] = request.gatewayEdition;
    }

    if (!$dara.isNull(request.gatewayMode)) {
      body["gatewayMode"] = request.gatewayMode;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.logConfig)) {
      body["logConfig"] = request.logConfig;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.networkAccessConfig)) {
      body["networkAccessConfig"] = request.networkAccessConfig;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.spec)) {
      body["spec"] = request.spec;
    }

    if (!$dara.isNull(request.tag)) {
      body["tag"] = request.tag;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["vpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneConfig)) {
      body["zoneConfig"] = request.zoneConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGateway",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayResponse({}));
  }

  /**
   * Creates a cloud-native gateway.
   * 
   * @remarks
   * Creates a cloud-native API gateway instance. You can specify the instance edition, gateway type, node specifications, network access configuration, zones, and log configuration.
   * 
   * @param request - CreateGatewayRequest
   * @returns CreateGatewayResponse
   */
  async createGateway(request: $_model.CreateGatewayRequest): Promise<$_model.CreateGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGatewayWithOptions(request, headers, runtime);
  }

  /**
   * Creates an asynchronous export task for the consumption details of a single consumer or consumer group under a gateway quota rule.
   * 
   * @remarks
   * ## Procedure
   * This operation creates an export task for the consumption details of a consumer or consumer group under a specified gateway quota rule. The exported data is sourced from gateway access logs.
   * 1. Call this operation to obtain the taskId. A new task returns Pending, which indicates that the task is submitted and the file is not yet generated.
   * 2. Call GetGatewayQuotaRuleSubjectUsageExportTask with the same gatewayId, ruleId, subjectId, and the returned taskId to poll the task status.
   * 3. When the polled status is Success and the file has not expired, download the csv.gz file by using GetGatewayQuotaRuleSubjectUsageExportTask. If the status is Failed, troubleshoot the issue based on the errorMessage and recreate the task.
   * ## Limits
   * - When you create a task, the quota rule must exist, and the target subject must be bound to the rule. Use a consumer ID for a consumer rule and a consumer group ID for a consumer group rule.
   * - The details within the valid export time range depend on the delivery of gateway access logs. Enable log delivery first and ensure that the logs for the required time period are queryable.
   * - The time span for a single export cannot exceed one rule period. A single export can contain up to 100,000 details. If the background statistics exceed this limit, the task fails. Narrow the time range and try again.
   * - If the same user already has a Pending or Running task for the same gateway, rule, and subject in the current region within the last 10 minutes, repeated creation is rejected. Creation is also rejected if the total number of export tasks created within the last 10 minutes that are still Pending or Running reaches three. Wait for the existing tasks to complete. Idempotent retries with the same clientToken and parameters can reuse existing tasks.
   * - The processing timeout for a task is 10 minutes from creation. If the task times out, it is processed as Failed. This is not a guarantee that the task will successfully complete within the time limit.
   * - The export time range, metering dimension, and subject name are determined at creation. Subsequent queries do not recalculate these conditions. After a file is successfully generated, you can obtain the download link within 24 hours. The signed link generated for each query is valid for 10 minutes. The exact validity period is subject to the query result.
   * 
   * @param request - CreateGatewayQuotaRuleSubjectUsageExportTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayQuotaRuleSubjectUsageExportTaskResponse
   */
  async createGatewayQuotaRuleSubjectUsageExportTaskWithOptions(gatewayId: string, ruleId: string, subjectId: string, request: $_model.CreateGatewayQuotaRuleSubjectUsageExportTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayQuotaRuleSubjectUsageExportTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filterFailedRequests)) {
      body["filterFailedRequests"] = request.filterFailedRequests;
    }

    if (!$dara.isNull(request.format)) {
      body["format"] = request.format;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayQuotaRuleSubjectUsageExportTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/subjects/${$dara.URL.percentEncode(subjectId)}/usage/export-tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayQuotaRuleSubjectUsageExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayQuotaRuleSubjectUsageExportTaskResponse({}));
  }

  /**
   * Creates an asynchronous export task for the consumption details of a single consumer or consumer group under a gateway quota rule.
   * 
   * @remarks
   * ## Procedure
   * This operation creates an export task for the consumption details of a consumer or consumer group under a specified gateway quota rule. The exported data is sourced from gateway access logs.
   * 1. Call this operation to obtain the taskId. A new task returns Pending, which indicates that the task is submitted and the file is not yet generated.
   * 2. Call GetGatewayQuotaRuleSubjectUsageExportTask with the same gatewayId, ruleId, subjectId, and the returned taskId to poll the task status.
   * 3. When the polled status is Success and the file has not expired, download the csv.gz file by using GetGatewayQuotaRuleSubjectUsageExportTask. If the status is Failed, troubleshoot the issue based on the errorMessage and recreate the task.
   * ## Limits
   * - When you create a task, the quota rule must exist, and the target subject must be bound to the rule. Use a consumer ID for a consumer rule and a consumer group ID for a consumer group rule.
   * - The details within the valid export time range depend on the delivery of gateway access logs. Enable log delivery first and ensure that the logs for the required time period are queryable.
   * - The time span for a single export cannot exceed one rule period. A single export can contain up to 100,000 details. If the background statistics exceed this limit, the task fails. Narrow the time range and try again.
   * - If the same user already has a Pending or Running task for the same gateway, rule, and subject in the current region within the last 10 minutes, repeated creation is rejected. Creation is also rejected if the total number of export tasks created within the last 10 minutes that are still Pending or Running reaches three. Wait for the existing tasks to complete. Idempotent retries with the same clientToken and parameters can reuse existing tasks.
   * - The processing timeout for a task is 10 minutes from creation. If the task times out, it is processed as Failed. This is not a guarantee that the task will successfully complete within the time limit.
   * - The export time range, metering dimension, and subject name are determined at creation. Subsequent queries do not recalculate these conditions. After a file is successfully generated, you can obtain the download link within 24 hours. The signed link generated for each query is valid for 10 minutes. The exact validity period is subject to the query result.
   * 
   * @param request - CreateGatewayQuotaRuleSubjectUsageExportTaskRequest
   * @returns CreateGatewayQuotaRuleSubjectUsageExportTaskResponse
   */
  async createGatewayQuotaRuleSubjectUsageExportTask(gatewayId: string, ruleId: string, subjectId: string, request: $_model.CreateGatewayQuotaRuleSubjectUsageExportTaskRequest): Promise<$_model.CreateGatewayQuotaRuleSubjectUsageExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGatewayQuotaRuleSubjectUsageExportTaskWithOptions(gatewayId, ruleId, subjectId, request, headers, runtime);
  }

  /**
   * Creates an HTTP API.
   * 
   * @param request - CreateHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHttpApiResponse
   */
  async createHttpApiWithOptions(request: $_model.CreateHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHttpApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentProtocols)) {
      body["agentProtocols"] = request.agentProtocols;
    }

    if (!$dara.isNull(request.aiProtocols)) {
      body["aiProtocols"] = request.aiProtocols;
    }

    if (!$dara.isNull(request.authConfig)) {
      body["authConfig"] = request.authConfig;
    }

    if (!$dara.isNull(request.basePath)) {
      body["basePath"] = request.basePath;
    }

    if (!$dara.isNull(request.belongGatewayId)) {
      body["belongGatewayId"] = request.belongGatewayId;
    }

    if (!$dara.isNull(request.deployConfigs)) {
      body["deployConfigs"] = request.deployConfigs;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.enableAuth)) {
      body["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.firstByteTimeout)) {
      body["firstByteTimeout"] = request.firstByteTimeout;
    }

    if (!$dara.isNull(request.ingressConfig)) {
      body["ingressConfig"] = request.ingressConfig;
    }

    if (!$dara.isNull(request.modelCategory)) {
      body["modelCategory"] = request.modelCategory;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.protocols)) {
      body["protocols"] = request.protocols;
    }

    if (!$dara.isNull(request.removeBasePathOnForward)) {
      body["removeBasePathOnForward"] = request.removeBasePathOnForward;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.strategy)) {
      body["strategy"] = request.strategy;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.versionConfig)) {
      body["versionConfig"] = request.versionConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.CreateHttpApiResponse({}));
  }

  /**
   * Creates an HTTP API.
   * 
   * @param request - CreateHttpApiRequest
   * @returns CreateHttpApiResponse
   */
  async createHttpApi(request: $_model.CreateHttpApiRequest): Promise<$_model.CreateHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createHttpApiWithOptions(request, headers, runtime);
  }

  /**
   * Creates an API operation for an HTTP API.
   * 
   * @param request - CreateHttpApiOperationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHttpApiOperationResponse
   */
  async createHttpApiOperationWithOptions(httpApiId: string, request: $_model.CreateHttpApiOperationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHttpApiOperationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operations)) {
      body["operations"] = request.operations;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHttpApiOperation",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHttpApiOperationResponse>(await this.callApi(params, req, runtime), new $_model.CreateHttpApiOperationResponse({}));
  }

  /**
   * Creates an API operation for an HTTP API.
   * 
   * @param request - CreateHttpApiOperationRequest
   * @returns CreateHttpApiOperationResponse
   */
  async createHttpApiOperation(httpApiId: string, request: $_model.CreateHttpApiOperationRequest): Promise<$_model.CreateHttpApiOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createHttpApiOperationWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Creates a route for an HTTP API.
   * 
   * @param request - CreateHttpApiRouteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHttpApiRouteResponse
   */
  async createHttpApiRouteWithOptions(httpApiId: string, request: $_model.CreateHttpApiRouteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHttpApiRouteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backendConfig)) {
      body["backendConfig"] = request.backendConfig;
    }

    if (!$dara.isNull(request.deployConfigs)) {
      body["deployConfigs"] = request.deployConfigs;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.dfpConfig)) {
      body["dfpConfig"] = request.dfpConfig;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.match)) {
      body["match"] = request.match;
    }

    if (!$dara.isNull(request.mcpRouteConfig)) {
      body["mcpRouteConfig"] = request.mcpRouteConfig;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.policyConfigs)) {
      body["policyConfigs"] = request.policyConfigs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHttpApiRoute",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHttpApiRouteResponse>(await this.callApi(params, req, runtime), new $_model.CreateHttpApiRouteResponse({}));
  }

  /**
   * Creates a route for an HTTP API.
   * 
   * @param request - CreateHttpApiRouteRequest
   * @returns CreateHttpApiRouteResponse
   */
  async createHttpApiRoute(httpApiId: string, request: $_model.CreateHttpApiRouteRequest): Promise<$_model.CreateHttpApiRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createHttpApiRouteWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Creates an API version.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - CreateHttpApiVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHttpApiVersionResponse
   */
  async createHttpApiVersionWithOptions(httpApiId: string, request: $_model.CreateHttpApiVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHttpApiVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.versionConfig)) {
      body["versionConfig"] = request.versionConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHttpApiVersion",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/versions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHttpApiVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateHttpApiVersionResponse({}));
  }

  /**
   * Creates an API version.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - CreateHttpApiVersionRequest
   * @returns CreateHttpApiVersionResponse
   */
  async createHttpApiVersion(httpApiId: string, request: $_model.CreateHttpApiVersionRequest): Promise<$_model.CreateHttpApiVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createHttpApiVersionWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Creates a logical model.
   * 
   * @param request - CreateLogicalModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLogicalModelResponse
   */
  async createLogicalModelWithOptions(request: $_model.CreateLogicalModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLogicalModelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingMode)) {
      body["billingMode"] = request.billingMode;
    }

    if (!$dara.isNull(request.callStrategy)) {
      body["callStrategy"] = request.callStrategy;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.fallbackTargets)) {
      body["fallbackTargets"] = request.fallbackTargets;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.responseModel)) {
      body["responseModel"] = request.responseModel;
    }

    if (!$dara.isNull(request.routingPolicy)) {
      body["routingPolicy"] = request.routingPolicy;
    }

    if (!$dara.isNull(request.slots)) {
      body["slots"] = request.slots;
    }

    if (!$dara.isNull(request.targets)) {
      body["targets"] = request.targets;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLogicalModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLogicalModelResponse>(await this.callApi(params, req, runtime), new $_model.CreateLogicalModelResponse({}));
  }

  /**
   * Creates a logical model.
   * 
   * @param request - CreateLogicalModelRequest
   * @returns CreateLogicalModelResponse
   */
  async createLogicalModel(request: $_model.CreateLogicalModelRequest): Promise<$_model.CreateLogicalModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLogicalModelWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Model Context Protocol (MCP) server.
   * 
   * @remarks
   * Only sources of the **Container Service** type are allowed to update Ingress listener configurations.
   * 
   * @param request - CreateMcpServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMcpServerResponse
   */
  async createMcpServerWithOptions(request: $_model.CreateMcpServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMcpServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assembledSources)) {
      body["assembledSources"] = request.assembledSources;
    }

    if (!$dara.isNull(request.backendConfig)) {
      body["backendConfig"] = request.backendConfig;
    }

    if (!$dara.isNull(request.createFromType)) {
      body["createFromType"] = request.createFromType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.exposedUriPath)) {
      body["exposedUriPath"] = request.exposedUriPath;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.grayMcpServerConfigs)) {
      body["grayMcpServerConfigs"] = request.grayMcpServerConfigs;
    }

    if (!$dara.isNull(request.instructions)) {
      body["instructions"] = request.instructions;
    }

    if (!$dara.isNull(request.match)) {
      body["match"] = request.match;
    }

    if (!$dara.isNull(request.mcpServerConfig)) {
      body["mcpServerConfig"] = request.mcpServerConfig;
    }

    if (!$dara.isNull(request.mcpStatisticsEnable)) {
      body["mcpStatisticsEnable"] = request.mcpStatisticsEnable;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.protocol)) {
      body["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.CreateMcpServerResponse({}));
  }

  /**
   * Creates a Model Context Protocol (MCP) server.
   * 
   * @remarks
   * Only sources of the **Container Service** type are allowed to update Ingress listener configurations.
   * 
   * @param request - CreateMcpServerRequest
   * @returns CreateMcpServerResponse
   */
  async createMcpServer(request: $_model.CreateMcpServerRequest): Promise<$_model.CreateMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMcpServerWithOptions(request, headers, runtime);
  }

  /**
   * Creates a migration task.
   * 
   * @param request - CreateMigrationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMigrationTaskResponse
   */
  async createMigrationTaskWithOptions(request: $_model.CreateMigrationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMigrationTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      body["clusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.httpApiId)) {
      body["httpApiId"] = request.httpApiId;
    }

    if (!$dara.isNull(request.ingressClass)) {
      body["ingressClass"] = request.ingressClass;
    }

    if (!$dara.isNull(request.migrationType)) {
      body["migrationType"] = request.migrationType;
    }

    if (!$dara.isNull(request.watchNamespace)) {
      body["watchNamespace"] = request.watchNamespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMigrationTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMigrationTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateMigrationTaskResponse({}));
  }

  /**
   * Creates a migration task.
   * 
   * @param request - CreateMigrationTaskRequest
   * @returns CreateMigrationTaskResponse
   */
  async createMigrationTask(request: $_model.CreateMigrationTaskRequest): Promise<$_model.CreateMigrationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMigrationTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates a model creation API.
   * 
   * @param request - CreateModelApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelApiResponse
   */
  async createModelApiWithOptions(request: $_model.CreateModelApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.basePath)) {
      body["basePath"] = request.basePath;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directSupplyFallbackEnabled)) {
      body["directSupplyFallbackEnabled"] = request.directSupplyFallbackEnabled;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.enableAuth)) {
      body["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.firstByteTimeout)) {
      body["firstByteTimeout"] = request.firstByteTimeout;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.initialConfiguration)) {
      body["initialConfiguration"] = request.initialConfiguration;
    }

    if (!$dara.isNull(request.modelSelection)) {
      body["modelSelection"] = request.modelSelection;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.policyConfigs)) {
      body["policyConfigs"] = request.policyConfigs;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModelApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelApiResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelApiResponse({}));
  }

  /**
   * Creates a model creation API.
   * 
   * @param request - CreateModelApiRequest
   * @returns CreateModelApiResponse
   */
  async createModelApi(request: $_model.CreateModelApiRequest): Promise<$_model.CreateModelApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createModelApiWithOptions(request, headers, runtime);
  }

  /**
   * Creates a model group for model creation.
   * 
   * @param request - CreateModelGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelGroupResponse
   */
  async createModelGroupWithOptions(request: $_model.CreateModelGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.modelCardIds)) {
      body["modelCardIds"] = request.modelCardIds;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModelGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-groups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelGroupResponse({}));
  }

  /**
   * Creates a model group for model creation.
   * 
   * @param request - CreateModelGroupRequest
   * @returns CreateModelGroupResponse
   */
  async createModelGroup(request: $_model.CreateModelGroupRequest): Promise<$_model.CreateModelGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createModelGroupWithOptions(request, headers, runtime);
  }

  /**
   * Mounts a plugin.
   * 
   * @param request - CreatePluginAttachmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePluginAttachmentResponse
   */
  async createPluginAttachmentWithOptions(request: $_model.CreatePluginAttachmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePluginAttachmentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceIds)) {
      body["attachResourceIds"] = request.attachResourceIds;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      body["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pluginConfig)) {
      body["pluginConfig"] = request.pluginConfig;
    }

    if (!$dara.isNull(request.pluginId)) {
      body["pluginId"] = request.pluginId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePluginAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-attachments`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePluginAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.CreatePluginAttachmentResponse({}));
  }

  /**
   * Mounts a plugin.
   * 
   * @param request - CreatePluginAttachmentRequest
   * @returns CreatePluginAttachmentResponse
   */
  async createPluginAttachment(request: $_model.CreatePluginAttachmentRequest): Promise<$_model.CreatePluginAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPluginAttachmentWithOptions(request, headers, runtime);
  }

  /**
   * Creates a custom plug-in class.
   * 
   * @param request - CreatePluginClassRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePluginClassResponse
   */
  async createPluginClassWithOptions(request: $_model.CreatePluginClassRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePluginClassResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alias)) {
      body["alias"] = request.alias;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.executePriority)) {
      body["executePriority"] = request.executePriority;
    }

    if (!$dara.isNull(request.executeStage)) {
      body["executeStage"] = request.executeStage;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.supportedMinGatewayVersion)) {
      body["supportedMinGatewayVersion"] = request.supportedMinGatewayVersion;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.versionDescription)) {
      body["versionDescription"] = request.versionDescription;
    }

    if (!$dara.isNull(request.wasmLanguage)) {
      body["wasmLanguage"] = request.wasmLanguage;
    }

    if (!$dara.isNull(request.wasmUrl)) {
      body["wasmUrl"] = request.wasmUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePluginClass",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-classes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePluginClassResponse>(await this.callApi(params, req, runtime), new $_model.CreatePluginClassResponse({}));
  }

  /**
   * Creates a custom plug-in class.
   * 
   * @param request - CreatePluginClassRequest
   * @returns CreatePluginClassResponse
   */
  async createPluginClass(request: $_model.CreatePluginClassRequest): Promise<$_model.CreatePluginClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPluginClassWithOptions(request, headers, runtime);
  }

  /**
   * Creates a plugin WebIDE workspace.
   * 
   * @param request - CreatePluginWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePluginWorkspaceResponse
   */
  async createPluginWorkspaceWithOptions(request: $_model.CreatePluginWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePluginWorkspaceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.organizationId)) {
      body["organizationId"] = request.organizationId;
    }

    if (!$dara.isNull(request.repoName)) {
      body["repoName"] = request.repoName;
    }

    if (!$dara.isNull(request.workspaceName)) {
      body["workspaceName"] = request.workspaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePluginWorkspace",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-workspaces`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePluginWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.CreatePluginWorkspaceResponse({}));
  }

  /**
   * Creates a plugin WebIDE workspace.
   * 
   * @param request - CreatePluginWorkspaceRequest
   * @returns CreatePluginWorkspaceResponse
   */
  async createPluginWorkspace(request: $_model.CreatePluginWorkspaceRequest): Promise<$_model.CreatePluginWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPluginWorkspaceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a policy.
   * 
   * @param request - CreatePolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePolicyResponse
   */
  async createPolicyWithOptions(request: $_model.CreatePolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.className)) {
      body["className"] = request.className;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v2/policies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreatePolicyResponse({}));
  }

  /**
   * Creates a policy.
   * 
   * @param request - CreatePolicyRequest
   * @returns CreatePolicyResponse
   */
  async createPolicy(request: $_model.CreatePolicyRequest): Promise<$_model.CreatePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a policy resource attachment.
   * 
   * @param request - CreatePolicyAttachmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePolicyAttachmentResponse
   */
  async createPolicyAttachmentWithOptions(request: $_model.CreatePolicyAttachmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePolicyAttachmentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceId)) {
      body["attachResourceId"] = request.attachResourceId;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      body["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.policyId)) {
      body["policyId"] = request.policyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePolicyAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policy-attachments`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePolicyAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.CreatePolicyAttachmentResponse({}));
  }

  /**
   * Creates a policy resource attachment.
   * 
   * @param request - CreatePolicyAttachmentRequest
   * @returns CreatePolicyAttachmentResponse
   */
  async createPolicyAttachment(request: $_model.CreatePolicyAttachmentRequest): Promise<$_model.CreatePolicyAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPolicyAttachmentWithOptions(request, headers, runtime);
  }

  /**
   * Creates a HiMarket developer portal and returns the ID of the newly created portal upon success.
   * 
   * @param request - CreatePortalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePortalResponse
   */
  async createPortalWithOptions(request: $_model.CreatePortalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePortalResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePortal",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePortalResponse>(await this.callApi(params, req, runtime), new $_model.CreatePortalResponse({}));
  }

  /**
   * Creates a HiMarket developer portal and returns the ID of the newly created portal upon success.
   * 
   * @param request - CreatePortalRequest
   * @returns CreatePortalResponse
   */
  async createPortal(request: $_model.CreatePortalRequest): Promise<$_model.CreatePortalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPortalWithOptions(request, headers, runtime);
  }

  /**
   * Creates an API product in the product catalog of the HiMarket portal and returns the ID of the new product upon successful creation.
   * 
   * @remarks
   * Creates an API product with a specified name and type.
   * 
   * @param request - CreateProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProductResponse
   */
  async createProductWithOptions(request: $_model.CreateProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProductResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoApprove)) {
      body["autoApprove"] = request.autoApprove;
    }

    if (!$dara.isNull(request.categories)) {
      body["categories"] = request.categories;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.document)) {
      body["document"] = request.document;
    }

    if (!$dara.isNull(request.feature)) {
      body["feature"] = request.feature;
    }

    if (!$dara.isNull(request.icon)) {
      body["icon"] = request.icon;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProductResponse>(await this.callApi(params, req, runtime), new $_model.CreateProductResponse({}));
  }

  /**
   * Creates an API product in the product catalog of the HiMarket portal and returns the ID of the new product upon successful creation.
   * 
   * @remarks
   * Creates an API product with a specified name and type.
   * 
   * @param request - CreateProductRequest
   * @returns CreateProductResponse
   */
  async createProduct(request: $_model.CreateProductRequest): Promise<$_model.CreateProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createProductWithOptions(request, headers, runtime);
  }

  /**
   * Creates a product category for an API product and returns the ID and name of the new category.
   * 
   * @param request - CreateProductCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProductCategoryResponse
   */
  async createProductCategoryWithOptions(request: $_model.CreateProductCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProductCategoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.icon)) {
      body["icon"] = request.icon;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProductCategory",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProductCategoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateProductCategoryResponse({}));
  }

  /**
   * Creates a product category for an API product and returns the ID and name of the new category.
   * 
   * @param request - CreateProductCategoryRequest
   * @returns CreateProductCategoryResponse
   */
  async createProductCategory(request: $_model.CreateProductCategoryRequest): Promise<$_model.CreateProductCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createProductCategoryWithOptions(request, headers, runtime);
  }

  /**
   * Associates an API configuration with a specified API product by submitting the gateway ID and API gateway reference configuration to the /himarket/v1/products/{productId}/ref endpoint. The association can be queried by GetProductRef and removed by DeleteProductRef on the same path.
   * 
   * @param request - CreateProductRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProductRefResponse
   */
  async createProductRefWithOptions(productId: string, request: $_model.CreateProductRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProductRefResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apigRefConfig)) {
      body["apigRefConfig"] = request.apigRefConfig;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProductRef",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/ref`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProductRefResponse>(await this.callApi(params, req, runtime), new $_model.CreateProductRefResponse({}));
  }

  /**
   * Associates an API configuration with a specified API product by submitting the gateway ID and API gateway reference configuration to the /himarket/v1/products/{productId}/ref endpoint. The association can be queried by GetProductRef and removed by DeleteProductRef on the same path.
   * 
   * @param request - CreateProductRefRequest
   * @returns CreateProductRefResponse
   */
  async createProductRef(productId: string, request: $_model.CreateProductRefRequest): Promise<$_model.CreateProductRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createProductRefWithOptions(productId, request, headers, runtime);
  }

  /**
   * Creates a risk check task.
   * 
   * @param request - CreateRiskCheckTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRiskCheckTaskResponse
   */
  async createRiskCheckTaskWithOptions(gatewayId: string, request: $_model.CreateRiskCheckTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRiskCheckTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRiskCheckTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/risk-check/tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRiskCheckTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateRiskCheckTaskResponse({}));
  }

  /**
   * Creates a risk check task.
   * 
   * @param request - CreateRiskCheckTaskRequest
   * @returns CreateRiskCheckTaskResponse
   */
  async createRiskCheckTask(gatewayId: string, request: $_model.CreateRiskCheckTaskRequest): Promise<$_model.CreateRiskCheckTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createRiskCheckTaskWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Generates a secret.
   * 
   * @remarks
   * ## Before you begin
   * Before calling this operation, you must prepare the following resources in Key Management Service (KMS):
   * - KMS instance: Create an instance in KMS and obtain the instance ID. Pass the instance ID as the kmsConfig.kmsInstanceId parameter.
   * - KMS key: Create a key in the instance and obtain the key ID. Pass the key ID as the kmsConfig.kmsKeyId parameter.
   * When calling this operation, you must set secretSource to KMS and pass the preceding two identifiers in kmsConfig. After the secret is created, you can call ListSecrets to query the list of secrets under your account.
   * 
   * @param request - CreateSecretRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecretResponse
   */
  async createSecretWithOptions(request: $_model.CreateSecretRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecretResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayType)) {
      body["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.kmsConfig)) {
      body["kmsConfig"] = request.kmsConfig;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.secretData)) {
      body["secretData"] = request.secretData;
    }

    if (!$dara.isNull(request.secretSource)) {
      body["secretSource"] = request.secretSource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecret",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecretResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecretResponse({}));
  }

  /**
   * Generates a secret.
   * 
   * @remarks
   * ## Before you begin
   * Before calling this operation, you must prepare the following resources in Key Management Service (KMS):
   * - KMS instance: Create an instance in KMS and obtain the instance ID. Pass the instance ID as the kmsConfig.kmsInstanceId parameter.
   * - KMS key: Create a key in the instance and obtain the key ID. Pass the key ID as the kmsConfig.kmsKeyId parameter.
   * When calling this operation, you must set secretSource to KMS and pass the preceding two identifiers in kmsConfig. After the secret is created, you can call ListSecrets to query the list of secrets under your account.
   * 
   * @param request - CreateSecretRequest
   * @returns CreateSecretResponse
   */
  async createSecret(request: $_model.CreateSecretRequest): Promise<$_model.CreateSecretResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSecretWithOptions(request, headers, runtime);
  }

  /**
   * Creates one or more services.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - CreateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceResponse
   */
  async createServiceWithOptions(request: $_model.CreateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.serviceConfigs)) {
      body["serviceConfigs"] = request.serviceConfigs;
    }

    if (!$dara.isNull(request.sourceType)) {
      body["sourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateService",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceResponse({}));
  }

  /**
   * Creates one or more services.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - CreateServiceRequest
   * @returns CreateServiceResponse
   */
  async createService(request: $_model.CreateServiceRequest): Promise<$_model.CreateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a service version.
   * 
   * @param request - CreateServiceVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceVersionResponse
   */
  async createServiceVersionWithOptions(serviceId: string, request: $_model.CreateServiceVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["labels"] = request.labels;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceVersion",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}/versions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceVersionResponse({}));
  }

  /**
   * Creates a service version.
   * 
   * @param request - CreateServiceVersionRequest
   * @returns CreateServiceVersionResponse
   */
  async createServiceVersion(serviceId: string, request: $_model.CreateServiceVersionRequest): Promise<$_model.CreateServiceVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceVersionWithOptions(serviceId, request, headers, runtime);
  }

  /**
   * Creates a source.
   * 
   * @remarks
   * Before you create a source, prepare the dependent resources for the source. For the K8S type, an existing Container Service for Kubernetes (ACK) cluster is required. You can call ListK8sClusterSources to query available clusters. For the MSE_NACOS type, an existing Microservices Engine (MSE) Nacos instance is required. You can call ListMseNacosSources to query available instances.
   * 
   * @param request - CreateSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSourceResponse
   */
  async createSourceWithOptions(request: $_model.CreateSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.k8sSourceConfig)) {
      body["k8sSourceConfig"] = request.k8sSourceConfig;
    }

    if (!$dara.isNull(request.nacosSourceConfig)) {
      body["nacosSourceConfig"] = request.nacosSourceConfig;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateSourceResponse({}));
  }

  /**
   * Creates a source.
   * 
   * @remarks
   * Before you create a source, prepare the dependent resources for the source. For the K8S type, an existing Container Service for Kubernetes (ACK) cluster is required. You can call ListK8sClusterSources to query available clusters. For the MSE_NACOS type, an existing Microservices Engine (MSE) Nacos instance is required. You can call ListMseNacosSources to query available instances.
   * 
   * @param request - CreateSourceRequest
   * @returns CreateSourceResponse
   */
  async createSource(request: $_model.CreateSourceRequest): Promise<$_model.CreateSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSourceWithOptions(request, headers, runtime);
  }

  /**
   * Deletes an AI model card.
   * 
   * @param request - DeleteAiModelCardRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAiModelCardResponse
   */
  async deleteAiModelCardWithOptions(modelCardId: string, request: $_model.DeleteAiModelCardRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAiModelCardResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAiModelCard",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-cards/${$dara.URL.percentEncode(modelCardId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAiModelCardResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAiModelCardResponse({}));
  }

  /**
   * Deletes an AI model card.
   * 
   * @param request - DeleteAiModelCardRequest
   * @returns DeleteAiModelCardResponse
   */
  async deleteAiModelCard(modelCardId: string, request: $_model.DeleteAiModelCardRequest): Promise<$_model.DeleteAiModelCardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAiModelCardWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Deletes an AI model provider.
   * 
   * @param request - DeleteAiModelProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAiModelProviderResponse
   */
  async deleteAiModelProviderWithOptions(modelProviderId: string, request: $_model.DeleteAiModelProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAiModelProviderResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAiModelProvider",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-providers/${$dara.URL.percentEncode(modelProviderId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAiModelProviderResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAiModelProviderResponse({}));
  }

  /**
   * Deletes an AI model provider.
   * 
   * @param request - DeleteAiModelProviderRequest
   * @returns DeleteAiModelProviderResponse
   */
  async deleteAiModelProvider(modelProviderId: string, request: $_model.DeleteAiModelProviderRequest): Promise<$_model.DeleteAiModelProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAiModelProviderWithOptions(modelProviderId, request, headers, runtime);
  }

  /**
   * Deletes a standalone AI model source.
   * 
   * @param request - DeleteAiModelSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAiModelSourceResponse
   */
  async deleteAiModelSourceWithOptions(modelSourceId: string, request: $_model.DeleteAiModelSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAiModelSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expectedVersion)) {
      query["expectedVersion"] = request.expectedVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAiModelSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources/${$dara.URL.percentEncode(modelSourceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAiModelSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAiModelSourceResponse({}));
  }

  /**
   * Deletes a standalone AI model source.
   * 
   * @param request - DeleteAiModelSourceRequest
   * @returns DeleteAiModelSourceResponse
   */
  async deleteAiModelSource(modelSourceId: string, request: $_model.DeleteAiModelSourceRequest): Promise<$_model.DeleteAiModelSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAiModelSourceWithOptions(modelSourceId, request, headers, runtime);
  }

  /**
   * Deletes an AI model in the source.
   * 
   * @param request - DeleteAiModelSourceModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAiModelSourceModelResponse
   */
  async deleteAiModelSourceModelWithOptions(modelCardId: string, request: $_model.DeleteAiModelSourceModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAiModelSourceModelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expectedVersion)) {
      query["expectedVersion"] = request.expectedVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAiModelSourceModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models/${$dara.URL.percentEncode(modelCardId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAiModelSourceModelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAiModelSourceModelResponse({}));
  }

  /**
   * Deletes an AI model in the source.
   * 
   * @param request - DeleteAiModelSourceModelRequest
   * @returns DeleteAiModelSourceModelResponse
   */
  async deleteAiModelSourceModel(modelCardId: string, request: $_model.DeleteAiModelSourceModelRequest): Promise<$_model.DeleteAiModelSourceModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAiModelSourceModelWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Deletes a consumer.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConsumerResponse
   */
  async deleteConsumerWithOptions(consumerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConsumerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConsumer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConsumerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConsumerResponse({}));
  }

  /**
   * Deletes a consumer.
   * @returns DeleteConsumerResponse
   */
  async deleteConsumer(consumerId: string): Promise<$_model.DeleteConsumerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConsumerWithOptions(consumerId, headers, runtime);
  }

  /**
   * Deletes a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. The route for this operation is not deployed at the APIG gateway layer. Calls to this operation return a gateway-level 404 error with an empty response body. To delete a consumer authorization rule, use RemoveConsumerAuthorizationRule instead. This alternative operation is reachable and returns a structured JSON response.
   * 
   * @deprecated OpenAPI DeleteConsumerAuthorizationRule is deprecated
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConsumerAuthorizationRuleResponse
   */
  async deleteConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId: string, consumerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConsumerAuthorizationRuleResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/authorization-rules/${$dara.URL.percentEncode(consumerAuthorizationRuleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Deletes a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. The route for this operation is not deployed at the APIG gateway layer. Calls to this operation return a gateway-level 404 error with an empty response body. To delete a consumer authorization rule, use RemoveConsumerAuthorizationRule instead. This alternative operation is reachable and returns a structured JSON response.
   * 
   * @deprecated OpenAPI DeleteConsumerAuthorizationRule is deprecated
   * @returns DeleteConsumerAuthorizationRuleResponse
   */
  // Deprecated
  async deleteConsumerAuthorizationRule(consumerAuthorizationRuleId: string, consumerId: string): Promise<$_model.DeleteConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId, consumerId, headers, runtime);
  }

  /**
   * Deletes a consumer group.
   * 
   * @param request - DeleteConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConsumerGroupResponse
   */
  async deleteConsumerGroupWithOptions(consumerGroupId: string, request: $_model.DeleteConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConsumerGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConsumerGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConsumerGroupResponse({}));
  }

  /**
   * Deletes a consumer group.
   * 
   * @param request - DeleteConsumerGroupRequest
   * @returns DeleteConsumerGroupResponse
   */
  async deleteConsumerGroup(consumerGroupId: string, request: $_model.DeleteConsumerGroupRequest): Promise<$_model.DeleteConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConsumerGroupWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Deletes a domain name.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDomainResponse
   */
  async deleteDomainWithOptions(domainId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDomainResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDomain",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/domains/${$dara.URL.percentEncode(domainId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDomainResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDomainResponse({}));
  }

  /**
   * Deletes a domain name.
   * @returns DeleteDomainResponse
   */
  async deleteDomain(domainId: string): Promise<$_model.DeleteDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDomainWithOptions(domainId, headers, runtime);
  }

  /**
   * Deletes an environment.
   * 
   * @deprecated OpenAPI DeleteEnvironment is deprecated
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnvironmentResponse
   */
  async deleteEnvironmentWithOptions(environmentId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnvironmentResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnvironment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/environments/${$dara.URL.percentEncode(environmentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnvironmentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnvironmentResponse({}));
  }

  /**
   * Deletes an environment.
   * 
   * @deprecated OpenAPI DeleteEnvironment is deprecated
   * @returns DeleteEnvironmentResponse
   */
  // Deprecated
  async deleteEnvironment(environmentId: string): Promise<$_model.DeleteEnvironmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEnvironmentWithOptions(environmentId, headers, runtime);
  }

  /**
   * Deletes a gateway.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayResponse
   */
  async deleteGatewayWithOptions(gatewayId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGateway",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayResponse({}));
  }

  /**
   * Deletes a gateway.
   * @returns DeleteGatewayResponse
   */
  async deleteGateway(gatewayId: string): Promise<$_model.DeleteGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayWithOptions(gatewayId, headers, runtime);
  }

  /**
   * Deletes a quota throttling rule for a gateway.
   * 
   * @remarks
   * Deletes a quota rule based on an API consumer or API consumer group for an AI gateway. Note that this operation applies only to AI gateways of a version later than 2.1.19.
   * 
   * @param request - DeleteGatewayQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayQuotaRuleResponse
   */
  async deleteGatewayQuotaRuleWithOptions(gatewayId: string, ruleId: string, request: $_model.DeleteGatewayQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayQuotaRuleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayQuotaRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayQuotaRuleResponse({}));
  }

  /**
   * Deletes a quota throttling rule for a gateway.
   * 
   * @remarks
   * Deletes a quota rule based on an API consumer or API consumer group for an AI gateway. Note that this operation applies only to AI gateways of a version later than 2.1.19.
   * 
   * @param request - DeleteGatewayQuotaRuleRequest
   * @returns DeleteGatewayQuotaRuleResponse
   */
  async deleteGatewayQuotaRule(gatewayId: string, ruleId: string, request: $_model.DeleteGatewayQuotaRuleRequest): Promise<$_model.DeleteGatewayQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewayQuotaRuleWithOptions(gatewayId, ruleId, request, headers, runtime);
  }

  /**
   * Deletes a gateway security group rule.
   * 
   * @param request - DeleteGatewaySecurityGroupRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewaySecurityGroupRuleResponse
   */
  async deleteGatewaySecurityGroupRuleWithOptions(gatewayId: string, securityGroupRuleId: string, request: $_model.DeleteGatewaySecurityGroupRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewaySecurityGroupRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cascadingDelete)) {
      query["cascadingDelete"] = request.cascadingDelete;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewaySecurityGroupRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/security-group-rules/${$dara.URL.percentEncode(securityGroupRuleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewaySecurityGroupRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewaySecurityGroupRuleResponse({}));
  }

  /**
   * Deletes a gateway security group rule.
   * 
   * @param request - DeleteGatewaySecurityGroupRuleRequest
   * @returns DeleteGatewaySecurityGroupRuleResponse
   */
  async deleteGatewaySecurityGroupRule(gatewayId: string, securityGroupRuleId: string, request: $_model.DeleteGatewaySecurityGroupRuleRequest): Promise<$_model.DeleteGatewaySecurityGroupRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteGatewaySecurityGroupRuleWithOptions(gatewayId, securityGroupRuleId, request, headers, runtime);
  }

  /**
   * Deletes a specified HTTP API.
   * 
   * @remarks
   * Deletes a specified HTTP API. You can use the dryRun parameter to perform a dry run for deletion admission and use the clientToken parameter to ensure idempotence.
   * 
   * @param request - DeleteHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHttpApiResponse
   */
  async deleteHttpApiWithOptions(httpApiId: string, request: $_model.DeleteHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHttpApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHttpApiResponse({}));
  }

  /**
   * Deletes a specified HTTP API.
   * 
   * @remarks
   * Deletes a specified HTTP API. You can use the dryRun parameter to perform a dry run for deletion admission and use the clientToken parameter to ensure idempotence.
   * 
   * @param request - DeleteHttpApiRequest
   * @returns DeleteHttpApiResponse
   */
  async deleteHttpApi(httpApiId: string, request: $_model.DeleteHttpApiRequest): Promise<$_model.DeleteHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Deletes a specified API operation.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHttpApiOperationResponse
   */
  async deleteHttpApiOperationWithOptions(httpApiId: string, operationId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHttpApiOperationResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHttpApiOperation",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations/${$dara.URL.percentEncode(operationId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHttpApiOperationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHttpApiOperationResponse({}));
  }

  /**
   * Deletes a specified API operation.
   * @returns DeleteHttpApiOperationResponse
   */
  async deleteHttpApiOperation(httpApiId: string, operationId: string): Promise<$_model.DeleteHttpApiOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteHttpApiOperationWithOptions(httpApiId, operationId, headers, runtime);
  }

  /**
   * Deletes a route of an HTTP API.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHttpApiRouteResponse
   */
  async deleteHttpApiRouteWithOptions(httpApiId: string, routeId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHttpApiRouteResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHttpApiRoute",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/${$dara.URL.percentEncode(routeId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHttpApiRouteResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHttpApiRouteResponse({}));
  }

  /**
   * Deletes a route of an HTTP API.
   * @returns DeleteHttpApiRouteResponse
   */
  async deleteHttpApiRoute(httpApiId: string, routeId: string): Promise<$_model.DeleteHttpApiRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteHttpApiRouteWithOptions(httpApiId, routeId, headers, runtime);
  }

  /**
   * Deletes a specified logical model.
   * 
   * @param request - DeleteLogicalModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLogicalModelResponse
   */
  async deleteLogicalModelWithOptions(logicalModelId: string, request: $_model.DeleteLogicalModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLogicalModelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expectedRevision)) {
      query["expectedRevision"] = request.expectedRevision;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLogicalModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models/${$dara.URL.percentEncode(logicalModelId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLogicalModelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLogicalModelResponse({}));
  }

  /**
   * Deletes a specified logical model.
   * 
   * @param request - DeleteLogicalModelRequest
   * @returns DeleteLogicalModelResponse
   */
  async deleteLogicalModel(logicalModelId: string, request: $_model.DeleteLogicalModelRequest): Promise<$_model.DeleteLogicalModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteLogicalModelWithOptions(logicalModelId, request, headers, runtime);
  }

  /**
   * Deletes an MCP server.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMcpServerResponse
   */
  async deleteMcpServerWithOptions(mcpServerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMcpServerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMcpServerResponse({}));
  }

  /**
   * Deletes an MCP server.
   * @returns DeleteMcpServerResponse
   */
  async deleteMcpServer(mcpServerId: string): Promise<$_model.DeleteMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMcpServerWithOptions(mcpServerId, headers, runtime);
  }

  /**
   * Deletes a migration task.
   * 
   * @param request - DeleteMigrationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMigrationTaskResponse
   */
  async deleteMigrationTaskWithOptions(taskId: string, request: $_model.DeleteMigrationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMigrationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMigrationTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMigrationTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMigrationTaskResponse({}));
  }

  /**
   * Deletes a migration task.
   * 
   * @param request - DeleteMigrationTaskRequest
   * @returns DeleteMigrationTaskResponse
   */
  async deleteMigrationTask(taskId: string, request: $_model.DeleteMigrationTaskRequest): Promise<$_model.DeleteMigrationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMigrationTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Deletes a model API.
   * 
   * @remarks
   * When you delete a published new-version model API, the system automatically stops the service and cleans up the dedicated resources of the API. A successful response indicates that the request is accepted or is an idempotent replay of a completed deletion, but it does not indicate that all background steps are complete. Monitor the progress by checking the deleteStatus parameter of GetModelApi. Only a NotFound.ModelApi error explicitly indicates that the deletion is fully complete. The object is retained if the deletion is in progress or fails. Shared model sources, model groups, models, services, consumers, and keys are not deleted.
   * 
   * @param request - DeleteModelApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelApiResponse
   */
  async deleteModelApiWithOptions(httpApiId: string, request: $_model.DeleteModelApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteModelApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelApiResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelApiResponse({}));
  }

  /**
   * Deletes a model API.
   * 
   * @remarks
   * When you delete a published new-version model API, the system automatically stops the service and cleans up the dedicated resources of the API. A successful response indicates that the request is accepted or is an idempotent replay of a completed deletion, but it does not indicate that all background steps are complete. Monitor the progress by checking the deleteStatus parameter of GetModelApi. Only a NotFound.ModelApi error explicitly indicates that the deletion is fully complete. The object is retained if the deletion is in progress or fails. Shared model sources, model groups, models, services, consumers, and keys are not deleted.
   * 
   * @param request - DeleteModelApiRequest
   * @returns DeleteModelApiResponse
   */
  async deleteModelApi(httpApiId: string, request: $_model.DeleteModelApiRequest): Promise<$_model.DeleteModelApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteModelApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Deletes a model group.
   * 
   * @param request - DeleteModelGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelGroupResponse
   */
  async deleteModelGroupWithOptions(modelGroupId: string, request: $_model.DeleteModelGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expectedVersion)) {
      query["expectedVersion"] = request.expectedVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteModelGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-groups/${$dara.URL.percentEncode(modelGroupId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelGroupResponse({}));
  }

  /**
   * Deletes a model group.
   * 
   * @param request - DeleteModelGroupRequest
   * @returns DeleteModelGroupResponse
   */
  async deleteModelGroup(modelGroupId: string, request: $_model.DeleteModelGroupRequest): Promise<$_model.DeleteModelGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteModelGroupWithOptions(modelGroupId, request, headers, runtime);
  }

  /**
   * Deletes a plugin mount.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePluginAttachmentResponse
   */
  async deletePluginAttachmentWithOptions(pluginAttachmentId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePluginAttachmentResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePluginAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-attachments/${$dara.URL.percentEncode(pluginAttachmentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePluginAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.DeletePluginAttachmentResponse({}));
  }

  /**
   * Deletes a plugin mount.
   * @returns DeletePluginAttachmentResponse
   */
  async deletePluginAttachment(pluginAttachmentId: string): Promise<$_model.DeletePluginAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePluginAttachmentWithOptions(pluginAttachmentId, headers, runtime);
  }

  /**
   * Deletes a custom plugin class.
   * 
   * @param request - DeletePluginClassRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePluginClassResponse
   */
  async deletePluginClassWithOptions(pluginClassId: string, request: $_model.DeletePluginClassRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePluginClassResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePluginClass",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-classes/${$dara.URL.percentEncode(pluginClassId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePluginClassResponse>(await this.callApi(params, req, runtime), new $_model.DeletePluginClassResponse({}));
  }

  /**
   * Deletes a custom plugin class.
   * 
   * @param request - DeletePluginClassRequest
   * @returns DeletePluginClassResponse
   */
  async deletePluginClass(pluginClassId: string, request: $_model.DeletePluginClassRequest): Promise<$_model.DeletePluginClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePluginClassWithOptions(pluginClassId, request, headers, runtime);
  }

  /**
   * Deletes a policy.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePolicyResponse
   */
  async deletePolicyWithOptions(policyId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePolicyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v2/policies/${$dara.URL.percentEncode(policyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeletePolicyResponse({}));
  }

  /**
   * Deletes a policy.
   * @returns DeletePolicyResponse
   */
  async deletePolicy(policyId: string): Promise<$_model.DeletePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePolicyWithOptions(policyId, headers, runtime);
  }

  /**
   * Deletes a policy attachment.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePolicyAttachmentResponse
   */
  async deletePolicyAttachmentWithOptions(policyAttachmentId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePolicyAttachmentResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePolicyAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policy-attachments/${$dara.URL.percentEncode(policyAttachmentId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePolicyAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.DeletePolicyAttachmentResponse({}));
  }

  /**
   * Deletes a policy attachment.
   * @returns DeletePolicyAttachmentResponse
   */
  async deletePolicyAttachment(policyAttachmentId: string): Promise<$_model.DeletePolicyAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePolicyAttachmentWithOptions(policyAttachmentId, headers, runtime);
  }

  /**
   * Deletes a specified HiMarket developer portal by portal ID.
   * 
   * @param request - DeletePortalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePortalResponse
   */
  async deletePortalWithOptions(portalId: string, request: $_model.DeletePortalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePortalResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePortal",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals/${$dara.URL.percentEncode(portalId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePortalResponse>(await this.callApi(params, req, runtime), new $_model.DeletePortalResponse({}));
  }

  /**
   * Deletes a specified HiMarket developer portal by portal ID.
   * 
   * @param request - DeletePortalRequest
   * @returns DeletePortalResponse
   */
  async deletePortal(portalId: string, request: $_model.DeletePortalRequest): Promise<$_model.DeletePortalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePortalWithOptions(portalId, request, headers, runtime);
  }

  /**
   * Deletes a specified API product by API product ID.
   * 
   * @remarks
   * Deletes an API product by product ID.
   * 
   * @param request - DeleteProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProductResponse
   */
  async deleteProductWithOptions(productId: string, request: $_model.DeleteProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProductResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProductResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProductResponse({}));
  }

  /**
   * Deletes a specified API product by API product ID.
   * 
   * @remarks
   * Deletes an API product by product ID.
   * 
   * @param request - DeleteProductRequest
   * @returns DeleteProductResponse
   */
  async deleteProduct(productId: string, request: $_model.DeleteProductRequest): Promise<$_model.DeleteProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteProductWithOptions(productId, request, headers, runtime);
  }

  /**
   * Deletes a specified product category by its ID.
   * 
   * @param request - DeleteProductCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProductCategoryResponse
   */
  async deleteProductCategoryWithOptions(categoryId: string, request: $_model.DeleteProductCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProductCategoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProductCategory",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories/${$dara.URL.percentEncode(categoryId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProductCategoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProductCategoryResponse({}));
  }

  /**
   * Deletes a specified product category by its ID.
   * 
   * @param request - DeleteProductCategoryRequest
   * @returns DeleteProductCategoryResponse
   */
  async deleteProductCategory(categoryId: string, request: $_model.DeleteProductCategoryRequest): Promise<$_model.DeleteProductCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteProductCategoryWithOptions(categoryId, request, headers, runtime);
  }

  /**
   * Dissociates an API product from an API by API product ID. The association is created by CreateProductRef on the same resource path and can be queried by GetProductRef.
   * 
   * @param request - DeleteProductRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProductRefResponse
   */
  async deleteProductRefWithOptions(productId: string, request: $_model.DeleteProductRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProductRefResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProductRef",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/ref`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProductRefResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProductRefResponse({}));
  }

  /**
   * Dissociates an API product from an API by API product ID. The association is created by CreateProductRef on the same resource path and can be queried by GetProductRef.
   * 
   * @param request - DeleteProductRefRequest
   * @returns DeleteProductRefResponse
   */
  async deleteProductRef(productId: string, request: $_model.DeleteProductRefRequest): Promise<$_model.DeleteProductRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteProductRefWithOptions(productId, request, headers, runtime);
  }

  /**
   * Deletes a secret value.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecretResponse
   */
  async deleteSecretWithOptions(secretId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecretResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecret",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets/${$dara.URL.percentEncode(secretId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecretResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecretResponse({}));
  }

  /**
   * Deletes a secret value.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * @returns DeleteSecretResponse
   */
  async deleteSecret(secretId: string): Promise<$_model.DeleteSecretResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSecretWithOptions(secretId, headers, runtime);
  }

  /**
   * Deletes a service.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceResponse
   */
  async deleteServiceWithOptions(serviceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteService",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceResponse({}));
  }

  /**
   * Deletes a service.
   * @returns DeleteServiceResponse
   */
  async deleteService(serviceId: string): Promise<$_model.DeleteServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceWithOptions(serviceId, headers, runtime);
  }

  /**
   * Deletes a service version.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceVersionResponse
   */
  async deleteServiceVersionWithOptions(serviceId: string, name: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceVersionResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceVersion",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}/versions/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceVersionResponse({}));
  }

  /**
   * Deletes a service version.
   * @returns DeleteServiceVersionResponse
   */
  async deleteServiceVersion(serviceId: string, name: string): Promise<$_model.DeleteServiceVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceVersionWithOptions(serviceId, name, headers, runtime);
  }

  /**
   * Deletes a service source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSourceResponse
   */
  async deleteSourceWithOptions(sourceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sources/${$dara.URL.percentEncode(sourceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSourceResponse({}));
  }

  /**
   * Deletes a service source.
   * @returns DeleteSourceResponse
   */
  async deleteSource(sourceId: string): Promise<$_model.DeleteSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSourceWithOptions(sourceId, headers, runtime);
  }

  /**
   * Publishes an HTTP API, including routes for REST APIs and HTTP APIs.
   * 
   * @remarks
   * Before deployment, the following prerequisites must be met in order: (1) A gateway is created. (2) An HTTP API is created and associated with the gateway (belongGatewayId). (3) A route is created and associated with an environment (environmentId). (4) The route is associated with the default subdomain of the environment. Associating only a custom dedicated domain name is not sufficient to trigger deployment. You must first call UpdateHttpApiRoute to add the default subdomain of the environment to the route.
   * 
   * @param request - DeployHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeployHttpApiResponse
   */
  async deployHttpApiWithOptions(httpApiId: string, request: $_model.DeployHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeployHttpApiResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.httpApiConfig)) {
      body["httpApiConfig"] = request.httpApiConfig;
    }

    if (!$dara.isNull(request.restApiConfig)) {
      body["restApiConfig"] = request.restApiConfig;
    }

    if (!$dara.isNull(request.routeId)) {
      body["routeId"] = request.routeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeployHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/deploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeployHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.DeployHttpApiResponse({}));
  }

  /**
   * Publishes an HTTP API, including routes for REST APIs and HTTP APIs.
   * 
   * @remarks
   * Before deployment, the following prerequisites must be met in order: (1) A gateway is created. (2) An HTTP API is created and associated with the gateway (belongGatewayId). (3) A route is created and associated with an environment (environmentId). (4) The route is associated with the default subdomain of the environment. Associating only a custom dedicated domain name is not sufficient to trigger deployment. You must first call UpdateHttpApiRoute to add the default subdomain of the environment to the route.
   * 
   * @param request - DeployHttpApiRequest
   * @returns DeployHttpApiResponse
   */
  async deployHttpApi(httpApiId: string, request: $_model.DeployHttpApiRequest): Promise<$_model.DeployHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deployHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Publishes an MCP server.
   * 
   * @remarks
   * Before deployment, the MCP server must have domainIds configured through CreateMcpServer or UpdateMcpServer. Call GetMcpServer to verify the domain binding status.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeployMcpServerResponse
   */
  async deployMcpServerWithOptions(mcpServerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeployMcpServerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeployMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/deploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeployMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.DeployMcpServerResponse({}));
  }

  /**
   * Publishes an MCP server.
   * 
   * @remarks
   * Before deployment, the MCP server must have domainIds configured through CreateMcpServer or UpdateMcpServer. Call GetMcpServer to verify the domain binding status.
   * @returns DeployMcpServerResponse
   */
  async deployMcpServer(mcpServerId: string): Promise<$_model.DeployMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deployMcpServerWithOptions(mcpServerId, headers, runtime);
  }

  /**
   * Queries the regions where Cloud-native API Gateway is available for the current account.
   * 
   * @param request - DescribeRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/regions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the regions where Cloud-native API Gateway is available for the current account.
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
   * Unmounts and deletes a policy.
   * 
   * @param request - DetachAndDeletePolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachAndDeletePolicyResponse
   */
  async detachAndDeletePolicyWithOptions(policyId: string, request: $_model.DetachAndDeletePolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DetachAndDeletePolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyAttachmentId)) {
      query["policyAttachmentId"] = request.policyAttachmentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachAndDeletePolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policies/${$dara.URL.percentEncode(policyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachAndDeletePolicyResponse>(await this.callApi(params, req, runtime), new $_model.DetachAndDeletePolicyResponse({}));
  }

  /**
   * Unmounts and deletes a policy.
   * 
   * @param request - DetachAndDeletePolicyRequest
   * @returns DetachAndDeletePolicyResponse
   */
  async detachAndDeletePolicy(policyId: string, request: $_model.DetachAndDeletePolicyRequest): Promise<$_model.DetachAndDeletePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.detachAndDeletePolicyWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Checks whether existing routes on the target gateway conflict with the matching rules before you publish a route entry. You can check an HTTP or WebSocket route, or a REST API.
   * 
   * @remarks
   * The detection is performed by domain name. If a conflict occurs, you can identify the conflicting parties by using the resource IDs, route information, and matching rules in the result. This call only performs a dry run. During actual publishing, the system performs another check based on the gateway configuration at that time.
   * 
   * @param request - DetectHttpApiConflictsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetectHttpApiConflictsResponse
   */
  async detectHttpApiConflictsWithOptions(httpApiId: string, request: $_model.DetectHttpApiConflictsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DetectHttpApiConflictsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.restApiConfig)) {
      body["restApiConfig"] = request.restApiConfig;
    }

    if (!$dara.isNull(request.routeId)) {
      body["routeId"] = request.routeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetectHttpApiConflicts",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/detect-conflicts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetectHttpApiConflictsResponse>(await this.callApi(params, req, runtime), new $_model.DetectHttpApiConflictsResponse({}));
  }

  /**
   * Checks whether existing routes on the target gateway conflict with the matching rules before you publish a route entry. You can check an HTTP or WebSocket route, or a REST API.
   * 
   * @remarks
   * The detection is performed by domain name. If a conflict occurs, you can identify the conflicting parties by using the resource IDs, route information, and matching rules in the result. This call only performs a dry run. During actual publishing, the system performs another check based on the gateway configuration at that time.
   * 
   * @param request - DetectHttpApiConflictsRequest
   * @returns DetectHttpApiConflictsResponse
   */
  async detectHttpApiConflicts(httpApiId: string, request: $_model.DetectHttpApiConflictsRequest): Promise<$_model.DetectHttpApiConflictsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.detectHttpApiConflictsWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Exports a specified HTTP API.
   * 
   * @param request - ExportHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportHttpApiResponse
   */
  async exportHttpApiWithOptions(httpApiId: string, request: $_model.ExportHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExportHttpApiResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.extensionConfig)) {
      body["extensionConfig"] = request.extensionConfig;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.operationIds)) {
      body["operationIds"] = request.operationIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/export`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.ExportHttpApiResponse({}));
  }

  /**
   * Exports a specified HTTP API.
   * 
   * @param request - ExportHttpApiRequest
   * @returns ExportHttpApiResponse
   */
  async exportHttpApi(httpApiId: string, request: $_model.ExportHttpApiRequest): Promise<$_model.ExportHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.exportHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Previews the impact of removing a mounted ACK source on gateway services and routes, and removes the source upon user confirmation.
   * 
   * @remarks
   * First, set dryRun to true to view the affected services, routes, and traffic interruption risks, and then submit the request with the confirmation token. A force delete retains the original gateway services and routes. To invoke this operation, you must have the apig:ForceDeleteSource and apig:DeleteSource permissions on the target source. The preview also verifies the query permissions on the related sources, services, and routes.
   * 
   * @param request - ForceDeleteSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ForceDeleteSourceResponse
   */
  async forceDeleteSourceWithOptions(sourceId: string, request: $_model.ForceDeleteSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ForceDeleteSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.confirmationToken)) {
      body["confirmationToken"] = request.confirmationToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ForceDeleteSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sources/${$dara.URL.percentEncode(sourceId)}/force-delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ForceDeleteSourceResponse>(await this.callApi(params, req, runtime), new $_model.ForceDeleteSourceResponse({}));
  }

  /**
   * Previews the impact of removing a mounted ACK source on gateway services and routes, and removes the source upon user confirmation.
   * 
   * @remarks
   * First, set dryRun to true to view the affected services, routes, and traffic interruption risks, and then submit the request with the confirmation token. A force delete retains the original gateway services and routes. To invoke this operation, you must have the apig:ForceDeleteSource and apig:DeleteSource permissions on the target source. The preview also verifies the query permissions on the related sources, services, and routes.
   * 
   * @param request - ForceDeleteSourceRequest
   * @returns ForceDeleteSourceResponse
   */
  async forceDeleteSource(sourceId: string, request: $_model.ForceDeleteSourceRequest): Promise<$_model.ForceDeleteSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.forceDeleteSourceWithOptions(sourceId, request, headers, runtime);
  }

  /**
   * Queries the details of an AI model card.
   * 
   * @remarks
   * View the pricing template of the current model from mediaPricing and read the instance unit price from meta.usageWeights. Retain the required meta fields when updating. mediaPricing is for query purposes only.
   * 
   * @param request - GetAiModelCardRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiModelCardResponse
   */
  async getAiModelCardWithOptions(modelCardId: string, request: $_model.GetAiModelCardRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiModelCardResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiModelCard",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-cards/${$dara.URL.percentEncode(modelCardId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiModelCardResponse>(await this.callApi(params, req, runtime), new $_model.GetAiModelCardResponse({}));
  }

  /**
   * Queries the details of an AI model card.
   * 
   * @remarks
   * View the pricing template of the current model from mediaPricing and read the instance unit price from meta.usageWeights. Retain the required meta fields when updating. mediaPricing is for query purposes only.
   * 
   * @param request - GetAiModelCardRequest
   * @returns GetAiModelCardResponse
   */
  async getAiModelCard(modelCardId: string, request: $_model.GetAiModelCardRequest): Promise<$_model.GetAiModelCardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAiModelCardWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Queries the details of an AI model provider.
   * 
   * @param request - GetAiModelProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiModelProviderResponse
   */
  async getAiModelProviderWithOptions(modelProviderId: string, request: $_model.GetAiModelProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiModelProviderResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiModelProvider",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-providers/${$dara.URL.percentEncode(modelProviderId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiModelProviderResponse>(await this.callApi(params, req, runtime), new $_model.GetAiModelProviderResponse({}));
  }

  /**
   * Queries the details of an AI model provider.
   * 
   * @param request - GetAiModelProviderRequest
   * @returns GetAiModelProviderResponse
   */
  async getAiModelProvider(modelProviderId: string, request: $_model.GetAiModelProviderRequest): Promise<$_model.GetAiModelProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAiModelProviderWithOptions(modelProviderId, request, headers, runtime);
  }

  /**
   * Queries an independent AI model source.
   * 
   * @remarks
   * Queries the details of a specified AI model source, including the associated gateway, model provider, call name prefix, and number of models.
   * 
   * @param request - GetAiModelSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiModelSourceResponse
   */
  async getAiModelSourceWithOptions(modelSourceId: string, request: $_model.GetAiModelSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiModelSourceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiModelSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources/${$dara.URL.percentEncode(modelSourceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiModelSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetAiModelSourceResponse({}));
  }

  /**
   * Queries an independent AI model source.
   * 
   * @remarks
   * Queries the details of a specified AI model source, including the associated gateway, model provider, call name prefix, and number of models.
   * 
   * @param request - GetAiModelSourceRequest
   * @returns GetAiModelSourceResponse
   */
  async getAiModelSource(modelSourceId: string, request: $_model.GetAiModelSourceRequest): Promise<$_model.GetAiModelSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAiModelSourceWithOptions(modelSourceId, request, headers, runtime);
  }

  /**
   * Queries the impact of editing an AI model source.
   * 
   * @param request - GetAiModelSourceEditImpactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiModelSourceEditImpactResponse
   */
  async getAiModelSourceEditImpactWithOptions(modelSourceId: string, request: $_model.GetAiModelSourceEditImpactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiModelSourceEditImpactResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiModelSourceEditImpact",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources/${$dara.URL.percentEncode(modelSourceId)}/edit-impact`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiModelSourceEditImpactResponse>(await this.callApi(params, req, runtime), new $_model.GetAiModelSourceEditImpactResponse({}));
  }

  /**
   * Queries the impact of editing an AI model source.
   * 
   * @param request - GetAiModelSourceEditImpactRequest
   * @returns GetAiModelSourceEditImpactResponse
   */
  async getAiModelSourceEditImpact(modelSourceId: string, request: $_model.GetAiModelSourceEditImpactRequest): Promise<$_model.GetAiModelSourceEditImpactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAiModelSourceEditImpactWithOptions(modelSourceId, request, headers, runtime);
  }

  /**
   * Queries the AI models within a source.
   * 
   * @remarks
   * Reads the unit price from meta.usageWeights. Queries ListModelCards by using modelProvider and the model name to obtain the standard template. If meta.mediaTemplate is bound, this template name is used. A pricingStatus of Ready indicates that the price of the current version is synchronized.
   * 
   * @param request - GetAiModelSourceModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAiModelSourceModelResponse
   */
  async getAiModelSourceModelWithOptions(modelCardId: string, request: $_model.GetAiModelSourceModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAiModelSourceModelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAiModelSourceModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models/${$dara.URL.percentEncode(modelCardId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAiModelSourceModelResponse>(await this.callApi(params, req, runtime), new $_model.GetAiModelSourceModelResponse({}));
  }

  /**
   * Queries the AI models within a source.
   * 
   * @remarks
   * Reads the unit price from meta.usageWeights. Queries ListModelCards by using modelProvider and the model name to obtain the standard template. If meta.mediaTemplate is bound, this template name is used. A pricingStatus of Ready indicates that the price of the current version is synchronized.
   * 
   * @param request - GetAiModelSourceModelRequest
   * @returns GetAiModelSourceModelResponse
   */
  async getAiModelSourceModel(modelCardId: string, request: $_model.GetAiModelSourceModelRequest): Promise<$_model.GetAiModelSourceModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAiModelSourceModelWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Queries the effective field collection configurations for each URI of the request of an HTTP API under a specified cloud-native API gateway, including the field source, JSONPath, collection status, switch permission, and template origin.
   * 
   * @param request - GetApiPathFieldConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApiPathFieldConfigResponse
   */
  async getApiPathFieldConfigWithOptions(request: $_model.GetApiPathFieldConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetApiPathFieldConfigResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.httpApiId)) {
      query["httpApiId"] = request.httpApiId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApiPathFieldConfig",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/api-path-fields/configs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApiPathFieldConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetApiPathFieldConfigResponse({}));
  }

  /**
   * Queries the effective field collection configurations for each URI of the request of an HTTP API under a specified cloud-native API gateway, including the field source, JSONPath, collection status, switch permission, and template origin.
   * 
   * @param request - GetApiPathFieldConfigRequest
   * @returns GetApiPathFieldConfigResponse
   */
  async getApiPathFieldConfig(request: $_model.GetApiPathFieldConfigRequest): Promise<$_model.GetApiPathFieldConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getApiPathFieldConfigWithOptions(request, headers, runtime);
  }

  /**
   * Queries the field template corresponding to the API request path and returns the template name, applicable protocol, template description, and the set of fields defined by the template, including field keys, JSONPaths, value sources, and statistical categories.
   * 
   * @param request - GetApiPathFieldTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApiPathFieldTemplateResponse
   */
  async getApiPathFieldTemplateWithOptions(request: $_model.GetApiPathFieldTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetApiPathFieldTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.path)) {
      query["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApiPathFieldTemplate",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/api-path-fields/template`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApiPathFieldTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetApiPathFieldTemplateResponse({}));
  }

  /**
   * Queries the field template corresponding to the API request path and returns the template name, applicable protocol, template description, and the set of fields defined by the template, including field keys, JSONPaths, value sources, and statistical categories.
   * 
   * @param request - GetApiPathFieldTemplateRequest
   * @returns GetApiPathFieldTemplateResponse
   */
  async getApiPathFieldTemplate(request: $_model.GetApiPathFieldTemplateRequest): Promise<$_model.GetApiPathFieldTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getApiPathFieldTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Queries batch export tasks.
   * 
   * @param request - GetBatchExportTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchExportTaskResponse
   */
  async getBatchExportTaskWithOptions(taskId: string, request: $_model.GetBatchExportTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchExportTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchExportTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-api-batch-export-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchExportTaskResponse({}));
  }

  /**
   * Queries batch export tasks.
   * 
   * @param request - GetBatchExportTaskRequest
   * @returns GetBatchExportTaskResponse
   */
  async getBatchExportTask(taskId: string, request: $_model.GetBatchExportTaskRequest): Promise<$_model.GetBatchExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBatchExportTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Queries batch import tasks. The task ID is returned after a batch import task is created by calling BatchImportHttpApis. Pass an empty string to list all existing batch import tasks.
   * 
   * @param request - GetBatchImportTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchImportTaskResponse
   */
  async getBatchImportTaskWithOptions(taskId: string, request: $_model.GetBatchImportTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchImportTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchImportTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-api-batch-import-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchImportTaskResponse({}));
  }

  /**
   * Queries batch import tasks. The task ID is returned after a batch import task is created by calling BatchImportHttpApis. Pass an empty string to list all existing batch import tasks.
   * 
   * @param request - GetBatchImportTaskRequest
   * @returns GetBatchImportTaskResponse
   */
  async getBatchImportTask(taskId: string, request: $_model.GetBatchImportTaskRequest): Promise<$_model.GetBatchImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBatchImportTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Retrieves a consumer.
   * 
   * @remarks
   * Queries the details of a specified consumer, including the name, description, enabled status, validity period, identity authentication configuration, and associated consumer groups.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerResponse
   */
  async getConsumerWithOptions(consumerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerResponse({}));
  }

  /**
   * Retrieves a consumer.
   * 
   * @remarks
   * Queries the details of a specified consumer, including the name, description, enabled status, validity period, identity authentication configuration, and associated consumer groups.
   * @returns GetConsumerResponse
   */
  async getConsumer(consumerId: string): Promise<$_model.GetConsumerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerWithOptions(consumerId, headers, runtime);
  }

  /**
   * Queries the access overview of a consumer.
   * 
   * @remarks
   * Queries the access overview of a specified consumer, including access details across dimensions such as gateways, resources, models, and quotas.
   * 
   * @param request - GetConsumerAccessOverviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerAccessOverviewResponse
   */
  async getConsumerAccessOverviewWithOptions(consumerId: string, request: $_model.GetConsumerAccessOverviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerAccessOverviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.includeModelConcurrency)) {
      query["includeModelConcurrency"] = request.includeModelConcurrency;
    }

    if (!$dara.isNull(request.includeModelRpm)) {
      query["includeModelRpm"] = request.includeModelRpm;
    }

    if (!$dara.isNull(request.includeModelTpm)) {
      query["includeModelTpm"] = request.includeModelTpm;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerAccessOverview",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-access/consumers/${$dara.URL.percentEncode(consumerId)}/overview`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerAccessOverviewResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerAccessOverviewResponse({}));
  }

  /**
   * Queries the access overview of a consumer.
   * 
   * @remarks
   * Queries the access overview of a specified consumer, including access details across dimensions such as gateways, resources, models, and quotas.
   * 
   * @param request - GetConsumerAccessOverviewRequest
   * @returns GetConsumerAccessOverviewResponse
   */
  async getConsumerAccessOverview(consumerId: string, request: $_model.GetConsumerAccessOverviewRequest): Promise<$_model.GetConsumerAccessOverviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerAccessOverviewWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Retrieves a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. To query a single authorization rule for a specified consumer, use QueryConsumerAuthorizationRules (GET /v1/authorization-rules) instead. Pass the consumerId from the original path as a query parameter and set groupByApi to false. The new operation does not support direct queries by consumerAuthorizationRuleId. Use pageNumber and pageSize for pagination, and match the target rule by consumerAuthorizationRuleId in the data.items array of each page.
   * 
   * @deprecated OpenAPI GetConsumerAuthorizationRule is deprecated
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerAuthorizationRuleResponse
   */
  async getConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId: string, consumerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerAuthorizationRuleResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/authorization-rules/${$dara.URL.percentEncode(consumerAuthorizationRuleId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Retrieves a consumer authorization rule.
   * 
   * @remarks
   * *[Deprecated]** This operation is deprecated. To query a single authorization rule for a specified consumer, use QueryConsumerAuthorizationRules (GET /v1/authorization-rules) instead. Pass the consumerId from the original path as a query parameter and set groupByApi to false. The new operation does not support direct queries by consumerAuthorizationRuleId. Use pageNumber and pageSize for pagination, and match the target rule by consumerAuthorizationRuleId in the data.items array of each page.
   * 
   * @deprecated OpenAPI GetConsumerAuthorizationRule is deprecated
   * @returns GetConsumerAuthorizationRuleResponse
   */
  // Deprecated
  async getConsumerAuthorizationRule(consumerAuthorizationRuleId: string, consumerId: string): Promise<$_model.GetConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId, consumerId, headers, runtime);
  }

  /**
   * Queries a consumer group.
   * 
   * @param request - GetConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerGroupResponse
   */
  async getConsumerGroupWithOptions(consumerGroupId: string, request: $_model.GetConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerGroupResponse({}));
  }

  /**
   * Queries a consumer group.
   * 
   * @param request - GetConsumerGroupRequest
   * @returns GetConsumerGroupResponse
   */
  async getConsumerGroup(consumerGroupId: string, request: $_model.GetConsumerGroupRequest): Promise<$_model.GetConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerGroupWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Retrieves the monitoring log dashboard.
   * 
   * @param tmpReq - GetDashboardRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDashboardResponse
   */
  async getDashboardWithOptions(gatewayId: string, tmpReq: $_model.GetDashboardRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDashboardResponse> {
    tmpReq.validate();
    let request = new $_model.GetDashboardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "filter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      query["acceptLanguage"] = request.acceptLanguage;
    }

    if (!$dara.isNull(request.apiId)) {
      query["apiId"] = request.apiId;
    }

    if (!$dara.isNull(request.filterShrink)) {
      query["filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pluginClassId)) {
      query["pluginClassId"] = request.pluginClassId;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["pluginId"] = request.pluginId;
    }

    if (!$dara.isNull(request.routeId)) {
      query["routeId"] = request.routeId;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.upstreamCluster)) {
      query["upstreamCluster"] = request.upstreamCluster;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDashboard",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/dashboards`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDashboardResponse>(await this.callApi(params, req, runtime), new $_model.GetDashboardResponse({}));
  }

  /**
   * Retrieves the monitoring log dashboard.
   * 
   * @param request - GetDashboardRequest
   * @returns GetDashboardResponse
   */
  async getDashboard(gatewayId: string, request: $_model.GetDashboardRequest): Promise<$_model.GetDashboardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDashboardWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the account information of the currently logged-on developer and returns the developer ID, portal ID, username, and status.
   * 
   * @remarks
   * ## Before you begin and call sequence
   * This operation queries the account information of the currently logged-on developer. You must complete the following steps in order:
   * 1. Call CreatePortal to create a developer portal and obtain the portalId.
   * 2. Call CreateDeveloper to register a developer account under the portal.
   * 3. Call LoginDeveloper to log on to the developer account and obtain the accessToken.
   * 4. Call this operation with the accessToken obtained in the previous step.
   * Related operations: CreatePortal, CreateDeveloper, and LoginDeveloper.
   * 
   * @param request - GetDeveloperRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeveloperResponse
   */
  async getDeveloperWithOptions(request: $_model.GetDeveloperRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeveloperResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeveloper",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers/profile`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeveloperResponse>(await this.callApi(params, req, runtime), new $_model.GetDeveloperResponse({}));
  }

  /**
   * Queries the account information of the currently logged-on developer and returns the developer ID, portal ID, username, and status.
   * 
   * @remarks
   * ## Before you begin and call sequence
   * This operation queries the account information of the currently logged-on developer. You must complete the following steps in order:
   * 1. Call CreatePortal to create a developer portal and obtain the portalId.
   * 2. Call CreateDeveloper to register a developer account under the portal.
   * 3. Call LoginDeveloper to log on to the developer account and obtain the accessToken.
   * 4. Call this operation with the accessToken obtained in the previous step.
   * Related operations: CreatePortal, CreateDeveloper, and LoginDeveloper.
   * 
   * @param request - GetDeveloperRequest
   * @returns GetDeveloperResponse
   */
  async getDeveloper(request: $_model.GetDeveloperRequest): Promise<$_model.GetDeveloperResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDeveloperWithOptions(request, headers, runtime);
  }

  /**
   * Queries the direct-supply models and candidate models for a specified gateway, including billing, capabilities, and available invocation paths.
   * 
   * @param request - GetDirectSupplyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDirectSupplyResponse
   */
  async getDirectSupplyWithOptions(request: $_model.GetDirectSupplyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDirectSupplyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDirectSupply",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/direct-supply`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDirectSupplyResponse>(await this.callApi(params, req, runtime), new $_model.GetDirectSupplyResponse({}));
  }

  /**
   * Queries the direct-supply models and candidate models for a specified gateway, including billing, capabilities, and available invocation paths.
   * 
   * @param request - GetDirectSupplyRequest
   * @returns GetDirectSupplyResponse
   */
  async getDirectSupply(request: $_model.GetDirectSupplyRequest): Promise<$_model.GetDirectSupplyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDirectSupplyWithOptions(request, headers, runtime);
  }

  /**
   * Queries a domain name.
   * 
   * @param request - GetDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDomainResponse
   */
  async getDomainWithOptions(domainId: string, request: $_model.GetDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDomainResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.withStatistics)) {
      query["withStatistics"] = request.withStatistics;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDomain",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/domains/${$dara.URL.percentEncode(domainId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDomainResponse>(await this.callApi(params, req, runtime), new $_model.GetDomainResponse({}));
  }

  /**
   * Queries a domain name.
   * 
   * @param request - GetDomainRequest
   * @returns GetDomainResponse
   */
  async getDomain(domainId: string, request: $_model.GetDomainRequest): Promise<$_model.GetDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDomainWithOptions(domainId, request, headers, runtime);
  }

  /**
   * Queries an environment.
   * 
   * @deprecated OpenAPI GetEnvironment is deprecated
   * 
   * @param request - GetEnvironmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEnvironmentResponse
   */
  async getEnvironmentWithOptions(environmentId: string, request: $_model.GetEnvironmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEnvironmentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.withStatistics)) {
      query["withStatistics"] = request.withStatistics;
    }

    if (!$dara.isNull(request.withVpcInfo)) {
      query["withVpcInfo"] = request.withVpcInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEnvironment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/environments/${$dara.URL.percentEncode(environmentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEnvironmentResponse>(await this.callApi(params, req, runtime), new $_model.GetEnvironmentResponse({}));
  }

  /**
   * Queries an environment.
   * 
   * @deprecated OpenAPI GetEnvironment is deprecated
   * 
   * @param request - GetEnvironmentRequest
   * @returns GetEnvironmentResponse
   */
  // Deprecated
  async getEnvironment(environmentId: string, request: $_model.GetEnvironmentRequest): Promise<$_model.GetEnvironmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEnvironmentWithOptions(environmentId, request, headers, runtime);
  }

  /**
   * Retrieves the basic information of a gateway, such as the associated VPC, vSwitch, and gateway endpoint.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayResponse
   */
  async getGatewayWithOptions(gatewayId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGateway",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayResponse({}));
  }

  /**
   * Retrieves the basic information of a gateway, such as the associated VPC, vSwitch, and gateway endpoint.
   * @returns GetGatewayResponse
   */
  async getGateway(gatewayId: string): Promise<$_model.GetGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayWithOptions(gatewayId, headers, runtime);
  }

  /**
   * Retrieves the dynamic forwarding ExtProc service bound to the gateway.
   * 
   * @remarks
   * Queries the dynamic forwarding ExtProc gRPC service and port currently bound to the specified gateway. Returns bound=false if no service is bound.
   * 
   * @param request - GetGatewayDfpExtProcServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayDfpExtProcServiceResponse
   */
  async getGatewayDfpExtProcServiceWithOptions(gatewayId: string, request: $_model.GetGatewayDfpExtProcServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayDfpExtProcServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayDfpExtProcService",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/dfp-ext-proc-service`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayDfpExtProcServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayDfpExtProcServiceResponse({}));
  }

  /**
   * Retrieves the dynamic forwarding ExtProc service bound to the gateway.
   * 
   * @remarks
   * Queries the dynamic forwarding ExtProc gRPC service and port currently bound to the specified gateway. Returns bound=false if no service is bound.
   * 
   * @param request - GetGatewayDfpExtProcServiceRequest
   * @returns GetGatewayDfpExtProcServiceResponse
   */
  async getGatewayDfpExtProcService(gatewayId: string, request: $_model.GetGatewayDfpExtProcServiceRequest): Promise<$_model.GetGatewayDfpExtProcServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayDfpExtProcServiceWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Retrieves the elastic rules of a gateway.
   * 
   * @param request - GetGatewayElasticPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayElasticPolicyResponse
   */
  async getGatewayElasticPolicyWithOptions(gatewayId: string, request: $_model.GetGatewayElasticPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayElasticPolicyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayElasticPolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/elastic-policy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayElasticPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayElasticPolicyResponse({}));
  }

  /**
   * Retrieves the elastic rules of a gateway.
   * 
   * @param request - GetGatewayElasticPolicyRequest
   * @returns GetGatewayElasticPolicyResponse
   */
  async getGatewayElasticPolicy(gatewayId: string, request: $_model.GetGatewayElasticPolicyRequest): Promise<$_model.GetGatewayElasticPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayElasticPolicyWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the details of a gateway quota throttling rule.
   * 
   * @remarks
   * Queries a specific consumer quota rule on an AI gateway.
   * 
   * @param request - GetGatewayQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayQuotaRuleResponse
   */
  async getGatewayQuotaRuleWithOptions(gatewayId: string, ruleId: string, request: $_model.GetGatewayQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayQuotaRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerPageNumber)) {
      query["consumerPageNumber"] = request.consumerPageNumber;
    }

    if (!$dara.isNull(request.consumerPageSize)) {
      query["consumerPageSize"] = request.consumerPageSize;
    }

    if (!$dara.isNull(request.withConsumers)) {
      query["withConsumers"] = request.withConsumers;
    }

    if (!$dara.isNull(request.withSubjects)) {
      query["withSubjects"] = request.withSubjects;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayQuotaRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayQuotaRuleResponse({}));
  }

  /**
   * Queries the details of a gateway quota throttling rule.
   * 
   * @remarks
   * Queries a specific consumer quota rule on an AI gateway.
   * 
   * @param request - GetGatewayQuotaRuleRequest
   * @returns GetGatewayQuotaRuleResponse
   */
  async getGatewayQuotaRule(gatewayId: string, ruleId: string, request: $_model.GetGatewayQuotaRuleRequest): Promise<$_model.GetGatewayQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayQuotaRuleWithOptions(gatewayId, ruleId, request, headers, runtime);
  }

  /**
   * Queries the usage details of a subject under a gateway quota throttling rule, including the used quota, total quota, whether the limit is exceeded, usage details, and consumption records.
   * 
   * @remarks
   * This operation retrieves the usage details of a specific consumption subject under a quota rule. Note that this operation takes effect only for AI gateways of a version later than 2.1.19. Prerequisites: Before you call this operation, make sure that Simple Log Service (SLS) log delivery is enabled for the target gateway by calling UpdateGatewayFeature(name=log-config, value={"enable":true}). Otherwise, the CloudProductInactive.LogDeliveryNotEnabled error is returned.
   * 
   * @param request - GetGatewayQuotaRuleSubjectUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayQuotaRuleSubjectUsageResponse
   */
  async getGatewayQuotaRuleSubjectUsageWithOptions(gatewayId: string, ruleId: string, subjectId: string, request: $_model.GetGatewayQuotaRuleSubjectUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayQuotaRuleSubjectUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filterFailedRequests)) {
      query["filterFailedRequests"] = request.filterFailedRequests;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayQuotaRuleSubjectUsage",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/subjects/${$dara.URL.percentEncode(subjectId)}/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayQuotaRuleSubjectUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayQuotaRuleSubjectUsageResponse({}));
  }

  /**
   * Queries the usage details of a subject under a gateway quota throttling rule, including the used quota, total quota, whether the limit is exceeded, usage details, and consumption records.
   * 
   * @remarks
   * This operation retrieves the usage details of a specific consumption subject under a quota rule. Note that this operation takes effect only for AI gateways of a version later than 2.1.19. Prerequisites: Before you call this operation, make sure that Simple Log Service (SLS) log delivery is enabled for the target gateway by calling UpdateGatewayFeature(name=log-config, value={"enable":true}). Otherwise, the CloudProductInactive.LogDeliveryNotEnabled error is returned.
   * 
   * @param request - GetGatewayQuotaRuleSubjectUsageRequest
   * @returns GetGatewayQuotaRuleSubjectUsageResponse
   */
  async getGatewayQuotaRuleSubjectUsage(gatewayId: string, ruleId: string, subjectId: string, request: $_model.GetGatewayQuotaRuleSubjectUsageRequest): Promise<$_model.GetGatewayQuotaRuleSubjectUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayQuotaRuleSubjectUsageWithOptions(gatewayId, ruleId, subjectId, request, headers, runtime);
  }

  /**
   * Queries the status, processing progress, failure cause, and file download information of an export task for quota rule subject usage details.
   * 
   * @remarks
   * ## Call flow
   * First, call CreateGatewayQuotaRuleSubjectUsageExportTask to create a task. Then, use the returned taskId along with the same gatewayId, ruleId, and subjectId to call this operation in the same region.
   * - Pending or Running: The task is not yet complete. You can query again after a period of time.
   * - Success: Check result.fileExpired and result.downloadUrl. If the file has not expired and a link is returned, you can download the file.
   * - Failed: Troubleshoot the issue based on errorMessage. To re-export, call the create operation with a new clientToken.
   * ## Download link and file validity period
   * Each successful query for a task whose file has not expired generates a signed link valid for 10 minutes. Download the file promptly based on downloadUrlExpiredAt. If the link expires but the file has not reached fileExpiredAt, you can query again to obtain a new link. Re-querying does not regenerate the file or extend its 24-hour validity period.
   * After the file reaches fileExpiredAt, this operation no longer issues new links. It returns fileExpired=true and omits downloadUrl and downloadUrlExpiredAt. The task status remains Success. To export again, create a new task.
   * ## Query scope and task progress
   * This operation returns only export tasks that match the current user, region, gateway, rule, and subject path. If the path does not match or the task does not exist, a not found error is returned. Existing tasks are queried based on the information recorded at creation. The export conditions are not recalculated due to subsequent rule resets or subject name changes.
   * If a task remains in the Pending or Running state for more than 10 minutes after creation, the query treats it as a timeout failure. Determine completion based on the status field, not just totalCount or processedCount.
   * 
   * @param request - GetGatewayQuotaRuleSubjectUsageExportTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayQuotaRuleSubjectUsageExportTaskResponse
   */
  async getGatewayQuotaRuleSubjectUsageExportTaskWithOptions(gatewayId: string, ruleId: string, subjectId: string, taskId: string, request: $_model.GetGatewayQuotaRuleSubjectUsageExportTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayQuotaRuleSubjectUsageExportTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayQuotaRuleSubjectUsageExportTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/subjects/${$dara.URL.percentEncode(subjectId)}/usage/export-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayQuotaRuleSubjectUsageExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayQuotaRuleSubjectUsageExportTaskResponse({}));
  }

  /**
   * Queries the status, processing progress, failure cause, and file download information of an export task for quota rule subject usage details.
   * 
   * @remarks
   * ## Call flow
   * First, call CreateGatewayQuotaRuleSubjectUsageExportTask to create a task. Then, use the returned taskId along with the same gatewayId, ruleId, and subjectId to call this operation in the same region.
   * - Pending or Running: The task is not yet complete. You can query again after a period of time.
   * - Success: Check result.fileExpired and result.downloadUrl. If the file has not expired and a link is returned, you can download the file.
   * - Failed: Troubleshoot the issue based on errorMessage. To re-export, call the create operation with a new clientToken.
   * ## Download link and file validity period
   * Each successful query for a task whose file has not expired generates a signed link valid for 10 minutes. Download the file promptly based on downloadUrlExpiredAt. If the link expires but the file has not reached fileExpiredAt, you can query again to obtain a new link. Re-querying does not regenerate the file or extend its 24-hour validity period.
   * After the file reaches fileExpiredAt, this operation no longer issues new links. It returns fileExpired=true and omits downloadUrl and downloadUrlExpiredAt. The task status remains Success. To export again, create a new task.
   * ## Query scope and task progress
   * This operation returns only export tasks that match the current user, region, gateway, rule, and subject path. If the path does not match or the task does not exist, a not found error is returned. Existing tasks are queried based on the information recorded at creation. The export conditions are not recalculated due to subsequent rule resets or subject name changes.
   * If a task remains in the Pending or Running state for more than 10 minutes after creation, the query treats it as a timeout failure. Determine completion based on the status field, not just totalCount or processedCount.
   * 
   * @param request - GetGatewayQuotaRuleSubjectUsageExportTaskRequest
   * @returns GetGatewayQuotaRuleSubjectUsageExportTaskResponse
   */
  async getGatewayQuotaRuleSubjectUsageExportTask(gatewayId: string, ruleId: string, subjectId: string, taskId: string, request: $_model.GetGatewayQuotaRuleSubjectUsageExportTaskRequest): Promise<$_model.GetGatewayQuotaRuleSubjectUsageExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayQuotaRuleSubjectUsageExportTaskWithOptions(gatewayId, ruleId, subjectId, taskId, request, headers, runtime);
  }

  /**
   * Queries the resource quotas and usage of a gateway.
   * 
   * @remarks
   * Queries the usage, effective limits, and statistical scopes of nine resource quotas for a specified API gateway or AI gateway. This operation is read-only, and a successful response includes all nine items. Quota values for custom plug-ins are not displayed. The result is a current observation read independently from various sources and does not guarantee the success of adding new resources.
   * 
   * @param request - GetGatewayResourceQuotaUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayResourceQuotaUsageResponse
   */
  async getGatewayResourceQuotaUsageWithOptions(gatewayId: string, request: $_model.GetGatewayResourceQuotaUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayResourceQuotaUsageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayResourceQuotaUsage",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/resource-quota-usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayResourceQuotaUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayResourceQuotaUsageResponse({}));
  }

  /**
   * Queries the resource quotas and usage of a gateway.
   * 
   * @remarks
   * Queries the usage, effective limits, and statistical scopes of nine resource quotas for a specified API gateway or AI gateway. This operation is read-only, and a successful response includes all nine items. Quota values for custom plug-ins are not displayed. The result is a current observation read independently from various sources and does not guarantee the success of adding new resources.
   * 
   * @param request - GetGatewayResourceQuotaUsageRequest
   * @returns GetGatewayResourceQuotaUsageResponse
   */
  async getGatewayResourceQuotaUsage(gatewayId: string, request: $_model.GetGatewayResourceQuotaUsageRequest): Promise<$_model.GetGatewayResourceQuotaUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayResourceQuotaUsageWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Retrieves the current period usage of the configured metering policy for a dedicated Professional AI gateway. Returns a specific error if periodic metering is not configured, and does not pad with zeros when no period data is available.
   * 
   * @remarks
   * Retrieves the Redis summary for the current half-open period of the configured metering policy for the dedicated Professional AI gateway of the current user. Only the total number of instances is supported. Time ranges, models, connections, or SLS destination filters are not accepted. A value of false for data_present indicates that no period data is available, and the value is not padded with zeros.
   * 
   * @param request - GetGatewayWebsocketUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGatewayWebsocketUsageResponse
   */
  async getGatewayWebsocketUsageWithOptions(gatewayId: string, request: $_model.GetGatewayWebsocketUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGatewayWebsocketUsageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGatewayWebsocketUsage",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/websocket-observability/usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGatewayWebsocketUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetGatewayWebsocketUsageResponse({}));
  }

  /**
   * Retrieves the current period usage of the configured metering policy for a dedicated Professional AI gateway. Returns a specific error if periodic metering is not configured, and does not pad with zeros when no period data is available.
   * 
   * @remarks
   * Retrieves the Redis summary for the current half-open period of the configured metering policy for the dedicated Professional AI gateway of the current user. Only the total number of instances is supported. Time ranges, models, connections, or SLS destination filters are not accepted. A value of false for data_present indicates that no period data is available, and the value is not padded with zeros.
   * 
   * @param request - GetGatewayWebsocketUsageRequest
   * @returns GetGatewayWebsocketUsageResponse
   */
  async getGatewayWebsocketUsage(gatewayId: string, request: $_model.GetGatewayWebsocketUsageRequest): Promise<$_model.GetGatewayWebsocketUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGatewayWebsocketUsageWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the details of a single HiMarket consumer by consumer ID and returns the consumer ID, name, description, and whether the consumer is a primary consumer.
   * 
   * @param request - GetHiMarketConsumerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHiMarketConsumerResponse
   */
  async getHiMarketConsumerWithOptions(consumerId: string, request: $_model.GetHiMarketConsumerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHiMarketConsumerResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHiMarketConsumer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/consumers/${$dara.URL.percentEncode(consumerId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHiMarketConsumerResponse>(await this.callApi(params, req, runtime), new $_model.GetHiMarketConsumerResponse({}));
  }

  /**
   * Queries the details of a single HiMarket consumer by consumer ID and returns the consumer ID, name, description, and whether the consumer is a primary consumer.
   * 
   * @param request - GetHiMarketConsumerRequest
   * @returns GetHiMarketConsumerResponse
   */
  async getHiMarketConsumer(consumerId: string, request: $_model.GetHiMarketConsumerRequest): Promise<$_model.GetHiMarketConsumerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHiMarketConsumerWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Queries the credential information of a HiMarket consumer by consumer ID. The response includes API key and HMAC credential configurations. The credential members are defined by the common data structures HiMarketApiKeyConfig and HiMarketHmacConfig.
   * 
   * @param request - GetHiMarketConsumerCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHiMarketConsumerCredentialResponse
   */
  async getHiMarketConsumerCredentialWithOptions(consumerId: string, request: $_model.GetHiMarketConsumerCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHiMarketConsumerCredentialResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHiMarketConsumerCredential",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/consumers/${$dara.URL.percentEncode(consumerId)}/credentials`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHiMarketConsumerCredentialResponse>(await this.callApi(params, req, runtime), new $_model.GetHiMarketConsumerCredentialResponse({}));
  }

  /**
   * Queries the credential information of a HiMarket consumer by consumer ID. The response includes API key and HMAC credential configurations. The credential members are defined by the common data structures HiMarketApiKeyConfig and HiMarketHmacConfig.
   * 
   * @param request - GetHiMarketConsumerCredentialRequest
   * @returns GetHiMarketConsumerCredentialResponse
   */
  async getHiMarketConsumerCredential(consumerId: string, request: $_model.GetHiMarketConsumerCredentialRequest): Promise<$_model.GetHiMarketConsumerCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHiMarketConsumerCredentialWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Retrieves HTTP API information.
   * 
   * @remarks
   * Retrieves the details of a specified HTTP API, including basic information and configurations.
   * 
   * @param request - GetHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHttpApiResponse
   */
  async getHttpApiWithOptions(httpApiId: string, request: $_model.GetHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHttpApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expandPolicyConfigs)) {
      query["expandPolicyConfigs"] = request.expandPolicyConfigs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.GetHttpApiResponse({}));
  }

  /**
   * Retrieves HTTP API information.
   * 
   * @remarks
   * Retrieves the details of a specified HTTP API, including basic information and configurations.
   * 
   * @param request - GetHttpApiRequest
   * @returns GetHttpApiResponse
   */
  async getHttpApi(httpApiId: string, request: $_model.GetHttpApiRequest): Promise<$_model.GetHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Retrieves API operation information.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHttpApiOperationResponse
   */
  async getHttpApiOperationWithOptions(httpApiId: string, operationId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHttpApiOperationResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHttpApiOperation",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations/${$dara.URL.percentEncode(operationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHttpApiOperationResponse>(await this.callApi(params, req, runtime), new $_model.GetHttpApiOperationResponse({}));
  }

  /**
   * Retrieves API operation information.
   * @returns GetHttpApiOperationResponse
   */
  async getHttpApiOperation(httpApiId: string, operationId: string): Promise<$_model.GetHttpApiOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHttpApiOperationWithOptions(httpApiId, operationId, headers, runtime);
  }

  /**
   * Retrieves the route details of an HTTP API.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetHttpApiRouteResponse
   */
  async getHttpApiRouteWithOptions(httpApiId: string, routeId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetHttpApiRouteResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetHttpApiRoute",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/${$dara.URL.percentEncode(routeId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetHttpApiRouteResponse>(await this.callApi(params, req, runtime), new $_model.GetHttpApiRouteResponse({}));
  }

  /**
   * Retrieves the route details of an HTTP API.
   * @returns GetHttpApiRouteResponse
   */
  async getHttpApiRoute(httpApiId: string, routeId: string): Promise<$_model.GetHttpApiRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getHttpApiRouteWithOptions(httpApiId, routeId, headers, runtime);
  }

  /**
   * Queries the details of a logical model.
   * 
   * @param request - GetLogicalModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLogicalModelResponse
   */
  async getLogicalModelWithOptions(logicalModelId: string, request: $_model.GetLogicalModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLogicalModelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLogicalModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models/${$dara.URL.percentEncode(logicalModelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLogicalModelResponse>(await this.callApi(params, req, runtime), new $_model.GetLogicalModelResponse({}));
  }

  /**
   * Queries the details of a logical model.
   * 
   * @param request - GetLogicalModelRequest
   * @returns GetLogicalModelResponse
   */
  async getLogicalModel(logicalModelId: string, request: $_model.GetLogicalModelRequest): Promise<$_model.GetLogicalModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLogicalModelWithOptions(logicalModelId, request, headers, runtime);
  }

  /**
   * Queries the logical model configuration delivery.
   * 
   * @param request - GetLogicalModelDeploymentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLogicalModelDeploymentResponse
   */
  async getLogicalModelDeploymentWithOptions(operationId: string, request: $_model.GetLogicalModelDeploymentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLogicalModelDeploymentResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLogicalModelDeployment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-model-deployments/${$dara.URL.percentEncode(operationId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLogicalModelDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.GetLogicalModelDeploymentResponse({}));
  }

  /**
   * Queries the logical model configuration delivery.
   * 
   * @param request - GetLogicalModelDeploymentRequest
   * @returns GetLogicalModelDeploymentResponse
   */
  async getLogicalModelDeployment(operationId: string, request: $_model.GetLogicalModelDeploymentRequest): Promise<$_model.GetLogicalModelDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLogicalModelDeploymentWithOptions(operationId, request, headers, runtime);
  }

  /**
   * Retrieves an MCP server.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMcpServerResponse
   */
  async getMcpServerWithOptions(mcpServerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMcpServerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.GetMcpServerResponse({}));
  }

  /**
   * Retrieves an MCP server.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * @returns GetMcpServerResponse
   */
  async getMcpServer(mcpServerId: string): Promise<$_model.GetMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMcpServerWithOptions(mcpServerId, headers, runtime);
  }

  /**
   * Retrieves the namespaced services for migration.
   * 
   * @param request - GetMigrationNamespacedServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMigrationNamespacedServicesResponse
   */
  async getMigrationNamespacedServicesWithOptions(taskId: string, request: $_model.GetMigrationNamespacedServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMigrationNamespacedServicesResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMigrationNamespacedServices",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks/${$dara.URL.percentEncode(taskId)}/namespaced-services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMigrationNamespacedServicesResponse>(await this.callApi(params, req, runtime), new $_model.GetMigrationNamespacedServicesResponse({}));
  }

  /**
   * Retrieves the namespaced services for migration.
   * 
   * @param request - GetMigrationNamespacedServicesRequest
   * @returns GetMigrationNamespacedServicesResponse
   */
  async getMigrationNamespacedServices(taskId: string, request: $_model.GetMigrationNamespacedServicesRequest): Promise<$_model.GetMigrationNamespacedServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMigrationNamespacedServicesWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Retrieves a migration task.
   * 
   * @param request - GetMigrationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMigrationTaskResponse
   */
  async getMigrationTaskWithOptions(taskId: string, request: $_model.GetMigrationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMigrationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMigrationTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMigrationTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetMigrationTaskResponse({}));
  }

  /**
   * Retrieves a migration task.
   * 
   * @param request - GetMigrationTaskRequest
   * @returns GetMigrationTaskResponse
   */
  async getMigrationTask(taskId: string, request: $_model.GetMigrationTaskRequest): Promise<$_model.GetMigrationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMigrationTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Queries the details of a model API.
   * 
   * @remarks
   * During deletion, check the deleteStatus for Deleting or DeleteFailed and review the deployErrorMessage. The NotFound.ModelApi error is returned only after the target model API is completely deleted. Missing dependencies, permission errors, or storage errors do not indicate that the deletion is complete.
   * 
   * @param request - GetModelApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelApiResponse
   */
  async getModelApiWithOptions(httpApiId: string, request: $_model.GetModelApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelApiResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelApiResponse>(await this.callApi(params, req, runtime), new $_model.GetModelApiResponse({}));
  }

  /**
   * Queries the details of a model API.
   * 
   * @remarks
   * During deletion, check the deleteStatus for Deleting or DeleteFailed and review the deployErrorMessage. The NotFound.ModelApi error is returned only after the target model API is completely deleted. Missing dependencies, permission errors, or storage errors do not indicate that the deletion is complete.
   * 
   * @param request - GetModelApiRequest
   * @returns GetModelApiResponse
   */
  async getModelApi(httpApiId: string, request: $_model.GetModelApiRequest): Promise<$_model.GetModelApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Queries the concurrency throttling rules for a model.
   * 
   * @param request - GetModelConcurrencyLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelConcurrencyLimitResponse
   */
  async getModelConcurrencyLimitWithOptions(gatewayId: string, modelId: string, request: $_model.GetModelConcurrencyLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelConcurrencyLimitResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelConcurrencyLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-concurrency/${$dara.URL.percentEncode(modelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelConcurrencyLimitResponse>(await this.callApi(params, req, runtime), new $_model.GetModelConcurrencyLimitResponse({}));
  }

  /**
   * Queries the concurrency throttling rules for a model.
   * 
   * @param request - GetModelConcurrencyLimitRequest
   * @returns GetModelConcurrencyLimitResponse
   */
  async getModelConcurrencyLimit(gatewayId: string, modelId: string, request: $_model.GetModelConcurrencyLimitRequest): Promise<$_model.GetModelConcurrencyLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelConcurrencyLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Queries the configuration, entitlement status, and the summary of the latest configuration deployment for a specified model group.
   * 
   * @param request - GetModelGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelGroupResponse
   */
  async getModelGroupWithOptions(modelGroupId: string, request: $_model.GetModelGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-groups/${$dara.URL.percentEncode(modelGroupId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetModelGroupResponse({}));
  }

  /**
   * Queries the configuration, entitlement status, and the summary of the latest configuration deployment for a specified model group.
   * 
   * @param request - GetModelGroupRequest
   * @returns GetModelGroupResponse
   */
  async getModelGroup(modelGroupId: string, request: $_model.GetModelGroupRequest): Promise<$_model.GetModelGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelGroupWithOptions(modelGroupId, request, headers, runtime);
  }

  /**
   * Queries the request rate limiting rules for a specified model in a dedicated AI gateway, and returns the global limit, the requests per minute (RPM) limits for each consumer and consumer group, and the current revision.
   * 
   * @param request - GetModelRequestRateLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelRequestRateLimitResponse
   */
  async getModelRequestRateLimitWithOptions(gatewayId: string, modelId: string, request: $_model.GetModelRequestRateLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelRequestRateLimitResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelRequestRateLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-rpm/${$dara.URL.percentEncode(modelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelRequestRateLimitResponse>(await this.callApi(params, req, runtime), new $_model.GetModelRequestRateLimitResponse({}));
  }

  /**
   * Queries the request rate limiting rules for a specified model in a dedicated AI gateway, and returns the global limit, the requests per minute (RPM) limits for each consumer and consumer group, and the current revision.
   * 
   * @param request - GetModelRequestRateLimitRequest
   * @returns GetModelRequestRateLimitResponse
   */
  async getModelRequestRateLimit(gatewayId: string, modelId: string, request: $_model.GetModelRequestRateLimitRequest): Promise<$_model.GetModelRequestRateLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelRequestRateLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Queries the token throttling rules for a model.
   * 
   * @param request - GetModelTokenRateLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelTokenRateLimitResponse
   */
  async getModelTokenRateLimitWithOptions(gatewayId: string, modelId: string, request: $_model.GetModelTokenRateLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelTokenRateLimitResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelTokenRateLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-tpm/${$dara.URL.percentEncode(modelId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelTokenRateLimitResponse>(await this.callApi(params, req, runtime), new $_model.GetModelTokenRateLimitResponse({}));
  }

  /**
   * Queries the token throttling rules for a model.
   * 
   * @param request - GetModelTokenRateLimitRequest
   * @returns GetModelTokenRateLimitResponse
   */
  async getModelTokenRateLimit(gatewayId: string, modelId: string, request: $_model.GetModelTokenRateLimitRequest): Promise<$_model.GetModelTokenRateLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getModelTokenRateLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Queries a plug-in attachment.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPluginAttachmentResponse
   */
  async getPluginAttachmentWithOptions(pluginAttachmentId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPluginAttachmentResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPluginAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-attachments/${$dara.URL.percentEncode(pluginAttachmentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPluginAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.GetPluginAttachmentResponse({}));
  }

  /**
   * Queries a plug-in attachment.
   * @returns GetPluginAttachmentResponse
   */
  async getPluginAttachment(pluginAttachmentId: string): Promise<$_model.GetPluginAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPluginAttachmentWithOptions(pluginAttachmentId, headers, runtime);
  }

  /**
   * Retrieves a custom plugin class.
   * 
   * @param request - GetPluginClassRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPluginClassResponse
   */
  async getPluginClassWithOptions(pluginClassId: string, request: $_model.GetPluginClassRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPluginClassResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPluginClass",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-classes/${$dara.URL.percentEncode(pluginClassId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPluginClassResponse>(await this.callApi(params, req, runtime), new $_model.GetPluginClassResponse({}));
  }

  /**
   * Retrieves a custom plugin class.
   * 
   * @param request - GetPluginClassRequest
   * @returns GetPluginClassResponse
   */
  async getPluginClass(pluginClassId: string, request: $_model.GetPluginClassRequest): Promise<$_model.GetPluginClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPluginClassWithOptions(pluginClassId, request, headers, runtime);
  }

  /**
   * Queries the plug-in WebIDE workspace.
   * 
   * @param request - GetPluginWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPluginWorkspaceResponse
   */
  async getPluginWorkspaceWithOptions(workspaceId: string, request: $_model.GetPluginWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPluginWorkspaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPluginWorkspace",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-workspaces/${$dara.URL.percentEncode(workspaceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPluginWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.GetPluginWorkspaceResponse({}));
  }

  /**
   * Queries the plug-in WebIDE workspace.
   * 
   * @param request - GetPluginWorkspaceRequest
   * @returns GetPluginWorkspaceResponse
   */
  async getPluginWorkspace(workspaceId: string, request: $_model.GetPluginWorkspaceRequest): Promise<$_model.GetPluginWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPluginWorkspaceWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Retrieves a policy.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPolicyResponse
   */
  async getPolicyWithOptions(policyId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPolicyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v2/policies/${$dara.URL.percentEncode(policyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetPolicyResponse({}));
  }

  /**
   * Retrieves a policy.
   * @returns GetPolicyResponse
   */
  async getPolicy(policyId: string): Promise<$_model.GetPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPolicyWithOptions(policyId, headers, runtime);
  }

  /**
   * Queries policy resource attachments.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPolicyAttachmentResponse
   */
  async getPolicyAttachmentWithOptions(policyAttachmentId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPolicyAttachmentResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPolicyAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policy-attachments/${$dara.URL.percentEncode(policyAttachmentId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPolicyAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.GetPolicyAttachmentResponse({}));
  }

  /**
   * Queries policy resource attachments.
   * @returns GetPolicyAttachmentResponse
   */
  async getPolicyAttachment(policyAttachmentId: string): Promise<$_model.GetPolicyAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPolicyAttachmentWithOptions(policyAttachmentId, headers, runtime);
  }

  /**
   * Queries the details of a single HiMarket developer portal by portal ID, and returns the portal name, description, region ID, portal configuration, and portal domain name configuration.
   * 
   * @param request - GetPortalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPortalResponse
   */
  async getPortalWithOptions(portalId: string, request: $_model.GetPortalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPortalResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPortal",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals/${$dara.URL.percentEncode(portalId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPortalResponse>(await this.callApi(params, req, runtime), new $_model.GetPortalResponse({}));
  }

  /**
   * Queries the details of a single HiMarket developer portal by portal ID, and returns the portal name, description, region ID, portal configuration, and portal domain name configuration.
   * 
   * @param request - GetPortalRequest
   * @returns GetPortalResponse
   */
  async getPortal(portalId: string, request: $_model.GetPortalRequest): Promise<$_model.GetPortalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPortalWithOptions(portalId, request, headers, runtime);
  }

  /**
   * Queries the details of a single API product by API product ID and returns information such as the name, description, status, type, documentation, icon, automatic subscription approval setting, MCP, agent, and model configurations, product capability configurations, and region.
   * 
   * @param request - GetProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProductResponse
   */
  async getProductWithOptions(productId: string, request: $_model.GetProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProductResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProductResponse>(await this.callApi(params, req, runtime), new $_model.GetProductResponse({}));
  }

  /**
   * Queries the details of a single API product by API product ID and returns information such as the name, description, status, type, documentation, icon, automatic subscription approval setting, MCP, agent, and model configurations, product capability configurations, and region.
   * 
   * @param request - GetProductRequest
   * @returns GetProductResponse
   */
  async getProduct(productId: string, request: $_model.GetProductRequest): Promise<$_model.GetProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProductWithOptions(productId, request, headers, runtime);
  }

  /**
   * Queries the details of a single product category by category ID and returns the ID, name, description, and icon of the category.
   * 
   * @param request - GetProductCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProductCategoryResponse
   */
  async getProductCategoryWithOptions(categoryId: string, request: $_model.GetProductCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProductCategoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProductCategory",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories/${$dara.URL.percentEncode(categoryId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProductCategoryResponse>(await this.callApi(params, req, runtime), new $_model.GetProductCategoryResponse({}));
  }

  /**
   * Queries the details of a single product category by category ID and returns the ID, name, description, and icon of the category.
   * 
   * @param request - GetProductCategoryRequest
   * @returns GetProductCategoryResponse
   */
  async getProductCategory(categoryId: string, request: $_model.GetProductCategoryRequest): Promise<$_model.GetProductCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProductCategoryWithOptions(categoryId, request, headers, runtime);
  }

  /**
   * Queries the API configurations associated with an API product by product ID, and returns the gateway ID and APIG association configurations.
   * 
   * @param request - GetProductRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProductRefResponse
   */
  async getProductRefWithOptions(productId: string, request: $_model.GetProductRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetProductRefResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProductRef",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/ref`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProductRefResponse>(await this.callApi(params, req, runtime), new $_model.GetProductRefResponse({}));
  }

  /**
   * Queries the API configurations associated with an API product by product ID, and returns the gateway ID and APIG association configurations.
   * 
   * @param request - GetProductRefRequest
   * @returns GetProductRefResponse
   */
  async getProductRef(productId: string, request: $_model.GetProductRefRequest): Promise<$_model.GetProductRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getProductRefWithOptions(productId, request, headers, runtime);
  }

  /**
   * Retrieves resource overview information.
   * 
   * @param request - GetResourceOverviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceOverviewResponse
   */
  async getResourceOverviewWithOptions(request: $_model.GetResourceOverviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceOverviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceOverview",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/overview/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceOverviewResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceOverviewResponse({}));
  }

  /**
   * Retrieves resource overview information.
   * 
   * @param request - GetResourceOverviewRequest
   * @returns GetResourceOverviewResponse
   */
  async getResourceOverview(request: $_model.GetResourceOverviewRequest): Promise<$_model.GetResourceOverviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getResourceOverviewWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the risk item notification configuration.
   * 
   * @param request - GetRiskNotificationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRiskNotificationResponse
   */
  async getRiskNotificationWithOptions(gatewayId: string, request: $_model.GetRiskNotificationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRiskNotificationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.riskCode)) {
      query["riskCode"] = request.riskCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRiskNotification",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/risk-check/notifications`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRiskNotificationResponse>(await this.callApi(params, req, runtime), new $_model.GetRiskNotificationResponse({}));
  }

  /**
   * Retrieves the risk item notification configuration.
   * 
   * @param request - GetRiskNotificationRequest
   * @returns GetRiskNotificationResponse
   */
  async getRiskNotification(gatewayId: string, request: $_model.GetRiskNotificationRequest): Promise<$_model.GetRiskNotificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRiskNotificationWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Retrieves a secret.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecretResponse
   */
  async getSecretWithOptions(secretId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecretResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecret",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets/${$dara.URL.percentEncode(secretId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecretResponse>(await this.callApi(params, req, runtime), new $_model.GetSecretResponse({}));
  }

  /**
   * Retrieves a secret.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * @returns GetSecretResponse
   */
  async getSecret(secretId: string): Promise<$_model.GetSecretResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSecretWithOptions(secretId, headers, runtime);
  }

  /**
   * Retrieves the secret value.
   * 
   * @remarks
   * The API supports creating multiple services.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecretValueResponse
   */
  async getSecretValueWithOptions(name: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecretValueResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecretValue",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets/name/${$dara.URL.percentEncode(name)}/value`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecretValueResponse>(await this.callApi(params, req, runtime), new $_model.GetSecretValueResponse({}));
  }

  /**
   * Retrieves the secret value.
   * 
   * @remarks
   * The API supports creating multiple services.
   * @returns GetSecretValueResponse
   */
  async getSecretValue(name: string): Promise<$_model.GetSecretValueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSecretValueWithOptions(name, headers, runtime);
  }

  /**
   * Retrieves the details of a service.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceResponse
   */
  async getServiceWithOptions(serviceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetService",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceResponse({}));
  }

  /**
   * Retrieves the details of a service.
   * @returns GetServiceResponse
   */
  async getService(serviceId: string): Promise<$_model.GetServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceWithOptions(serviceId, headers, runtime);
  }

  /**
   * Retrieves the details of a service source.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSourceResponse
   */
  async getSourceWithOptions(sourceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sources/${$dara.URL.percentEncode(sourceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetSourceResponse({}));
  }

  /**
   * Retrieves the details of a service source.
   * @returns GetSourceResponse
   */
  async getSource(sourceId: string): Promise<$_model.GetSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSourceWithOptions(sourceId, headers, runtime);
  }

  /**
   * Retrieves the Tracing Analysis configuration.
   * 
   * @param request - GetTraceConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTraceConfigResponse
   */
  async getTraceConfigWithOptions(gatewayId: string, request: $_model.GetTraceConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTraceConfigResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptLanguage)) {
      query["acceptLanguage"] = request.acceptLanguage;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTraceConfig",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/trace`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTraceConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetTraceConfigResponse({}));
  }

  /**
   * Retrieves the Tracing Analysis configuration.
   * 
   * @param request - GetTraceConfigRequest
   * @returns GetTraceConfigResponse
   */
  async getTraceConfig(gatewayId: string, request: $_model.GetTraceConfigRequest): Promise<$_model.GetTraceConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTraceConfigWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Executes the callback step in the OIDC logon flow by submitting the code and state query parameters via the GET method. The response data includes the accessToken, tokenType, and expiresIn fields.
   * 
   * @param request - HandleOidcCallbackRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns HandleOidcCallbackResponse
   */
  async handleOidcCallbackWithOptions(request: $_model.HandleOidcCallbackRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.HandleOidcCallbackResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.code)) {
      query["code"] = request.code;
    }

    if (!$dara.isNull(request.state)) {
      query["state"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "HandleOidcCallback",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/oidc/callback`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.HandleOidcCallbackResponse>(await this.callApi(params, req, runtime), new $_model.HandleOidcCallbackResponse({}));
  }

  /**
   * Executes the callback step in the OIDC logon flow by submitting the code and state query parameters via the GET method. The response data includes the accessToken, tokenType, and expiresIn fields.
   * 
   * @param request - HandleOidcCallbackRequest
   * @returns HandleOidcCallbackResponse
   */
  async handleOidcCallback(request: $_model.HandleOidcCallbackRequest): Promise<$_model.HandleOidcCallbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.handleOidcCallbackWithOptions(request, headers, runtime);
  }

  /**
   * Imports an HTTP API. This operation supports importing OpenAPI 2.0 and OpenAPI 3.0.x definition files as REST APIs.
   * 
   * @param request - ImportHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportHttpApiResponse
   */
  async importHttpApiWithOptions(request: $_model.ImportHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ImportHttpApiResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deployConfigs)) {
      body["deployConfigs"] = request.deployConfigs;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.mcpRouteId)) {
      body["mcpRouteId"] = request.mcpRouteId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.specContentBase64)) {
      body["specContentBase64"] = request.specContentBase64;
    }

    if (!$dara.isNull(request.specFileUrl)) {
      body["specFileUrl"] = request.specFileUrl;
    }

    if (!$dara.isNull(request.specOssConfig)) {
      body["specOssConfig"] = request.specOssConfig;
    }

    if (!$dara.isNull(request.strategy)) {
      body["strategy"] = request.strategy;
    }

    if (!$dara.isNull(request.targetHttpApiId)) {
      body["targetHttpApiId"] = request.targetHttpApiId;
    }

    if (!$dara.isNull(request.versionConfig)) {
      body["versionConfig"] = request.versionConfig;
    }

    if (!$dara.isNull(request.withGatewayExtension)) {
      body["withGatewayExtension"] = request.withGatewayExtension;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/import`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.ImportHttpApiResponse({}));
  }

  /**
   * Imports an HTTP API. This operation supports importing OpenAPI 2.0 and OpenAPI 3.0.x definition files as REST APIs.
   * 
   * @param request - ImportHttpApiRequest
   * @returns ImportHttpApiResponse
   */
  async importHttpApi(request: $_model.ImportHttpApiRequest): Promise<$_model.ImportHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.importHttpApiWithOptions(request, headers, runtime);
  }

  /**
   * Initiates the Authorize step in the OIDC logon process based on the OIDC provider identifier. The response body contains only the requestId, code, and message fields, and does not include the business output parameter data.
   * 
   * @param request - InitiateOidcAuthRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitiateOidcAuthResponse
   */
  async initiateOidcAuthWithOptions(request: $_model.InitiateOidcAuthRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InitiateOidcAuthResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.provider)) {
      query["provider"] = request.provider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitiateOidcAuth",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/oidc/authorize`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitiateOidcAuthResponse>(await this.callApi(params, req, runtime), new $_model.InitiateOidcAuthResponse({}));
  }

  /**
   * Initiates the Authorize step in the OIDC logon process based on the OIDC provider identifier. The response body contains only the requestId, code, and message fields, and does not include the business output parameter data.
   * 
   * @param request - InitiateOidcAuthRequest
   * @returns InitiateOidcAuthResponse
   */
  async initiateOidcAuth(request: $_model.InitiateOidcAuthRequest): Promise<$_model.InitiateOidcAuthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.initiateOidcAuthWithOptions(request, headers, runtime);
  }

  /**
   * Installs a plug-in.
   * 
   * @param request - InstallPluginRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallPluginResponse
   */
  async installPluginWithOptions(request: $_model.InstallPluginRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InstallPluginResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayIds)) {
      body["gatewayIds"] = request.gatewayIds;
    }

    if (!$dara.isNull(request.pluginClassId)) {
      body["pluginClassId"] = request.pluginClassId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallPlugin",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugins/`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallPluginResponse>(await this.callApi(params, req, runtime), new $_model.InstallPluginResponse({}));
  }

  /**
   * Installs a plug-in.
   * 
   * @param request - InstallPluginRequest
   * @returns InstallPluginResponse
   */
  async installPlugin(request: $_model.InstallPluginRequest): Promise<$_model.InstallPluginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.installPluginWithOptions(request, headers, runtime);
  }

  /**
   * Invokes an AI agent.
   * 
   * @param request - InvokeAIAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeAIAgentResponse
   */
  async *invokeAIAgentWithSSE(request: $_model.InvokeAIAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.InvokeAIAgentResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentName)) {
      body["agentName"] = request.agentName;
    }

    if (!$dara.isNull(request.bizParams)) {
      body["bizParams"] = request.bizParams;
    }

    if (!$dara.isNull(request.history)) {
      body["history"] = request.history;
    }

    if (!$dara.isNull(request.outputLanguage)) {
      body["outputLanguage"] = request.outputLanguage;
    }

    if (!$dara.isNull(request.prompt)) {
      body["prompt"] = request.prompt;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeAIAgent",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-agents/invoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.InvokeAIAgentResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.InvokeAIAgentResponse({}));
      }

    }
  }

  /**
   * Invokes an AI agent.
   * 
   * @param request - InvokeAIAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvokeAIAgentResponse
   */
  async invokeAIAgentWithOptions(request: $_model.InvokeAIAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InvokeAIAgentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentName)) {
      body["agentName"] = request.agentName;
    }

    if (!$dara.isNull(request.bizParams)) {
      body["bizParams"] = request.bizParams;
    }

    if (!$dara.isNull(request.history)) {
      body["history"] = request.history;
    }

    if (!$dara.isNull(request.outputLanguage)) {
      body["outputLanguage"] = request.outputLanguage;
    }

    if (!$dara.isNull(request.prompt)) {
      body["prompt"] = request.prompt;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvokeAIAgent",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-agents/invoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvokeAIAgentResponse>(await this.callApi(params, req, runtime), new $_model.InvokeAIAgentResponse({}));
  }

  /**
   * Invokes an AI agent.
   * 
   * @param request - InvokeAIAgentRequest
   * @returns InvokeAIAgentResponse
   */
  async invokeAIAgent(request: $_model.InvokeAIAgentRequest): Promise<$_model.InvokeAIAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.invokeAIAgentWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of AI model cards.
   * 
   * @remarks
   * For each card in the list, mediaPricing provides metrics and optional tiers, while meta.usageWeights returns the configured itemized unit prices.
   * 
   * @param request - ListAiModelCardsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiModelCardsResponse
   */
  async listAiModelCardsWithOptions(request: $_model.ListAiModelCardsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiModelCardsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiModelCards",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-cards`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiModelCardsResponse>(await this.callApi(params, req, runtime), new $_model.ListAiModelCardsResponse({}));
  }

  /**
   * Queries the list of AI model cards.
   * 
   * @remarks
   * For each card in the list, mediaPricing provides metrics and optional tiers, while meta.usageWeights returns the configured itemized unit prices.
   * 
   * @param request - ListAiModelCardsRequest
   * @returns ListAiModelCardsResponse
   */
  async listAiModelCards(request: $_model.ListAiModelCardsRequest): Promise<$_model.ListAiModelCardsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAiModelCardsWithOptions(request, headers, runtime);
  }

  /**
   * Queries AI model providers.
   * 
   * @param request - ListAiModelProvidersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiModelProvidersResponse
   */
  async listAiModelProvidersWithOptions(request: $_model.ListAiModelProvidersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiModelProvidersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.includeTaskScenarioModels)) {
      query["includeTaskScenarioModels"] = request.includeTaskScenarioModels;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.provider)) {
      query["provider"] = request.provider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiModelProviders",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-providers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiModelProvidersResponse>(await this.callApi(params, req, runtime), new $_model.ListAiModelProvidersResponse({}));
  }

  /**
   * Queries AI model providers.
   * 
   * @param request - ListAiModelProvidersRequest
   * @returns ListAiModelProvidersResponse
   */
  async listAiModelProviders(request: $_model.ListAiModelProvidersRequest): Promise<$_model.ListAiModelProvidersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAiModelProvidersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the AI models in a model source.
   * 
   * @remarks
   * Reads the configured itemized unit prices from the meta.usageWeights of each model card in the source. When pricingStatus is Pending, the prices are not yet synchronized. Use the version of the card when updating.
   * 
   * @param request - ListAiModelSourceModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiModelSourceModelsResponse
   */
  async listAiModelSourceModelsWithOptions(request: $_model.ListAiModelSourceModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiModelSourceModelsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.modelSourceId)) {
      query["modelSourceId"] = request.modelSourceId;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiModelSourceModels",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiModelSourceModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListAiModelSourceModelsResponse({}));
  }

  /**
   * Queries the AI models in a model source.
   * 
   * @remarks
   * Reads the configured itemized unit prices from the meta.usageWeights of each model card in the source. When pricingStatus is Pending, the prices are not yet synchronized. Use the version of the card when updating.
   * 
   * @param request - ListAiModelSourceModelsRequest
   * @returns ListAiModelSourceModelsResponse
   */
  async listAiModelSourceModels(request: $_model.ListAiModelSourceModelsRequest): Promise<$_model.ListAiModelSourceModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAiModelSourceModelsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of independent AI model sources.
   * 
   * @param request - ListAiModelSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiModelSourcesResponse
   */
  async listAiModelSourcesWithOptions(request: $_model.ListAiModelSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiModelSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.provider)) {
      query["provider"] = request.provider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiModelSources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiModelSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListAiModelSourcesResponse({}));
  }

  /**
   * Queries a list of independent AI model sources.
   * 
   * @param request - ListAiModelSourcesRequest
   * @returns ListAiModelSourcesResponse
   */
  async listAiModelSources(request: $_model.ListAiModelSourcesRequest): Promise<$_model.ListAiModelSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAiModelSourcesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query on the field template list and returns the template ID, API request path, and applicable protocol for each template record.
   * 
   * @param request - ListApiPathFieldTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApiPathFieldTemplatesResponse
   */
  async listApiPathFieldTemplatesWithOptions(request: $_model.ListApiPathFieldTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListApiPathFieldTemplatesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApiPathFieldTemplates",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/api-path-fields/templates`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApiPathFieldTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListApiPathFieldTemplatesResponse({}));
  }

  /**
   * Performs a paging query on the field template list and returns the template ID, API request path, and applicable protocol for each template record.
   * 
   * @param request - ListApiPathFieldTemplatesRequest
   * @returns ListApiPathFieldTemplatesResponse
   */
  async listApiPathFieldTemplates(request: $_model.ListApiPathFieldTemplatesRequest): Promise<$_model.ListApiPathFieldTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listApiPathFieldTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of batch export tasks.
   * 
   * @param request - ListBatchExportTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBatchExportTasksResponse
   */
  async listBatchExportTasksWithOptions(request: $_model.ListBatchExportTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListBatchExportTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.statuses)) {
      query["statuses"] = request.statuses;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBatchExportTasks",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-api-batch-export-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBatchExportTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListBatchExportTasksResponse({}));
  }

  /**
   * Queries the list of batch export tasks.
   * 
   * @param request - ListBatchExportTasksRequest
   * @returns ListBatchExportTasksResponse
   */
  async listBatchExportTasks(request: $_model.ListBatchExportTasksRequest): Promise<$_model.ListBatchExportTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listBatchExportTasksWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of batch import tasks.
   * 
   * @param request - ListBatchImportTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBatchImportTasksResponse
   */
  async listBatchImportTasksWithOptions(request: $_model.ListBatchImportTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListBatchImportTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.statuses)) {
      query["statuses"] = request.statuses;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBatchImportTasks",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-api-batch-import-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBatchImportTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListBatchImportTasksResponse({}));
  }

  /**
   * Queries a list of batch import tasks.
   * 
   * @param request - ListBatchImportTasksRequest
   * @returns ListBatchImportTasksResponse
   */
  async listBatchImportTasks(request: $_model.ListBatchImportTasksRequest): Promise<$_model.ListBatchImportTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listBatchImportTasksWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on the HiMarket chat session list, returning the session ID, name, conversation type, and associated API products for each session. The response also returns the paging page number, paging size, and total count.
   * 
   * @param request - ListChatSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListChatSessionsResponse
   */
  async listChatSessionsWithOptions(request: $_model.ListChatSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListChatSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListChatSessions",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListChatSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListChatSessionsResponse({}));
  }

  /**
   * Performs a paged query on the HiMarket chat session list, returning the session ID, name, conversation type, and associated API products for each session. The response also returns the paging page number, paging size, and total count.
   * 
   * @param request - ListChatSessionsRequest
   * @returns ListChatSessionsResponse
   */
  async listChatSessions(request: $_model.ListChatSessionsRequest): Promise<$_model.ListChatSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listChatSessionsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of consumer authorization rules.
   * 
   * @remarks
   * This operation is deprecated. To query the list of consumer authorization rules, use QueryConsumerAuthorizationRules (GET /v1/authorization-rules) instead. Change consumerId in the original path to a query parameter with the same name, and use pageNumber and pageSize for pagination. Read the authorization rules for the current page from data.items, and read the total number of entries from data.totalSize.
   * 
   * @deprecated OpenAPI ListConsumerAuthorizationRules is deprecated
   * 
   * @param request - ListConsumerAuthorizationRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerAuthorizationRulesResponse
   */
  async listConsumerAuthorizationRulesWithOptions(consumerId: string, request: $_model.ListConsumerAuthorizationRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerAuthorizationRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiNameLike)) {
      query["apiNameLike"] = request.apiNameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerAuthorizationRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/authorization-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerAuthorizationRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerAuthorizationRulesResponse({}));
  }

  /**
   * Retrieves a list of consumer authorization rules.
   * 
   * @remarks
   * This operation is deprecated. To query the list of consumer authorization rules, use QueryConsumerAuthorizationRules (GET /v1/authorization-rules) instead. Change consumerId in the original path to a query parameter with the same name, and use pageNumber and pageSize for pagination. Read the authorization rules for the current page from data.items, and read the total number of entries from data.totalSize.
   * 
   * @deprecated OpenAPI ListConsumerAuthorizationRules is deprecated
   * 
   * @param request - ListConsumerAuthorizationRulesRequest
   * @returns ListConsumerAuthorizationRulesResponse
   */
  // Deprecated
  async listConsumerAuthorizationRules(consumerId: string, request: $_model.ListConsumerAuthorizationRulesRequest): Promise<$_model.ListConsumerAuthorizationRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerAuthorizationRulesWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Queries the summary list of consumers in the console.
   * 
   * @param request - ListConsumerConsoleSummariesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerConsoleSummariesResponse
   */
  async listConsumerConsoleSummariesWithOptions(request: $_model.ListConsumerConsoleSummariesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerConsoleSummariesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerConsoleSummaries",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-access/console-summaries`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerConsoleSummariesResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerConsoleSummariesResponse({}));
  }

  /**
   * Queries the summary list of consumers in the console.
   * 
   * @param request - ListConsumerConsoleSummariesRequest
   * @returns ListConsumerConsoleSummariesResponse
   */
  async listConsumerConsoleSummaries(request: $_model.ListConsumerConsoleSummariesRequest): Promise<$_model.ListConsumerConsoleSummariesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerConsoleSummariesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the members of a consumer group.
   * 
   * @param request - ListConsumerGroupConsumersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerGroupConsumersResponse
   */
  async listConsumerGroupConsumersWithOptions(consumerGroupId: string, request: $_model.ListConsumerGroupConsumersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerGroupConsumersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerGroupConsumers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}/consumers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerGroupConsumersResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerGroupConsumersResponse({}));
  }

  /**
   * Queries the members of a consumer group.
   * 
   * @param request - ListConsumerGroupConsumersRequest
   * @returns ListConsumerGroupConsumersResponse
   */
  async listConsumerGroupConsumers(consumerGroupId: string, request: $_model.ListConsumerGroupConsumersRequest): Promise<$_model.ListConsumerGroupConsumersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerGroupConsumersWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Queries the quota throttling rules for a consumer group.
   * 
   * @remarks
   * Queries the quota rules directly bound to a specified consumer group without expanding the rules bound to individual consumers within the group. Returns an empty list if no direct binding exists.
   * 
   * @param request - ListConsumerGroupQuotaRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerGroupQuotaRulesResponse
   */
  async listConsumerGroupQuotaRulesWithOptions(consumerGroupId: string, request: $_model.ListConsumerGroupQuotaRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerGroupQuotaRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleStatus)) {
      query["ruleStatus"] = request.ruleStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerGroupQuotaRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}/quota-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerGroupQuotaRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerGroupQuotaRulesResponse({}));
  }

  /**
   * Queries the quota throttling rules for a consumer group.
   * 
   * @remarks
   * Queries the quota rules directly bound to a specified consumer group without expanding the rules bound to individual consumers within the group. Returns an empty list if no direct binding exists.
   * 
   * @param request - ListConsumerGroupQuotaRulesRequest
   * @returns ListConsumerGroupQuotaRulesResponse
   */
  async listConsumerGroupQuotaRules(consumerGroupId: string, request: $_model.ListConsumerGroupQuotaRulesRequest): Promise<$_model.ListConsumerGroupQuotaRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerGroupQuotaRulesWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Queries consumer groups.
   * 
   * @param request - ListConsumerGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerGroupsResponse
   */
  async listConsumerGroupsWithOptions(request: $_model.ListConsumerGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerGroups",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerGroupsResponse({}));
  }

  /**
   * Queries consumer groups.
   * 
   * @param request - ListConsumerGroupsRequest
   * @returns ListConsumerGroupsResponse
   */
  async listConsumerGroups(request: $_model.ListConsumerGroupsRequest): Promise<$_model.ListConsumerGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of consumer model card entitlements.
   * 
   * @param request - ListConsumerModelCardGrantsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerModelCardGrantsResponse
   */
  async listConsumerModelCardGrantsWithOptions(httpApiId: string, request: $_model.ListConsumerModelCardGrantsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerModelCardGrantsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelCardId)) {
      query["modelCardId"] = request.modelCardId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.principalId)) {
      query["principalId"] = request.principalId;
    }

    if (!$dara.isNull(request.principalType)) {
      query["principalType"] = request.principalType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerModelCardGrants",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}/model-card-grants`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerModelCardGrantsResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerModelCardGrantsResponse({}));
  }

  /**
   * Queries the list of consumer model card entitlements.
   * 
   * @param request - ListConsumerModelCardGrantsRequest
   * @returns ListConsumerModelCardGrantsResponse
   */
  async listConsumerModelCardGrants(httpApiId: string, request: $_model.ListConsumerModelCardGrantsRequest): Promise<$_model.ListConsumerModelCardGrantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerModelCardGrantsWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Queries the configured quota rules for a consumer.
   * 
   * @param request - ListConsumerQuotaRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerQuotaRulesResponse
   */
  async listConsumerQuotaRulesWithOptions(consumerId: string, request: $_model.ListConsumerQuotaRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerQuotaRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleStatus)) {
      query["ruleStatus"] = request.ruleStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerQuotaRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/quota-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerQuotaRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerQuotaRulesResponse({}));
  }

  /**
   * Queries the configured quota rules for a consumer.
   * 
   * @param request - ListConsumerQuotaRulesRequest
   * @returns ListConsumerQuotaRulesResponse
   */
  async listConsumerQuotaRules(consumerId: string, request: $_model.ListConsumerQuotaRulesRequest): Promise<$_model.ListConsumerQuotaRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerQuotaRulesWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Retrieves a list of consumers.
   * 
   * @param request - ListConsumersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumersResponse
   */
  async listConsumersWithOptions(request: $_model.ListConsumersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.descriptionLike)) {
      query["descriptionLike"] = request.descriptionLike;
    }

    if (!$dara.isNull(request.expireStatus)) {
      query["expireStatus"] = request.expireStatus;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.includeExpirationSummary)) {
      query["includeExpirationSummary"] = request.includeExpirationSummary;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumersResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumersResponse({}));
  }

  /**
   * Retrieves a list of consumers.
   * 
   * @param request - ListConsumersRequest
   * @returns ListConsumersResponse
   */
  async listConsumers(request: $_model.ListConsumersRequest): Promise<$_model.ListConsumersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the HiMarket developer list with paging. You can filter developers by portal ID, username, and developer status. The response includes the developer ID, portal ID, username, and status.
   * 
   * @param request - ListDevelopersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDevelopersResponse
   */
  async listDevelopersWithOptions(request: $_model.ListDevelopersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDevelopersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.portalId)) {
      query["portalId"] = request.portalId;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.username)) {
      query["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDevelopers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDevelopersResponse>(await this.callApi(params, req, runtime), new $_model.ListDevelopersResponse({}));
  }

  /**
   * Queries the HiMarket developer list with paging. You can filter developers by portal ID, username, and developer status. The response includes the developer ID, portal ID, username, and status.
   * 
   * @param request - ListDevelopersRequest
   * @returns ListDevelopersResponse
   */
  async listDevelopers(request: $_model.ListDevelopersRequest): Promise<$_model.ListDevelopersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDevelopersWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of domain names.
   * 
   * @param request - ListDomainsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDomainsResponse
   */
  async listDomainsWithOptions(request: $_model.ListDomainsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDomainsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.domainScope)) {
      query["domainScope"] = request.domainScope;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDomains",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/domains`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDomainsResponse>(await this.callApi(params, req, runtime), new $_model.ListDomainsResponse({}));
  }

  /**
   * Queries a list of domain names.
   * 
   * @param request - ListDomainsRequest
   * @returns ListDomainsResponse
   */
  async listDomains(request: $_model.ListDomainsRequest): Promise<$_model.ListDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDomainsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of environments.
   * 
   * @deprecated OpenAPI ListEnvironments is deprecated
   * 
   * @param request - ListEnvironmentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEnvironmentsResponse
   */
  async listEnvironmentsWithOptions(request: $_model.ListEnvironmentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEnvironmentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliasLike)) {
      query["aliasLike"] = request.aliasLike;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayNameLike)) {
      query["gatewayNameLike"] = request.gatewayNameLike;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEnvironments",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/environments`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEnvironmentsResponse>(await this.callApi(params, req, runtime), new $_model.ListEnvironmentsResponse({}));
  }

  /**
   * Queries the list of environments.
   * 
   * @deprecated OpenAPI ListEnvironments is deprecated
   * 
   * @param request - ListEnvironmentsRequest
   * @returns ListEnvironmentsResponse
   */
  // Deprecated
  async listEnvironments(request: $_model.ListEnvironmentsRequest): Promise<$_model.ListEnvironmentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEnvironmentsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the external service information of a gateway.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListExternalServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListExternalServicesResponse
   */
  async listExternalServicesWithOptions(gatewayId: string, request: $_model.ListExternalServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListExternalServicesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.importableOnly)) {
      query["importableOnly"] = request.importableOnly;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.paiWorkspaceId)) {
      query["paiWorkspaceId"] = request.paiWorkspaceId;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListExternalServices",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/external-services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListExternalServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListExternalServicesResponse({}));
  }

  /**
   * Retrieves the external service information of a gateway.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListExternalServicesRequest
   * @returns ListExternalServicesResponse
   */
  async listExternalServices(gatewayId: string, request: $_model.ListExternalServicesRequest): Promise<$_model.ListExternalServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listExternalServicesWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the list of security groups that can be authorized for a gateway.
   * 
   * @param request - ListGatewayAuthorizableSecurityGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayAuthorizableSecurityGroupsResponse
   */
  async listGatewayAuthorizableSecurityGroupsWithOptions(gatewayId: string, request: $_model.ListGatewayAuthorizableSecurityGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayAuthorizableSecurityGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.csClusterId)) {
      query["csClusterId"] = request.csClusterId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayAuthorizableSecurityGroups",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/authorizable-security-groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayAuthorizableSecurityGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayAuthorizableSecurityGroupsResponse({}));
  }

  /**
   * Queries the list of security groups that can be authorized for a gateway.
   * 
   * @param request - ListGatewayAuthorizableSecurityGroupsRequest
   * @returns ListGatewayAuthorizableSecurityGroupsResponse
   */
  async listGatewayAuthorizableSecurityGroups(gatewayId: string, request: $_model.ListGatewayAuthorizableSecurityGroupsRequest): Promise<$_model.ListGatewayAuthorizableSecurityGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayAuthorizableSecurityGroupsWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the authorized security group rules for a gateway.
   * 
   * @param request - ListGatewayAuthorizedSecurityGroupRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayAuthorizedSecurityGroupRulesResponse
   */
  async listGatewayAuthorizedSecurityGroupRulesWithOptions(gatewayId: string, request: $_model.ListGatewayAuthorizedSecurityGroupRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayAuthorizedSecurityGroupRulesResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayAuthorizedSecurityGroupRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/authorized-security-groups-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayAuthorizedSecurityGroupRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayAuthorizedSecurityGroupRulesResponse({}));
  }

  /**
   * Queries the authorized security group rules for a gateway.
   * 
   * @param request - ListGatewayAuthorizedSecurityGroupRulesRequest
   * @returns ListGatewayAuthorizedSecurityGroupRulesResponse
   */
  async listGatewayAuthorizedSecurityGroupRules(gatewayId: string, request: $_model.ListGatewayAuthorizedSecurityGroupRulesRequest): Promise<$_model.ListGatewayAuthorizedSecurityGroupRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayAuthorizedSecurityGroupRulesWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Lists gateway error access logs.
   * 
   * @param request - ListGatewayErrorAccessLogsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayErrorAccessLogsResponse
   */
  async listGatewayErrorAccessLogsWithOptions(gatewayId: string, request: $_model.ListGatewayErrorAccessLogsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayErrorAccessLogsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authority)) {
      query["authority"] = request.authority;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.gatewayRequestId)) {
      query["gatewayRequestId"] = request.gatewayRequestId;
    }

    if (!$dara.isNull(request.path)) {
      query["path"] = request.path;
    }

    if (!$dara.isNull(request.responseCode)) {
      query["responseCode"] = request.responseCode;
    }

    if (!$dara.isNull(request.routeName)) {
      query["routeName"] = request.routeName;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayErrorAccessLogs",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/error-access-logs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayErrorAccessLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayErrorAccessLogsResponse({}));
  }

  /**
   * Lists gateway error access logs.
   * 
   * @param request - ListGatewayErrorAccessLogsRequest
   * @returns ListGatewayErrorAccessLogsResponse
   */
  async listGatewayErrorAccessLogs(gatewayId: string, request: $_model.ListGatewayErrorAccessLogsRequest): Promise<$_model.ListGatewayErrorAccessLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayErrorAccessLogsWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the attribute parameter settings of a gateway.
   * 
   * @remarks
   * Queries the attribute parameter settings of a specified gateway and returns the configuration information of each parameter, such as the name, type, current value, and value range.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayFeaturesResponse
   */
  async listGatewayFeaturesWithOptions(gatewayId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayFeaturesResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayFeatures",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/gateway-features`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayFeaturesResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayFeaturesResponse({}));
  }

  /**
   * Queries the attribute parameter settings of a gateway.
   * 
   * @remarks
   * Queries the attribute parameter settings of a specified gateway and returns the configuration information of each parameter, such as the name, type, current value, and value range.
   * @returns ListGatewayFeaturesResponse
   */
  async listGatewayFeatures(gatewayId: string): Promise<$_model.ListGatewayFeaturesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayFeaturesWithOptions(gatewayId, headers, runtime);
  }

  /**
   * Retrieves the list of gateway load balancers.
   * 
   * @param request - ListGatewayLoadBalancersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayLoadBalancersResponse
   */
  async listGatewayLoadBalancersWithOptions(gatewayId: string, request: $_model.ListGatewayLoadBalancersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayLoadBalancersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["all"] = request.all;
    }

    if (!$dara.isNull(request.loadBalancerId)) {
      query["loadBalancerId"] = request.loadBalancerId;
    }

    if (!$dara.isNull(request.network)) {
      query["network"] = request.network;
    }

    if (!$dara.isNull(request.related)) {
      query["related"] = request.related;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayLoadBalancers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/list-load-balancers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayLoadBalancersResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayLoadBalancersResponse({}));
  }

  /**
   * Retrieves the list of gateway load balancers.
   * 
   * @param request - ListGatewayLoadBalancersRequest
   * @returns ListGatewayLoadBalancersResponse
   */
  async listGatewayLoadBalancers(gatewayId: string, request: $_model.ListGatewayLoadBalancersRequest): Promise<$_model.ListGatewayLoadBalancersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayLoadBalancersWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries all operation records of the current add-on package under a gateway quota rule.
   * 
   * @remarks
   * Paginates results in descending order of operation time and record ID. The current add-on package retains all original operations when the cycle is reset. Original package records are not returned after a natural cycle transition or rebinding. An empty page is returned if no package currently exists.
   * 
   * @param request - ListGatewayQuotaRuleSubjectPackageOperationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayQuotaRuleSubjectPackageOperationsResponse
   */
  async listGatewayQuotaRuleSubjectPackageOperationsWithOptions(gatewayId: string, ruleId: string, subjectId: string, request: $_model.ListGatewayQuotaRuleSubjectPackageOperationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayQuotaRuleSubjectPackageOperationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayQuotaRuleSubjectPackageOperations",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/subjects/${$dara.URL.percentEncode(subjectId)}/package-operations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayQuotaRuleSubjectPackageOperationsResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayQuotaRuleSubjectPackageOperationsResponse({}));
  }

  /**
   * Queries all operation records of the current add-on package under a gateway quota rule.
   * 
   * @remarks
   * Paginates results in descending order of operation time and record ID. The current add-on package retains all original operations when the cycle is reset. Original package records are not returned after a natural cycle transition or rebinding. An empty page is returned if no package currently exists.
   * 
   * @param request - ListGatewayQuotaRuleSubjectPackageOperationsRequest
   * @returns ListGatewayQuotaRuleSubjectPackageOperationsResponse
   */
  async listGatewayQuotaRuleSubjectPackageOperations(gatewayId: string, ruleId: string, subjectId: string, request: $_model.ListGatewayQuotaRuleSubjectPackageOperationsRequest): Promise<$_model.ListGatewayQuotaRuleSubjectPackageOperationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayQuotaRuleSubjectPackageOperationsWithOptions(gatewayId, ruleId, subjectId, request, headers, runtime);
  }

  /**
   * Queries the FinOps quota rules associated with a gateway.
   * 
   * @remarks
   * Queries the FinOps quota rules associated with a gateway.
   * 
   * @param request - ListGatewayQuotaRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayQuotaRulesResponse
   */
  async listGatewayQuotaRulesWithOptions(gatewayId: string, request: $_model.ListGatewayQuotaRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayQuotaRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleStatus)) {
      query["ruleStatus"] = request.ruleStatus;
    }

    if (!$dara.isNull(request.subjectNameLike)) {
      query["subjectNameLike"] = request.subjectNameLike;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayQuotaRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayQuotaRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayQuotaRulesResponse({}));
  }

  /**
   * Queries the FinOps quota rules associated with a gateway.
   * 
   * @remarks
   * Queries the FinOps quota rules associated with a gateway.
   * 
   * @param request - ListGatewayQuotaRulesRequest
   * @returns ListGatewayQuotaRulesResponse
   */
  async listGatewayQuotaRules(gatewayId: string, request: $_model.ListGatewayQuotaRulesRequest): Promise<$_model.ListGatewayQuotaRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayQuotaRulesWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries historical WebSocket events delivered by a dedicated Professional AI gateway to the current user\\"s Simple Log Service (SLS). Supports a time range of up to 31 days, conditional filtering, and cursor-based pagination. The results do not represent the online connection status.
   * 
   * @remarks
   * Retrieves historical events delivered by the current user\\"s dedicated Professional AI gateway to the user\\"s Simple Log Service (SLS). Standard user log delivery and corresponding indexes must be enabled. The query time range is a left-closed and right-open interval that spans no more than 31 days and cannot include future time. Uses maxResults and nextToken for cursor-based pagination. The results do not represent an online connection directory, and missing logs do not indicate that no calls occurred.
   * 
   * @param request - ListGatewayWebsocketEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewayWebsocketEventsResponse
   */
  async listGatewayWebsocketEventsWithOptions(gatewayId: string, request: $_model.ListGatewayWebsocketEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewayWebsocketEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectionId)) {
      query["connectionId"] = request.connectionId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.model)) {
      query["model"] = request.model;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.provider)) {
      query["provider"] = request.provider;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.turnId)) {
      query["turnId"] = request.turnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGatewayWebsocketEvents",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/websocket-observability/events`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewayWebsocketEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewayWebsocketEventsResponse({}));
  }

  /**
   * Queries historical WebSocket events delivered by a dedicated Professional AI gateway to the current user\\"s Simple Log Service (SLS). Supports a time range of up to 31 days, conditional filtering, and cursor-based pagination. The results do not represent the online connection status.
   * 
   * @remarks
   * Retrieves historical events delivered by the current user\\"s dedicated Professional AI gateway to the user\\"s Simple Log Service (SLS). Standard user log delivery and corresponding indexes must be enabled. The query time range is a left-closed and right-open interval that spans no more than 31 days and cannot include future time. Uses maxResults and nextToken for cursor-based pagination. The results do not represent an online connection directory, and missing logs do not indicate that no calls occurred.
   * 
   * @param request - ListGatewayWebsocketEventsRequest
   * @returns ListGatewayWebsocketEventsResponse
   */
  async listGatewayWebsocketEvents(gatewayId: string, request: $_model.ListGatewayWebsocketEventsRequest): Promise<$_model.ListGatewayWebsocketEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewayWebsocketEventsWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries a list of gateways.
   * 
   * @param tmpReq - ListGatewaysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGatewaysResponse
   */
  async listGatewaysWithOptions(tmpReq: $_model.ListGatewaysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGatewaysResponse> {
    tmpReq.validate();
    let request = new $_model.ListGatewaysShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGateways",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.ListGatewaysResponse({}));
  }

  /**
   * Queries a list of gateways.
   * 
   * @param request - ListGatewaysRequest
   * @returns ListGatewaysResponse
   */
  async listGateways(request: $_model.ListGatewaysRequest): Promise<$_model.ListGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGatewaysWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves global policies.
   * 
   * @param request - ListGlobalPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGlobalPoliciesResponse
   */
  async listGlobalPoliciesWithOptions(request: $_model.ListGlobalPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGlobalPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceType)) {
      query["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.className)) {
      query["className"] = request.className;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.environmentId)) {
      query["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.globalPolicyType)) {
      query["globalPolicyType"] = request.globalPolicyType;
    }

    if (!$dara.isNull(request.ipAccessControlContent)) {
      query["ipAccessControlContent"] = request.ipAccessControlContent;
    }

    if (!$dara.isNull(request.ipAccessControlProtocolLayer)) {
      query["ipAccessControlProtocolLayer"] = request.ipAccessControlProtocolLayer;
    }

    if (!$dara.isNull(request.ipAccessControlResourceName)) {
      query["ipAccessControlResourceName"] = request.ipAccessControlResourceName;
    }

    if (!$dara.isNull(request.ipAccessControlType)) {
      query["ipAccessControlType"] = request.ipAccessControlType;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGlobalPolicies",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/global-policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGlobalPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListGlobalPoliciesResponse({}));
  }

  /**
   * Retrieves global policies.
   * 
   * @param request - ListGlobalPoliciesRequest
   * @returns ListGlobalPoliciesResponse
   */
  async listGlobalPolicies(request: $_model.ListGlobalPoliciesRequest): Promise<$_model.ListGlobalPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGlobalPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the API product subscriptions of a specified HiMarket consumer. You can filter the subscriptions by status and use paging to navigate through the results. Each subscription record includes the subscription ID, the ID, name, and type of the subscribed API product, the consumer ID and name, and the subscription status.
   * 
   * @param request - ListHiMarketConsumerSubscriptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListHiMarketConsumerSubscriptionsResponse
   */
  async listHiMarketConsumerSubscriptionsWithOptions(consumerId: string, request: $_model.ListHiMarketConsumerSubscriptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListHiMarketConsumerSubscriptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListHiMarketConsumerSubscriptions",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/consumers/${$dara.URL.percentEncode(consumerId)}/subscriptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListHiMarketConsumerSubscriptionsResponse>(await this.callApi(params, req, runtime), new $_model.ListHiMarketConsumerSubscriptionsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the API product subscriptions of a specified HiMarket consumer. You can filter the subscriptions by status and use paging to navigate through the results. Each subscription record includes the subscription ID, the ID, name, and type of the subscribed API product, the consumer ID and name, and the subscription status.
   * 
   * @param request - ListHiMarketConsumerSubscriptionsRequest
   * @returns ListHiMarketConsumerSubscriptionsResponse
   */
  async listHiMarketConsumerSubscriptions(consumerId: string, request: $_model.ListHiMarketConsumerSubscriptionsRequest): Promise<$_model.ListHiMarketConsumerSubscriptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listHiMarketConsumerSubscriptionsWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Performs a paging query on the HiMarket consumer list. You can filter the results by consumer name keyword, portal ID, or developer ID. For each consumer, the response returns the consumer ID, name, description, and whether the consumer is a primary consumer.
   * 
   * @param request - ListHiMarketConsumersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListHiMarketConsumersResponse
   */
  async listHiMarketConsumersWithOptions(request: $_model.ListHiMarketConsumersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListHiMarketConsumersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.developerId)) {
      query["developerId"] = request.developerId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.portalId)) {
      query["portalId"] = request.portalId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListHiMarketConsumers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/consumers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListHiMarketConsumersResponse>(await this.callApi(params, req, runtime), new $_model.ListHiMarketConsumersResponse({}));
  }

  /**
   * Performs a paging query on the HiMarket consumer list. You can filter the results by consumer name keyword, portal ID, or developer ID. For each consumer, the response returns the consumer ID, name, description, and whether the consumer is a primary consumer.
   * 
   * @param request - ListHiMarketConsumersRequest
   * @returns ListHiMarketConsumersResponse
   */
  async listHiMarketConsumers(request: $_model.ListHiMarketConsumersRequest): Promise<$_model.ListHiMarketConsumersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listHiMarketConsumersWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of API operations.
   * 
   * @remarks
   * Queries the API operations of a specified HTTP API. Supports filtering by request method, path prefix, and API operation name, and returns pagination information.
   * 
   * @param request - ListHttpApiOperationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListHttpApiOperationsResponse
   */
  async listHttpApiOperationsWithOptions(httpApiId: string, request: $_model.ListHttpApiOperationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListHttpApiOperationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerAuthorizationRuleId)) {
      query["consumerAuthorizationRuleId"] = request.consumerAuthorizationRuleId;
    }

    if (!$dara.isNull(request.enableAuth)) {
      query["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.forDeploy)) {
      query["forDeploy"] = request.forDeploy;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.method)) {
      query["method"] = request.method;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pathLike)) {
      query["pathLike"] = request.pathLike;
    }

    if (!$dara.isNull(request.withConsumerInEnvironmentId)) {
      query["withConsumerInEnvironmentId"] = request.withConsumerInEnvironmentId;
    }

    if (!$dara.isNull(request.withConsumerInfoById)) {
      query["withConsumerInfoById"] = request.withConsumerInfoById;
    }

    if (!$dara.isNull(request.withPluginAttachmentByPluginId)) {
      query["withPluginAttachmentByPluginId"] = request.withPluginAttachmentByPluginId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListHttpApiOperations",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListHttpApiOperationsResponse>(await this.callApi(params, req, runtime), new $_model.ListHttpApiOperationsResponse({}));
  }

  /**
   * Retrieves a list of API operations.
   * 
   * @remarks
   * Queries the API operations of a specified HTTP API. Supports filtering by request method, path prefix, and API operation name, and returns pagination information.
   * 
   * @param request - ListHttpApiOperationsRequest
   * @returns ListHttpApiOperationsResponse
   */
  async listHttpApiOperations(httpApiId: string, request: $_model.ListHttpApiOperationsRequest): Promise<$_model.ListHttpApiOperationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listHttpApiOperationsWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Queries the routes of an HTTP API.
   * 
   * @param request - ListHttpApiRoutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListHttpApiRoutesResponse
   */
  async listHttpApiRoutesWithOptions(httpApiId: string, request: $_model.ListHttpApiRoutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListHttpApiRoutesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backendServiceName)) {
      query["backendServiceName"] = request.backendServiceName;
    }

    if (!$dara.isNull(request.consumerAuthorizationRuleId)) {
      query["consumerAuthorizationRuleId"] = request.consumerAuthorizationRuleId;
    }

    if (!$dara.isNull(request.deployStatuses)) {
      query["deployStatuses"] = request.deployStatuses;
    }

    if (!$dara.isNull(request.domainId)) {
      query["domainId"] = request.domainId;
    }

    if (!$dara.isNull(request.environmentId)) {
      query["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.forDeploy)) {
      query["forDeploy"] = request.forDeploy;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pathLike)) {
      query["pathLike"] = request.pathLike;
    }

    if (!$dara.isNull(request.withAuthPolicyInfo)) {
      query["withAuthPolicyInfo"] = request.withAuthPolicyInfo;
    }

    if (!$dara.isNull(request.withConsumerInfoById)) {
      query["withConsumerInfoById"] = request.withConsumerInfoById;
    }

    if (!$dara.isNull(request.withPluginAttachmentByPluginId)) {
      query["withPluginAttachmentByPluginId"] = request.withPluginAttachmentByPluginId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListHttpApiRoutes",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListHttpApiRoutesResponse>(await this.callApi(params, req, runtime), new $_model.ListHttpApiRoutesResponse({}));
  }

  /**
   * Queries the routes of an HTTP API.
   * 
   * @param request - ListHttpApiRoutesRequest
   * @returns ListHttpApiRoutesResponse
   */
  async listHttpApiRoutes(httpApiId: string, request: $_model.ListHttpApiRoutesRequest): Promise<$_model.ListHttpApiRoutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listHttpApiRoutesWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Retrieves the list of HTTP APIs.
   * 
   * @param request - ListHttpApisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListHttpApisResponse
   */
  async listHttpApisWithOptions(request: $_model.ListHttpApisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListHttpApisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.types)) {
      query["types"] = request.types;
    }

    if (!$dara.isNull(request.withAPIsPublishedToEnvironment)) {
      query["withAPIsPublishedToEnvironment"] = request.withAPIsPublishedToEnvironment;
    }

    if (!$dara.isNull(request.withAuthPolicyInEnvironmentId)) {
      query["withAuthPolicyInEnvironmentId"] = request.withAuthPolicyInEnvironmentId;
    }

    if (!$dara.isNull(request.withAuthPolicyList)) {
      query["withAuthPolicyList"] = request.withAuthPolicyList;
    }

    if (!$dara.isNull(request.withConsumerInfoById)) {
      query["withConsumerInfoById"] = request.withConsumerInfoById;
    }

    if (!$dara.isNull(request.withEnvironmentInfo)) {
      query["withEnvironmentInfo"] = request.withEnvironmentInfo;
    }

    if (!$dara.isNull(request.withEnvironmentInfoById)) {
      query["withEnvironmentInfoById"] = request.withEnvironmentInfoById;
    }

    if (!$dara.isNull(request.withIngressInfo)) {
      query["withIngressInfo"] = request.withIngressInfo;
    }

    if (!$dara.isNull(request.withPluginAttachmentByPluginId)) {
      query["withPluginAttachmentByPluginId"] = request.withPluginAttachmentByPluginId;
    }

    if (!$dara.isNull(request.withPolicyConfigs)) {
      query["withPolicyConfigs"] = request.withPolicyConfigs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListHttpApis",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListHttpApisResponse>(await this.callApi(params, req, runtime), new $_model.ListHttpApisResponse({}));
  }

  /**
   * Retrieves the list of HTTP APIs.
   * 
   * @param request - ListHttpApisRequest
   * @returns ListHttpApisResponse
   */
  async listHttpApis(request: $_model.ListHttpApisRequest): Promise<$_model.ListHttpApisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listHttpApisWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves installable gateways.
   * 
   * @param request - ListInstallableGatewaysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstallableGatewaysResponse
   */
  async listInstallableGatewaysWithOptions(pluginClassId: string, request: $_model.ListInstallableGatewaysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstallableGatewaysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstallableGateways",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-classes/${$dara.URL.percentEncode(pluginClassId)}/installable-gateways`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstallableGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.ListInstallableGatewaysResponse({}));
  }

  /**
   * Retrieves installable gateways.
   * 
   * @param request - ListInstallableGatewaysRequest
   * @returns ListInstallableGatewaysResponse
   */
  async listInstallableGateways(pluginClassId: string, request: $_model.ListInstallableGatewaysRequest): Promise<$_model.ListInstallableGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstallableGatewaysWithOptions(pluginClassId, request, headers, runtime);
  }

  /**
   * Queries the list of clusters that can be added as Kubernetes sources.
   * 
   * @param request - ListK8sClusterSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListK8sClusterSourcesResponse
   */
  async listK8sClusterSourcesWithOptions(gatewayId: string, request: $_model.ListK8sClusterSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListK8sClusterSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListK8sClusterSources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v2/gateways/${$dara.URL.percentEncode(gatewayId)}/service-sources/k8s-clusters`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListK8sClusterSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListK8sClusterSourcesResponse({}));
  }

  /**
   * Queries the list of clusters that can be added as Kubernetes sources.
   * 
   * @param request - ListK8sClusterSourcesRequest
   * @returns ListK8sClusterSourcesResponse
   */
  async listK8sClusterSources(gatewayId: string, request: $_model.ListK8sClusterSourcesRequest): Promise<$_model.ListK8sClusterSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listK8sClusterSourcesWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Queries the logical models under a specified gateway. Supports keyword filtering and token-based pagination with maxResults and nextToken.
   * 
   * @param request - ListLogicalModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLogicalModelsResponse
   */
  async listLogicalModelsWithOptions(request: $_model.ListLogicalModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListLogicalModelsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLogicalModels",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLogicalModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListLogicalModelsResponse({}));
  }

  /**
   * Queries the logical models under a specified gateway. Supports keyword filtering and token-based pagination with maxResults and nextToken.
   * 
   * @param request - ListLogicalModelsRequest
   * @returns ListLogicalModelsResponse
   */
  async listLogicalModels(request: $_model.ListLogicalModelsRequest): Promise<$_model.ListLogicalModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listLogicalModelsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of Model Context Protocol (MCP) tools in an MCP Server-type API product and returns a list of tools. Each tool contains three text fields (name, title, and description) and four map fields (inputSchema, outputSchema, annotations, and meta).
   * 
   * @param request - ListMcpProductToolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpProductToolsResponse
   */
  async listMcpProductToolsWithOptions(productId: string, request: $_model.ListMcpProductToolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpProductToolsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMcpProductTools",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/tools`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpProductToolsResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpProductToolsResponse({}));
  }

  /**
   * Queries the details of Model Context Protocol (MCP) tools in an MCP Server-type API product and returns a list of tools. Each tool contains three text fields (name, title, and description) and four map fields (inputSchema, outputSchema, annotations, and meta).
   * 
   * @param request - ListMcpProductToolsRequest
   * @returns ListMcpProductToolsResponse
   */
  async listMcpProductTools(productId: string, request: $_model.ListMcpProductToolsRequest): Promise<$_model.ListMcpProductToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpProductToolsWithOptions(productId, request, headers, runtime);
  }

  /**
   * Retrieves a list of MCP servers.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListMcpServersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMcpServersResponse
   */
  async listMcpServersWithOptions(request: $_model.ListMcpServersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMcpServersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createFromTypes)) {
      query["createFromTypes"] = request.createFromTypes;
    }

    if (!$dara.isNull(request.deployStatuses)) {
      query["deployStatuses"] = request.deployStatuses;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMcpServers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMcpServersResponse>(await this.callApi(params, req, runtime), new $_model.ListMcpServersResponse({}));
  }

  /**
   * Retrieves a list of MCP servers.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListMcpServersRequest
   * @returns ListMcpServersResponse
   */
  async listMcpServers(request: $_model.ListMcpServersRequest): Promise<$_model.ListMcpServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMcpServersWithOptions(request, headers, runtime);
  }

  /**
   * Lists migration tasks.
   * 
   * @param request - ListMigrationTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMigrationTasksResponse
   */
  async listMigrationTasksWithOptions(request: $_model.ListMigrationTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMigrationTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMigrationTasks",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMigrationTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListMigrationTasksResponse({}));
  }

  /**
   * Lists migration tasks.
   * 
   * @param request - ListMigrationTasksRequest
   * @returns ListMigrationTasksResponse
   */
  async listMigrationTasks(request: $_model.ListMigrationTasksRequest): Promise<$_model.ListMigrationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMigrationTasksWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of model APIs.
   * 
   * @param request - ListModelApisRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelApisResponse
   */
  async listModelApisWithOptions(request: $_model.ListModelApisRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelApisResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.includeLegacy)) {
      query["includeLegacy"] = request.includeLegacy;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelApis",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelApisResponse>(await this.callApi(params, req, runtime), new $_model.ListModelApisResponse({}));
  }

  /**
   * Queries the list of model APIs.
   * 
   * @param request - ListModelApisRequest
   * @returns ListModelApisResponse
   */
  async listModelApis(request: $_model.ListModelApisRequest): Promise<$_model.ListModelApisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelApisWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of model cards and returns the model name, provider identifier, and source identifier for each card, along with the features, pricing, meta, availablePaths, and snapshots structures. The only business request parameter is the provider identifier.
   * 
   * @remarks
   * Queries a list of model cards and returns the model name, provider identifier, source identifier, feature configuration, pricing information, available paths, and snapshots for each card. Supports filtering by model provider and gateway.
   * 
   * @param request - ListModelCardsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelCardsResponse
   */
  async listModelCardsWithOptions(request: $_model.ListModelCardsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelCardsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.provider)) {
      query["provider"] = request.provider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelCards",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-cards`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelCardsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelCardsResponse({}));
  }

  /**
   * Queries a list of model cards and returns the model name, provider identifier, and source identifier for each card, along with the features, pricing, meta, availablePaths, and snapshots structures. The only business request parameter is the provider identifier.
   * 
   * @remarks
   * Queries a list of model cards and returns the model name, provider identifier, source identifier, feature configuration, pricing information, available paths, and snapshots for each card. Supports filtering by model provider and gateway.
   * 
   * @param request - ListModelCardsRequest
   * @returns ListModelCardsResponse
   */
  async listModelCards(request: $_model.ListModelCardsRequest): Promise<$_model.ListModelCardsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelCardsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of model groups.
   * 
   * @param request - ListModelGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelGroupsResponse
   */
  async listModelGroupsWithOptions(request: $_model.ListModelGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelGroups",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelGroupsResponse({}));
  }

  /**
   * Queries a list of model groups.
   * 
   * @param request - ListModelGroupsRequest
   * @returns ListModelGroupsResponse
   */
  async listModelGroups(request: $_model.ListModelGroupsRequest): Promise<$_model.ListModelGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of instances that can be added as Nacos sources.
   * 
   * @param request - ListMseNacosSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMseNacosSourcesResponse
   */
  async listMseNacosSourcesWithOptions(gatewayId: string, request: $_model.ListMseNacosSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMseNacosSourcesResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMseNacosSources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/service-sources/mse-nacos-instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMseNacosSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListMseNacosSourcesResponse({}));
  }

  /**
   * Queries the list of instances that can be added as Nacos sources.
   * 
   * @param request - ListMseNacosSourcesRequest
   * @returns ListMseNacosSourcesResponse
   */
  async listMseNacosSources(gatewayId: string, request: $_model.ListMseNacosSourcesRequest): Promise<$_model.ListMseNacosSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMseNacosSourcesWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Retrieves the plugin mount list.
   * 
   * @param request - ListPluginAttachmentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginAttachmentsResponse
   */
  async listPluginAttachmentsWithOptions(request: $_model.ListPluginAttachmentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginAttachmentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceId)) {
      query["attachResourceId"] = request.attachResourceId;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      query["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.attachResourceTypes)) {
      query["attachResourceTypes"] = request.attachResourceTypes;
    }

    if (!$dara.isNull(request.environmentId)) {
      query["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginId)) {
      query["pluginId"] = request.pluginId;
    }

    if (!$dara.isNull(request.withParentResource)) {
      query["withParentResource"] = request.withParentResource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPluginAttachments",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-attachments`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginAttachmentsResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginAttachmentsResponse({}));
  }

  /**
   * Retrieves the plugin mount list.
   * 
   * @param request - ListPluginAttachmentsRequest
   * @returns ListPluginAttachmentsResponse
   */
  async listPluginAttachments(request: $_model.ListPluginAttachmentsRequest): Promise<$_model.ListPluginAttachmentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginAttachmentsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves plugins.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListPluginClassesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginClassesResponse
   */
  async listPluginClassesWithOptions(request: $_model.ListPluginClassesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginClassesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliasLike)) {
      query["aliasLike"] = request.aliasLike;
    }

    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.excludeBuiltinAiProxy)) {
      query["excludeBuiltinAiProxy"] = request.excludeBuiltinAiProxy;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.installed)) {
      query["installed"] = request.installed;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.source)) {
      query["source"] = request.source;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPluginClasses",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-classes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginClassesResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginClassesResponse({}));
  }

  /**
   * Retrieves plugins.
   * 
   * @remarks
   * This operation supports creating multiple services.
   * 
   * @param request - ListPluginClassesRequest
   * @returns ListPluginClassesResponse
   */
  async listPluginClasses(request: $_model.ListPluginClassesRequest): Promise<$_model.ListPluginClassesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginClassesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the repositories and organization information hosted on Yunxiao for custom plug-ins. Before calling this operation, you must enable code hosting on Yunxiao (Codeup), create an organization and a repository, and authorize APIG to access the Codeup account.
   * 
   * @remarks
   * Queries the list of Codeup organizations and the repositories under each organization for the current user, allowing custom plug-ins to select a hosted repository.
   * 
   * @param request - ListPluginRepositoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginRepositoriesResponse
   */
  async listPluginRepositoriesWithOptions(request: $_model.ListPluginRepositoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginRepositoriesResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPluginRepositories",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-repositories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginRepositoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginRepositoriesResponse({}));
  }

  /**
   * Queries the repositories and organization information hosted on Yunxiao for custom plug-ins. Before calling this operation, you must enable code hosting on Yunxiao (Codeup), create an organization and a repository, and authorize APIG to access the Codeup account.
   * 
   * @remarks
   * Queries the list of Codeup organizations and the repositories under each organization for the current user, allowing custom plug-ins to select a hosted repository.
   * 
   * @param request - ListPluginRepositoriesRequest
   * @returns ListPluginRepositoriesResponse
   */
  async listPluginRepositories(request: $_model.ListPluginRepositoriesRequest): Promise<$_model.ListPluginRepositoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginRepositoriesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of WebIDE workspaces for user plugins.
   * 
   * @param request - ListPluginWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginWorkspaceResponse
   */
  async listPluginWorkspaceWithOptions(request: $_model.ListPluginWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginWorkspaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPluginWorkspace",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-workspaces`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginWorkspaceResponse({}));
  }

  /**
   * Retrieves the list of WebIDE workspaces for user plugins.
   * 
   * @param request - ListPluginWorkspaceRequest
   * @returns ListPluginWorkspaceResponse
   */
  async listPluginWorkspace(request: $_model.ListPluginWorkspaceRequest): Promise<$_model.ListPluginWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginWorkspaceWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of plugins.
   * 
   * @param request - ListPluginsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPluginsResponse
   */
  async listPluginsWithOptions(request: $_model.ListPluginsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPluginsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceId)) {
      query["attachResourceId"] = request.attachResourceId;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      query["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.includeBuiltinAiGateway)) {
      query["includeBuiltinAiGateway"] = request.includeBuiltinAiGateway;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pluginClassId)) {
      query["pluginClassId"] = request.pluginClassId;
    }

    if (!$dara.isNull(request.pluginClassName)) {
      query["pluginClassName"] = request.pluginClassName;
    }

    if (!$dara.isNull(request.withAttachmentInfo)) {
      query["withAttachmentInfo"] = request.withAttachmentInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPlugins",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugins`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPluginsResponse>(await this.callApi(params, req, runtime), new $_model.ListPluginsResponse({}));
  }

  /**
   * Retrieves a list of plugins.
   * 
   * @param request - ListPluginsRequest
   * @returns ListPluginsResponse
   */
  async listPlugins(request: $_model.ListPluginsRequest): Promise<$_model.ListPluginsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPluginsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of policies.
   * 
   * @remarks
   * Queries a list of policies. You can filter policies by mount point, environment, gateway, and system policy. Pagination information is returned.
   * 
   * @param request - ListPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPoliciesResponse
   */
  async listPoliciesWithOptions(request: $_model.ListPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceId)) {
      query["attachResourceId"] = request.attachResourceId;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      query["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.environmentId)) {
      query["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.withAttachments)) {
      query["withAttachments"] = request.withAttachments;
    }

    if (!$dara.isNull(request.withSystemPolicy)) {
      query["withSystemPolicy"] = request.withSystemPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicies",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListPoliciesResponse({}));
  }

  /**
   * Queries a list of policies.
   * 
   * @remarks
   * Queries a list of policies. You can filter policies by mount point, environment, gateway, and system policy. Pagination information is returned.
   * 
   * @param request - ListPoliciesRequest
   * @returns ListPoliciesResponse
   */
  async listPolicies(request: $_model.ListPoliciesRequest): Promise<$_model.ListPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves policy templates.
   * 
   * @param request - ListPolicyClassesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicyClassesResponse
   */
  async listPolicyClassesWithOptions(request: $_model.ListPolicyClassesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicyClassesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceId)) {
      query["attachResourceId"] = request.attachResourceId;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      query["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicyClasses",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policy-classes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicyClassesResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicyClassesResponse({}));
  }

  /**
   * Retrieves policy templates.
   * 
   * @param request - ListPolicyClassesRequest
   * @returns ListPolicyClassesResponse
   */
  async listPolicyClasses(request: $_model.ListPolicyClassesRequest): Promise<$_model.ListPolicyClassesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPolicyClassesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the list of published API products on a specified HiMarket developer portal. Each list item returns the publication record ID, API product ID, API product name, and API product type.
   * 
   * @param request - ListPortalPublicationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPortalPublicationsResponse
   */
  async listPortalPublicationsWithOptions(portalId: string, request: $_model.ListPortalPublicationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPortalPublicationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productName)) {
      query["productName"] = request.productName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPortalPublications",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals/${$dara.URL.percentEncode(portalId)}/publications`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPortalPublicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListPortalPublicationsResponse({}));
  }

  /**
   * Performs a paging query for the list of published API products on a specified HiMarket developer portal. Each list item returns the publication record ID, API product ID, API product name, and API product type.
   * 
   * @param request - ListPortalPublicationsRequest
   * @returns ListPortalPublicationsResponse
   */
  async listPortalPublications(portalId: string, request: $_model.ListPortalPublicationsRequest): Promise<$_model.ListPortalPublicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPortalPublicationsWithOptions(portalId, request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the list of HiMarket developer portals under the current tenant. Each list item returns the portal ID, portal name, portal description, region ID, portal configuration, and portal domain name configuration.
   * 
   * @param request - ListPortalsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPortalsResponse
   */
  async listPortalsWithOptions(request: $_model.ListPortalsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPortalsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPortals",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPortalsResponse>(await this.callApi(params, req, runtime), new $_model.ListPortalsResponse({}));
  }

  /**
   * Performs a paging query to retrieve the list of HiMarket developer portals under the current tenant. Each list item returns the portal ID, portal name, portal description, region ID, portal configuration, and portal domain name configuration.
   * 
   * @param request - ListPortalsRequest
   * @returns ListPortalsResponse
   */
  async listPortals(request: $_model.ListPortalsRequest): Promise<$_model.ListPortalsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPortalsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the unmanaged security groups available for private endpoints.
   * 
   * @remarks
   * The API supports creating multiple services.
   * 
   * @param request - ListPrivateLinkSecurityGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateLinkSecurityGroupsResponse
   */
  async listPrivateLinkSecurityGroupsWithOptions(request: $_model.ListPrivateLinkSecurityGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateLinkSecurityGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateLinkSecurityGroups",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/private-link-security-groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateLinkSecurityGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateLinkSecurityGroupsResponse({}));
  }

  /**
   * Queries the unmanaged security groups available for private endpoints.
   * 
   * @remarks
   * The API supports creating multiple services.
   * 
   * @param request - ListPrivateLinkSecurityGroupsRequest
   * @returns ListPrivateLinkSecurityGroupsResponse
   */
  async listPrivateLinkSecurityGroups(request: $_model.ListPrivateLinkSecurityGroupsRequest): Promise<$_model.ListPrivateLinkSecurityGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrivateLinkSecurityGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on the list of product categories under the current tenant. The paging request supports searching by category name keywords. Each list item returns the category ID, name, description, and icon.
   * 
   * @param request - ListProductCategoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductCategoriesResponse
   */
  async listProductCategoriesWithOptions(request: $_model.ListProductCategoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductCategoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProductCategories",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListProductCategoriesResponse({}));
  }

  /**
   * Performs a paged query on the list of product categories under the current tenant. The paging request supports searching by category name keywords. Each list item returns the category ID, name, description, and icon.
   * 
   * @param request - ListProductCategoriesRequest
   * @returns ListProductCategoriesResponse
   */
  async listProductCategories(request: $_model.ListProductCategoriesRequest): Promise<$_model.ListProductCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProductCategoriesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on the publication information of a specified API product, which is the list of portal records to which the product has been published. The list items include the publication record ID, portal ID, portal name, API product ID, API product name, and API product type. You can also perform a parameter query by portal name and paging parameters.
   * 
   * @param request - ListProductPublicationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductPublicationsResponse
   */
  async listProductPublicationsWithOptions(productId: string, request: $_model.ListProductPublicationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductPublicationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.portalName)) {
      query["portalName"] = request.portalName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProductPublications",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/publications`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductPublicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListProductPublicationsResponse({}));
  }

  /**
   * Performs a paged query on the publication information of a specified API product, which is the list of portal records to which the product has been published. The list items include the publication record ID, portal ID, portal name, API product ID, API product name, and API product type. You can also perform a parameter query by portal name and paging parameters.
   * 
   * @param request - ListProductPublicationsRequest
   * @returns ListProductPublicationsResponse
   */
  async listProductPublications(productId: string, request: $_model.ListProductPublicationsRequest): Promise<$_model.ListProductPublicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProductPublicationsWithOptions(productId, request, headers, runtime);
  }

  /**
   * Queries the list of subscription records for a specified API product with paging. You can filter the records by subscription status or search by consumer name keywords. Each record includes the subscription ID, API product ID and name, API product type, consumer ID and name, and subscription status.
   * 
   * @param request - ListProductSubscriptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductSubscriptionsResponse
   */
  async listProductSubscriptionsWithOptions(productId: string, request: $_model.ListProductSubscriptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductSubscriptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerName)) {
      query["consumerName"] = request.consumerName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProductSubscriptions",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/subscriptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductSubscriptionsResponse>(await this.callApi(params, req, runtime), new $_model.ListProductSubscriptionsResponse({}));
  }

  /**
   * Queries the list of subscription records for a specified API product with paging. You can filter the records by subscription status or search by consumer name keywords. Each record includes the subscription ID, API product ID and name, API product type, consumer ID and name, and subscription status.
   * 
   * @param request - ListProductSubscriptionsRequest
   * @returns ListProductSubscriptionsResponse
   */
  async listProductSubscriptions(productId: string, request: $_model.ListProductSubscriptionsRequest): Promise<$_model.ListProductSubscriptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProductSubscriptionsWithOptions(productId, request, headers, runtime);
  }

  /**
   * Performs a paging query for the list of API products under the current tenant. Request parameters can specify the product name, product type, product status, product categories, and the portal where the product is published. Each list item returns the product ID, name, description, status, type, documentation, icon, product category, automatic subscription approval status, and MCP, agent, model, and capability configurations.
   * 
   * @param request - ListProductsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProductsResponse
   */
  async listProductsWithOptions(request: $_model.ListProductsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProductsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.categoryIds)) {
      query["categoryIds"] = request.categoryIds;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.portalId)) {
      query["portalId"] = request.portalId;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProducts",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListProductsResponse({}));
  }

  /**
   * Performs a paging query for the list of API products under the current tenant. Request parameters can specify the product name, product type, product status, product categories, and the portal where the product is published. Each list item returns the product ID, name, description, status, type, documentation, icon, product category, automatic subscription approval status, and MCP, agent, model, and capability configurations.
   * 
   * @param request - ListProductsRequest
   * @returns ListProductsResponse
   */
  async listProducts(request: $_model.ListProductsRequest): Promise<$_model.ListProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProductsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on the list of API products that can be published to a specified HiMarket developer portal. You can specify the portal ID, API product name, and paging parameters in the request. The list items return the API product ID, API product name, and API product description.
   * 
   * @param request - ListPublishableProductsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPublishableProductsResponse
   */
  async listPublishableProductsWithOptions(portalId: string, request: $_model.ListPublishableProductsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPublishableProductsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPublishableProducts",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals/${$dara.URL.percentEncode(portalId)}/publishable-products`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPublishableProductsResponse>(await this.callApi(params, req, runtime), new $_model.ListPublishableProductsResponse({}));
  }

  /**
   * Performs a paged query on the list of API products that can be published to a specified HiMarket developer portal. You can specify the portal ID, API product name, and paging parameters in the request. The list items return the API product ID, API product name, and API product description.
   * 
   * @param request - ListPublishableProductsRequest
   * @returns ListPublishableProductsResponse
   */
  async listPublishableProducts(portalId: string, request: $_model.ListPublishableProductsRequest): Promise<$_model.ListPublishableProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPublishableProductsWithOptions(portalId, request, headers, runtime);
  }

  /**
   * Queries the risk detection results.
   * 
   * @param request - ListRiskCheckResultsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRiskCheckResultsResponse
   */
  async listRiskCheckResultsWithOptions(gatewayId: string, request: $_model.ListRiskCheckResultsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRiskCheckResultsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRiskCheckResults",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/risk-check/results`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRiskCheckResultsResponse>(await this.callApi(params, req, runtime), new $_model.ListRiskCheckResultsResponse({}));
  }

  /**
   * Queries the risk detection results.
   * 
   * @param request - ListRiskCheckResultsRequest
   * @returns ListRiskCheckResultsResponse
   */
  async listRiskCheckResults(gatewayId: string, request: $_model.ListRiskCheckResultsRequest): Promise<$_model.ListRiskCheckResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRiskCheckResultsWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Lists secret references.
   * 
   * @remarks
   * The operation supports creating multiple services.
   * 
   * @param request - ListSecretReferencesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSecretReferencesResponse
   */
  async listSecretReferencesWithOptions(secretId: string, request: $_model.ListSecretReferencesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSecretReferencesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSecretReferences",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets/${$dara.URL.percentEncode(secretId)}/references`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSecretReferencesResponse>(await this.callApi(params, req, runtime), new $_model.ListSecretReferencesResponse({}));
  }

  /**
   * Lists secret references.
   * 
   * @remarks
   * The operation supports creating multiple services.
   * 
   * @param request - ListSecretReferencesRequest
   * @returns ListSecretReferencesResponse
   */
  async listSecretReferences(secretId: string, request: $_model.ListSecretReferencesRequest): Promise<$_model.ListSecretReferencesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSecretReferencesWithOptions(secretId, request, headers, runtime);
  }

  /**
   * Lists secrets.
   * 
   * @remarks
   * The API operation supports creating multiple services.
   * 
   * @param request - ListSecretsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSecretsResponse
   */
  async listSecretsWithOptions(request: $_model.ListSecretsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSecretsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayType)) {
      query["gatewayType"] = request.gatewayType;
    }

    if (!$dara.isNull(request.nameLike)) {
      query["nameLike"] = request.nameLike;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSecrets",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSecretsResponse>(await this.callApi(params, req, runtime), new $_model.ListSecretsResponse({}));
  }

  /**
   * Lists secrets.
   * 
   * @remarks
   * The API operation supports creating multiple services.
   * 
   * @param request - ListSecretsRequest
   * @returns ListSecretsResponse
   */
  async listSecrets(request: $_model.ListSecretsRequest): Promise<$_model.ListSecretsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSecretsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of services.
   * 
   * @param request - ListServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServicesResponse
   */
  async listServicesWithOptions(request: $_model.ListServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServicesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.sourceTypes)) {
      query["sourceTypes"] = request.sourceTypes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServices",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListServicesResponse({}));
  }

  /**
   * Retrieves a list of services.
   * 
   * @param request - ListServicesRequest
   * @returns ListServicesResponse
   */
  async listServices(request: $_model.ListServicesRequest): Promise<$_model.ListServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServicesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of sources.
   * 
   * @remarks
   * Queries the list of sources under a specified gateway. Supports filtering by source type and resource group, and returns pagination information and the association status of the sources.
   * 
   * @param request - ListSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSourcesResponse
   */
  async listSourcesWithOptions(request: $_model.ListSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/sources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListSourcesResponse({}));
  }

  /**
   * Retrieves the list of sources.
   * 
   * @remarks
   * Queries the list of sources under a specified gateway. Supports filtering by source type and resource group, and returns pagination information and the association status of the sources.
   * 
   * @param request - ListSourcesRequest
   * @returns ListSourcesResponse
   */
  async listSources(request: $_model.ListSourcesRequest): Promise<$_model.ListSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSourcesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of certificates.
   * 
   * @param request - ListSslCertsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSslCertsResponse
   */
  async listSslCertsWithOptions(request: $_model.ListSslCertsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSslCertsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.certNameLike)) {
      query["certNameLike"] = request.certNameLike;
    }

    if (!$dara.isNull(request.domainName)) {
      query["domainName"] = request.domainName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSslCerts",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ssl/certs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSslCertsResponse>(await this.callApi(params, req, runtime), new $_model.ListSslCertsResponse({}));
  }

  /**
   * Retrieves a list of certificates.
   * 
   * @param request - ListSslCertsRequest
   * @returns ListSslCertsResponse
   */
  async listSslCerts(request: $_model.ListSslCertsRequest): Promise<$_model.ListSslCertsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSslCertsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the MCP servers to be synchronized.
   * 
   * @param request - ListSyncMCPServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSyncMCPServerResponse
   */
  async listSyncMCPServerWithOptions(request: $_model.ListSyncMCPServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSyncMCPServerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSyncMCPServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/sync-mcp-server/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSyncMCPServerResponse>(await this.callApi(params, req, runtime), new $_model.ListSyncMCPServerResponse({}));
  }

  /**
   * Lists the MCP servers to be synchronized.
   * 
   * @param request - ListSyncMCPServerRequest
   * @returns ListSyncMCPServerResponse
   */
  async listSyncMCPServer(request: $_model.ListSyncMCPServerRequest): Promise<$_model.ListSyncMCPServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSyncMCPServerWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of resource tags.
   * 
   * @param tmpReq - ListTagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(tmpReq: $_model.ListTagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "ResourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "Tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["ResourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["Tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/tags`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Retrieves a list of resource tags.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the zones available for a cloud-native API gateway in a specified region.
   * 
   * @param request - ListZonesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListZonesResponse
   */
  async listZonesWithOptions(request: $_model.ListZonesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListZonesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayEdition)) {
      query["gatewayEdition"] = request.gatewayEdition;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListZones",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/zones`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListZonesResponse>(await this.callApi(params, req, runtime), new $_model.ListZonesResponse({}));
  }

  /**
   * Retrieves the zones available for a cloud-native API gateway in a specified region.
   * 
   * @param request - ListZonesRequest
   * @returns ListZonesResponse
   */
  async listZones(request: $_model.ListZonesRequest): Promise<$_model.ListZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listZonesWithOptions(request, headers, runtime);
  }

  /**
   * Logs in to a HiMarket developer account by using a developer username and password, and returns the accessToken and expiresIn fields in the data object of a successful response.
   * 
   * @param request - LoginDeveloperRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LoginDeveloperResponse
   */
  async loginDeveloperWithOptions(request: $_model.LoginDeveloperRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.LoginDeveloperResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.password)) {
      body["password"] = request.password;
    }

    if (!$dara.isNull(request.username)) {
      body["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LoginDeveloper",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers/login`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.LoginDeveloperResponse>(await this.callApi(params, req, runtime), new $_model.LoginDeveloperResponse({}));
  }

  /**
   * Logs in to a HiMarket developer account by using a developer username and password, and returns the accessToken and expiresIn fields in the data object of a successful response.
   * 
   * @param request - LoginDeveloperRequest
   * @returns LoginDeveloperResponse
   */
  async loginDeveloper(request: $_model.LoginDeveloperRequest): Promise<$_model.LoginDeveloperResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.loginDeveloperWithOptions(request, headers, runtime);
  }

  /**
   * Logs out a developer from a HiMarket developer account. This operation does not require business request parameters. A successful response returns only the requestId, code, and message fields.
   * 
   * @param request - LogoutDeveloperRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LogoutDeveloperResponse
   */
  async logoutDeveloperWithOptions(request: $_model.LogoutDeveloperRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.LogoutDeveloperResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "LogoutDeveloper",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers/logout`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.LogoutDeveloperResponse>(await this.callApi(params, req, runtime), new $_model.LogoutDeveloperResponse({}));
  }

  /**
   * Logs out a developer from a HiMarket developer account. This operation does not require business request parameters. A successful response returns only the requestId, code, and message fields.
   * 
   * @param request - LogoutDeveloperRequest
   * @returns LogoutDeveloperResponse
   */
  async logoutDeveloper(request: $_model.LogoutDeveloperRequest): Promise<$_model.LogoutDeveloperResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.logoutDeveloperWithOptions(request, headers, runtime);
  }

  /**
   * Previews the available endpoints and invocation methods for models in a model source.
   * 
   * @param request - PreviewAiModelSourceModelEndpointsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewAiModelSourceModelEndpointsResponse
   */
  async previewAiModelSourceModelEndpointsWithOptions(request: $_model.PreviewAiModelSourceModelEndpointsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewAiModelSourceModelEndpointsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.address)) {
      body["address"] = request.address;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.modelCardIds)) {
      body["modelCardIds"] = request.modelCardIds;
    }

    if (!$dara.isNull(request.modelNames)) {
      body["modelNames"] = request.modelNames;
    }

    if (!$dara.isNull(request.modelSourceId)) {
      body["modelSourceId"] = request.modelSourceId;
    }

    if (!$dara.isNull(request.provider)) {
      body["provider"] = request.provider;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewAiModelSourceModelEndpoints",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models/preview-endpoints`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewAiModelSourceModelEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.PreviewAiModelSourceModelEndpointsResponse({}));
  }

  /**
   * Previews the available endpoints and invocation methods for models in a model source.
   * 
   * @param request - PreviewAiModelSourceModelEndpointsRequest
   * @returns PreviewAiModelSourceModelEndpointsResponse
   */
  async previewAiModelSourceModelEndpoints(request: $_model.PreviewAiModelSourceModelEndpointsRequest): Promise<$_model.PreviewAiModelSourceModelEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewAiModelSourceModelEndpointsWithOptions(request, headers, runtime);
  }

  /**
   * Simulates the impact of modifying a logical model.
   * 
   * @param request - PreviewLogicalModelUpdateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewLogicalModelUpdateResponse
   */
  async previewLogicalModelUpdateWithOptions(logicalModelId: string, request: $_model.PreviewLogicalModelUpdateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewLogicalModelUpdateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingMode)) {
      body["billingMode"] = request.billingMode;
    }

    if (!$dara.isNull(request.callStrategy)) {
      body["callStrategy"] = request.callStrategy;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.fallbackTargets)) {
      body["fallbackTargets"] = request.fallbackTargets;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.responseModel)) {
      body["responseModel"] = request.responseModel;
    }

    if (!$dara.isNull(request.routingPolicy)) {
      body["routingPolicy"] = request.routingPolicy;
    }

    if (!$dara.isNull(request.slots)) {
      body["slots"] = request.slots;
    }

    if (!$dara.isNull(request.targets)) {
      body["targets"] = request.targets;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewLogicalModelUpdate",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models/${$dara.URL.percentEncode(logicalModelId)}/preview`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewLogicalModelUpdateResponse>(await this.callApi(params, req, runtime), new $_model.PreviewLogicalModelUpdateResponse({}));
  }

  /**
   * Simulates the impact of modifying a logical model.
   * 
   * @param request - PreviewLogicalModelUpdateRequest
   * @returns PreviewLogicalModelUpdateResponse
   */
  async previewLogicalModelUpdate(logicalModelId: string, request: $_model.PreviewLogicalModelUpdateRequest): Promise<$_model.PreviewLogicalModelUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewLogicalModelUpdateWithOptions(logicalModelId, request, headers, runtime);
  }

  /**
   * Publishes a specified API product to a specified HiMarket portal. The path parameter specifies the API product ID, and the request body specifies the target portal ID. This operation returns the publication record ID for the publication. You can query the publication record by calling ListProductPublications and unpublish the product by calling UnpublishProduct at /himarket/v1/products/{productId}/publications/{publicationId}.
   * 
   * @param request - PublishProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishProductResponse
   */
  async publishProductWithOptions(productId: string, request: $_model.PublishProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PublishProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.portalId)) {
      body["portalId"] = request.portalId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/publications`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishProductResponse>(await this.callApi(params, req, runtime), new $_model.PublishProductResponse({}));
  }

  /**
   * Publishes a specified API product to a specified HiMarket portal. The path parameter specifies the API product ID, and the request body specifies the target portal ID. This operation returns the publication record ID for the publication. You can query the publication record by calling ListProductPublications and unpublish the product by calling UnpublishProduct at /himarket/v1/products/{productId}/publications/{publicationId}.
   * 
   * @param request - PublishProductRequest
   * @returns PublishProductResponse
   */
  async publishProduct(productId: string, request: $_model.PublishProductRequest): Promise<$_model.PublishProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.publishProductWithOptions(productId, request, headers, runtime);
  }

  /**
   * Queries the consumer authorization rules.
   * 
   * @param request - QueryConsumerAuthorizationRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryConsumerAuthorizationRulesResponse
   */
  async queryConsumerAuthorizationRulesWithOptions(request: $_model.QueryConsumerAuthorizationRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryConsumerAuthorizationRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiNameLike)) {
      query["apiNameLike"] = request.apiNameLike;
    }

    if (!$dara.isNull(request.consumerGroupId)) {
      query["consumerGroupId"] = request.consumerGroupId;
    }

    if (!$dara.isNull(request.consumerGroupNameLike)) {
      query["consumerGroupNameLike"] = request.consumerGroupNameLike;
    }

    if (!$dara.isNull(request.consumerId)) {
      query["consumerId"] = request.consumerId;
    }

    if (!$dara.isNull(request.consumerNameLike)) {
      query["consumerNameLike"] = request.consumerNameLike;
    }

    if (!$dara.isNull(request.environmentId)) {
      query["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.groupByApi)) {
      query["groupByApi"] = request.groupByApi;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.parentResourceId)) {
      query["parentResourceId"] = request.parentResourceId;
    }

    if (!$dara.isNull(request.principalType)) {
      query["principalType"] = request.principalType;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.resourceTypes)) {
      query["resourceTypes"] = request.resourceTypes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryConsumerAuthorizationRules",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/authorization-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryConsumerAuthorizationRulesResponse>(await this.callApi(params, req, runtime), new $_model.QueryConsumerAuthorizationRulesResponse({}));
  }

  /**
   * Queries the consumer authorization rules.
   * 
   * @param request - QueryConsumerAuthorizationRulesRequest
   * @returns QueryConsumerAuthorizationRulesResponse
   */
  async queryConsumerAuthorizationRules(request: $_model.QueryConsumerAuthorizationRulesRequest): Promise<$_model.QueryConsumerAuthorizationRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryConsumerAuthorizationRulesWithOptions(request, headers, runtime);
  }

  /**
   * Recharges a supplemental package for a consumer or consumer group under a gateway quota rule.
   * 
   * @remarks
   * Adds quota only to the currently valid credit binding. Direct recharge example: {"amount":"20","clientToken":"recharge-uuid-001"}. Example for binding and period restriction during query: {"amount":"20","clientToken":"recharge-uuid-002","rechargeContext":"opaque-window-context"}. Replace the example validation values with actual query values. If no validation value is provided and the period has expired or the binding has changed upon initial acceptance, the quota is added to the valid target at the time of acceptance. If a timeout occurs, retry with the original parameters and the original clientToken. A single accepted recharge increases the quota only once.
   * 
   * @param request - RechargeGatewayQuotaRuleSubjectPackageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RechargeGatewayQuotaRuleSubjectPackageResponse
   */
  async rechargeGatewayQuotaRuleSubjectPackageWithOptions(gatewayId: string, ruleId: string, subjectId: string, request: $_model.RechargeGatewayQuotaRuleSubjectPackageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RechargeGatewayQuotaRuleSubjectPackageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.amount)) {
      body["amount"] = request.amount;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.rechargeContext)) {
      body["rechargeContext"] = request.rechargeContext;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RechargeGatewayQuotaRuleSubjectPackage",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/subjects/${$dara.URL.percentEncode(subjectId)}/package-recharges`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RechargeGatewayQuotaRuleSubjectPackageResponse>(await this.callApi(params, req, runtime), new $_model.RechargeGatewayQuotaRuleSubjectPackageResponse({}));
  }

  /**
   * Recharges a supplemental package for a consumer or consumer group under a gateway quota rule.
   * 
   * @remarks
   * Adds quota only to the currently valid credit binding. Direct recharge example: {"amount":"20","clientToken":"recharge-uuid-001"}. Example for binding and period restriction during query: {"amount":"20","clientToken":"recharge-uuid-002","rechargeContext":"opaque-window-context"}. Replace the example validation values with actual query values. If no validation value is provided and the period has expired or the binding has changed upon initial acceptance, the quota is added to the valid target at the time of acceptance. If a timeout occurs, retry with the original parameters and the original clientToken. A single accepted recharge increases the quota only once.
   * 
   * @param request - RechargeGatewayQuotaRuleSubjectPackageRequest
   * @returns RechargeGatewayQuotaRuleSubjectPackageResponse
   */
  async rechargeGatewayQuotaRuleSubjectPackage(gatewayId: string, ruleId: string, subjectId: string, request: $_model.RechargeGatewayQuotaRuleSubjectPackageRequest): Promise<$_model.RechargeGatewayQuotaRuleSubjectPackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rechargeGatewayQuotaRuleSubjectPackageWithOptions(gatewayId, ruleId, subjectId, request, headers, runtime);
  }

  /**
   * Refreshes the OAuth code for the plugin hosted repository.
   * 
   * @param request - RefreshPluginOAuthCodeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshPluginOAuthCodeResponse
   */
  async refreshPluginOAuthCodeWithOptions(request: $_model.RefreshPluginOAuthCodeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshPluginOAuthCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.code)) {
      body["code"] = request.code;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshPluginOAuthCode",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-oauth-codes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RefreshPluginOAuthCodeResponse>(await this.callApi(params, req, runtime), new $_model.RefreshPluginOAuthCodeResponse({}));
  }

  /**
   * Refreshes the OAuth code for the plugin hosted repository.
   * 
   * @param request - RefreshPluginOAuthCodeRequest
   * @returns RefreshPluginOAuthCodeResponse
   */
  async refreshPluginOAuthCode(request: $_model.RefreshPluginOAuthCodeRequest): Promise<$_model.RefreshPluginOAuthCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshPluginOAuthCodeWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a consumer authorization rule.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveConsumerAuthorizationRuleResponse
   */
  async removeConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveConsumerAuthorizationRuleResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/authorization-rules/${$dara.URL.percentEncode(consumerAuthorizationRuleId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.RemoveConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Deletes a consumer authorization rule.
   * @returns RemoveConsumerAuthorizationRuleResponse
   */
  async removeConsumerAuthorizationRule(consumerAuthorizationRuleId: string): Promise<$_model.RemoveConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeConsumerAuthorizationRuleWithOptions(consumerAuthorizationRuleId, headers, runtime);
  }

  /**
   * Resets a quota throttling rule on a gateway.
   * 
   * @remarks
   * This operation resets a quota throttling rule on a gateway. Note that this operation takes effect only on AI gateways of a version later than 2.1.21. The reset clears the historical usage of the consumption subjects associated with the rule.
   * > 
   * > Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview that contains a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - If no conflicts exist: Set dryRun=false and overwrite=false.
   * > - - If conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - ResetGatewayQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetGatewayQuotaRuleResponse
   */
  async resetGatewayQuotaRuleWithOptions(gatewayId: string, ruleId: string, request: $_model.ResetGatewayQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetGatewayQuotaRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.conflictHash)) {
      body["conflictHash"] = request.conflictHash;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.overwrite)) {
      body["overwrite"] = request.overwrite;
    }

    if (!$dara.isNull(request.periodMultiplier)) {
      body["periodMultiplier"] = request.periodMultiplier;
    }

    if (!$dara.isNull(request.periodType)) {
      body["periodType"] = request.periodType;
    }

    if (!$dara.isNull(request.quotaLimit)) {
      body["quotaLimit"] = request.quotaLimit;
    }

    if (!$dara.isNull(request.timezone)) {
      body["timezone"] = request.timezone;
    }

    if (!$dara.isNull(request.windowAlignment)) {
      body["windowAlignment"] = request.windowAlignment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetGatewayQuotaRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/reset`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetGatewayQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.ResetGatewayQuotaRuleResponse({}));
  }

  /**
   * Resets a quota throttling rule on a gateway.
   * 
   * @remarks
   * This operation resets a quota throttling rule on a gateway. Note that this operation takes effect only on AI gateways of a version later than 2.1.21. The reset clears the historical usage of the consumption subjects associated with the rule.
   * > 
   * > Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview that contains a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - If no conflicts exist: Set dryRun=false and overwrite=false.
   * > - - If conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - ResetGatewayQuotaRuleRequest
   * @returns ResetGatewayQuotaRuleResponse
   */
  async resetGatewayQuotaRule(gatewayId: string, ruleId: string, request: $_model.ResetGatewayQuotaRuleRequest): Promise<$_model.ResetGatewayQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetGatewayQuotaRuleWithOptions(gatewayId, ruleId, request, headers, runtime);
  }

  /**
   * Restarts a gateway.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartGatewayResponse
   */
  async restartGatewayWithOptions(gatewayId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RestartGatewayResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartGateway",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/restart`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartGatewayResponse>(await this.callApi(params, req, runtime), new $_model.RestartGatewayResponse({}));
  }

  /**
   * Restarts a gateway.
   * @returns RestartGatewayResponse
   */
  async restartGateway(gatewayId: string): Promise<$_model.RestartGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.restartGatewayWithOptions(gatewayId, headers, runtime);
  }

  /**
   * Retries the delivery of logical model configurations.
   * 
   * @param request - RetryLogicalModelDeploymentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryLogicalModelDeploymentResponse
   */
  async retryLogicalModelDeploymentWithOptions(operationId: string, request: $_model.RetryLogicalModelDeploymentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryLogicalModelDeploymentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      query["expectedRevision"] = request.expectedRevision;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryLogicalModelDeployment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-model-deployments/${$dara.URL.percentEncode(operationId)}/retry`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryLogicalModelDeploymentResponse>(await this.callApi(params, req, runtime), new $_model.RetryLogicalModelDeploymentResponse({}));
  }

  /**
   * Retries the delivery of logical model configurations.
   * 
   * @param request - RetryLogicalModelDeploymentRequest
   * @returns RetryLogicalModelDeploymentResponse
   */
  async retryLogicalModelDeployment(operationId: string, request: $_model.RetryLogicalModelDeploymentRequest): Promise<$_model.RetryLogicalModelDeploymentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryLogicalModelDeploymentWithOptions(operationId, request, headers, runtime);
  }

  /**
   * Queries the currently active credentials for an AI service.
   * 
   * @remarks
   * Queries the currently active credentials for an AI service.
   * 
   * @param request - RevealServiceCredentialRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevealServiceCredentialResponse
   */
  async revealServiceCredentialWithOptions(serviceId: string, request: $_model.RevealServiceCredentialRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevealServiceCredentialResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RevealServiceCredential",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}/reveal-credential`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevealServiceCredentialResponse>(await this.callApi(params, req, runtime), new $_model.RevealServiceCredentialResponse({}));
  }

  /**
   * Queries the currently active credentials for an AI service.
   * 
   * @remarks
   * Queries the currently active credentials for an AI service.
   * 
   * @param request - RevealServiceCredentialRequest
   * @returns RevealServiceCredentialResponse
   */
  async revealServiceCredential(serviceId: string, request: $_model.RevealServiceCredentialRequest): Promise<$_model.RevealServiceCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revealServiceCredentialWithOptions(serviceId, request, headers, runtime);
  }

  /**
   * Revokes model card permissions for a consumer.
   * 
   * @param request - RevokeConsumerModelCardGrantsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeConsumerModelCardGrantsResponse
   */
  async revokeConsumerModelCardGrantsWithOptions(httpApiId: string, request: $_model.RevokeConsumerModelCardGrantsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeConsumerModelCardGrantsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelCardIds)) {
      body["modelCardIds"] = request.modelCardIds;
    }

    if (!$dara.isNull(request.modelGroupIds)) {
      body["modelGroupIds"] = request.modelGroupIds;
    }

    if (!$dara.isNull(request.principalId)) {
      body["principalId"] = request.principalId;
    }

    if (!$dara.isNull(request.principalType)) {
      body["principalType"] = request.principalType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeConsumerModelCardGrants",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}/model-card-grants/revoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeConsumerModelCardGrantsResponse>(await this.callApi(params, req, runtime), new $_model.RevokeConsumerModelCardGrantsResponse({}));
  }

  /**
   * Revokes model card permissions for a consumer.
   * 
   * @param request - RevokeConsumerModelCardGrantsRequest
   * @returns RevokeConsumerModelCardGrantsResponse
   */
  async revokeConsumerModelCardGrants(httpApiId: string, request: $_model.RevokeConsumerModelCardGrantsRequest): Promise<$_model.RevokeConsumerModelCardGrantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revokeConsumerModelCardGrantsWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Runs a pipeline in a plug-in workspace.
   * 
   * @param request - RunPluginPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunPluginPipelineResponse
   */
  async runPluginPipelineWithOptions(workspaceId: string, request: $_model.RunPluginPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RunPluginPipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RunPluginPipeline",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-workspaces/${$dara.URL.percentEncode(workspaceId)}/pipeline-run`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunPluginPipelineResponse>(await this.callApi(params, req, runtime), new $_model.RunPluginPipelineResponse({}));
  }

  /**
   * Runs a pipeline in a plug-in workspace.
   * 
   * @param request - RunPluginPipelineRequest
   * @returns RunPluginPipelineResponse
   */
  async runPluginPipeline(workspaceId: string, request: $_model.RunPluginPipelineRequest): Promise<$_model.RunPluginPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.runPluginPipelineWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Subscribes to an API product for a specified HiMarket consumer. The path parameter specifies the consumer ID, and the request body specifies the ID of the API product to subscribe to. The response includes the subscription ID, API product ID and name, API product type, consumer ID and name, and subscription status of the subscription record.
   * 
   * @param request - SubscribeProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubscribeProductResponse
   */
  async subscribeProductWithOptions(consumerId: string, request: $_model.SubscribeProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubscribeProductResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productId)) {
      body["productId"] = request.productId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubscribeProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/consumers/${$dara.URL.percentEncode(consumerId)}/subscriptions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubscribeProductResponse>(await this.callApi(params, req, runtime), new $_model.SubscribeProductResponse({}));
  }

  /**
   * Subscribes to an API product for a specified HiMarket consumer. The path parameter specifies the consumer ID, and the request body specifies the ID of the API product to subscribe to. The response includes the subscription ID, API product ID and name, API product type, consumer ID and name, and subscription status of the subscription record.
   * 
   * @param request - SubscribeProductRequest
   * @returns SubscribeProductResponse
   */
  async subscribeProduct(consumerId: string, request: $_model.SubscribeProductRequest): Promise<$_model.SubscribeProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.subscribeProductWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Syncs MCP servers from an external Nacos registry to a gateway.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, complete the following preparations:
   * 1. Create a Nacos instance in Microservices Engine (MSE) and register an MCP server in the instance.
   * 2. Call CreateSource to register a service source for the target gateway. Set the type parameter to MSE_NACOS and point it to the Nacos instance.
   * 3. Call ListGateways to obtain the system default domain name ID (subDomainInfos[].domainId) of the gateway for the domainIds parameter.
   * After you complete the preceding steps, pass the gatewayId, domainIds, and namespace parameters to call this operation. This syncs the MCP servers in the specified namespace to the gateway.
   * 
   * @param request - SyncMCPServersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncMCPServersResponse
   */
  async syncMCPServersWithOptions(request: $_model.SyncMCPServersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncMCPServersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.nacosMcpServers)) {
      body["nacosMcpServers"] = request.nacosMcpServers;
    }

    if (!$dara.isNull(request.namespace)) {
      body["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncMCPServers",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/sync-mcp-server`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncMCPServersResponse>(await this.callApi(params, req, runtime), new $_model.SyncMCPServersResponse({}));
  }

  /**
   * Syncs MCP servers from an external Nacos registry to a gateway.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, complete the following preparations:
   * 1. Create a Nacos instance in Microservices Engine (MSE) and register an MCP server in the instance.
   * 2. Call CreateSource to register a service source for the target gateway. Set the type parameter to MSE_NACOS and point it to the Nacos instance.
   * 3. Call ListGateways to obtain the system default domain name ID (subDomainInfos[].domainId) of the gateway for the domainIds parameter.
   * After you complete the preceding steps, pass the gatewayId, domainIds, and namespace parameters to call this operation. This syncs the MCP servers in the specified namespace to the gateway.
   * 
   * @param request - SyncMCPServersRequest
   * @returns SyncMCPServersResponse
   */
  async syncMCPServers(request: $_model.SyncMCPServersRequest): Promise<$_model.SyncMCPServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncMCPServersWithOptions(request, headers, runtime);
  }

  /**
   * Adds tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      body["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      body["tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/tags`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Adds tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.tagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Cancels the publication of an MCP server.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnDeployMcpServerResponse
   */
  async unDeployMcpServerWithOptions(mcpServerId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UnDeployMcpServerResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "UnDeployMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}/undeploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnDeployMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.UnDeployMcpServerResponse({}));
  }

  /**
   * Cancels the publication of an MCP server.
   * @returns UnDeployMcpServerResponse
   */
  async unDeployMcpServer(mcpServerId: string): Promise<$_model.UnDeployMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.unDeployMcpServerWithOptions(mcpServerId, headers, runtime);
  }

  /**
   * Cancels the deployment of an HTTP API.
   * 
   * @param request - UndeployHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UndeployHttpApiResponse
   */
  async undeployHttpApiWithOptions(httpApiId: string, request: $_model.UndeployHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UndeployHttpApiResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.operationId)) {
      body["operationId"] = request.operationId;
    }

    if (!$dara.isNull(request.routeId)) {
      body["routeId"] = request.routeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UndeployHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/undeploy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UndeployHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.UndeployHttpApiResponse({}));
  }

  /**
   * Cancels the deployment of an HTTP API.
   * 
   * @param request - UndeployHttpApiRequest
   * @returns UndeployHttpApiResponse
   */
  async undeployHttpApi(httpApiId: string, request: $_model.UndeployHttpApiRequest): Promise<$_model.UndeployHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.undeployHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Uninstalls a plugin.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallPluginResponse
   */
  async uninstallPluginWithOptions(pluginId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallPluginResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallPlugin",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugins/${$dara.URL.percentEncode(pluginId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallPluginResponse>(await this.callApi(params, req, runtime), new $_model.UninstallPluginResponse({}));
  }

  /**
   * Uninstalls a plugin.
   * @returns UninstallPluginResponse
   */
  async uninstallPlugin(pluginId: string): Promise<$_model.UninstallPluginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uninstallPluginWithOptions(pluginId, headers, runtime);
  }

  /**
   * Unpublishes a publication record of an API product based on the API product ID and publication record ID. Both identifiers are parameters in the /himarket/v1/products/{productId}/publications/{publicationId} path. The publication record is generated by PublishProduct and can be queried by ListProductPublications. This operation only affects the publication record and does not delete the API product itself. To delete a product, use DeleteProduct. The response returns only the requestId, code, and message.
   * 
   * @param request - UnpublishProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnpublishProductResponse
   */
  async unpublishProductWithOptions(productId: string, publicationId: string, request: $_model.UnpublishProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UnpublishProductResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "UnpublishProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}/publications/${$dara.URL.percentEncode(publicationId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnpublishProductResponse>(await this.callApi(params, req, runtime), new $_model.UnpublishProductResponse({}));
  }

  /**
   * Unpublishes a publication record of an API product based on the API product ID and publication record ID. Both identifiers are parameters in the /himarket/v1/products/{productId}/publications/{publicationId} path. The publication record is generated by PublishProduct and can be queried by ListProductPublications. This operation only affects the publication record and does not delete the API product itself. To delete a product, use DeleteProduct. The response returns only the requestId, code, and message.
   * 
   * @param request - UnpublishProductRequest
   * @returns UnpublishProductResponse
   */
  async unpublishProduct(productId: string, publicationId: string, request: $_model.UnpublishProductRequest): Promise<$_model.UnpublishProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.unpublishProductWithOptions(productId, publicationId, request, headers, runtime);
  }

  /**
   * Removes resource tags.
   * 
   * @param tmpReq - UntagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(tmpReq: $_model.UntagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.UntagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "ResourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tagKey)) {
      request.tagKeyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagKey, "TagKey", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["ResourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKeyShrink)) {
      query["TagKey"] = request.tagKeyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/tags`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes resource tags.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.untagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Updates an AI model card.
   * 
   * @remarks
   * This operation completely replaces the model card configuration. Before updating, call GetAiModelCard to retain the meta, features, and availablePaths that are still in use. Omitting meta clears the original multimodal unit prices and custom rules. When using meta.usageWeights, set the three token unit prices in credit to 0.
   * 
   * @param request - UpdateAiModelCardRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAiModelCardResponse
   */
  async updateAiModelCardWithOptions(modelCardId: string, request: $_model.UpdateAiModelCardRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAiModelCardResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.availablePaths)) {
      body["availablePaths"] = request.availablePaths;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.features)) {
      body["features"] = request.features;
    }

    if (!$dara.isNull(request.meta)) {
      body["meta"] = request.meta;
    }

    if (!$dara.isNull(request.modelName)) {
      body["modelName"] = request.modelName;
    }

    if (!$dara.isNull(request.modelProvider)) {
      body["modelProvider"] = request.modelProvider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAiModelCard",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-cards/${$dara.URL.percentEncode(modelCardId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAiModelCardResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAiModelCardResponse({}));
  }

  /**
   * Updates an AI model card.
   * 
   * @remarks
   * This operation completely replaces the model card configuration. Before updating, call GetAiModelCard to retain the meta, features, and availablePaths that are still in use. Omitting meta clears the original multimodal unit prices and custom rules. When using meta.usageWeights, set the three token unit prices in credit to 0.
   * 
   * @param request - UpdateAiModelCardRequest
   * @returns UpdateAiModelCardResponse
   */
  async updateAiModelCard(modelCardId: string, request: $_model.UpdateAiModelCardRequest): Promise<$_model.UpdateAiModelCardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAiModelCardWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Updates an AI model provider.
   * 
   * @param request - UpdateAiModelProviderRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAiModelProviderResponse
   */
  async updateAiModelProviderWithOptions(modelProviderId: string, request: $_model.UpdateAiModelProviderRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAiModelProviderResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultServiceId)) {
      body["defaultServiceId"] = request.defaultServiceId;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.serviceIds)) {
      body["serviceIds"] = request.serviceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAiModelProvider",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-providers/${$dara.URL.percentEncode(modelProviderId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAiModelProviderResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAiModelProviderResponse({}));
  }

  /**
   * Updates an AI model provider.
   * 
   * @param request - UpdateAiModelProviderRequest
   * @returns UpdateAiModelProviderResponse
   */
  async updateAiModelProvider(modelProviderId: string, request: $_model.UpdateAiModelProviderRequest): Promise<$_model.UpdateAiModelProviderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAiModelProviderWithOptions(modelProviderId, request, headers, runtime);
  }

  /**
   * Updates a standalone AI model source.
   * 
   * @param request - UpdateAiModelSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAiModelSourceResponse
   */
  async updateAiModelSourceWithOptions(modelSourceId: string, request: $_model.UpdateAiModelSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAiModelSourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAiModelSource",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-sources/${$dara.URL.percentEncode(modelSourceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAiModelSourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAiModelSourceResponse({}));
  }

  /**
   * Updates a standalone AI model source.
   * 
   * @param request - UpdateAiModelSourceRequest
   * @returns UpdateAiModelSourceResponse
   */
  async updateAiModelSource(modelSourceId: string, request: $_model.UpdateAiModelSourceRequest): Promise<$_model.UpdateAiModelSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAiModelSourceWithOptions(modelSourceId, request, headers, runtime);
  }

  /**
   * Updates an AI model in a source.
   * 
   * @remarks
   * Use the version returned by GetAiModelSourceModel as expectedVersion. If meta is omitted, the original value is retained. If meta is submitted, it is replaced entirely. When adjusting prices, retain other metadata and custom rules, and confirm the synchronization status through pricingStatus.
   * 
   * @param request - UpdateAiModelSourceModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAiModelSourceModelResponse
   */
  async updateAiModelSourceModelWithOptions(modelCardId: string, request: $_model.UpdateAiModelSourceModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAiModelSourceModelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.availablePaths)) {
      body["availablePaths"] = request.availablePaths;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.endpointSchemaVersion)) {
      body["endpointSchemaVersion"] = request.endpointSchemaVersion;
    }

    if (!$dara.isNull(request.expectedEndpointBasis)) {
      body["expectedEndpointBasis"] = request.expectedEndpointBasis;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.features)) {
      body["features"] = request.features;
    }

    if (!$dara.isNull(request.meta)) {
      body["meta"] = request.meta;
    }

    if (!$dara.isNull(request.modelName)) {
      body["modelName"] = request.modelName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAiModelSourceModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/ai-model-source-models/${$dara.URL.percentEncode(modelCardId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAiModelSourceModelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAiModelSourceModelResponse({}));
  }

  /**
   * Updates an AI model in a source.
   * 
   * @remarks
   * Use the version returned by GetAiModelSourceModel as expectedVersion. If meta is omitted, the original value is retained. If meta is submitted, it is replaced entirely. When adjusting prices, retain other metadata and custom rules, and confirm the synchronization status through pricingStatus.
   * 
   * @param request - UpdateAiModelSourceModelRequest
   * @returns UpdateAiModelSourceModelResponse
   */
  async updateAiModelSourceModel(modelCardId: string, request: $_model.UpdateAiModelSourceModelRequest): Promise<$_model.UpdateAiModelSourceModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAiModelSourceModelWithOptions(modelCardId, request, headers, runtime);
  }

  /**
   * Updates and mounts a policy.
   * 
   * @remarks
   * Updates the name, description, and configuration of a specified policy, and mounts the policy to specified resources.
   * 
   * @param request - UpdateAndAttachPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAndAttachPolicyResponse
   */
  async updateAndAttachPolicyWithOptions(policyId: string, request: $_model.UpdateAndAttachPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAndAttachPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceIds)) {
      body["attachResourceIds"] = request.attachResourceIds;
    }

    if (!$dara.isNull(request.attachResourceType)) {
      body["attachResourceType"] = request.attachResourceType;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAndAttachPolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/policies/${$dara.URL.percentEncode(policyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAndAttachPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAndAttachPolicyResponse({}));
  }

  /**
   * Updates and mounts a policy.
   * 
   * @remarks
   * Updates the name, description, and configuration of a specified policy, and mounts the policy to specified resources.
   * 
   * @param request - UpdateAndAttachPolicyRequest
   * @returns UpdateAndAttachPolicyResponse
   */
  async updateAndAttachPolicy(policyId: string, request: $_model.UpdateAndAttachPolicyRequest): Promise<$_model.UpdateAndAttachPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAndAttachPolicyWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Updates an authorization rule.
   * 
   * @param request - UpdateAuthorizationRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAuthorizationRuleResponse
   */
  async updateAuthorizationRuleWithOptions(consumerAuthorizationRuleId: string, request: $_model.UpdateAuthorizationRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAuthorizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resources)) {
      body["resources"] = request.resources;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/authorization-rules/${$dara.URL.percentEncode(consumerAuthorizationRuleId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAuthorizationRuleResponse({}));
  }

  /**
   * Updates an authorization rule.
   * 
   * @param request - UpdateAuthorizationRuleRequest
   * @returns UpdateAuthorizationRuleResponse
   */
  async updateAuthorizationRule(consumerAuthorizationRuleId: string, request: $_model.UpdateAuthorizationRuleRequest): Promise<$_model.UpdateAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAuthorizationRuleWithOptions(consumerAuthorizationRuleId, request, headers, runtime);
  }

  /**
   * Adds or removes API products in batches under a specified product category. The path parameter specifies the category ID, the action in the request body specifies the operation direction, and productIds specifies the list of API product IDs to process. The response returns only the requestId, code, and message, without item-level processing results.
   * 
   * @param request - UpdateCategoryProductsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCategoryProductsResponse
   */
  async updateCategoryProductsWithOptions(categoryId: string, request: $_model.UpdateCategoryProductsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCategoryProductsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.productIds)) {
      body["productIds"] = request.productIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCategoryProducts",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories/${$dara.URL.percentEncode(categoryId)}/products`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCategoryProductsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCategoryProductsResponse({}));
  }

  /**
   * Adds or removes API products in batches under a specified product category. The path parameter specifies the category ID, the action in the request body specifies the operation direction, and productIds specifies the list of API product IDs to process. The response returns only the requestId, code, and message, without item-level processing results.
   * 
   * @param request - UpdateCategoryProductsRequest
   * @returns UpdateCategoryProductsResponse
   */
  async updateCategoryProducts(categoryId: string, request: $_model.UpdateCategoryProductsRequest): Promise<$_model.UpdateCategoryProductsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCategoryProductsWithOptions(categoryId, request, headers, runtime);
  }

  /**
   * Updates a consumer.
   * 
   * @param request - UpdateConsumerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConsumerResponse
   */
  async updateConsumerWithOptions(consumerId: string, request: $_model.UpdateConsumerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConsumerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.akSkIdentityConfigs)) {
      body["akSkIdentityConfigs"] = request.akSkIdentityConfigs;
    }

    if (!$dara.isNull(request.apikeyIdentityConfig)) {
      body["apikeyIdentityConfig"] = request.apikeyIdentityConfig;
    }

    if (!$dara.isNull(request.clearExpireAt)) {
      body["clearExpireAt"] = request.clearExpireAt;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.enableAfterRenewal)) {
      body["enableAfterRenewal"] = request.enableAfterRenewal;
    }

    if (!$dara.isNull(request.expireAt)) {
      body["expireAt"] = request.expireAt;
    }

    if (!$dara.isNull(request.extInfo)) {
      body["extInfo"] = request.extInfo;
    }

    if (!$dara.isNull(request.jwtIdentityConfig)) {
      body["jwtIdentityConfig"] = request.jwtIdentityConfig;
    }

    if (!$dara.isNull(request.renew)) {
      body["renew"] = request.renew;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConsumer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConsumerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConsumerResponse({}));
  }

  /**
   * Updates a consumer.
   * 
   * @param request - UpdateConsumerRequest
   * @returns UpdateConsumerResponse
   */
  async updateConsumer(consumerId: string, request: $_model.UpdateConsumerRequest): Promise<$_model.UpdateConsumerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConsumerWithOptions(consumerId, request, headers, runtime);
  }

  /**
   * Updates a consumer authorization rule.
   * 
   * @remarks
   * This API operation has been replaced by UpdateAuthorizationRule. The new API path is /v1/authorization-rules/{consumerAuthorizationRuleId}. When you call the new API operation, you only need to provide consumerAuthorizationRuleId in the path and the resources array in the request body. The consumerId parameter is no longer required.
   * 
   * @deprecated OpenAPI UpdateConsumerAuthorizationRule is deprecated
   * 
   * @param request - UpdateConsumerAuthorizationRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConsumerAuthorizationRuleResponse
   */
  async updateConsumerAuthorizationRuleWithOptions(consumerId: string, consumerAuthorizationRuleId: string, request: $_model.UpdateConsumerAuthorizationRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConsumerAuthorizationRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authorizationResourceInfos)) {
      body["authorizationResourceInfos"] = request.authorizationResourceInfos;
    }

    if (!$dara.isNull(request.expireMode)) {
      body["expireMode"] = request.expireMode;
    }

    if (!$dara.isNull(request.expireTimestamp)) {
      body["expireTimestamp"] = request.expireTimestamp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConsumerAuthorizationRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumers/${$dara.URL.percentEncode(consumerId)}/authorization-rules/${$dara.URL.percentEncode(consumerAuthorizationRuleId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConsumerAuthorizationRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConsumerAuthorizationRuleResponse({}));
  }

  /**
   * Updates a consumer authorization rule.
   * 
   * @remarks
   * This API operation has been replaced by UpdateAuthorizationRule. The new API path is /v1/authorization-rules/{consumerAuthorizationRuleId}. When you call the new API operation, you only need to provide consumerAuthorizationRuleId in the path and the resources array in the request body. The consumerId parameter is no longer required.
   * 
   * @deprecated OpenAPI UpdateConsumerAuthorizationRule is deprecated
   * 
   * @param request - UpdateConsumerAuthorizationRuleRequest
   * @returns UpdateConsumerAuthorizationRuleResponse
   */
  // Deprecated
  async updateConsumerAuthorizationRule(consumerId: string, consumerAuthorizationRuleId: string, request: $_model.UpdateConsumerAuthorizationRuleRequest): Promise<$_model.UpdateConsumerAuthorizationRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConsumerAuthorizationRuleWithOptions(consumerId, consumerAuthorizationRuleId, request, headers, runtime);
  }

  /**
   * Updates a consumer group.
   * 
   * @param request - UpdateConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConsumerGroupResponse
   */
  async updateConsumerGroupWithOptions(consumerGroupId: string, request: $_model.UpdateConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConsumerGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConsumerGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/consumer-groups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConsumerGroupResponse({}));
  }

  /**
   * Updates a consumer group.
   * 
   * @param request - UpdateConsumerGroupRequest
   * @returns UpdateConsumerGroupResponse
   */
  async updateConsumerGroup(consumerGroupId: string, request: $_model.UpdateConsumerGroupRequest): Promise<$_model.UpdateConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConsumerGroupWithOptions(consumerGroupId, request, headers, runtime);
  }

  /**
   * Updates the status of a HiMarket developer by developer ID. The request body specifies the target status and portal ID. A successful response returns only the requestId, code, and message, and does not return the updated developer information.
   * 
   * @param request - UpdateDeveloperStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeveloperStatusResponse
   */
  async updateDeveloperStatusWithOptions(developerId: string, request: $_model.UpdateDeveloperStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeveloperStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.portalId)) {
      body["portalId"] = request.portalId;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeveloperStatus",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/developers/${$dara.URL.percentEncode(developerId)}/status`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeveloperStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeveloperStatusResponse({}));
  }

  /**
   * Updates the status of a HiMarket developer by developer ID. The request body specifies the target status and portal ID. A successful response returns only the requestId, code, and message, and does not return the updated developer information.
   * 
   * @param request - UpdateDeveloperStatusRequest
   * @returns UpdateDeveloperStatusResponse
   */
  async updateDeveloperStatus(developerId: string, request: $_model.UpdateDeveloperStatusRequest): Promise<$_model.UpdateDeveloperStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDeveloperStatusWithOptions(developerId, request, headers, runtime);
  }

  /**
   * Updates a domain name.
   * 
   * @remarks
   * Only sources of the **container service** type are allowed to update the listener Ingress configurations.
   * 
   * @param request - UpdateDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDomainResponse
   */
  async updateDomainWithOptions(domainId: string, request: $_model.UpdateDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDomainResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.caCertIdentifier)) {
      body["caCertIdentifier"] = request.caCertIdentifier;
    }

    if (!$dara.isNull(request.certIdentifier)) {
      body["certIdentifier"] = request.certIdentifier;
    }

    if (!$dara.isNull(request.clientCACert)) {
      body["clientCACert"] = request.clientCACert;
    }

    if (!$dara.isNull(request.domainScope)) {
      body["domainScope"] = request.domainScope;
    }

    if (!$dara.isNull(request.forceHttps)) {
      body["forceHttps"] = request.forceHttps;
    }

    if (!$dara.isNull(request.http2Option)) {
      body["http2Option"] = request.http2Option;
    }

    if (!$dara.isNull(request.mTLSEnabled)) {
      body["mTLSEnabled"] = request.mTLSEnabled;
    }

    if (!$dara.isNull(request.protocol)) {
      body["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.tlsCipherSuitesConfig)) {
      body["tlsCipherSuitesConfig"] = request.tlsCipherSuitesConfig;
    }

    if (!$dara.isNull(request.tlsMax)) {
      body["tlsMax"] = request.tlsMax;
    }

    if (!$dara.isNull(request.tlsMin)) {
      body["tlsMin"] = request.tlsMin;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDomain",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/domains/${$dara.URL.percentEncode(domainId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDomainResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDomainResponse({}));
  }

  /**
   * Updates a domain name.
   * 
   * @remarks
   * Only sources of the **container service** type are allowed to update the listener Ingress configurations.
   * 
   * @param request - UpdateDomainRequest
   * @returns UpdateDomainResponse
   */
  async updateDomain(domainId: string, request: $_model.UpdateDomainRequest): Promise<$_model.UpdateDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDomainWithOptions(domainId, request, headers, runtime);
  }

  /**
   * Updates an environment.
   * 
   * @deprecated OpenAPI UpdateEnvironment is deprecated
   * 
   * @param request - UpdateEnvironmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEnvironmentResponse
   */
  async updateEnvironmentWithOptions(environmentId: string, request: $_model.UpdateEnvironmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEnvironmentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alias)) {
      body["alias"] = request.alias;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEnvironment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/environments/${$dara.URL.percentEncode(environmentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEnvironmentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEnvironmentResponse({}));
  }

  /**
   * Updates an environment.
   * 
   * @deprecated OpenAPI UpdateEnvironment is deprecated
   * 
   * @param request - UpdateEnvironmentRequest
   * @returns UpdateEnvironmentResponse
   */
  // Deprecated
  async updateEnvironment(environmentId: string, request: $_model.UpdateEnvironmentRequest): Promise<$_model.UpdateEnvironmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEnvironmentWithOptions(environmentId, request, headers, runtime);
  }

  /**
   * Updates the elastic policy of a gateway.
   * 
   * @param request - UpdateGatewayElasticPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayElasticPolicyResponse
   */
  async updateGatewayElasticPolicyWithOptions(gatewayId: string, request: $_model.UpdateGatewayElasticPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayElasticPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.elasticPolicy)) {
      body["elasticPolicy"] = request.elasticPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayElasticPolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/elastic-policy`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayElasticPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayElasticPolicyResponse({}));
  }

  /**
   * Updates the elastic policy of a gateway.
   * 
   * @param request - UpdateGatewayElasticPolicyRequest
   * @returns UpdateGatewayElasticPolicyResponse
   */
  async updateGatewayElasticPolicy(gatewayId: string, request: $_model.UpdateGatewayElasticPolicyRequest): Promise<$_model.UpdateGatewayElasticPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayElasticPolicyWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Updates the feature parameters of a gateway.
   * 
   * @remarks
   * Updates the feature parameters of a specified gateway. You can specify the feature parameter to modify by its name and set its value.
   * 
   * @param request - UpdateGatewayFeatureRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayFeatureResponse
   */
  async updateGatewayFeatureWithOptions(gatewayId: string, name: string, request: $_model.UpdateGatewayFeatureRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayFeatureResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.value)) {
      body["value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayFeature",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/gateway-features/${$dara.URL.percentEncode(name)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayFeatureResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayFeatureResponse({}));
  }

  /**
   * Updates the feature parameters of a gateway.
   * 
   * @remarks
   * Updates the feature parameters of a specified gateway. You can specify the feature parameter to modify by its name and set its value.
   * 
   * @param request - UpdateGatewayFeatureRequest
   * @returns UpdateGatewayFeatureResponse
   */
  async updateGatewayFeature(gatewayId: string, name: string, request: $_model.UpdateGatewayFeatureRequest): Promise<$_model.UpdateGatewayFeatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayFeatureWithOptions(gatewayId, name, request, headers, runtime);
  }

  /**
   * Updates a gateway load balancer.
   * 
   * @param request - UpdateGatewayLoadBalancerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayLoadBalancerResponse
   */
  async updateGatewayLoadBalancerWithOptions(gatewayId: string, request: $_model.UpdateGatewayLoadBalancerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayLoadBalancerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.loadBalancerDTO)) {
      body["loadBalancerDTO"] = request.loadBalancerDTO;
    }

    if (!$dara.isNull(request.option)) {
      body["option"] = request.option;
    }

    if (!$dara.isNull(request.ports)) {
      body["ports"] = request.ports;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayLoadBalancer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/update-load-balancer`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayLoadBalancerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayLoadBalancerResponse({}));
  }

  /**
   * Updates a gateway load balancer.
   * 
   * @param request - UpdateGatewayLoadBalancerRequest
   * @returns UpdateGatewayLoadBalancerResponse
   */
  async updateGatewayLoadBalancer(gatewayId: string, request: $_model.UpdateGatewayLoadBalancerRequest): Promise<$_model.UpdateGatewayLoadBalancerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayLoadBalancerWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Updates the O&M window of a gateway.
   * 
   * @remarks
   * Updates the O&M time window of a gateway. This feature is supported only by specific gateway types. If the current gateway does not support modifying the O&M time window, the API returns 409 Conflict.GatewayNotSupportAutoMaintenance.
   * 
   * @param request - UpdateGatewayMaintenancePeriodRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayMaintenancePeriodResponse
   */
  async updateGatewayMaintenancePeriodWithOptions(gatewayId: string, request: $_model.UpdateGatewayMaintenancePeriodRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayMaintenancePeriodResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maintenancePeriod)) {
      body["maintenancePeriod"] = request.maintenancePeriod;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayMaintenancePeriod",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/maintenance-period`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayMaintenancePeriodResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayMaintenancePeriodResponse({}));
  }

  /**
   * Updates the O&M window of a gateway.
   * 
   * @remarks
   * Updates the O&M time window of a gateway. This feature is supported only by specific gateway types. If the current gateway does not support modifying the O&M time window, the API returns 409 Conflict.GatewayNotSupportAutoMaintenance.
   * 
   * @param request - UpdateGatewayMaintenancePeriodRequest
   * @returns UpdateGatewayMaintenancePeriodResponse
   */
  async updateGatewayMaintenancePeriod(gatewayId: string, request: $_model.UpdateGatewayMaintenancePeriodRequest): Promise<$_model.UpdateGatewayMaintenancePeriodResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayMaintenancePeriodWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Modifies the name of a gateway.
   * 
   * @deprecated OpenAPI UpdateGatewayName is deprecated
   * 
   * @param request - UpdateGatewayNameRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayNameResponse
   */
  async updateGatewayNameWithOptions(gatewayId: string, request: $_model.UpdateGatewayNameRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayNameResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayName",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/name`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayNameResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayNameResponse({}));
  }

  /**
   * Modifies the name of a gateway.
   * 
   * @deprecated OpenAPI UpdateGatewayName is deprecated
   * 
   * @param request - UpdateGatewayNameRequest
   * @returns UpdateGatewayNameResponse
   */
  // Deprecated
  async updateGatewayName(gatewayId: string, request: $_model.UpdateGatewayNameRequest): Promise<$_model.UpdateGatewayNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayNameWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Updates a quota throttling rule on a gateway.
   * 
   * @remarks
   * This operation updates a quota rule on a gateway. Note that this operation takes effect only on AI gateways of versions later than 2.1.21. The update retains the historical usage of the consumers associated with the rule.
   * > Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview containing a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - No conflicts: Set dryRun=false and overwrite=false.
   * > - - Conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - UpdateGatewayQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayQuotaRuleResponse
   */
  async updateGatewayQuotaRuleWithOptions(gatewayId: string, ruleId: string, request: $_model.UpdateGatewayQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayQuotaRuleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addIds)) {
      body["addIds"] = request.addIds;
    }

    if (!$dara.isNull(request.conflictHash)) {
      body["conflictHash"] = request.conflictHash;
    }

    if (!$dara.isNull(request.consumerGroupIds)) {
      body["consumerGroupIds"] = request.consumerGroupIds;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.overwrite)) {
      body["overwrite"] = request.overwrite;
    }

    if (!$dara.isNull(request.quotaLimit)) {
      body["quotaLimit"] = request.quotaLimit;
    }

    if (!$dara.isNull(request.removeIds)) {
      body["removeIds"] = request.removeIds;
    }

    if (!$dara.isNull(request.ruleName)) {
      body["ruleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayQuotaRule",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayQuotaRuleResponse({}));
  }

  /**
   * Updates a quota throttling rule on a gateway.
   * 
   * @remarks
   * This operation updates a quota rule on a gateway. Note that this operation takes effect only on AI gateways of versions later than 2.1.21. The update retains the historical usage of the consumers associated with the rule.
   * > Recommended call logic:
   * > - 1. Perform a dry run to check for rule conflicts.
   * > - - Set dryRun=true.
   * > - - The response returns a conflict preview containing a conflictHash.
   * > - 2. Formally submit the request after confirmation.
   * > - - No conflicts: Set dryRun=false and overwrite=false.
   * > - - Conflicts exist and you confirm to overwrite: Set dryRun=false, overwrite=true, and conflictHash=<the value returned in the previous step>.
   * 
   * @param request - UpdateGatewayQuotaRuleRequest
   * @returns UpdateGatewayQuotaRuleResponse
   */
  async updateGatewayQuotaRule(gatewayId: string, ruleId: string, request: $_model.UpdateGatewayQuotaRuleRequest): Promise<$_model.UpdateGatewayQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayQuotaRuleWithOptions(gatewayId, ruleId, request, headers, runtime);
  }

  /**
   * Enables or disables a quota throttling rule for a gateway.
   * 
   * @remarks
   * This operation enables or disables a quota rule on a gateway. Note that this operation takes effect only for AI gateways of a version later than 2.1.21.
   * 
   * @param request - UpdateGatewayQuotaRuleStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayQuotaRuleStatusResponse
   */
  async updateGatewayQuotaRuleStatusWithOptions(gatewayId: string, ruleId: string, request: $_model.UpdateGatewayQuotaRuleStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayQuotaRuleStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clearHistory)) {
      body["clearHistory"] = request.clearHistory;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayQuotaRuleStatus",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/quota-rules/${$dara.URL.percentEncode(ruleId)}/status`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayQuotaRuleStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayQuotaRuleStatusResponse({}));
  }

  /**
   * Enables or disables a quota throttling rule for a gateway.
   * 
   * @remarks
   * This operation enables or disables a quota rule on a gateway. Note that this operation takes effect only for AI gateways of a version later than 2.1.21.
   * 
   * @param request - UpdateGatewayQuotaRuleStatusRequest
   * @returns UpdateGatewayQuotaRuleStatusResponse
   */
  async updateGatewayQuotaRuleStatus(gatewayId: string, ruleId: string, request: $_model.UpdateGatewayQuotaRuleStatusRequest): Promise<$_model.UpdateGatewayQuotaRuleStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGatewayQuotaRuleStatusWithOptions(gatewayId, ruleId, request, headers, runtime);
  }

  /**
   * Updates an HTTP API.
   * 
   * @param request - UpdateHttpApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateHttpApiResponse
   */
  async updateHttpApiWithOptions(httpApiId: string, request: $_model.UpdateHttpApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateHttpApiResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentProtocols)) {
      body["agentProtocols"] = request.agentProtocols;
    }

    if (!$dara.isNull(request.aiProtocols)) {
      body["aiProtocols"] = request.aiProtocols;
    }

    if (!$dara.isNull(request.authConfig)) {
      body["authConfig"] = request.authConfig;
    }

    if (!$dara.isNull(request.basePath)) {
      body["basePath"] = request.basePath;
    }

    if (!$dara.isNull(request.deployConfigs)) {
      body["deployConfigs"] = request.deployConfigs;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.enableAuth)) {
      body["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.firstByteTimeout)) {
      body["firstByteTimeout"] = request.firstByteTimeout;
    }

    if (!$dara.isNull(request.ingressConfig)) {
      body["ingressConfig"] = request.ingressConfig;
    }

    if (!$dara.isNull(request.onlyChangeConfig)) {
      body["onlyChangeConfig"] = request.onlyChangeConfig;
    }

    if (!$dara.isNull(request.protocols)) {
      body["protocols"] = request.protocols;
    }

    if (!$dara.isNull(request.removeBasePathOnForward)) {
      body["removeBasePathOnForward"] = request.removeBasePathOnForward;
    }

    if (!$dara.isNull(request.versionConfig)) {
      body["versionConfig"] = request.versionConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateHttpApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateHttpApiResponse>(await this.callApi(params, req, runtime), new $_model.UpdateHttpApiResponse({}));
  }

  /**
   * Updates an HTTP API.
   * 
   * @param request - UpdateHttpApiRequest
   * @returns UpdateHttpApiResponse
   */
  async updateHttpApi(httpApiId: string, request: $_model.UpdateHttpApiRequest): Promise<$_model.UpdateHttpApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateHttpApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Updates an API operation.
   * 
   * @param request - UpdateHttpApiOperationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateHttpApiOperationResponse
   */
  async updateHttpApiOperationWithOptions(httpApiId: string, operationId: string, request: $_model.UpdateHttpApiOperationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateHttpApiOperationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operation)) {
      body["operation"] = request.operation;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateHttpApiOperation",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/operations/${$dara.URL.percentEncode(operationId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateHttpApiOperationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateHttpApiOperationResponse({}));
  }

  /**
   * Updates an API operation.
   * 
   * @param request - UpdateHttpApiOperationRequest
   * @returns UpdateHttpApiOperationResponse
   */
  async updateHttpApiOperation(httpApiId: string, operationId: string, request: $_model.UpdateHttpApiOperationRequest): Promise<$_model.UpdateHttpApiOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateHttpApiOperationWithOptions(httpApiId, operationId, request, headers, runtime);
  }

  /**
   * Updates the route of an HTTP API.
   * 
   * @remarks
   * Updates the configurations of a specified HTTP API route, such as matching rules, backend services, domain names, and route-level policies.
   * 
   * @param request - UpdateHttpApiRouteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateHttpApiRouteResponse
   */
  async updateHttpApiRouteWithOptions(httpApiId: string, routeId: string, request: $_model.UpdateHttpApiRouteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateHttpApiRouteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.backendConfig)) {
      body["backendConfig"] = request.backendConfig;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.dfpConfig)) {
      body["dfpConfig"] = request.dfpConfig;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.environmentId)) {
      body["environmentId"] = request.environmentId;
    }

    if (!$dara.isNull(request.expectedPolicyRevision)) {
      body["expectedPolicyRevision"] = request.expectedPolicyRevision;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["gatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.match)) {
      body["match"] = request.match;
    }

    if (!$dara.isNull(request.mcpRouteConfig)) {
      body["mcpRouteConfig"] = request.mcpRouteConfig;
    }

    if (!$dara.isNull(request.policyConfigs)) {
      body["policyConfigs"] = request.policyConfigs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateHttpApiRoute",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/http-apis/${$dara.URL.percentEncode(httpApiId)}/routes/${$dara.URL.percentEncode(routeId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateHttpApiRouteResponse>(await this.callApi(params, req, runtime), new $_model.UpdateHttpApiRouteResponse({}));
  }

  /**
   * Updates the route of an HTTP API.
   * 
   * @remarks
   * Updates the configurations of a specified HTTP API route, such as matching rules, backend services, domain names, and route-level policies.
   * 
   * @param request - UpdateHttpApiRouteRequest
   * @returns UpdateHttpApiRouteResponse
   */
  async updateHttpApiRoute(httpApiId: string, routeId: string, request: $_model.UpdateHttpApiRouteRequest): Promise<$_model.UpdateHttpApiRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateHttpApiRouteWithOptions(httpApiId, routeId, request, headers, runtime);
  }

  /**
   * Modifies a logical model.
   * 
   * @param request - UpdateLogicalModelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateLogicalModelResponse
   */
  async updateLogicalModelWithOptions(logicalModelId: string, request: $_model.UpdateLogicalModelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateLogicalModelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.confirmationToken)) {
      query["confirmationToken"] = request.confirmationToken;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      query["expectedRevision"] = request.expectedRevision;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billingMode)) {
      body["billingMode"] = request.billingMode;
    }

    if (!$dara.isNull(request.callStrategy)) {
      body["callStrategy"] = request.callStrategy;
    }

    if (!$dara.isNull(request.credit)) {
      body["credit"] = request.credit;
    }

    if (!$dara.isNull(request.fallbackTargets)) {
      body["fallbackTargets"] = request.fallbackTargets;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.responseModel)) {
      body["responseModel"] = request.responseModel;
    }

    if (!$dara.isNull(request.routingPolicy)) {
      body["routingPolicy"] = request.routingPolicy;
    }

    if (!$dara.isNull(request.slots)) {
      body["slots"] = request.slots;
    }

    if (!$dara.isNull(request.targets)) {
      body["targets"] = request.targets;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateLogicalModel",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/logical-models/${$dara.URL.percentEncode(logicalModelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateLogicalModelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateLogicalModelResponse({}));
  }

  /**
   * Modifies a logical model.
   * 
   * @param request - UpdateLogicalModelRequest
   * @returns UpdateLogicalModelResponse
   */
  async updateLogicalModel(logicalModelId: string, request: $_model.UpdateLogicalModelRequest): Promise<$_model.UpdateLogicalModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateLogicalModelWithOptions(logicalModelId, request, headers, runtime);
  }

  /**
   * Updates an MCP server.
   * 
   * @remarks
   * Only sources of the **container service** type are allowed to update the configurations of Ingress listeners.
   * 
   * @param request - UpdateMcpServerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMcpServerResponse
   */
  async updateMcpServerWithOptions(mcpServerId: string, request: $_model.UpdateMcpServerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMcpServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assembledSources)) {
      body["assembledSources"] = request.assembledSources;
    }

    if (!$dara.isNull(request.backendConfig)) {
      body["backendConfig"] = request.backendConfig;
    }

    if (!$dara.isNull(request.createFromType)) {
      body["createFromType"] = request.createFromType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.exposedUriPath)) {
      body["exposedUriPath"] = request.exposedUriPath;
    }

    if (!$dara.isNull(request.grayMcpServerConfigs)) {
      body["grayMcpServerConfigs"] = request.grayMcpServerConfigs;
    }

    if (!$dara.isNull(request.instructions)) {
      body["instructions"] = request.instructions;
    }

    if (!$dara.isNull(request.match)) {
      body["match"] = request.match;
    }

    if (!$dara.isNull(request.mcpServerConfig)) {
      body["mcpServerConfig"] = request.mcpServerConfig;
    }

    if (!$dara.isNull(request.mcpStatisticsEnable)) {
      body["mcpStatisticsEnable"] = request.mcpStatisticsEnable;
    }

    if (!$dara.isNull(request.protocol)) {
      body["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMcpServer",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/mcp-servers/${$dara.URL.percentEncode(mcpServerId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMcpServerResponse({}));
  }

  /**
   * Updates an MCP server.
   * 
   * @remarks
   * Only sources of the **container service** type are allowed to update the configurations of Ingress listeners.
   * 
   * @param request - UpdateMcpServerRequest
   * @returns UpdateMcpServerResponse
   */
  async updateMcpServer(mcpServerId: string, request: $_model.UpdateMcpServerRequest): Promise<$_model.UpdateMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMcpServerWithOptions(mcpServerId, request, headers, runtime);
  }

  /**
   * Updates a migration task.
   * 
   * @param request - UpdateMigrationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMigrationTaskResponse
   */
  async updateMigrationTaskWithOptions(taskId: string, request: $_model.UpdateMigrationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMigrationTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterNamespace)) {
      body["clusterNamespace"] = request.clusterNamespace;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.serviceName)) {
      body["serviceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.slbId)) {
      body["slbId"] = request.slbId;
    }

    if (!$dara.isNull(request.switchType)) {
      body["switchType"] = request.switchType;
    }

    if (!$dara.isNull(request.target)) {
      body["target"] = request.target;
    }

    if (!$dara.isNull(request.virtualServices)) {
      body["virtualServices"] = request.virtualServices;
    }

    if (!$dara.isNull(request.weight)) {
      body["weight"] = request.weight;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMigrationTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMigrationTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMigrationTaskResponse({}));
  }

  /**
   * Updates a migration task.
   * 
   * @param request - UpdateMigrationTaskRequest
   * @returns UpdateMigrationTaskResponse
   */
  async updateMigrationTask(taskId: string, request: $_model.UpdateMigrationTaskRequest): Promise<$_model.UpdateMigrationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMigrationTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Updates a model API.
   * 
   * @remarks
   * Updates the configuration of a specified model API, including the name, description, access prefix, domain names, inline policies, and model selection.
   * 
   * @param request - UpdateModelApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelApiResponse
   */
  async updateModelApiWithOptions(httpApiId: string, request: $_model.UpdateModelApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelApiResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.basePath)) {
      body["basePath"] = request.basePath;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directSupplyFallbackEnabled)) {
      body["directSupplyFallbackEnabled"] = request.directSupplyFallbackEnabled;
    }

    if (!$dara.isNull(request.domainIds)) {
      body["domainIds"] = request.domainIds;
    }

    if (!$dara.isNull(request.enableAuth)) {
      body["enableAuth"] = request.enableAuth;
    }

    if (!$dara.isNull(request.firstByteTimeout)) {
      body["firstByteTimeout"] = request.firstByteTimeout;
    }

    if (!$dara.isNull(request.modelSelection)) {
      body["modelSelection"] = request.modelSelection;
    }

    if (!$dara.isNull(request.modelSelectionDelta)) {
      body["modelSelectionDelta"] = request.modelSelectionDelta;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.policyConfigs)) {
      body["policyConfigs"] = request.policyConfigs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelApi",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-apis/${$dara.URL.percentEncode(httpApiId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelApiResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelApiResponse({}));
  }

  /**
   * Updates a model API.
   * 
   * @remarks
   * Updates the configuration of a specified model API, including the name, description, access prefix, domain names, inline policies, and model selection.
   * 
   * @param request - UpdateModelApiRequest
   * @returns UpdateModelApiResponse
   */
  async updateModelApi(httpApiId: string, request: $_model.UpdateModelApiRequest): Promise<$_model.UpdateModelApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelApiWithOptions(httpApiId, request, headers, runtime);
  }

  /**
   * Modifies the concurrency throttling rules for a model.
   * 
   * @param request - UpdateModelConcurrencyLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelConcurrencyLimitResponse
   */
  async updateModelConcurrencyLimitWithOptions(gatewayId: string, modelId: string, request: $_model.UpdateModelConcurrencyLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelConcurrencyLimitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerGroups)) {
      body["consumerGroups"] = request.consumerGroups;
    }

    if (!$dara.isNull(request.consumers)) {
      body["consumers"] = request.consumers;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      body["expectedRevision"] = request.expectedRevision;
    }

    if (!$dara.isNull(request.globalConcurrency)) {
      body["globalConcurrency"] = request.globalConcurrency;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelConcurrencyLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-concurrency/${$dara.URL.percentEncode(modelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelConcurrencyLimitResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelConcurrencyLimitResponse({}));
  }

  /**
   * Modifies the concurrency throttling rules for a model.
   * 
   * @param request - UpdateModelConcurrencyLimitRequest
   * @returns UpdateModelConcurrencyLimitResponse
   */
  async updateModelConcurrencyLimit(gatewayId: string, modelId: string, request: $_model.UpdateModelConcurrencyLimitRequest): Promise<$_model.UpdateModelConcurrencyLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelConcurrencyLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Updates a model group.
   * 
   * @param request - UpdateModelGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelGroupResponse
   */
  async updateModelGroupWithOptions(modelGroupId: string, request: $_model.UpdateModelGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.modelCardIds)) {
      body["modelCardIds"] = request.modelCardIds;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelGroup",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/model-groups/${$dara.URL.percentEncode(modelGroupId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelGroupResponse({}));
  }

  /**
   * Updates a model group.
   * 
   * @param request - UpdateModelGroupRequest
   * @returns UpdateModelGroupResponse
   */
  async updateModelGroup(modelGroupId: string, request: $_model.UpdateModelGroupRequest): Promise<$_model.UpdateModelGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelGroupWithOptions(modelGroupId, request, headers, runtime);
  }

  /**
   * Saves the request rate limiting rules for a specified model in a dedicated AI gateway. Performs optimistic concurrency control based on the provided revision. Set the revision to 0 for the initial configuration. Omitting the global model limit disables the global quota.
   * 
   * @param request - UpdateModelRequestRateLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelRequestRateLimitResponse
   */
  async updateModelRequestRateLimitWithOptions(gatewayId: string, modelId: string, request: $_model.UpdateModelRequestRateLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelRequestRateLimitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerGroups)) {
      body["consumerGroups"] = request.consumerGroups;
    }

    if (!$dara.isNull(request.consumers)) {
      body["consumers"] = request.consumers;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      body["expectedRevision"] = request.expectedRevision;
    }

    if (!$dara.isNull(request.globalRpm)) {
      body["globalRpm"] = request.globalRpm;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelRequestRateLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-rpm/${$dara.URL.percentEncode(modelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelRequestRateLimitResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelRequestRateLimitResponse({}));
  }

  /**
   * Saves the request rate limiting rules for a specified model in a dedicated AI gateway. Performs optimistic concurrency control based on the provided revision. Set the revision to 0 for the initial configuration. Omitting the global model limit disables the global quota.
   * 
   * @param request - UpdateModelRequestRateLimitRequest
   * @returns UpdateModelRequestRateLimitResponse
   */
  async updateModelRequestRateLimit(gatewayId: string, modelId: string, request: $_model.UpdateModelRequestRateLimitRequest): Promise<$_model.UpdateModelRequestRateLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelRequestRateLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Modifies the token throttling rules for a model.
   * 
   * @param request - UpdateModelTokenRateLimitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelTokenRateLimitResponse
   */
  async updateModelTokenRateLimitWithOptions(gatewayId: string, modelId: string, request: $_model.UpdateModelTokenRateLimitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelTokenRateLimitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumerGroups)) {
      body["consumerGroups"] = request.consumerGroups;
    }

    if (!$dara.isNull(request.consumers)) {
      body["consumers"] = request.consumers;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      body["expectedRevision"] = request.expectedRevision;
    }

    if (!$dara.isNull(request.globalTpm)) {
      body["globalTpm"] = request.globalTpm;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelTokenRateLimit",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/model-tpm/${$dara.URL.percentEncode(modelId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelTokenRateLimitResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelTokenRateLimitResponse({}));
  }

  /**
   * Modifies the token throttling rules for a model.
   * 
   * @param request - UpdateModelTokenRateLimitRequest
   * @returns UpdateModelTokenRateLimitResponse
   */
  async updateModelTokenRateLimit(gatewayId: string, modelId: string, request: $_model.UpdateModelTokenRateLimitRequest): Promise<$_model.UpdateModelTokenRateLimitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelTokenRateLimitWithOptions(gatewayId, modelId, request, headers, runtime);
  }

  /**
   * Changes the network access type of a gateway.
   * 
   * @param request - UpdateNetworkAccessRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNetworkAccessResponse
   */
  async updateNetworkAccessWithOptions(gatewayId: string, request: $_model.UpdateNetworkAccessRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNetworkAccessResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endpointSecurityGroupId)) {
      query["endpointSecurityGroupId"] = request.endpointSecurityGroupId;
    }

    if (!$dara.isNull(request.expectedOperationId)) {
      query["expectedOperationId"] = request.expectedOperationId;
    }

    if (!$dara.isNull(request.networkAccessType)) {
      query["networkAccessType"] = request.networkAccessType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNetworkAccess",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/network-type`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNetworkAccessResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNetworkAccessResponse({}));
  }

  /**
   * Changes the network access type of a gateway.
   * 
   * @param request - UpdateNetworkAccessRequest
   * @returns UpdateNetworkAccessResponse
   */
  async updateNetworkAccess(gatewayId: string, request: $_model.UpdateNetworkAccessRequest): Promise<$_model.UpdateNetworkAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateNetworkAccessWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Updates a plugin mount.
   * 
   * @param request - UpdatePluginAttachmentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePluginAttachmentResponse
   */
  async updatePluginAttachmentWithOptions(pluginAttachmentId: string, request: $_model.UpdatePluginAttachmentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePluginAttachmentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachResourceIds)) {
      body["attachResourceIds"] = request.attachResourceIds;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.pluginConfig)) {
      body["pluginConfig"] = request.pluginConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePluginAttachment",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/plugin-attachments/${$dara.URL.percentEncode(pluginAttachmentId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePluginAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePluginAttachmentResponse({}));
  }

  /**
   * Updates a plugin mount.
   * 
   * @param request - UpdatePluginAttachmentRequest
   * @returns UpdatePluginAttachmentResponse
   */
  async updatePluginAttachment(pluginAttachmentId: string, request: $_model.UpdatePluginAttachmentRequest): Promise<$_model.UpdatePluginAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePluginAttachmentWithOptions(pluginAttachmentId, request, headers, runtime);
  }

  /**
   * Updates a policy.
   * 
   * @param request - UpdatePolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePolicyResponse
   */
  async updatePolicyWithOptions(policyId: string, request: $_model.UpdatePolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePolicy",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v2/policies/${$dara.URL.percentEncode(policyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePolicyResponse({}));
  }

  /**
   * Updates a policy.
   * 
   * @param request - UpdatePolicyRequest
   * @returns UpdatePolicyResponse
   */
  async updatePolicy(policyId: string, request: $_model.UpdatePolicyRequest): Promise<$_model.UpdatePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePolicyWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Updates the name, description, and portal configurations of a HiMarket developer portal by portal ID. The request body is in JSON format. A successful response returns the ID of the updated portal.
   * 
   * @param request - UpdatePortalRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePortalResponse
   */
  async updatePortalWithOptions(portalId: string, request: $_model.UpdatePortalRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePortalResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.portalSettingConfig)) {
      body["portalSettingConfig"] = request.portalSettingConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePortal",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/portals/${$dara.URL.percentEncode(portalId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePortalResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePortalResponse({}));
  }

  /**
   * Updates the name, description, and portal configurations of a HiMarket developer portal by portal ID. The request body is in JSON format. A successful response returns the ID of the updated portal.
   * 
   * @param request - UpdatePortalRequest
   * @returns UpdatePortalResponse
   */
  async updatePortal(portalId: string, request: $_model.UpdatePortalRequest): Promise<$_model.UpdatePortalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePortalWithOptions(portalId, request, headers, runtime);
  }

  /**
   * Updates the name, description, type, documentation, icon, automatic subscription approval, product category, and product capabilities of an API product by API product ID. The request body is in JSON format. A successful response returns only the requestId, code, and message, and does not return the updated product information.
   * 
   * @param request - UpdateProductRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProductResponse
   */
  async updateProductWithOptions(productId: string, request: $_model.UpdateProductRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProductResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoApprove)) {
      body["autoApprove"] = request.autoApprove;
    }

    if (!$dara.isNull(request.categories)) {
      body["categories"] = request.categories;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.document)) {
      body["document"] = request.document;
    }

    if (!$dara.isNull(request.feature)) {
      body["feature"] = request.feature;
    }

    if (!$dara.isNull(request.icon)) {
      body["icon"] = request.icon;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProduct",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/products/${$dara.URL.percentEncode(productId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProductResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProductResponse({}));
  }

  /**
   * Updates the name, description, type, documentation, icon, automatic subscription approval, product category, and product capabilities of an API product by API product ID. The request body is in JSON format. A successful response returns only the requestId, code, and message, and does not return the updated product information.
   * 
   * @param request - UpdateProductRequest
   * @returns UpdateProductResponse
   */
  async updateProduct(productId: string, request: $_model.UpdateProductRequest): Promise<$_model.UpdateProductResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProductWithOptions(productId, request, headers, runtime);
  }

  /**
   * Updates the name, description, and icon of a product category by its ID. The request body is in JSON format, and the response returns only the request ID, response status code, and response message.
   * 
   * @param request - UpdateProductCategoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProductCategoryResponse
   */
  async updateProductCategoryWithOptions(categoryId: string, request: $_model.UpdateProductCategoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProductCategoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.icon)) {
      body["icon"] = request.icon;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProductCategory",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/himarket/v1/product-categories/${$dara.URL.percentEncode(categoryId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProductCategoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProductCategoryResponse({}));
  }

  /**
   * Updates the name, description, and icon of a product category by its ID. The request body is in JSON format, and the response returns only the request ID, response status code, and response message.
   * 
   * @param request - UpdateProductCategoryRequest
   * @returns UpdateProductCategoryResponse
   */
  async updateProductCategory(categoryId: string, request: $_model.UpdateProductCategoryRequest): Promise<$_model.UpdateProductCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateProductCategoryWithOptions(categoryId, request, headers, runtime);
  }

  /**
   * Updates the notification configuration for risk items.
   * 
   * @param request - UpdateRiskNotificationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRiskNotificationResponse
   */
  async updateRiskNotificationWithOptions(gatewayId: string, request: $_model.UpdateRiskNotificationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRiskNotificationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isMute)) {
      body["isMute"] = request.isMute;
    }

    if (!$dara.isNull(request.riskCode)) {
      body["riskCode"] = request.riskCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRiskNotification",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/risk-check/notifications`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRiskNotificationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRiskNotificationResponse({}));
  }

  /**
   * Updates the notification configuration for risk items.
   * 
   * @param request - UpdateRiskNotificationRequest
   * @returns UpdateRiskNotificationResponse
   */
  async updateRiskNotification(gatewayId: string, request: $_model.UpdateRiskNotificationRequest): Promise<$_model.UpdateRiskNotificationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateRiskNotificationWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Updates a secret.
   * 
   * @remarks
   * Updates a secret. Only sources of the **Container Service** type are allowed to update Ingress listener configurations.
   * 
   * @param request - UpdateSecretRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecretResponse
   */
  async updateSecretWithOptions(secretId: string, request: $_model.UpdateSecretRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecretResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.secretData)) {
      body["secretData"] = request.secretData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecret",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/secrets/${$dara.URL.percentEncode(secretId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecretResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecretResponse({}));
  }

  /**
   * Updates a secret.
   * 
   * @remarks
   * Updates a secret. Only sources of the **Container Service** type are allowed to update Ingress listener configurations.
   * 
   * @param request - UpdateSecretRequest
   * @returns UpdateSecretResponse
   */
  async updateSecret(secretId: string, request: $_model.UpdateSecretRequest): Promise<$_model.UpdateSecretResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSecretWithOptions(secretId, request, headers, runtime);
  }

  /**
   * Updates a service. Supports updating the health check configuration, DNS domain names, and static address configurations of the service.
   * 
   * @remarks
   * Updates the configuration of a specified service. Supports updating the service protocol, ports, health check configuration, AI service configuration, and upstream addresses.
   * 
   * @param request - UpdateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceResponse
   */
  async updateServiceWithOptions(serviceId: string, request: $_model.UpdateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addresses)) {
      body["addresses"] = request.addresses;
    }

    if (!$dara.isNull(request.agentServiceConfig)) {
      body["agentServiceConfig"] = request.agentServiceConfig;
    }

    if (!$dara.isNull(request.aiServiceConfig)) {
      body["aiServiceConfig"] = request.aiServiceConfig;
    }

    if (!$dara.isNull(request.apiKeyIndexToRemove)) {
      body["apiKeyIndexToRemove"] = request.apiKeyIndexToRemove;
    }

    if (!$dara.isNull(request.apiKeyReferencesToAdd)) {
      body["apiKeyReferencesToAdd"] = request.apiKeyReferencesToAdd;
    }

    if (!$dara.isNull(request.apiKeysToAdd)) {
      body["apiKeysToAdd"] = request.apiKeysToAdd;
    }

    if (!$dara.isNull(request.dnsServers)) {
      body["dnsServers"] = request.dnsServers;
    }

    if (!$dara.isNull(request.expectedConfigRevision)) {
      body["expectedConfigRevision"] = request.expectedConfigRevision;
    }

    if (!$dara.isNull(request.healthCheckConfig)) {
      body["healthCheckConfig"] = request.healthCheckConfig;
    }

    if (!$dara.isNull(request.healthyPanicThreshold)) {
      body["healthyPanicThreshold"] = request.healthyPanicThreshold;
    }

    if (!$dara.isNull(request.modelProviderId)) {
      body["modelProviderId"] = request.modelProviderId;
    }

    if (!$dara.isNull(request.outlierDetectionConfig)) {
      body["outlierDetectionConfig"] = request.outlierDetectionConfig;
    }

    if (!$dara.isNull(request.ports)) {
      body["ports"] = request.ports;
    }

    if (!$dara.isNull(request.protocol)) {
      body["protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.useSocks5Proxy)) {
      body["useSocks5Proxy"] = request.useSocks5Proxy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateService",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceResponse({}));
  }

  /**
   * Updates a service. Supports updating the health check configuration, DNS domain names, and static address configurations of the service.
   * 
   * @remarks
   * Updates the configuration of a specified service. Supports updating the service protocol, ports, health check configuration, AI service configuration, and upstream addresses.
   * 
   * @param request - UpdateServiceRequest
   * @returns UpdateServiceResponse
   */
  async updateService(serviceId: string, request: $_model.UpdateServiceRequest): Promise<$_model.UpdateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceWithOptions(serviceId, request, headers, runtime);
  }

  /**
   * Updates a service version.
   * 
   * @param request - UpdateServiceVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceVersionResponse
   */
  async updateServiceVersionWithOptions(serviceId: string, name: string, request: $_model.UpdateServiceVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.labels)) {
      body["labels"] = request.labels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceVersion",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/services/${$dara.URL.percentEncode(serviceId)}/versions/${$dara.URL.percentEncode(name)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceVersionResponse({}));
  }

  /**
   * Updates a service version.
   * 
   * @param request - UpdateServiceVersionRequest
   * @returns UpdateServiceVersionResponse
   */
  async updateServiceVersion(serviceId: string, name: string, request: $_model.UpdateServiceVersionRequest): Promise<$_model.UpdateServiceVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceVersionWithOptions(serviceId, name, request, headers, runtime);
  }

  /**
   * Upgrades the gateway version.
   * 
   * @param request - UpgradeGatewayRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeGatewayResponse
   */
  async upgradeGatewayWithOptions(gatewayId: string, request: $_model.UpgradeGatewayRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeGatewayResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeGateway",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/gateways/${$dara.URL.percentEncode(gatewayId)}/upgrade`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeGatewayResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeGatewayResponse({}));
  }

  /**
   * Upgrades the gateway version.
   * 
   * @param request - UpgradeGatewayRequest
   * @returns UpgradeGatewayResponse
   */
  async upgradeGateway(gatewayId: string, request: $_model.UpgradeGatewayRequest): Promise<$_model.UpgradeGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upgradeGatewayWithOptions(gatewayId, request, headers, runtime);
  }

  /**
   * Validates a migration task.
   * 
   * @param request - VerifyMigrationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyMigrationTaskResponse
   */
  async verifyMigrationTaskWithOptions(taskId: string, request: $_model.VerifyMigrationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyMigrationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyMigrationTask",
      version: "2024-03-27",
      protocol: "HTTPS",
      pathname: `/v1/migration-tasks/${$dara.URL.percentEncode(taskId)}/verify`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyMigrationTaskResponse>(await this.callApi(params, req, runtime), new $_model.VerifyMigrationTaskResponse({}));
  }

  /**
   * Validates a migration task.
   * 
   * @param request - VerifyMigrationTaskRequest
   * @returns VerifyMigrationTaskResponse
   */
  async verifyMigrationTask(taskId: string, request: $_model.VerifyMigrationTaskRequest): Promise<$_model.VerifyMigrationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyMigrationTaskWithOptions(taskId, request, headers, runtime);
  }

}
