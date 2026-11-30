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
    this._productId = "Sandbox";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("sandbox", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates an API key.
   * 
   * @param request - CreateApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApiKeyResponse
   */
  async createApiKeyWithOptions(request: $_model.CreateApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApiKey",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateApiKeyResponse({}));
  }

  /**
   * Creates an API key.
   * 
   * @param request - CreateApiKeyRequest
   * @returns CreateApiKeyResponse
   */
  async createApiKey(request: $_model.CreateApiKeyRequest): Promise<$_model.CreateApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createApiKeyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a custom domain name.
   * 
   * @param request - CreateCustomDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomDomainResponse
   */
  async createCustomDomainWithOptions(request: $_model.CreateCustomDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomDomainResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomDomain",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/custom-domains`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomDomainResponse({}));
  }

  /**
   * Creates a custom domain name.
   * 
   * @param request - CreateCustomDomainRequest
   * @returns CreateCustomDomainResponse
   */
  async createCustomDomain(request: $_model.CreateCustomDomainRequest): Promise<$_model.CreateCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCustomDomainWithOptions(request, headers, runtime);
  }

  /**
   * Creates a snapshot from a running sandbox.
   * 
   * @remarks
   * Creates a snapshot for a sandbox in a snapshot-ready state under a specified team. This operation is supported only by the micro-sandbox runtime. The name parameter is optional. If omitted, an unnamed snapshot is created. The combination of the short name and tag must be unique within the same team. A 409 error is returned if a conflict occurs. The request is not rejected in advance due to the OTS projection state. The backend determines whether a snapshot can be created. The snapshot details are returned upon success.
   * 
   * @param request - CreateSnapshotRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSnapshotResponse
   */
  async createSnapshotWithOptions(request: $_model.CreateSnapshotRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSnapshotResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSnapshot",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/snapshots`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.CreateSnapshotResponse({}));
  }

  /**
   * Creates a snapshot from a running sandbox.
   * 
   * @remarks
   * Creates a snapshot for a sandbox in a snapshot-ready state under a specified team. This operation is supported only by the micro-sandbox runtime. The name parameter is optional. If omitted, an unnamed snapshot is created. The combination of the short name and tag must be unique within the same team. A 409 error is returned if a conflict occurs. The request is not rejected in advance due to the OTS projection state. The backend determines whether a snapshot can be created. The snapshot details are returned upon success.
   * 
   * @param request - CreateSnapshotRequest
   * @returns CreateSnapshotResponse
   */
  async createSnapshot(request: $_model.CreateSnapshotRequest): Promise<$_model.CreateSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSnapshotWithOptions(request, headers, runtime);
  }

  /**
   * Creates a team.
   * 
   * @param request - CreateTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTeamResponse
   */
  async createTeamWithOptions(request: $_model.CreateTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTeamResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTeam",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTeamResponse>(await this.callApi(params, req, runtime), new $_model.CreateTeamResponse({}));
  }

  /**
   * Creates a team.
   * 
   * @param request - CreateTeamRequest
   * @returns CreateTeamResponse
   */
  async createTeam(request: $_model.CreateTeamRequest): Promise<$_model.CreateTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTeamWithOptions(request, headers, runtime);
  }

  /**
   * Creates a template.
   * 
   * @remarks
   * Creates a template. If runtimeConfig.vpcBindings is null, it is treated as omitted. Inbound bindings are independent of the egress vpcConfig and API key source policy.
   * 
   * @param request - CreateTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTemplateResponse
   */
  async createTemplateWithOptions(request: $_model.CreateTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTemplateResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTemplate",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/templates`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateTemplateResponse({}));
  }

  /**
   * Creates a template.
   * 
   * @remarks
   * Creates a template. If runtimeConfig.vpcBindings is null, it is treated as omitted. Inbound bindings are independent of the egress vpcConfig and API key source policy.
   * 
   * @param request - CreateTemplateRequest
   * @returns CreateTemplateResponse
   */
  async createTemplate(request: $_model.CreateTemplateRequest): Promise<$_model.CreateTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Creates a template cache.
   * 
   * @param request - CreateTemplateCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTemplateCacheResponse
   */
  async createTemplateCacheWithOptions(request: $_model.CreateTemplateCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTemplateCacheResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTemplateCache",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/template-caches`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTemplateCacheResponse>(await this.callApi(params, req, runtime), new $_model.CreateTemplateCacheResponse({}));
  }

  /**
   * Creates a template cache.
   * 
   * @param request - CreateTemplateCacheRequest
   * @returns CreateTemplateCacheResponse
   */
  async createTemplateCache(request: $_model.CreateTemplateCacheRequest): Promise<$_model.CreateTemplateCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTemplateCacheWithOptions(request, headers, runtime);
  }

  /**
   * Creates a storage volume.
   * 
   * @param request - CreateVolumeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVolumeResponse
   */
  async createVolumeWithOptions(request: $_model.CreateVolumeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVolumeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVolume",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/volumes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVolumeResponse>(await this.callApi(params, req, runtime), new $_model.CreateVolumeResponse({}));
  }

  /**
   * Creates a storage volume.
   * 
   * @param request - CreateVolumeRequest
   * @returns CreateVolumeResponse
   */
  async createVolume(request: $_model.CreateVolumeRequest): Promise<$_model.CreateVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createVolumeWithOptions(request, headers, runtime);
  }

  /**
   * Creates a warm pool.
   * 
   * @param request - CreateWarmPoolRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWarmPoolResponse
   */
  async createWarmPoolWithOptions(teamID: string, request: $_model.CreateWarmPoolRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWarmPoolResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWarmPool",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}/warmPools`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWarmPoolResponse>(await this.callApi(params, req, runtime), new $_model.CreateWarmPoolResponse({}));
  }

  /**
   * Creates a warm pool.
   * 
   * @param request - CreateWarmPoolRequest
   * @returns CreateWarmPoolResponse
   */
  async createWarmPool(teamID: string, request: $_model.CreateWarmPoolRequest): Promise<$_model.CreateWarmPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWarmPoolWithOptions(teamID, request, headers, runtime);
  }

  /**
   * Deletes a specified API key.
   * 
   * @param request - DeleteApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApiKeyResponse
   */
  async deleteApiKeyWithOptions(apiKeyID: string, request: $_model.DeleteApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApiKey",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys/${$dara.URL.percentEncode(apiKeyID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApiKeyResponse({}));
  }

  /**
   * Deletes a specified API key.
   * 
   * @param request - DeleteApiKeyRequest
   * @returns DeleteApiKeyResponse
   */
  async deleteApiKey(apiKeyID: string, request: $_model.DeleteApiKeyRequest): Promise<$_model.DeleteApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteApiKeyWithOptions(apiKeyID, request, headers, runtime);
  }

  /**
   * Deletes a custom domain name.
   * 
   * @param request - DeleteCustomDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomDomainResponse
   */
  async deleteCustomDomainWithOptions(domainName: string, request: $_model.DeleteCustomDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomDomainResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomDomain",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/custom-domains/${$dara.URL.percentEncode(domainName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomDomainResponse({}));
  }

  /**
   * Deletes a custom domain name.
   * 
   * @param request - DeleteCustomDomainRequest
   * @returns DeleteCustomDomainResponse
   */
  async deleteCustomDomain(domainName: string, request: $_model.DeleteCustomDomainRequest): Promise<$_model.DeleteCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCustomDomainWithOptions(domainName, request, headers, runtime);
  }

  /**
   * Deletes the quota configuration for a specified team.
   * 
   * @param request - DeleteQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQuotaResponse
   */
  async deleteQuotaWithOptions(request: $_model.DeleteQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagValue)) {
      query["tagValue"] = request.tagValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQuota",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/quotas/tag`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQuotaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQuotaResponse({}));
  }

  /**
   * Deletes the quota configuration for a specified team.
   * 
   * @param request - DeleteQuotaRequest
   * @returns DeleteQuotaResponse
   */
  async deleteQuota(request: $_model.DeleteQuotaRequest): Promise<$_model.DeleteQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a snapshot in a specified team.
   * 
   * @remarks
   * Deletes a snapshot in a specified team. The teamID parameter is required. If the snapshot is still in use by a sandbox restored from it, a 409 error is returned. If the snapshot does not exist or has been deleted, a 404 error is returned. Expired snapshots that still exist can be deleted. The source sandbox or source template is not deleted.
   * 
   * @param request - DeleteSnapshotRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSnapshotResponse
   */
  async deleteSnapshotWithOptions(snapshotID: string, request: $_model.DeleteSnapshotRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSnapshotResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSnapshot",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/snapshots/${$dara.URL.percentEncode(snapshotID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSnapshotResponse({}));
  }

  /**
   * Deletes a snapshot in a specified team.
   * 
   * @remarks
   * Deletes a snapshot in a specified team. The teamID parameter is required. If the snapshot is still in use by a sandbox restored from it, a 409 error is returned. If the snapshot does not exist or has been deleted, a 404 error is returned. Expired snapshots that still exist can be deleted. The source sandbox or source template is not deleted.
   * 
   * @param request - DeleteSnapshotRequest
   * @returns DeleteSnapshotResponse
   */
  async deleteSnapshot(snapshotID: string, request: $_model.DeleteSnapshotRequest): Promise<$_model.DeleteSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSnapshotWithOptions(snapshotID, request, headers, runtime);
  }

  /**
   * Deletes a specified team.
   * 
   * @param request - DeleteTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTeamResponse
   */
  async deleteTeamWithOptions(teamID: string, request: $_model.DeleteTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTeamResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTeam",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTeamResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTeamResponse({}));
  }

  /**
   * Deletes a specified team.
   * 
   * @param request - DeleteTeamRequest
   * @returns DeleteTeamResponse
   */
  async deleteTeam(teamID: string, request: $_model.DeleteTeamRequest): Promise<$_model.DeleteTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTeamWithOptions(teamID, request, headers, runtime);
  }

  /**
   * Deletes a template.
   * 
   * @param request - DeleteTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTemplateResponse
   */
  async deleteTemplateWithOptions(templateID: string, request: $_model.DeleteTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTemplate",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/templates/${$dara.URL.percentEncode(templateID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTemplateResponse({}));
  }

  /**
   * Deletes a template.
   * 
   * @param request - DeleteTemplateRequest
   * @returns DeleteTemplateResponse
   */
  async deleteTemplate(templateID: string, request: $_model.DeleteTemplateRequest): Promise<$_model.DeleteTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTemplateWithOptions(templateID, request, headers, runtime);
  }

  /**
   * Deletes the template cache.
   * 
   * @param request - DeleteTemplateCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTemplateCacheResponse
   */
  async deleteTemplateCacheWithOptions(templateID: string, request: $_model.DeleteTemplateCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTemplateCacheResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTemplateCache",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/template-caches/${$dara.URL.percentEncode(templateID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTemplateCacheResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTemplateCacheResponse({}));
  }

  /**
   * Deletes the template cache.
   * 
   * @param request - DeleteTemplateCacheRequest
   * @returns DeleteTemplateCacheResponse
   */
  async deleteTemplateCache(templateID: string, request: $_model.DeleteTemplateCacheRequest): Promise<$_model.DeleteTemplateCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTemplateCacheWithOptions(templateID, request, headers, runtime);
  }

  /**
   * Deletes a specified storage volume.
   * 
   * @param request - DeleteVolumeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVolumeResponse
   */
  async deleteVolumeWithOptions(volumeID: string, request: $_model.DeleteVolumeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVolumeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVolume",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/volumes/${$dara.URL.percentEncode(volumeID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVolumeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVolumeResponse({}));
  }

  /**
   * Deletes a specified storage volume.
   * 
   * @param request - DeleteVolumeRequest
   * @returns DeleteVolumeResponse
   */
  async deleteVolume(volumeID: string, request: $_model.DeleteVolumeRequest): Promise<$_model.DeleteVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteVolumeWithOptions(volumeID, request, headers, runtime);
  }

  /**
   * Deletes a warm-up pool.
   * 
   * @param request - DeleteWarmPoolRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWarmPoolResponse
   */
  async deleteWarmPoolWithOptions(teamID: string, templateID: string, request: $_model.DeleteWarmPoolRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWarmPoolResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWarmPool",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}/warmPools/${$dara.URL.percentEncode(templateID)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DeleteWarmPoolResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWarmPoolResponse({}));
  }

  /**
   * Deletes a warm-up pool.
   * 
   * @param request - DeleteWarmPoolRequest
   * @returns DeleteWarmPoolResponse
   */
  async deleteWarmPool(teamID: string, templateID: string, request: $_model.DeleteWarmPoolRequest): Promise<$_model.DeleteWarmPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWarmPoolWithOptions(teamID, templateID, request, headers, runtime);
  }

  /**
   * Queries the details of a specified API key.
   * 
   * @param request - DescribeApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeApiKeyResponse
   */
  async describeApiKeyWithOptions(apiKeyID: string, request: $_model.DescribeApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeApiKey",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys/${$dara.URL.percentEncode(apiKeyID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeApiKeyResponse({}));
  }

  /**
   * Queries the details of a specified API key.
   * 
   * @param request - DescribeApiKeyRequest
   * @returns DescribeApiKeyResponse
   */
  async describeApiKey(apiKeyID: string, request: $_model.DescribeApiKeyRequest): Promise<$_model.DescribeApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeApiKeyWithOptions(apiKeyID, request, headers, runtime);
  }

  /**
   * Queries the quota configuration of a specified team.
   * 
   * @param request - DescribeQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeQuotaResponse
   */
  async describeQuotaWithOptions(request: $_model.DescribeQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagValue)) {
      query["tagValue"] = request.tagValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeQuota",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/quotas/tag`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeQuotaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeQuotaResponse({}));
  }

  /**
   * Queries the quota configuration of a specified team.
   * 
   * @param request - DescribeQuotaRequest
   * @returns DescribeQuotaResponse
   */
  async describeQuota(request: $_model.DescribeQuotaRequest): Promise<$_model.DescribeQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Queries the template cache.
   * 
   * @param request - DescribeTemplateCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTemplateCacheResponse
   */
  async describeTemplateCacheWithOptions(templateID: string, request: $_model.DescribeTemplateCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTemplateCacheResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTemplateCache",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/template-caches/${$dara.URL.percentEncode(templateID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTemplateCacheResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTemplateCacheResponse({}));
  }

  /**
   * Queries the template cache.
   * 
   * @param request - DescribeTemplateCacheRequest
   * @returns DescribeTemplateCacheResponse
   */
  async describeTemplateCache(templateID: string, request: $_model.DescribeTemplateCacheRequest): Promise<$_model.DescribeTemplateCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeTemplateCacheWithOptions(templateID, request, headers, runtime);
  }

  /**
   * Queries the warm pool.
   * 
   * @param request - DescribeWarmPoolRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeWarmPoolResponse
   */
  async describeWarmPoolWithOptions(teamID: string, templateID: string, request: $_model.DescribeWarmPoolRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeWarmPoolResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeWarmPool",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}/warmPools/${$dara.URL.percentEncode(templateID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeWarmPoolResponse>(await this.callApi(params, req, runtime), new $_model.DescribeWarmPoolResponse({}));
  }

  /**
   * Queries the warm pool.
   * 
   * @param request - DescribeWarmPoolRequest
   * @returns DescribeWarmPoolResponse
   */
  async describeWarmPool(teamID: string, templateID: string, request: $_model.DescribeWarmPoolRequest): Promise<$_model.DescribeWarmPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeWarmPoolWithOptions(teamID, templateID, request, headers, runtime);
  }

  /**
   * Queries custom domain names.
   * 
   * @param request - GetCustomDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomDomainResponse
   */
  async getCustomDomainWithOptions(domainName: string, request: $_model.GetCustomDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomDomainResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomDomain",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/custom-domains/${$dara.URL.percentEncode(domainName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomDomainResponse({}));
  }

  /**
   * Queries custom domain names.
   * 
   * @param request - GetCustomDomainRequest
   * @returns GetCustomDomainResponse
   */
  async getCustomDomain(domainName: string, request: $_model.GetCustomDomainRequest): Promise<$_model.GetCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCustomDomainWithOptions(domainName, request, headers, runtime);
  }

  /**
   * Queries monitoring metrics.
   * 
   * @remarks
   * Queries monitoring metrics at a specific point in time or retrieves trends over a period of time. You can query metrics by account, team, template, or sandbox. Each metric returns up to 200 time series, and a single request queries up to 100,000 nominal data points.
   * 
   * @param tmpReq - GetMetricDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMetricDataResponse
   */
  async getMetricDataWithOptions(tmpReq: $_model.GetMetricDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMetricDataResponse> {
    tmpReq.validate();
    let request = new $_model.GetMetricDataShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.groupBy)) {
      request.groupByShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.groupBy, "groupBy", "json");
    }

    if (!$dara.isNull(tmpReq.metricNames)) {
      request.metricNamesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.metricNames, "metricNames", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupByShrink)) {
      query["groupBy"] = request.groupByShrink;
    }

    if (!$dara.isNull(request.metricNamesShrink)) {
      query["metricNames"] = request.metricNamesShrink;
    }

    if (!$dara.isNull(request.period)) {
      query["period"] = request.period;
    }

    if (!$dara.isNull(request.sandboxID)) {
      query["sandboxID"] = request.sandboxID;
    }

    if (!$dara.isNull(request.sandboxPlan)) {
      query["sandboxPlan"] = request.sandboxPlan;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    if (!$dara.isNull(request.templateID)) {
      query["templateID"] = request.templateID;
    }

    if (!$dara.isNull(request.time)) {
      query["time"] = request.time;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMetricData",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/metrics`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMetricDataResponse>(await this.callApi(params, req, runtime), new $_model.GetMetricDataResponse({}));
  }

  /**
   * Queries monitoring metrics.
   * 
   * @remarks
   * Queries monitoring metrics at a specific point in time or retrieves trends over a period of time. You can query metrics by account, team, template, or sandbox. Each metric returns up to 200 time series, and a single request queries up to 100,000 nominal data points.
   * 
   * @param request - GetMetricDataRequest
   * @returns GetMetricDataResponse
   */
  async getMetricData(request: $_model.GetMetricDataRequest): Promise<$_model.GetMetricDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMetricDataWithOptions(request, headers, runtime);
  }

  /**
   * Queries resource usage.
   * 
   * @remarks
   * Queries the CPU, memory, and disk usage within a specified time range, including the disk usage of template caches and snapshots. You can view the cumulative usage for the interval, hourly usage, or daily usage. You can also group the results by team, template, snapshot, or sandbox plan.
   * 
   * @param tmpReq - GetResourceUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceUsageResponse
   */
  async getResourceUsageWithOptions(tmpReq: $_model.GetResourceUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceUsageResponse> {
    tmpReq.validate();
    let request = new $_model.GetResourceUsageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.groupBy)) {
      request.groupByShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.groupBy, "groupBy", "json");
    }

    if (!$dara.isNull(tmpReq.usageNames)) {
      request.usageNamesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.usageNames, "usageNames", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.granularity)) {
      query["granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.groupByShrink)) {
      query["groupBy"] = request.groupByShrink;
    }

    if (!$dara.isNull(request.sandboxPlan)) {
      query["sandboxPlan"] = request.sandboxPlan;
    }

    if (!$dara.isNull(request.snapshotID)) {
      query["snapshotID"] = request.snapshotID;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    if (!$dara.isNull(request.templateID)) {
      query["templateID"] = request.templateID;
    }

    if (!$dara.isNull(request.usageNamesShrink)) {
      query["usageNames"] = request.usageNamesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceUsage",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/resource-usage`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceUsageResponse({}));
  }

  /**
   * Queries resource usage.
   * 
   * @remarks
   * Queries the CPU, memory, and disk usage within a specified time range, including the disk usage of template caches and snapshots. You can view the cumulative usage for the interval, hourly usage, or daily usage. You can also group the results by team, template, snapshot, or sandbox plan.
   * 
   * @param request - GetResourceUsageRequest
   * @returns GetResourceUsageResponse
   */
  async getResourceUsage(request: $_model.GetResourceUsageRequest): Promise<$_model.GetResourceUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getResourceUsageWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a specified snapshot.
   * 
   * @remarks
   * Queries the details of a snapshot in a specified team by snapshot ID. The team ID is required. The snapshot must belong to the specified team, and must not be soft-deleted or expired. Otherwise, a 404 error is returned.
   * 
   * @param request - GetSnapshotRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSnapshotResponse
   */
  async getSnapshotWithOptions(snapshotID: string, request: $_model.GetSnapshotRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSnapshotResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSnapshot",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/snapshots/${$dara.URL.percentEncode(snapshotID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.GetSnapshotResponse({}));
  }

  /**
   * Queries the details of a specified snapshot.
   * 
   * @remarks
   * Queries the details of a snapshot in a specified team by snapshot ID. The team ID is required. The snapshot must belong to the specified team, and must not be soft-deleted or expired. Otherwise, a 404 error is returned.
   * 
   * @param request - GetSnapshotRequest
   * @returns GetSnapshotResponse
   */
  async getSnapshot(snapshotID: string, request: $_model.GetSnapshotRequest): Promise<$_model.GetSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSnapshotWithOptions(snapshotID, request, headers, runtime);
  }

  /**
   * Queries the details of a specified team.
   * 
   * @param request - GetTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTeamResponse
   */
  async getTeamWithOptions(teamID: string, request: $_model.GetTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTeamResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTeam",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTeamResponse>(await this.callApi(params, req, runtime), new $_model.GetTeamResponse({}));
  }

  /**
   * Queries the details of a specified team.
   * 
   * @param request - GetTeamRequest
   * @returns GetTeamResponse
   */
  async getTeam(teamID: string, request: $_model.GetTeamRequest): Promise<$_model.GetTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTeamWithOptions(teamID, request, headers, runtime);
  }

  /**
   * Queries a template.
   * 
   * @param request - GetTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTemplateResponse
   */
  async getTemplateWithOptions(templateID: string, request: $_model.GetTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTemplate",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/templates/${$dara.URL.percentEncode(templateID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetTemplateResponse({}));
  }

  /**
   * Queries a template.
   * 
   * @param request - GetTemplateRequest
   * @returns GetTemplateResponse
   */
  async getTemplate(templateID: string, request: $_model.GetTemplateRequest): Promise<$_model.GetTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTemplateWithOptions(templateID, request, headers, runtime);
  }

  /**
   * Queries the details of a specified storage volume.
   * 
   * @param request - GetVolumeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVolumeResponse
   */
  async getVolumeWithOptions(volumeID: string, request: $_model.GetVolumeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetVolumeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVolume",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/volumes/${$dara.URL.percentEncode(volumeID)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVolumeResponse>(await this.callApi(params, req, runtime), new $_model.GetVolumeResponse({}));
  }

  /**
   * Queries the details of a specified storage volume.
   * 
   * @param request - GetVolumeRequest
   * @returns GetVolumeResponse
   */
  async getVolume(volumeID: string, request: $_model.GetVolumeRequest): Promise<$_model.GetVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getVolumeWithOptions(volumeID, request, headers, runtime);
  }

  /**
   * Queries the list of API keys by using paging.
   * 
   * @param request - ListApiKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApiKeysResponse
   */
  async listApiKeysWithOptions(request: $_model.ListApiKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListApiKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiKeyName)) {
      query["apiKeyName"] = request.apiKeyName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupID)) {
      query["resourceGroupID"] = request.resourceGroupID;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    if (!$dara.isNull(request.userID)) {
      query["userID"] = request.userID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApiKeys",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApiKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListApiKeysResponse({}));
  }

  /**
   * Queries the list of API keys by using paging.
   * 
   * @param request - ListApiKeysRequest
   * @returns ListApiKeysResponse
   */
  async listApiKeys(request: $_model.ListApiKeysRequest): Promise<$_model.ListApiKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listApiKeysWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query of custom domain names.
   * 
   * @param request - ListCustomDomainsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomDomainsResponse
   */
  async listCustomDomainsWithOptions(request: $_model.ListCustomDomainsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomDomainsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "ListCustomDomains",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/custom-domains`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomDomainsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomDomainsResponse({}));
  }

  /**
   * Performs a paging query of custom domain names.
   * 
   * @param request - ListCustomDomainsRequest
   * @returns ListCustomDomainsResponse
   */
  async listCustomDomains(request: $_model.ListCustomDomainsRequest): Promise<$_model.ListCustomDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCustomDomainsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the quota configurations for the current account.
   * 
   * @param request - ListQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQuotaResponse
   */
  async listQuotaWithOptions(request: $_model.ListQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListQuotaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "ListQuota",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/quotas`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQuotaResponse>(await this.callApi(params, req, runtime), new $_model.ListQuotaResponse({}));
  }

  /**
   * Performs a paged query to retrieve the quota configurations for the current account.
   * 
   * @param request - ListQuotaRequest
   * @returns ListQuotaResponse
   */
  async listQuota(request: $_model.ListQuotaRequest): Promise<$_model.ListQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for snapshots under an account or a specified team by using paging.
   * 
   * @remarks
   * Lists snapshots that are visible to the current account, not soft-deleted, and not expired. You can filter the snapshots by teamID, source sandbox sandboxID, name, resource group resourceGroupID, and resource tags. The default value of maxResults is 20, and the maximum value is 100. nextToken is a keyset cursor. resourceGroupID cannot be used without teamID. totalCount may be omitted when filtering by name.
   * 
   * @param tmpReq - ListSnapshotsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSnapshotsResponse
   */
  async listSnapshotsWithOptions(tmpReq: $_model.ListSnapshotsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSnapshotsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSnapshotsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceTags)) {
      request.resourceTagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceTags, "resourceTags", "json");
    }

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

    if (!$dara.isNull(request.resourceGroupID)) {
      query["resourceGroupID"] = request.resourceGroupID;
    }

    if (!$dara.isNull(request.resourceTagsShrink)) {
      query["resourceTags"] = request.resourceTagsShrink;
    }

    if (!$dara.isNull(request.sandboxID)) {
      query["sandboxID"] = request.sandboxID;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSnapshots",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/snapshots`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSnapshotsResponse>(await this.callApi(params, req, runtime), new $_model.ListSnapshotsResponse({}));
  }

  /**
   * Performs a paged query for snapshots under an account or a specified team by using paging.
   * 
   * @remarks
   * Lists snapshots that are visible to the current account, not soft-deleted, and not expired. You can filter the snapshots by teamID, source sandbox sandboxID, name, resource group resourceGroupID, and resource tags. The default value of maxResults is 20, and the maximum value is 100. nextToken is a keyset cursor. resourceGroupID cannot be used without teamID. totalCount may be omitted when filtering by name.
   * 
   * @param request - ListSnapshotsRequest
   * @returns ListSnapshotsResponse
   */
  async listSnapshots(request: $_model.ListSnapshotsRequest): Promise<$_model.ListSnapshotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSnapshotsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the team list by using paging.
   * 
   * @param request - ListTeamsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTeamsResponse
   */
  async listTeamsWithOptions(request: $_model.ListTeamsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTeamsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.plan)) {
      query["plan"] = request.plan;
    }

    if (!$dara.isNull(request.resourceGroupID)) {
      query["resourceGroupID"] = request.resourceGroupID;
    }

    if (!$dara.isNull(request.teamName)) {
      query["teamName"] = request.teamName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTeams",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTeamsResponse>(await this.callApi(params, req, runtime), new $_model.ListTeamsResponse({}));
  }

  /**
   * Queries the team list by using paging.
   * 
   * @param request - ListTeamsRequest
   * @returns ListTeamsResponse
   */
  async listTeams(request: $_model.ListTeamsRequest): Promise<$_model.ListTeamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTeamsWithOptions(request, headers, runtime);
  }

  /**
   * Queries template caches by paging.
   * 
   * @param request - ListTemplateCacheRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTemplateCacheResponse
   */
  async listTemplateCacheWithOptions(request: $_model.ListTemplateCacheRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTemplateCacheResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    if (!$dara.isNull(request.templateID)) {
      query["templateID"] = request.templateID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTemplateCache",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/template-caches`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTemplateCacheResponse>(await this.callApi(params, req, runtime), new $_model.ListTemplateCacheResponse({}));
  }

  /**
   * Queries template caches by paging.
   * 
   * @param request - ListTemplateCacheRequest
   * @returns ListTemplateCacheResponse
   */
  async listTemplateCache(request: $_model.ListTemplateCacheRequest): Promise<$_model.ListTemplateCacheResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTemplateCacheWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query to retrieve the template list.
   * 
   * @param tmpReq - ListTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTemplatesResponse
   */
  async listTemplatesWithOptions(tmpReq: $_model.ListTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceTags)) {
      request.resourceTagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceTags, "resourceTags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceTagsShrink)) {
      query["resourceTags"] = request.resourceTagsShrink;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTemplates",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/templates`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListTemplatesResponse({}));
  }

  /**
   * Performs a paging query to retrieve the template list.
   * 
   * @param request - ListTemplatesRequest
   * @returns ListTemplatesResponse
   */
  async listTemplates(request: $_model.ListTemplatesRequest): Promise<$_model.ListTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of storage volumes by using paging.
   * 
   * @param request - ListVolumesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVolumesResponse
   */
  async listVolumesWithOptions(request: $_model.ListVolumesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListVolumesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupID)) {
      query["resourceGroupID"] = request.resourceGroupID;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.storageClass)) {
      query["storageClass"] = request.storageClass;
    }

    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    if (!$dara.isNull(request.userID)) {
      query["userID"] = request.userID;
    }

    if (!$dara.isNull(request.volumeName)) {
      query["volumeName"] = request.volumeName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVolumes",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/volumes`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVolumesResponse>(await this.callApi(params, req, runtime), new $_model.ListVolumesResponse({}));
  }

  /**
   * Queries a list of storage volumes by using paging.
   * 
   * @param request - ListVolumesRequest
   * @returns ListVolumesResponse
   */
  async listVolumes(request: $_model.ListVolumesRequest): Promise<$_model.ListVolumesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listVolumesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of warm pools.
   * 
   * @param request - ListWarmPoolsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWarmPoolsResponse
   */
  async listWarmPoolsWithOptions(teamID: string, request: $_model.ListWarmPoolsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWarmPoolsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "ListWarmPools",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}/warmPools`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWarmPoolsResponse>(await this.callApi(params, req, runtime), new $_model.ListWarmPoolsResponse({}));
  }

  /**
   * Queries the list of warm pools.
   * 
   * @param request - ListWarmPoolsRequest
   * @returns ListWarmPoolsResponse
   */
  async listWarmPools(teamID: string, request: $_model.ListWarmPoolsRequest): Promise<$_model.ListWarmPoolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWarmPoolsWithOptions(teamID, request, headers, runtime);
  }

  /**
   * Resets a specified API key.
   * 
   * @remarks
   * Rotates the credential value of an API key while retaining the original API key ID, IP address whitelist, IP address blacklist, and vpcBindings source policy. The apiKey field in the response returns the retained policy.
   * 
   * @param request - ResetApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetApiKeyResponse
   */
  async resetApiKeyWithOptions(apiKeyID: string, request: $_model.ResetApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetApiKey",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys/${$dara.URL.percentEncode(apiKeyID)}/reset`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.ResetApiKeyResponse({}));
  }

  /**
   * Resets a specified API key.
   * 
   * @remarks
   * Rotates the credential value of an API key while retaining the original API key ID, IP address whitelist, IP address blacklist, and vpcBindings source policy. The apiKey field in the response returns the retained policy.
   * 
   * @param request - ResetApiKeyRequest
   * @returns ResetApiKeyResponse
   */
  async resetApiKey(apiKeyID: string, request: $_model.ResetApiKeyRequest): Promise<$_model.ResetApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetApiKeyWithOptions(apiKeyID, request, headers, runtime);
  }

  /**
   * Updates the configuration of a specified API key.
   * 
   * @remarks
   * Updates an API key. IP blacklists and whitelists follow a paired replacement rule. If you commit a non-null array for one list and omit the other list or set it to null, the omitted list is cleared. If both lists are omitted or set to null, they are retained. The vpcBindings field is updated independently. If it is omitted or set to null, the current value is retained. A non-empty array replaces the current value, and an empty array [] clears it. Updates to IP addresses and VPCs do not clear each other. Source restrictions are retained if the source is null or if you update only other fields. An empty request body {} clears the IP address whitelist, IP blacklist, and VPC restrictions. You can also explicitly commit empty IP and VPC arrays to clear all source restrictions. To update the access policy, you must commit only the permissionPolicy and expectedPolicyVersion fields. Do not include other fields, including source fields with null values.
   * 
   * @param request - UpdateApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApiKeyResponse
   */
  async updateApiKeyWithOptions(apiKeyID: string, request: $_model.UpdateApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateApiKey",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/api-keys/${$dara.URL.percentEncode(apiKeyID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApiKeyResponse({}));
  }

  /**
   * Updates the configuration of a specified API key.
   * 
   * @remarks
   * Updates an API key. IP blacklists and whitelists follow a paired replacement rule. If you commit a non-null array for one list and omit the other list or set it to null, the omitted list is cleared. If both lists are omitted or set to null, they are retained. The vpcBindings field is updated independently. If it is omitted or set to null, the current value is retained. A non-empty array replaces the current value, and an empty array [] clears it. Updates to IP addresses and VPCs do not clear each other. Source restrictions are retained if the source is null or if you update only other fields. An empty request body {} clears the IP address whitelist, IP blacklist, and VPC restrictions. You can also explicitly commit empty IP and VPC arrays to clear all source restrictions. To update the access policy, you must commit only the permissionPolicy and expectedPolicyVersion fields. Do not include other fields, including source fields with null values.
   * 
   * @param request - UpdateApiKeyRequest
   * @returns UpdateApiKeyResponse
   */
  async updateApiKey(apiKeyID: string, request: $_model.UpdateApiKeyRequest): Promise<$_model.UpdateApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateApiKeyWithOptions(apiKeyID, request, headers, runtime);
  }

  /**
   * Updates a custom domain name.
   * 
   * @param request - UpdateCustomDomainRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCustomDomainResponse
   */
  async updateCustomDomainWithOptions(domainName: string, request: $_model.UpdateCustomDomainRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCustomDomainResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCustomDomain",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/custom-domains/${$dara.URL.percentEncode(domainName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCustomDomainResponse({}));
  }

  /**
   * Updates a custom domain name.
   * 
   * @param request - UpdateCustomDomainRequest
   * @returns UpdateCustomDomainResponse
   */
  async updateCustomDomain(domainName: string, request: $_model.UpdateCustomDomainRequest): Promise<$_model.UpdateCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateCustomDomainWithOptions(domainName, request, headers, runtime);
  }

  /**
   * Updates the quota configuration.
   * 
   * @param request - UpdateQuotaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQuotaResponse
   */
  async updateQuotaWithOptions(request: $_model.UpdateQuotaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQuotaResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQuota",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/quotas/tag`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQuotaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQuotaResponse({}));
  }

  /**
   * Updates the quota configuration.
   * 
   * @param request - UpdateQuotaRequest
   * @returns UpdateQuotaResponse
   */
  async updateQuota(request: $_model.UpdateQuotaRequest): Promise<$_model.UpdateQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateQuotaWithOptions(request, headers, runtime);
  }

  /**
   * Updates the information of a specified team.
   * 
   * @param request - UpdateTeamRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTeamResponse
   */
  async updateTeamWithOptions(teamID: string, request: $_model.UpdateTeamRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTeamResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTeam",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTeamResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTeamResponse({}));
  }

  /**
   * Updates the information of a specified team.
   * 
   * @param request - UpdateTeamRequest
   * @returns UpdateTeamResponse
   */
  async updateTeam(teamID: string, request: $_model.UpdateTeamRequest): Promise<$_model.UpdateTeamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTeamWithOptions(teamID, request, headers, runtime);
  }

  /**
   * Updates a template.
   * 
   * @remarks
   * Updates a template. For runtimeConfig.vpcBindings, you can omit the field or set it to null to retain the current bindings, provide a non-empty array to replace the entire list, or provide an empty array [] to clear the list. The new list takes effect when the new version is successfully built. Existing sandboxes continue to use the original configuration. If the build fails, the original effective version is retained.
   * 
   * @param request - UpdateTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTemplateResponse
   */
  async updateTemplateWithOptions(templateID: string, request: $_model.UpdateTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTemplate",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/templates/${$dara.URL.percentEncode(templateID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTemplateResponse({}));
  }

  /**
   * Updates a template.
   * 
   * @remarks
   * Updates a template. For runtimeConfig.vpcBindings, you can omit the field or set it to null to retain the current bindings, provide a non-empty array to replace the entire list, or provide an empty array [] to clear the list. The new list takes effect when the new version is successfully built. Existing sandboxes continue to use the original configuration. If the build fails, the original effective version is retained.
   * 
   * @param request - UpdateTemplateRequest
   * @returns UpdateTemplateResponse
   */
  async updateTemplate(templateID: string, request: $_model.UpdateTemplateRequest): Promise<$_model.UpdateTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTemplateWithOptions(templateID, request, headers, runtime);
  }

  /**
   * Updates the configuration of a specified storage volume.
   * 
   * @param request - UpdateVolumeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVolumeResponse
   */
  async updateVolumeWithOptions(volumeID: string, request: $_model.UpdateVolumeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVolumeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.teamID)) {
      query["teamID"] = request.teamID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVolume",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/volumes/${$dara.URL.percentEncode(volumeID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVolumeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVolumeResponse({}));
  }

  /**
   * Updates the configuration of a specified storage volume.
   * 
   * @param request - UpdateVolumeRequest
   * @returns UpdateVolumeResponse
   */
  async updateVolume(volumeID: string, request: $_model.UpdateVolumeRequest): Promise<$_model.UpdateVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateVolumeWithOptions(volumeID, request, headers, runtime);
  }

  /**
   * Updates the capacity policy of a warm pool.
   * 
   * @param request - UpdateWarmPoolRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWarmPoolResponse
   */
  async updateWarmPoolWithOptions(teamID: string, templateID: string, request: $_model.UpdateWarmPoolRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWarmPoolResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWarmPool",
      version: "2026-08-20",
      protocol: "HTTPS",
      pathname: `/pop/2026-08-20/teams/${$dara.URL.percentEncode(teamID)}/warmPools/${$dara.URL.percentEncode(templateID)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWarmPoolResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWarmPoolResponse({}));
  }

  /**
   * Updates the capacity policy of a warm pool.
   * 
   * @param request - UpdateWarmPoolRequest
   * @returns UpdateWarmPoolResponse
   */
  async updateWarmPool(teamID: string, templateID: string, request: $_model.UpdateWarmPoolRequest): Promise<$_model.UpdateWarmPoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWarmPoolWithOptions(teamID, templateID, request, headers, runtime);
  }

}
