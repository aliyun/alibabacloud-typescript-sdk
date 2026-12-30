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
    this._productId = "ModelStudio";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("modelstudio", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates an account and directly adds a member.
   * 
   * @param request - AddOrganizationMemberRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddOrganizationMemberResponse
   */
  async addOrganizationMemberWithOptions(request: $_model.AddOrganizationMemberRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddOrganizationMemberResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.orgRoleCode)) {
      query["OrgRoleCode"] = request.orgRoleCode;
    }

    if (!$dara.isNull(request.specType)) {
      query["SpecType"] = request.specType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddOrganizationMember",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization/member-additions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddOrganizationMemberResponse>(await this.callApi(params, req, runtime), new $_model.AddOrganizationMemberResponse({}));
  }

  /**
   * Creates an account and directly adds a member.
   * 
   * @param request - AddOrganizationMemberRequest
   * @returns AddOrganizationMemberResponse
   */
  async addOrganizationMember(request: $_model.AddOrganizationMemberRequest): Promise<$_model.AddOrganizationMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addOrganizationMemberWithOptions(request, headers, runtime);
  }

  /**
   * Assigns seats to member accounts in batches.
   * 
   * @param request - BatchAssignSeatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchAssignSeatsResponse
   */
  async batchAssignSeatsWithOptions(request: $_model.BatchAssignSeatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchAssignSeatsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.locale)) {
      query["Locale"] = request.locale;
    }

    if (!$dara.isNull(request.seatType)) {
      query["SeatType"] = request.seatType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchAssignSeats",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/subscription/seat-assignments`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchAssignSeatsResponse>(await this.callApi(params, req, runtime), new $_model.BatchAssignSeatsResponse({}));
  }

  /**
   * Assigns seats to member accounts in batches.
   * 
   * @param request - BatchAssignSeatsRequest
   * @returns BatchAssignSeatsResponse
   */
  async batchAssignSeats(request: $_model.BatchAssignSeatsRequest): Promise<$_model.BatchAssignSeatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchAssignSeatsWithOptions(request, headers, runtime);
  }

  /**
   * Revokes member-level seats in bulk.
   * 
   * @param tmpReq - BatchRevokeSeatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchRevokeSeatsResponse
   */
  async batchRevokeSeatsWithOptions(tmpReq: $_model.BatchRevokeSeatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchRevokeSeatsResponse> {
    tmpReq.validate();
    let request = new $_model.BatchRevokeSeatsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.items)) {
      request.itemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.items, "Items", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.itemsShrink)) {
      query["Items"] = request.itemsShrink;
    }

    if (!$dara.isNull(request.locale)) {
      query["Locale"] = request.locale;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchRevokeSeats",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/subscription/seat-revocations`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchRevokeSeatsResponse>(await this.callApi(params, req, runtime), new $_model.BatchRevokeSeatsResponse({}));
  }

  /**
   * Revokes member-level seats in bulk.
   * 
   * @param request - BatchRevokeSeatsRequest
   * @returns BatchRevokeSeatsResponse
   */
  async batchRevokeSeats(request: $_model.BatchRevokeSeatsRequest): Promise<$_model.BatchRevokeSeatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchRevokeSeatsWithOptions(request, headers, runtime);
  }

  /**
   * Creates an API key as an authentication credential before you use large models or applications in Alibaba Cloud Model Studio.
   * 
   * @param request - CreateApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApiKeyResponse
   */
  async createApiKeyWithOptions(request: $_model.CreateApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApiKeyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      query["description"] = request.description;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.auth)) {
      body["auth"] = request.auth;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateApiKeyResponse({}));
  }

  /**
   * Creates an API key as an authentication credential before you use large models or applications in Alibaba Cloud Model Studio.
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
   * Creates an invitation link for a TokenPlan member.
   * 
   * @remarks
   * A user can have only one valid invitation link.
   * If the user already has a valid invitation link, this operation returns the existing link.
   * To create a new link, call the RevokeTokenPlanInviteLink operation to invalidate the current link.
   * This operation returns only the generated token. The invitation link is concatenated in the following format: `https://{host}/accept-invite?token=[token]&orgId=[orgId]`.
   * * For the China site, the host is tokenplan-enterprise.bailian.aliyunportal.com.
   * * For the international site, the host is tokenplan-enterprise.modelstudio.aliyunportal.com.
   * 
   * @param request - CreateTokenPlanInviteLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTokenPlanInviteLinkResponse
   */
  async createTokenPlanInviteLinkWithOptions(request: $_model.CreateTokenPlanInviteLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTokenPlanInviteLinkResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expireType)) {
      query["ExpireType"] = request.expireType;
    }

    if (!$dara.isNull(request.ssoSource)) {
      query["SsoSource"] = request.ssoSource;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTokenPlanInviteLink",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/invite/link/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTokenPlanInviteLinkResponse>(await this.callApi(params, req, runtime), new $_model.CreateTokenPlanInviteLinkResponse({}));
  }

  /**
   * Creates an invitation link for a TokenPlan member.
   * 
   * @remarks
   * A user can have only one valid invitation link.
   * If the user already has a valid invitation link, this operation returns the existing link.
   * To create a new link, call the RevokeTokenPlanInviteLink operation to invalidate the current link.
   * This operation returns only the generated token. The invitation link is concatenated in the following format: `https://{host}/accept-invite?token=[token]&orgId=[orgId]`.
   * * For the China site, the host is tokenplan-enterprise.bailian.aliyunportal.com.
   * * For the international site, the host is tokenplan-enterprise.modelstudio.aliyunportal.com.
   * 
   * @param request - CreateTokenPlanInviteLinkRequest
   * @returns CreateTokenPlanInviteLinkResponse
   */
  async createTokenPlanInviteLink(request: $_model.CreateTokenPlanInviteLinkRequest): Promise<$_model.CreateTokenPlanInviteLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTokenPlanInviteLinkWithOptions(request, headers, runtime);
  }

  /**
   * Creates a UAC API key.
   * 
   * @param request - CreateTokenPlanKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTokenPlanKeyResponse
   */
  async createTokenPlanKeyWithOptions(request: $_model.CreateTokenPlanKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTokenPlanKeyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountId)) {
      query["AccountId"] = request.accountId;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTokenPlanKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/api-keys`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTokenPlanKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateTokenPlanKeyResponse({}));
  }

  /**
   * Creates a UAC API key.
   * 
   * @param request - CreateTokenPlanKeyRequest
   * @returns CreateTokenPlanKeyResponse
   */
  async createTokenPlanKey(request: $_model.CreateTokenPlanKeyRequest): Promise<$_model.CreateTokenPlanKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTokenPlanKeyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a workspace.
   * 
   * @param request - CreateWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkspaceResponse
   */
  async createWorkspaceWithOptions(request: $_model.CreateWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkspaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serviceSite)) {
      query["serviceSite"] = request.serviceSite;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["workspaceName"] = request.workspaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkspace",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/workspaces`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkspaceResponse({}));
  }

  /**
   * Creates a workspace.
   * 
   * @param request - CreateWorkspaceRequest
   * @returns CreateWorkspaceResponse
   */
  async createWorkspace(request: $_model.CreateWorkspaceRequest): Promise<$_model.CreateWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkspaceWithOptions(request, headers, runtime);
  }

  /**
   * Deletes an authentication API key.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApiKeyResponse
   */
  async deleteApiKeyWithOptions(apiKeyId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApiKeyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApiKeyResponse({}));
  }

  /**
   * Deletes an authentication API key.
   * @returns DeleteApiKeyResponse
   */
  async deleteApiKey(apiKeyId: string): Promise<$_model.DeleteApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteApiKeyWithOptions(apiKeyId, headers, runtime);
  }

  /**
   * Deletes a workspace.
   * 
   * @remarks
   * You can delete a workspace only if it meets the following conditional requirements:
   * 1. The workspace is not the default workspace.
   * 2. The workspace is not used to purchase other services, such as AMB.
   * 3. The workspace is not granted to Resource Access Management (RAM) users or RAM roles in permission management.
   * 4. No resources exist in the workspace, such as API keys, model deployments, or knowledge bases.
   * 
   * @param request - DeleteWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspaceWithOptions(workspaceId: string, request: $_model.DeleteWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkspaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkspace",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/workspaces/${$dara.URL.percentEncode(workspaceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkspaceResponse({}));
  }

  /**
   * Deletes a workspace.
   * 
   * @remarks
   * You can delete a workspace only if it meets the following conditional requirements:
   * 1. The workspace is not the default workspace.
   * 2. The workspace is not used to purchase other services, such as AMB.
   * 3. The workspace is not granted to Resource Access Management (RAM) users or RAM roles in permission management.
   * 4. No resources exist in the workspace, such as API keys, model deployments, or knowledge bases.
   * 
   * @param request - DeleteWorkspaceRequest
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspace(workspaceId: string, request: $_model.DeleteWorkspaceRequest): Promise<$_model.DeleteWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkspaceWithOptions(workspaceId, request, headers, runtime);
  }

  /**
   * Disables an API key.
   * 
   * @remarks
   * You cannot disable an API key repeatedly.
   * 
   * @param request - DisableApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableApiKeyResponse
   */
  async disableApiKeyWithOptions(apiKeyId: string, request: $_model.DisableApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.DisableApiKeyResponse({}));
  }

  /**
   * Disables an API key.
   * 
   * @remarks
   * You cannot disable an API key repeatedly.
   * 
   * @param request - DisableApiKeyRequest
   * @returns DisableApiKeyResponse
   */
  async disableApiKey(apiKeyId: string, request: $_model.DisableApiKeyRequest): Promise<$_model.DisableApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableApiKeyWithOptions(apiKeyId, request, headers, runtime);
  }

  /**
   * Performs a shutdown of log delivery of audit logs or inference logs for all models in a specified workspace.
   * 
   * @remarks
   * This operation performs a shutdown of log delivery of audit logs or inference logs for all models in a specified workspace.
   * ### Before you begin
   * The identity used to invoke the operation must have access permissions to the target workspace. Before the shutdown of audit logs, you must first perform a shutdown of inference logs for the same workspace.
   * ### Usage notes
   * - Currently, only `resourceType=model` and `resourceId=all` are supported.
   * - If both audit logs and inference logs are enabled, invoke this operation with `telemetryType=InferenceLog` first, and then invoke it with `telemetryType=AuditLog`.
   * - Repeated invocations with the same configuration after shutdown do not update the configuration again. However, concurrent changes may still return a fault indicating that status changes are too frequent.
   * - This operation performs a shutdown of the log delivery configuration. The retention of historical logs is managed by the data retention policy in Simple Log Service.
   * - After a successful invocation, you can query the configuration by using `GetTelemetrySettings`. To re-enable the configuration, invoke `EnableTelemetry`.
   * 
   * @param request - DisableTelemetryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableTelemetryResponse
   */
  async disableTelemetryWithOptions(request: $_model.DisableTelemetryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableTelemetryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.telemetryType)) {
      query["telemetryType"] = request.telemetryType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableTelemetry",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/telemetry-settings/disable`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableTelemetryResponse>(await this.callApi(params, req, runtime), new $_model.DisableTelemetryResponse({}));
  }

  /**
   * Performs a shutdown of log delivery of audit logs or inference logs for all models in a specified workspace.
   * 
   * @remarks
   * This operation performs a shutdown of log delivery of audit logs or inference logs for all models in a specified workspace.
   * ### Before you begin
   * The identity used to invoke the operation must have access permissions to the target workspace. Before the shutdown of audit logs, you must first perform a shutdown of inference logs for the same workspace.
   * ### Usage notes
   * - Currently, only `resourceType=model` and `resourceId=all` are supported.
   * - If both audit logs and inference logs are enabled, invoke this operation with `telemetryType=InferenceLog` first, and then invoke it with `telemetryType=AuditLog`.
   * - Repeated invocations with the same configuration after shutdown do not update the configuration again. However, concurrent changes may still return a fault indicating that status changes are too frequent.
   * - This operation performs a shutdown of the log delivery configuration. The retention of historical logs is managed by the data retention policy in Simple Log Service.
   * - After a successful invocation, you can query the configuration by using `GetTelemetrySettings`. To re-enable the configuration, invoke `EnableTelemetry`.
   * 
   * @param request - DisableTelemetryRequest
   * @returns DisableTelemetryResponse
   */
  async disableTelemetry(request: $_model.DisableTelemetryRequest): Promise<$_model.DisableTelemetryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableTelemetryWithOptions(request, headers, runtime);
  }

  /**
   * Enables an API key.
   * 
   * @remarks
   * You cannot enable an API key multiple times.
   * 
   * @param request - EnableApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableApiKeyResponse
   */
  async enableApiKeyWithOptions(apiKeyId: string, request: $_model.EnableApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.EnableApiKeyResponse({}));
  }

  /**
   * Enables an API key.
   * 
   * @remarks
   * You cannot enable an API key multiple times.
   * 
   * @param request - EnableApiKeyRequest
   * @returns EnableApiKeyResponse
   */
  async enableApiKey(apiKeyId: string, request: $_model.EnableApiKeyRequest): Promise<$_model.EnableApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableApiKeyWithOptions(apiKeyId, request, headers, runtime);
  }

  /**
   * Enables audit or inference log delivery for all models in a specified workspace.
   * 
   * @remarks
   * *Make sure that you fully understand the [Billable methods and pricing](https://www.alibabacloud.com/help/en/sls/billing-overview/) of Simple Log Service before you invoke this operation.**
   * This operation enables model log telemetry for a specified workspace and configures log delivery to a log storage instance after initialization.
   * The following telemetry types are supported:
   * - **Model audit logs**: Records information such as the request identity, model name, duration, invocation status, and usage of model invocations.
   * - **Model inference logs**: Records the input and output information of model invocations.
   * ### Before you begin
   * 1. Simple Log Service is activated, and the service-linked role for Simple Log Service is authorized.
   * 2. The caller has access permissions to the target workspace.
   * 3. You have called `InitTelemetryStoreInstance` to initialize the storage instance for the corresponding log type, and confirmed that `instanceStatus` is `Ready` by calling `GetTelemetryStoreInstance`.
   * 4. Before enabling inference logs, you must first enable audit logs for the same workspace.
   * The mapping between the log types of this operation and the storage instance operations is as follows:
   * | `telemetryType` of this operation | `serviceType` of the storage instance operation |
   * |---|---|
   * | `AuditLog` | `ModelAuditLog` |
   * | `InferenceLog` | `ModelInferenceLog` |
   * ### Usage notes
   * - Currently, log delivery can only be enabled for all models in the target workspace. `resourceType` must be set to `model`, and `resourceId` must be set to `all`.
   * - You must call this operation separately to enable audit logs and inference logs.
   * - Repeated calls with the same configuration that is already enabled do not update the configuration again. Concurrent changes may still return an error indicating that the status changes too frequently.
   * - After a successful call, you can query the telemetry settings by calling `GetTelemetrySettings` and disable log delivery by calling `DisableTelemetry`.
   * 
   * @param request - EnableTelemetryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableTelemetryResponse
   */
  async enableTelemetryWithOptions(request: $_model.EnableTelemetryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableTelemetryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.telemetryType)) {
      query["telemetryType"] = request.telemetryType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableTelemetry",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/telemetry-settings/enable`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableTelemetryResponse>(await this.callApi(params, req, runtime), new $_model.EnableTelemetryResponse({}));
  }

  /**
   * Enables audit or inference log delivery for all models in a specified workspace.
   * 
   * @remarks
   * *Make sure that you fully understand the [Billable methods and pricing](https://www.alibabacloud.com/help/en/sls/billing-overview/) of Simple Log Service before you invoke this operation.**
   * This operation enables model log telemetry for a specified workspace and configures log delivery to a log storage instance after initialization.
   * The following telemetry types are supported:
   * - **Model audit logs**: Records information such as the request identity, model name, duration, invocation status, and usage of model invocations.
   * - **Model inference logs**: Records the input and output information of model invocations.
   * ### Before you begin
   * 1. Simple Log Service is activated, and the service-linked role for Simple Log Service is authorized.
   * 2. The caller has access permissions to the target workspace.
   * 3. You have called `InitTelemetryStoreInstance` to initialize the storage instance for the corresponding log type, and confirmed that `instanceStatus` is `Ready` by calling `GetTelemetryStoreInstance`.
   * 4. Before enabling inference logs, you must first enable audit logs for the same workspace.
   * The mapping between the log types of this operation and the storage instance operations is as follows:
   * | `telemetryType` of this operation | `serviceType` of the storage instance operation |
   * |---|---|
   * | `AuditLog` | `ModelAuditLog` |
   * | `InferenceLog` | `ModelInferenceLog` |
   * ### Usage notes
   * - Currently, log delivery can only be enabled for all models in the target workspace. `resourceType` must be set to `model`, and `resourceId` must be set to `all`.
   * - You must call this operation separately to enable audit logs and inference logs.
   * - Repeated calls with the same configuration that is already enabled do not update the configuration again. Concurrent changes may still return an error indicating that the status changes too frequently.
   * - After a successful call, you can query the telemetry settings by calling `GetTelemetrySettings` and disable log delivery by calling `DisableTelemetry`.
   * 
   * @param request - EnableTelemetryRequest
   * @returns EnableTelemetryResponse
   */
  async enableTelemetry(request: $_model.EnableTelemetryRequest): Promise<$_model.EnableTelemetryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableTelemetryWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the information about a specified API key.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApiKeyResponse
   */
  async getApiKeyWithOptions(apiKeyId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetApiKeyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetApiKeyResponse({}));
  }

  /**
   * Retrieves the information about a specified API key.
   * @returns GetApiKeyResponse
   */
  async getApiKey(apiKeyId: string): Promise<$_model.GetApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getApiKeyWithOptions(apiKeyId, headers, runtime);
  }

  /**
   * Queries the billing overview.
   * 
   * @param tmpReq - GetBillingOverviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBillingOverviewResponse
   */
  async getBillingOverviewWithOptions(tmpReq: $_model.GetBillingOverviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBillingOverviewResponse> {
    tmpReq.validate();
    let request = new $_model.GetBillingOverviewShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "filter", "json");
    }

    if (!$dara.isNull(tmpReq.groupBy)) {
      request.groupByShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.groupBy, "groupBy", "json");
    }

    if (!$dara.isNull(tmpReq.timePeriod)) {
      request.timePeriodShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.timePeriod, "timePeriod", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.billMonth)) {
      query["billMonth"] = request.billMonth;
    }

    if (!$dara.isNull(request.filterShrink)) {
      query["filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.granularity)) {
      query["granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.groupByShrink)) {
      query["groupBy"] = request.groupByShrink;
    }

    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.timePeriodShrink)) {
      query["timePeriod"] = request.timePeriodShrink;
    }

    if (!$dara.isNull(request.topNum)) {
      query["topNum"] = request.topNum;
    }

    if (!$dara.isNull(request.zeroFilter)) {
      query["zeroFilter"] = request.zeroFilter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBillingOverview",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/billing/overview`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBillingOverviewResponse>(await this.callApi(params, req, runtime), new $_model.GetBillingOverviewResponse({}));
  }

  /**
   * Queries the billing overview.
   * 
   * @param request - GetBillingOverviewRequest
   * @returns GetBillingOverviewResponse
   */
  async getBillingOverview(request: $_model.GetBillingOverviewRequest): Promise<$_model.GetBillingOverviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBillingOverviewWithOptions(request, headers, runtime);
  }

  /**
   * Queries billing trends.
   * 
   * @param tmpReq - GetBillingTrendRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBillingTrendResponse
   */
  async getBillingTrendWithOptions(tmpReq: $_model.GetBillingTrendRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBillingTrendResponse> {
    tmpReq.validate();
    let request = new $_model.GetBillingTrendShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "filter", "json");
    }

    if (!$dara.isNull(tmpReq.groupBy)) {
      request.groupByShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.groupBy, "groupBy", "json");
    }

    if (!$dara.isNull(tmpReq.timePeriod)) {
      request.timePeriodShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.timePeriod, "timePeriod", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterShrink)) {
      query["filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.granularity)) {
      query["granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.groupByShrink)) {
      query["groupBy"] = request.groupByShrink;
    }

    if (!$dara.isNull(request.includeHistoryPeriod)) {
      query["includeHistoryPeriod"] = request.includeHistoryPeriod;
    }

    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.timePeriodShrink)) {
      query["timePeriod"] = request.timePeriodShrink;
    }

    if (!$dara.isNull(request.topNum)) {
      query["topNum"] = request.topNum;
    }

    if (!$dara.isNull(request.zeroFilter)) {
      query["zeroFilter"] = request.zeroFilter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBillingTrend",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/billing/trend`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBillingTrendResponse>(await this.callApi(params, req, runtime), new $_model.GetBillingTrendResponse({}));
  }

  /**
   * Queries billing trends.
   * 
   * @param request - GetBillingTrendRequest
   * @returns GetBillingTrendResponse
   */
  async getBillingTrend(request: $_model.GetBillingTrendRequest): Promise<$_model.GetBillingTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBillingTrendWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of a specified organization.
   * 
   * @remarks
   * Retrieves the details of a specified organization by using the organization ID.
   * 
   * @param request - GetOrganizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOrganizationResponse
   */
  async getOrganizationWithOptions(request: $_model.GetOrganizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOrganizationResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOrganization",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOrganizationResponse>(await this.callApi(params, req, runtime), new $_model.GetOrganizationResponse({}));
  }

  /**
   * Retrieves the details of a specified organization.
   * 
   * @remarks
   * Retrieves the details of a specified organization by using the organization ID.
   * 
   * @param request - GetOrganizationRequest
   * @returns GetOrganizationResponse
   */
  async getOrganization(request: $_model.GetOrganizationRequest): Promise<$_model.GetOrganizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOrganizationWithOptions(request, headers, runtime);
  }

  /**
   * Queries the statistics information of organization members, including the total number of members, the number of administrators, the number of regular members, the number of members with allocated seats, and the number of members without allocated seats.
   * 
   * @param request - GetOrganizationMemberSeatStatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOrganizationMemberSeatStatsResponse
   */
  async getOrganizationMemberSeatStatsWithOptions(request: $_model.GetOrganizationMemberSeatStatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOrganizationMemberSeatStatsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOrganizationMemberSeatStats",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization/member-seat-stats`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOrganizationMemberSeatStatsResponse>(await this.callApi(params, req, runtime), new $_model.GetOrganizationMemberSeatStatsResponse({}));
  }

  /**
   * Queries the statistics information of organization members, including the total number of members, the number of administrators, the number of regular members, the number of members with allocated seats, and the number of members without allocated seats.
   * 
   * @param request - GetOrganizationMemberSeatStatsRequest
   * @returns GetOrganizationMemberSeatStatsResponse
   */
  async getOrganizationMemberSeatStats(request: $_model.GetOrganizationMemberSeatStatsRequest): Promise<$_model.GetOrganizationMemberSeatStatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOrganizationMemberSeatStatsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on seat details with paging.
   * 
   * @param request - GetSubscriptionSeatDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubscriptionSeatDetailsResponse
   */
  async getSubscriptionSeatDetailsWithOptions(request: $_model.GetSubscriptionSeatDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubscriptionSeatDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceCode)) {
      query["InstanceCode"] = request.instanceCode;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryAssigned)) {
      query["QueryAssigned"] = request.queryAssigned;
    }

    if (!$dara.isNull(request.seatId)) {
      query["SeatId"] = request.seatId;
    }

    if (!$dara.isNull(request.seatType)) {
      query["SeatType"] = request.seatType;
    }

    if (!$dara.isNull(request.statusList)) {
      query["StatusList"] = request.statusList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubscriptionSeatDetails",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/subscription/seat-detail`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubscriptionSeatDetailsResponse>(await this.callApi(params, req, runtime), new $_model.GetSubscriptionSeatDetailsResponse({}));
  }

  /**
   * Performs a paged query on seat details with paging.
   * 
   * @param request - GetSubscriptionSeatDetailsRequest
   * @returns GetSubscriptionSeatDetailsResponse
   */
  async getSubscriptionSeatDetails(request: $_model.GetSubscriptionSeatDetailsRequest): Promise<$_model.GetSubscriptionSeatDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSubscriptionSeatDetailsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the member and seat count information for member management.
   * 
   * @param request - GetSubscriptionStatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubscriptionStatsResponse
   */
  async getSubscriptionStatsWithOptions(request: $_model.GetSubscriptionStatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubscriptionStatsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubscriptionStats",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/subscription/stats`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubscriptionStatsResponse>(await this.callApi(params, req, runtime), new $_model.GetSubscriptionStatsResponse({}));
  }

  /**
   * Queries the member and seat count information for member management.
   * 
   * @param request - GetSubscriptionStatsRequest
   * @returns GetSubscriptionStatsResponse
   */
  async getSubscriptionStats(request: $_model.GetSubscriptionStatsRequest): Promise<$_model.GetSubscriptionStatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSubscriptionStatsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the observability settings for model audit logs or inference logs of the current account.
   * 
   * @remarks
   * This operation queries the observability configurations for model audit logs or inference logs of the current account.
   * ### Query scope
   * - resourceType currently supports only `model`. resourceIds currently supports only `["all"]`.
   * - If a sub-workspace ID is used, only the configurations of that workspace are returned.
   * - If a main workspace ID is used, configurations of multiple workspaces under the account may be returned. Refer to the workspaceId in each record.
   * - Use telemetryType=AuditLog to query audit logs and telemetryType=InferenceLog to query inference logs.
   * ### Result description
   * This operation returns the saved observability settings. It does not perform storage initialization or toggle operations, nor does it check the actual delivery status of Simple Log Service (SLS) or CloudMonitor (CMS) in real time. If no matching configuration is found, data: [] is returned. An empty array is not equivalent to returning a `disable` record.
   * telemetryStatus=`enable` indicates that the configuration is enabled, and `disable` indicates that the configuration is disabled. To verify the storage readiness, call GetTelemetryStoreInstance.
   * 
   * @param tmpReq - GetTelemetrySettingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTelemetrySettingsResponse
   */
  async getTelemetrySettingsWithOptions(tmpReq: $_model.GetTelemetrySettingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTelemetrySettingsResponse> {
    tmpReq.validate();
    let request = new $_model.GetTelemetrySettingsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceIds)) {
      request.resourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceIds, "resourceIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.resourceIdsShrink)) {
      query["resourceIds"] = request.resourceIdsShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.telemetryType)) {
      query["telemetryType"] = request.telemetryType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTelemetrySettings",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/telemetry-settings`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTelemetrySettingsResponse>(await this.callApi(params, req, runtime), new $_model.GetTelemetrySettingsResponse({}));
  }

  /**
   * Queries the observability settings for model audit logs or inference logs of the current account.
   * 
   * @remarks
   * This operation queries the observability configurations for model audit logs or inference logs of the current account.
   * ### Query scope
   * - resourceType currently supports only `model`. resourceIds currently supports only `["all"]`.
   * - If a sub-workspace ID is used, only the configurations of that workspace are returned.
   * - If a main workspace ID is used, configurations of multiple workspaces under the account may be returned. Refer to the workspaceId in each record.
   * - Use telemetryType=AuditLog to query audit logs and telemetryType=InferenceLog to query inference logs.
   * ### Result description
   * This operation returns the saved observability settings. It does not perform storage initialization or toggle operations, nor does it check the actual delivery status of Simple Log Service (SLS) or CloudMonitor (CMS) in real time. If no matching configuration is found, data: [] is returned. An empty array is not equivalent to returning a `disable` record.
   * telemetryStatus=`enable` indicates that the configuration is enabled, and `disable` indicates that the configuration is disabled. To verify the storage readiness, call GetTelemetryStoreInstance.
   * 
   * @param request - GetTelemetrySettingsRequest
   * @returns GetTelemetrySettingsResponse
   */
  async getTelemetrySettings(request: $_model.GetTelemetrySettingsRequest): Promise<$_model.GetTelemetrySettingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTelemetrySettingsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the service activation status and observability storage instance status for the log type associated with the current account.
   * 
   * @remarks
   * Queries the activation status of Simple Log Service and the observability storage instance status for the log type associated with the current account. This operation does not create a new observability storage instance or enable log delivery for the workspace.
   * ### Prerequisites and sharing scope
   * - The caller has workspace access permissions and has completed the authorization of the service-linked role for Simple Log Service.
   * - Model log storage instances are shared by account, current service region, and log type. The `workspaceId` is used for authentication and call context, and does not mean that each workspace has an independent storage instance.
   * - `serviceType=ModelAuditLog` corresponds to model audit logs. `ModelInferenceLog` corresponds to model inference logs.
   * ### Response status
   * If Simple Log Service is not activated, the operation can still return `success=true` and `serviceOpenStatus=false`. In this case, the instance status and instance information may be empty. Activate Simple Log Service first.
   * If Simple Log Service is activated, determine the instance status based on `instanceStatus`:
   * | instanceStatus | Meaning | Recommended action |
   * |---|---|---|
   * | `NotExist` | No storage instance is found. | Call `InitTelemetryStoreInstance` to initialize the instance. |
   * | `NotReady` | The instance is being initialized or is temporarily unavailable for queries. | Retry the query later. |
   * | `Ready` | The storage instance is ready. | Call `EnableTelemetry` to enable log delivery. |
   * `success=true` only indicates that the current query is successful. It does not mean that the instance is ready or that log delivery is enabled. To check the log delivery switch, call `GetTelemetrySettings`.
   * 
   * @param request - GetTelemetryStoreInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTelemetryStoreInstanceResponse
   */
  async getTelemetryStoreInstanceWithOptions(request: $_model.GetTelemetryStoreInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTelemetryStoreInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.serviceType)) {
      query["serviceType"] = request.serviceType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTelemetryStoreInstance",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/telemetry-store-instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTelemetryStoreInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetTelemetryStoreInstanceResponse({}));
  }

  /**
   * Queries the service activation status and observability storage instance status for the log type associated with the current account.
   * 
   * @remarks
   * Queries the activation status of Simple Log Service and the observability storage instance status for the log type associated with the current account. This operation does not create a new observability storage instance or enable log delivery for the workspace.
   * ### Prerequisites and sharing scope
   * - The caller has workspace access permissions and has completed the authorization of the service-linked role for Simple Log Service.
   * - Model log storage instances are shared by account, current service region, and log type. The `workspaceId` is used for authentication and call context, and does not mean that each workspace has an independent storage instance.
   * - `serviceType=ModelAuditLog` corresponds to model audit logs. `ModelInferenceLog` corresponds to model inference logs.
   * ### Response status
   * If Simple Log Service is not activated, the operation can still return `success=true` and `serviceOpenStatus=false`. In this case, the instance status and instance information may be empty. Activate Simple Log Service first.
   * If Simple Log Service is activated, determine the instance status based on `instanceStatus`:
   * | instanceStatus | Meaning | Recommended action |
   * |---|---|---|
   * | `NotExist` | No storage instance is found. | Call `InitTelemetryStoreInstance` to initialize the instance. |
   * | `NotReady` | The instance is being initialized or is temporarily unavailable for queries. | Retry the query later. |
   * | `Ready` | The storage instance is ready. | Call `EnableTelemetry` to enable log delivery. |
   * `success=true` only indicates that the current query is successful. It does not mean that the instance is ready or that log delivery is enabled. To check the log delivery switch, call `GetTelemetrySettings`.
   * 
   * @param request - GetTelemetryStoreInstanceRequest
   * @returns GetTelemetryStoreInstanceResponse
   */
  async getTelemetryStoreInstance(request: $_model.GetTelemetryStoreInstanceRequest): Promise<$_model.GetTelemetryStoreInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTelemetryStoreInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details and organization information of a TokenPlan account.
   * 
   * @remarks
   * Retrieves the account information from the TokenPlan management platform when logged on.
   * 
   * @param request - GetTokenPlanAccountDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTokenPlanAccountDetailResponse
   */
  async getTokenPlanAccountDetailWithOptions(request: $_model.GetTokenPlanAccountDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTokenPlanAccountDetailResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTokenPlanAccountDetail",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/account`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTokenPlanAccountDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetTokenPlanAccountDetailResponse({}));
  }

  /**
   * Retrieves the details and organization information of a TokenPlan account.
   * 
   * @remarks
   * Retrieves the account information from the TokenPlan management platform when logged on.
   * 
   * @param request - GetTokenPlanAccountDetailRequest
   * @returns GetTokenPlanAccountDetailResponse
   */
  async getTokenPlanAccountDetail(request: $_model.GetTokenPlanAccountDetailRequest): Promise<$_model.GetTokenPlanAccountDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTokenPlanAccountDetailWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the invitation link for a TokenPlan member.
   * 
   * @remarks
   * This operation returns only the generated token and expiration time. The invitation link is concatenated in the following format: `https://{host}/accept-invite?token=[token]&orgId=[orgId]`.
   * * For the China site, the host is tokenplan-enterprise.bailian.aliyunportal.com.
   * * For the international site, the host is tokenplan-enterprise.modelstudio.aliyunportal.com.
   * 
   * @param request - GetTokenPlanInviteLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTokenPlanInviteLinkResponse
   */
  async getTokenPlanInviteLinkWithOptions(request: $_model.GetTokenPlanInviteLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTokenPlanInviteLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTokenPlanInviteLink",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/invite/link/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTokenPlanInviteLinkResponse>(await this.callApi(params, req, runtime), new $_model.GetTokenPlanInviteLinkResponse({}));
  }

  /**
   * Retrieves the invitation link for a TokenPlan member.
   * 
   * @remarks
   * This operation returns only the generated token and expiration time. The invitation link is concatenated in the following format: `https://{host}/accept-invite?token=[token]&orgId=[orgId]`.
   * * For the China site, the host is tokenplan-enterprise.bailian.aliyunportal.com.
   * * For the international site, the host is tokenplan-enterprise.modelstudio.aliyunportal.com.
   * 
   * @param request - GetTokenPlanInviteLinkRequest
   * @returns GetTokenPlanInviteLinkResponse
   */
  async getTokenPlanInviteLink(request: $_model.GetTokenPlanInviteLinkRequest): Promise<$_model.GetTokenPlanInviteLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTokenPlanInviteLinkWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the TokenPlan member invitation configuration.
   * 
   * @param request - GetTokenPlanOrgInviteConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTokenPlanOrgInviteConfigResponse
   */
  async getTokenPlanOrgInviteConfigWithOptions(request: $_model.GetTokenPlanOrgInviteConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTokenPlanOrgInviteConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTokenPlanOrgInviteConfig",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/invite/config/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTokenPlanOrgInviteConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetTokenPlanOrgInviteConfigResponse({}));
  }

  /**
   * Retrieves the TokenPlan member invitation configuration.
   * 
   * @param request - GetTokenPlanOrgInviteConfigRequest
   * @returns GetTokenPlanOrgInviteConfigResponse
   */
  async getTokenPlanOrgInviteConfig(request: $_model.GetTokenPlanOrgInviteConfigRequest): Promise<$_model.GetTokenPlanOrgInviteConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTokenPlanOrgInviteConfigWithOptions(request, headers, runtime);
  }

  /**
   * Initializes the observability storage instance for the specified log type of the current account and returns the service activation status and instance status.
   * 
   * @remarks
   * *Before you invoke this operation, make sure that you fully understand the [Billable methods and pricing](https://www.alibabacloud.com/help/en/sls/billing-overview/) of Simple Log Service (SLS).**
   * Initializes the observability storage instance for the specified log type of the current account. If the instance is ready, the current instance status is returned. If initialization is required, the corresponding storage resources are created or prepared. After initialization, you must invoke `EnableTelemetry` to enable log delivery for the workspace.
   * ### Prerequisites and sharing scope
   * - The caller has workspace access permissions and has completed the authorization of the service-linked role for Simple Log Service.
   * - Activate Simple Log Service first. This operation does not activate Simple Log Service on your behalf.
   * - Model log storage instances are shared by account, current service region, and log type. The `workspaceId` is used for authentication and call context, and does not mean that each workspace has an independent storage instance.
   * - `serviceType=ModelAuditLog` corresponds to model audit logs. `ModelInferenceLog` corresponds to model inference logs. The two log types must be initialized separately.
   * ### Status and What to do next
   * If Simple Log Service is not activated, the operation can return a Normal response with `success=true` and `serviceOpenStatus=false`. The instance status and instance information may be empty. Activate Simple Log Service first.
   * | instanceStatus | Meaning | Recommended operation |
   * |---|---|---|
   * | `NotExist` | No storage instance is found. | Invoke `InitTelemetryStoreInstance` to initialize the instance. |
   * | `NotReady` | The instance is in initialization or is temporarily unqueryable. | Query again later. |
   * | `Ready` | The storage instance is ready. | Invoke `EnableTelemetry` to enable delivery. |
   * Initialization may not be completed within a single invoke. If `NotReady` is returned, invoke `GetTelemetryStoreInstance` later to query the status, and then invoke `EnableTelemetry` after the status becomes `Ready`. If a ready instance already exists, repeated invokes return the existing instance status.
   * `success=true` indicates that the current request is processed successfully. It does not indicate that the instance is ready or that log delivery for the workspace is enabled.
   * 
   * @param request - InitTelemetryStoreInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitTelemetryStoreInstanceResponse
   */
  async initTelemetryStoreInstanceWithOptions(request: $_model.InitTelemetryStoreInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InitTelemetryStoreInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locale)) {
      query["locale"] = request.locale;
    }

    if (!$dara.isNull(request.serviceType)) {
      query["serviceType"] = request.serviceType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitTelemetryStoreInstance",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/telemetry-store-instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitTelemetryStoreInstanceResponse>(await this.callApi(params, req, runtime), new $_model.InitTelemetryStoreInstanceResponse({}));
  }

  /**
   * Initializes the observability storage instance for the specified log type of the current account and returns the service activation status and instance status.
   * 
   * @remarks
   * *Before you invoke this operation, make sure that you fully understand the [Billable methods and pricing](https://www.alibabacloud.com/help/en/sls/billing-overview/) of Simple Log Service (SLS).**
   * Initializes the observability storage instance for the specified log type of the current account. If the instance is ready, the current instance status is returned. If initialization is required, the corresponding storage resources are created or prepared. After initialization, you must invoke `EnableTelemetry` to enable log delivery for the workspace.
   * ### Prerequisites and sharing scope
   * - The caller has workspace access permissions and has completed the authorization of the service-linked role for Simple Log Service.
   * - Activate Simple Log Service first. This operation does not activate Simple Log Service on your behalf.
   * - Model log storage instances are shared by account, current service region, and log type. The `workspaceId` is used for authentication and call context, and does not mean that each workspace has an independent storage instance.
   * - `serviceType=ModelAuditLog` corresponds to model audit logs. `ModelInferenceLog` corresponds to model inference logs. The two log types must be initialized separately.
   * ### Status and What to do next
   * If Simple Log Service is not activated, the operation can return a Normal response with `success=true` and `serviceOpenStatus=false`. The instance status and instance information may be empty. Activate Simple Log Service first.
   * | instanceStatus | Meaning | Recommended operation |
   * |---|---|---|
   * | `NotExist` | No storage instance is found. | Invoke `InitTelemetryStoreInstance` to initialize the instance. |
   * | `NotReady` | The instance is in initialization or is temporarily unqueryable. | Query again later. |
   * | `Ready` | The storage instance is ready. | Invoke `EnableTelemetry` to enable delivery. |
   * Initialization may not be completed within a single invoke. If `NotReady` is returned, invoke `GetTelemetryStoreInstance` later to query the status, and then invoke `EnableTelemetry` after the status becomes `Ready`. If a ready instance already exists, repeated invokes return the existing instance status.
   * `success=true` indicates that the current request is processed successfully. It does not indicate that the instance is ready or that log delivery for the workspace is enabled.
   * 
   * @param request - InitTelemetryStoreInstanceRequest
   * @returns InitTelemetryStoreInstanceResponse
   */
  async initTelemetryStoreInstance(request: $_model.InitTelemetryStoreInstanceRequest): Promise<$_model.InitTelemetryStoreInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.initTelemetryStoreInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of API Key authentication credentials.
   * 
   * @param request - ListApiKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApiKeysResponse
   */
  async listApiKeysWithOptions(request: $_model.ListApiKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListApiKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiKeyId)) {
      query["apiKeyId"] = request.apiKeyId;
    }

    if (!$dara.isNull(request.description)) {
      query["description"] = request.description;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      query["order"] = request.order;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApiKeys",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApiKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListApiKeysResponse({}));
  }

  /**
   * Retrieves a list of API Key authentication credentials.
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
   * Queries the model throttling configurations for a workspace.
   * 
   * @param request - ListModelLimitsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelLimitsResponse
   */
  async listModelLimitsWithOptions(request: $_model.ListModelLimitsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelLimitsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.model)) {
      query["model"] = request.model;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelLimits",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/models/limits`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelLimitsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelLimitsResponse({}));
  }

  /**
   * Queries the model throttling configurations for a workspace.
   * 
   * @param request - ListModelLimitsRequest
   * @returns ListModelLimitsResponse
   */
  async listModelLimits(request: $_model.ListModelLimitsRequest): Promise<$_model.ListModelLimitsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelLimitsWithOptions(request, headers, runtime);
  }

  /**
   * Queries model authorizations in a workspace.
   * 
   * @remarks
   * ## Request description
   * - Specify the workspace to query by using `workspaceId` (required and cannot be empty).
   * - Uses token-based pagination: `nextToken` is a string offset and is not required for the first page. The default value of `maxResults` is 20. If the value exceeds the upper limit, the `InvalidParameter.maxResults` error is returned.
   * - `authorizationScope` controls the query dimension: `AUTHORIZED` specifies models that are authorized for the specified action, and `AUTHORIZABLE` specifies all authorizable directories.
   * - `modelAction` specifies the authorization action dimension. Currently, only `INFERENCE` is supported. If this parameter is left empty, the default value `INFERENCE` is used.
   * - `filter` supports filtering by `name` (fuzzy match for model and name) or `model` (exact match for a single model).
   * - Returns `TokenBasedPage`, which contains the authorization status (inference, fine-tuning, and deployment) and throttling information for each model.
   * 
   * @param request - ListModelPermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelPermissionsResponse
   */
  async listModelPermissionsWithOptions(request: $_model.ListModelPermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelPermissionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authorizationScope)) {
      query["authorizationScope"] = request.authorizationScope;
    }

    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.modelAction)) {
      query["modelAction"] = request.modelAction;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelPermissions",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/models/permissions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelPermissionsResponse({}));
  }

  /**
   * Queries model authorizations in a workspace.
   * 
   * @remarks
   * ## Request description
   * - Specify the workspace to query by using `workspaceId` (required and cannot be empty).
   * - Uses token-based pagination: `nextToken` is a string offset and is not required for the first page. The default value of `maxResults` is 20. If the value exceeds the upper limit, the `InvalidParameter.maxResults` error is returned.
   * - `authorizationScope` controls the query dimension: `AUTHORIZED` specifies models that are authorized for the specified action, and `AUTHORIZABLE` specifies all authorizable directories.
   * - `modelAction` specifies the authorization action dimension. Currently, only `INFERENCE` is supported. If this parameter is left empty, the default value `INFERENCE` is used.
   * - `filter` supports filtering by `name` (fuzzy match for model and name) or `model` (exact match for a single model).
   * - Returns `TokenBasedPage`, which contains the authorization status (inference, fine-tuning, and deployment) and throttling information for each model.
   * 
   * @param request - ListModelPermissionsRequest
   * @returns ListModelPermissionsResponse
   */
  async listModelPermissions(request: $_model.ListModelPermissionsRequest): Promise<$_model.ListModelPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelPermissionsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of models.
   * 
   * @param tmpReq - ListModelsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelsResponse
   */
  async listModelsWithOptions(tmpReq: $_model.ListModelsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelsResponse> {
    tmpReq.validate();
    let request = new $_model.ListModelsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.capabilities)) {
      request.capabilitiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.capabilities, "capabilities", "json");
    }

    if (!$dara.isNull(tmpReq.features)) {
      request.featuresShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.features, "features", "json");
    }

    if (!$dara.isNull(tmpReq.providers)) {
      request.providersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.providers, "providers", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.capabilitiesShrink)) {
      query["capabilities"] = request.capabilitiesShrink;
    }

    if (!$dara.isNull(request.contextWindow)) {
      query["contextWindow"] = request.contextWindow;
    }

    if (!$dara.isNull(request.featuresShrink)) {
      query["features"] = request.featuresShrink;
    }

    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.model)) {
      query["model"] = request.model;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.providersShrink)) {
      query["providers"] = request.providersShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModels",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/models`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelsResponse({}));
  }

  /**
   * Queries a list of models.
   * 
   * @param request - ListModelsRequest
   * @returns ListModelsResponse
   */
  async listModels(request: $_model.ListModelsRequest): Promise<$_model.ListModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listModelsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of organization members, including seat information. Supports filtering by name, status, and seat allocation status, and supports pagination.
   * 
   * @param request - ListOrganizationMembersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOrganizationMembersResponse
   */
  async listOrganizationMembersWithOptions(request: $_model.ListOrganizationMembersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOrganizationMembersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.hasSeat)) {
      query["HasSeat"] = request.hasSeat;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOrganizationMembers",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization/members`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOrganizationMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListOrganizationMembersResponse({}));
  }

  /**
   * Queries a list of organization members, including seat information. Supports filtering by name, status, and seat allocation status, and supports pagination.
   * 
   * @param request - ListOrganizationMembersRequest
   * @returns ListOrganizationMembersResponse
   */
  async listOrganizationMembers(request: $_model.ListOrganizationMembersRequest): Promise<$_model.ListOrganizationMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOrganizationMembersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of shared packages by paging.
   * 
   * @param request - ListSubscriptionSharedPackagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSubscriptionSharedPackagesResponse
   */
  async listSubscriptionSharedPackagesWithOptions(request: $_model.ListSubscriptionSharedPackagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSubscriptionSharedPackagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.statusList)) {
      query["StatusList"] = request.statusList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSubscriptionSharedPackages",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/subscription/shared-packages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSubscriptionSharedPackagesResponse>(await this.callApi(params, req, runtime), new $_model.ListSubscriptionSharedPackagesResponse({}));
  }

  /**
   * Queries the details of shared packages by paging.
   * 
   * @param request - ListSubscriptionSharedPackagesRequest
   * @returns ListSubscriptionSharedPackagesResponse
   */
  async listSubscriptionSharedPackages(request: $_model.ListSubscriptionSharedPackagesRequest): Promise<$_model.ListSubscriptionSharedPackagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSubscriptionSharedPackagesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of workspaces.
   * 
   * @param request - ListWorkspacesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspacesResponse
   */
  async listWorkspacesWithOptions(request: $_model.ListWorkspacesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspacesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["workspaceId"] = request.workspaceId;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["workspaceName"] = request.workspaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaces",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/workspaces`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspacesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspacesResponse({}));
  }

  /**
   * Retrieves the list of workspaces.
   * 
   * @param request - ListWorkspacesRequest
   * @returns ListWorkspacesResponse
   */
  async listWorkspaces(request: $_model.ListWorkspacesRequest): Promise<$_model.ListWorkspacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspacesWithOptions(request, headers, runtime);
  }

  /**
   * Queries budget details.
   * 
   * @param tmpReq - QueryPayAsYouGoQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPayAsYouGoQuotaRuleResponse
   */
  async queryPayAsYouGoQuotaRuleWithOptions(tmpReq: $_model.QueryPayAsYouGoQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPayAsYouGoQuotaRuleResponse> {
    tmpReq.validate();
    let request = new $_model.QueryPayAsYouGoQuotaRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.accSubObjValues)) {
      request.accSubObjValuesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.accSubObjValues, "accSubObjValues", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accSubObjType)) {
      query["accSubObjType"] = request.accSubObjType;
    }

    if (!$dara.isNull(request.accSubObjValuesShrink)) {
      query["accSubObjValues"] = request.accSubObjValuesShrink;
    }

    if (!$dara.isNull(request.billTime)) {
      query["billTime"] = request.billTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPayAsYouGoQuotaRule",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/budget/queryPayAsYouGoQuotaRule`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPayAsYouGoQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.QueryPayAsYouGoQuotaRuleResponse({}));
  }

  /**
   * Queries budget details.
   * 
   * @param request - QueryPayAsYouGoQuotaRuleRequest
   * @returns QueryPayAsYouGoQuotaRuleResponse
   */
  async queryPayAsYouGoQuotaRule(request: $_model.QueryPayAsYouGoQuotaRuleRequest): Promise<$_model.QueryPayAsYouGoQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryPayAsYouGoQuotaRuleWithOptions(request, headers, runtime);
  }

  /**
   * Removes organization members. Before removal, checks whether the member holds a seat. If the member holds a seat, the removal is rejected.
   * 
   * @param request - RemoveOrganizationMemberRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveOrganizationMemberResponse
   */
  async removeOrganizationMemberWithOptions(request: $_model.RemoveOrganizationMemberRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveOrganizationMemberResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.locale)) {
      query["Locale"] = request.locale;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveOrganizationMember",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization/member-removals`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveOrganizationMemberResponse>(await this.callApi(params, req, runtime), new $_model.RemoveOrganizationMemberResponse({}));
  }

  /**
   * Removes organization members. Before removal, checks whether the member holds a seat. If the member holds a seat, the removal is rejected.
   * 
   * @param request - RemoveOrganizationMemberRequest
   * @returns RemoveOrganizationMemberResponse
   */
  async removeOrganizationMember(request: $_model.RemoveOrganizationMemberRequest): Promise<$_model.RemoveOrganizationMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeOrganizationMemberWithOptions(request, headers, runtime);
  }

  /**
   * Resets an API key.
   * 
   * @remarks
   * Only the API key changes. The API key ID remains unchanged.
   * 
   * @param request - ResetApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetApiKeyResponse
   */
  async resetApiKeyWithOptions(apiKeyId: string, request: $_model.ResetApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetApiKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}/reset`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.ResetApiKeyResponse({}));
  }

  /**
   * Resets an API key.
   * 
   * @remarks
   * Only the API key changes. The API key ID remains unchanged.
   * 
   * @param request - ResetApiKeyRequest
   * @returns ResetApiKeyResponse
   */
  async resetApiKey(apiKeyId: string, request: $_model.ResetApiKeyRequest): Promise<$_model.ResetApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetApiKeyWithOptions(apiKeyId, request, headers, runtime);
  }

  /**
   * Revokes the TokenPlan member invitation link.
   * 
   * @param request - RevokeTokenPlanInviteLinkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeTokenPlanInviteLinkResponse
   */
  async revokeTokenPlanInviteLinkWithOptions(request: $_model.RevokeTokenPlanInviteLinkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeTokenPlanInviteLinkResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeTokenPlanInviteLink",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/invite/link/revoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeTokenPlanInviteLinkResponse>(await this.callApi(params, req, runtime), new $_model.RevokeTokenPlanInviteLinkResponse({}));
  }

  /**
   * Revokes the TokenPlan member invitation link.
   * 
   * @param request - RevokeTokenPlanInviteLinkRequest
   * @returns RevokeTokenPlanInviteLinkResponse
   */
  async revokeTokenPlanInviteLink(request: $_model.RevokeTokenPlanInviteLinkRequest): Promise<$_model.RevokeTokenPlanInviteLinkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revokeTokenPlanInviteLinkWithOptions(request, headers, runtime);
  }

  /**
   * Resets the UAC API key.
   * 
   * @remarks
   * Only the API key changes. The API key ID remains unchanged.
   * 
   * @param request - RotateTokenPlanKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RotateTokenPlanKeyResponse
   */
  async rotateTokenPlanKeyWithOptions(request: $_model.RotateTokenPlanKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RotateTokenPlanKeyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiKeyId)) {
      query["ApiKeyId"] = request.apiKeyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RotateTokenPlanKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/api-key-rotations`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RotateTokenPlanKeyResponse>(await this.callApi(params, req, runtime), new $_model.RotateTokenPlanKeyResponse({}));
  }

  /**
   * Resets the UAC API key.
   * 
   * @remarks
   * Only the API key changes. The API key ID remains unchanged.
   * 
   * @param request - RotateTokenPlanKeyRequest
   * @returns RotateTokenPlanKeyResponse
   */
  async rotateTokenPlanKey(request: $_model.RotateTokenPlanKeyRequest): Promise<$_model.RotateTokenPlanKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rotateTokenPlanKeyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a budget.
   * 
   * @param tmpReq - SetPayAsYouGoQuotaRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetPayAsYouGoQuotaRuleResponse
   */
  async setPayAsYouGoQuotaRuleWithOptions(tmpReq: $_model.SetPayAsYouGoQuotaRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetPayAsYouGoQuotaRuleResponse> {
    tmpReq.validate();
    let request = new $_model.SetPayAsYouGoQuotaRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.accSubObjValues)) {
      request.accSubObjValuesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.accSubObjValues, "accSubObjValues", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accSubObjType)) {
      query["accSubObjType"] = request.accSubObjType;
    }

    if (!$dara.isNull(request.accSubObjValuesShrink)) {
      query["accSubObjValues"] = request.accSubObjValuesShrink;
    }

    if (!$dara.isNull(request.alertStatus)) {
      query["alertStatus"] = request.alertStatus;
    }

    if (!$dara.isNull(request.alertThresholdAmount)) {
      query["alertThresholdAmount"] = request.alertThresholdAmount;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.thresholdAmount)) {
      query["thresholdAmount"] = request.thresholdAmount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetPayAsYouGoQuotaRule",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/budget/setPayAsYouGoQuotaRule`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetPayAsYouGoQuotaRuleResponse>(await this.callApi(params, req, runtime), new $_model.SetPayAsYouGoQuotaRuleResponse({}));
  }

  /**
   * Creates a budget.
   * 
   * @param request - SetPayAsYouGoQuotaRuleRequest
   * @returns SetPayAsYouGoQuotaRuleResponse
   */
  async setPayAsYouGoQuotaRule(request: $_model.SetPayAsYouGoQuotaRuleRequest): Promise<$_model.SetPayAsYouGoQuotaRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setPayAsYouGoQuotaRuleWithOptions(request, headers, runtime);
  }

  /**
   * Configures the member invitation settings for a TokenPlan.
   * 
   * @param request - SetTokenPlanOrgInviteConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetTokenPlanOrgInviteConfigResponse
   */
  async setTokenPlanOrgInviteConfigWithOptions(request: $_model.SetTokenPlanOrgInviteConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetTokenPlanOrgInviteConfigResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultRoleId)) {
      query["DefaultRoleId"] = request.defaultRoleId;
    }

    if (!$dara.isNull(request.seatAssignStrategy)) {
      query["SeatAssignStrategy"] = request.seatAssignStrategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetTokenPlanOrgInviteConfig",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/invite/config/set`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetTokenPlanOrgInviteConfigResponse>(await this.callApi(params, req, runtime), new $_model.SetTokenPlanOrgInviteConfigResponse({}));
  }

  /**
   * Configures the member invitation settings for a TokenPlan.
   * 
   * @param request - SetTokenPlanOrgInviteConfigRequest
   * @returns SetTokenPlanOrgInviteConfigResponse
   */
  async setTokenPlanOrgInviteConfig(request: $_model.SetTokenPlanOrgInviteConfigRequest): Promise<$_model.SetTokenPlanOrgInviteConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setTokenPlanOrgInviteConfigWithOptions(request, headers, runtime);
  }

  /**
   * Modifies the information of an API key.
   * 
   * @param request - UpdateApiKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApiKeyResponse
   */
  async updateApiKeyWithOptions(apiKeyId: string, request: $_model.UpdateApiKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApiKeyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      query["description"] = request.description;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.auth)) {
      body["auth"] = request.auth;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateApiKey",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/apikeys/${$dara.URL.percentEncode(apiKeyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApiKeyResponse({}));
  }

  /**
   * Modifies the information of an API key.
   * 
   * @param request - UpdateApiKeyRequest
   * @returns UpdateApiKeyResponse
   */
  async updateApiKey(apiKeyId: string, request: $_model.UpdateApiKeyRequest): Promise<$_model.UpdateApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateApiKeyWithOptions(apiKeyId, request, headers, runtime);
  }

  /**
   * Updates the model throttling settings for a workspace.
   * 
   * @param tmpReq - UpdateModelLimitsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelLimitsResponse
   */
  async updateModelLimitsWithOptions(tmpReq: $_model.UpdateModelLimitsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelLimitsResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateModelLimitsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.workspaceLimits)) {
      request.workspaceLimitsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.workspaceLimits, "workspaceLimits", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspaceId)) {
      body["workspaceId"] = request.workspaceId;
    }

    if (!$dara.isNull(request.workspaceLimitsShrink)) {
      body["workspaceLimits"] = request.workspaceLimitsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelLimits",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/models/limits`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelLimitsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelLimitsResponse({}));
  }

  /**
   * Updates the model throttling settings for a workspace.
   * 
   * @param request - UpdateModelLimitsRequest
   * @returns UpdateModelLimitsResponse
   */
  async updateModelLimits(request: $_model.UpdateModelLimitsRequest): Promise<$_model.UpdateModelLimitsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelLimitsWithOptions(request, headers, runtime);
  }

  /**
   * Updates the model authorization for a workspace.
   * 
   * @param request - UpdateModelPermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelPermissionsResponse
   */
  async updateModelPermissionsWithOptions(request: $_model.UpdateModelPermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelPermissionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessAllEntities)) {
      body["accessAllEntities"] = request.accessAllEntities;
    }

    if (!$dara.isNull(request.models)) {
      body["models"] = request.models;
    }

    if (!$dara.isNull(request.workspaceId)) {
      body["workspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelPermissions",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/modelstudio/models/permissions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelPermissionsResponse({}));
  }

  /**
   * Updates the model authorization for a workspace.
   * 
   * @param request - UpdateModelPermissionsRequest
   * @returns UpdateModelPermissionsResponse
   */
  async updateModelPermissions(request: $_model.UpdateModelPermissionsRequest): Promise<$_model.UpdateModelPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateModelPermissionsWithOptions(request, headers, runtime);
  }

  /**
   * Updates the organization information.
   * 
   * @param request - UpdateOrganizationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOrganizationResponse
   */
  async updateOrganizationWithOptions(request: $_model.UpdateOrganizationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOrganizationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOrganization",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOrganizationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOrganizationResponse({}));
  }

  /**
   * Updates the organization information.
   * 
   * @param request - UpdateOrganizationRequest
   * @returns UpdateOrganizationResponse
   */
  async updateOrganization(request: $_model.UpdateOrganizationRequest): Promise<$_model.UpdateOrganizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOrganizationWithOptions(request, headers, runtime);
  }

  /**
   * Updates the roles of organization members.
   * 
   * @param request - UpdateOrganizationMemberRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOrganizationMemberResponse
   */
  async updateOrganizationMemberWithOptions(request: $_model.UpdateOrganizationMemberRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOrganizationMemberResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountIds)) {
      query["AccountIds"] = request.accountIds;
    }

    if (!$dara.isNull(request.newRoleCode)) {
      query["NewRoleCode"] = request.newRoleCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOrganizationMember",
      version: "2026-02-10",
      protocol: "HTTPS",
      pathname: `/tokenplan/organization/members/update`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOrganizationMemberResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOrganizationMemberResponse({}));
  }

  /**
   * Updates the roles of organization members.
   * 
   * @param request - UpdateOrganizationMemberRequest
   * @returns UpdateOrganizationMemberResponse
   */
  async updateOrganizationMember(request: $_model.UpdateOrganizationMemberRequest): Promise<$_model.UpdateOrganizationMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOrganizationMemberWithOptions(request, headers, runtime);
  }

}
